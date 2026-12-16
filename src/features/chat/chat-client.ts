import { analyticsContext } from '../analytics/client'

export type Guest = {id:string; nickname:string}
export type ChatMessage = {id:string; sender:Guest; text:string; createdAt:string}
export type ChatStatus = 'connecting' | 'ready' | 'reconnecting' | 'disabled'

type ChatRequest =
  | {action:'join'; token:string; readThrough:string; analytics?: ReturnType<typeof analyticsContext>}
  | {action:'ping'}
  | {action:'send'|'boardPost'; id:string; text:string}
  | {action:'history'|'boardHistory'; id:string; before:string}
  | {action:'heartCounts'; id:string}
  | {action:'heartAdd'; id:string; adds:Record<string,number>}
type HistoryPage = {messages:ChatMessage[]; nextBefore:string | null}
export type ChatEvent =
  | ({type:'ready'; guest:Guest; token:string} & HistoryPage)
  | ({type:'history'; requestId:string} & HistoryPage)
  | ({type:'boardHistory'; requestId:string} & HistoryPage)
  | {type:'boardPost'; message:ChatMessage}
  | {type:'boardSent'; requestId:string; message:ChatMessage}
  | {type:'heartCounts'; requestId:string; counts:Record<string,number>}
  | {type:'heartSaved'; requestId:string}
  | {type:'unread'; keys:string[]}
  | {type:'message'; message:ChatMessage}
  | {type:'sent'; requestId:string; message:ChatMessage}
  | {type:'error'; code:string; requestId:string}
  | {type:'presence'; count:number; at:number}
  | {type:'pong'; count?:number; at?:number}

const tokenKey = 'ku-walk-chat-guest'
const heartbeatInterval = 4 * 60_000

function readToken() {
  try { return localStorage.getItem(tokenKey) ?? '' }
  catch { return '' }
}

export class ChatClient {
  private socket?:WebSocket
  private retryTimer?:number
  private guardTimer?:number
  private heartbeatTimer?:number
  private releaseJoin?:()=>void
  private retryCount = 0
  private token = readToken()
  private started = false
  private ready = false
  private blockedByFlood = false

  constructor(
    private endpoint:string,
    private status:(status:ChatStatus)=>void,
    private receive:(event:ChatEvent)=>void,
    private readThrough:()=>string,
  ) {}

  start() {
    if (this.started) return
    this.started = true
    if (!this.endpoint) {
      this.status('disabled')
      return
    }
    window.addEventListener('pagehide', () => this.suspend())
    window.addEventListener('pageshow', () => this.connect())
    window.addEventListener('online', () => {
      if (this.retryTimer !== undefined) {
        window.clearTimeout(this.retryTimer)
        this.retryTimer = undefined
      }
      this.connect()
    })
    this.connect()
  }

  send(id:string, text:string) {
    return this.ready && this.write({action:'send',id,text})
  }

  loadHistory(id:string, before:string) {
    return this.ready && this.write({action:'history', id, before})
  }

  boardHistory(id:string, before:string) {
    return this.ready && this.write({action:'boardHistory',id,before})
  }

  boardPost(id:string, text:string) {
    return this.ready && this.write({action:'boardPost',id,text})
  }

  heartCounts(id:string) {
    return this.ready && this.write({action:'heartCounts',id})
  }

  heartAdd(id:string, adds:Record<string,number>) {
    return this.ready && this.write({action:'heartAdd',id,adds})
  }

  reopenAfterFlood() {
    if (!this.blockedByFlood) return
    this.blockedByFlood = false
    this.connect()
  }

  private write(message:ChatRequest) {
    const socket = this.socket
    if (socket?.readyState !== WebSocket.OPEN) return false
    try {
      socket.send(JSON.stringify(message))
      return true
    } catch {
      socket.close()
      return false
    }
  }

  private suspend() {
    const socket = this.socket
    this.socket = undefined
    this.ready = false
    window.clearTimeout(this.retryTimer)
    this.retryTimer = undefined
    this.clearConnectionTimers()
    socket?.close()
    this.status(this.blockedByFlood ? 'disabled' : 'reconnecting')
  }

  private clearConnectionTimers() {
    window.clearTimeout(this.guardTimer)
    window.clearInterval(this.heartbeatTimer)
    this.releaseJoin?.()
    this.releaseJoin = undefined
  }

  private join(socket:WebSocket) {
    const sendJoin = () => {
      if (this.socket !== socket) return
      const token = readToken() || this.token
      return this.write({action:'join',token,readThrough:this.readThrough(),analytics:analyticsContext()}) && !token
    }
    // Simultaneous first visits must share the token issued to the first tab.
    if (this.token || readToken() || !navigator.locks) {
      sendJoin()
      return
    }
    void navigator.locks.request(tokenKey, async () => {
      if (sendJoin()) await new Promise<void>(resolve => { this.releaseJoin = resolve })
    }).catch(sendJoin)
  }

  private connect() {
    if (this.blockedByFlood || this.socket || this.retryTimer !== undefined) return
    this.status(this.retryCount ? 'reconnecting' : 'connecting')
    let socket:WebSocket
    try { socket = new WebSocket(this.endpoint) }
    catch {
      this.status('disabled')
      return
    }
    this.socket = socket
    this.guardTimer = window.setTimeout(() => socket.close(), 12_000)
    socket.addEventListener('open', () => this.join(socket))
    socket.addEventListener('message', (message) => {
      if (this.socket !== socket || typeof message.data !== 'string') return
      let event:ChatEvent
      try { event = JSON.parse(message.data) as ChatEvent }
      catch { return }
      if (event?.type === 'ready') {
        this.ready = true
        this.retryCount = 0
        this.token = event.token
        try { localStorage.setItem(tokenKey, event.token) } catch {}
        this.clearConnectionTimers()
        this.heartbeatTimer = window.setInterval(() => {
          if (this.write({action:'ping'})) this.guardTimer = window.setTimeout(() => socket.close(), 12_000)
        }, heartbeatInterval)
        this.status('ready')
      } else if (event?.type === 'pong') {
        window.clearTimeout(this.guardTimer)
      } else if (event?.type === 'error' && event.code === 'rateLimitKick') {
        this.blockedByFlood = true
        this.ready = false
        socket.close()
      } else if (event?.type === 'error' && (!this.ready || event.code === 'notJoined')) {
        socket.close()
      }
      if (event?.type) this.receive(event)
    })
    socket.addEventListener('close', () => {
      if (this.socket !== socket) return
      this.socket = undefined
      this.ready = false
      this.clearConnectionTimers()
      if (this.blockedByFlood) {
        this.status('disabled')
        return
      }
      this.retryCount += 1
      this.status('reconnecting')
      const delay = Math.min(30_000, 750 * 2 ** Math.min(this.retryCount - 1, 6))
      this.retryTimer = window.setTimeout(() => {
        this.retryTimer = undefined
        this.connect()
      }, delay + Math.random() * 500)
    })
  }
}
