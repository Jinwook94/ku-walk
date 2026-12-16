import type {ChatClient,ChatEvent,ChatStatus} from '../chat/chat-client'

type Counts=Record<string,number>
type Batch={id:string; adds:Counts; created:number}
type Transport=Pick<ChatClient,'heartAdd'|'heartCounts'|'reopenAfterFlood'>
const storagePrefix='ku-walk-hearts:'+import.meta.env.VITE_CHAT_WS_URL+':'
const retryWindow=24*60*60_000 // Server receipts live for at least 48 hours.

// Each tab writes separate immutable batches. Two tabs may recover the same
// unsent request after a reload; the server deduplicates by its original UUID.
function recover(){
  const queue:Batch[]=[]
  try{
    for(const key of Object.keys(localStorage)){
      if(!key.startsWith(storagePrefix))continue
      try{
        const batch:Batch=JSON.parse(localStorage.getItem(key)!)
        if(key===storagePrefix+batch.id && batch.created>Date.now()-retryWindow && batch.adds){
          queue.push(batch)
          continue
        }
      }catch{}
      localStorage.removeItem(key)
    }
  }catch{}
  return queue
}

export type Hearts=ReturnType<typeof bindHearts>

export function bindHearts(client:Transport,requestID:()=>string){
  const queue=recover()
  let status:ChatStatus='connecting'
  let open=false, refresh=false, failed=false
  let counts:Counts|undefined, draft:Counts={}, taps=0
  let request:string|undefined, retries=0
  let idleTimer:number, maxTimer:number, timeout:number, poll:number
  let retry:number|undefined
  let render:(id?:number)=>void=()=>{}

  function removeBatch(){
    const batch=queue.shift()!
    try{localStorage.removeItem(storagePrefix+batch.id)}catch{}
    return batch
  }

  function retryLater(){
    window.clearTimeout(timeout)
    request=undefined
    const delay=Math.min(30_000,1000*2**Math.min(retries++,5))
    retry=window.setTimeout(()=>{retry=undefined; pump()},delay+Math.random()*500)
    render()
  }

  // Serialize snapshots and writes. A snapshot must never include a write
  // whose optimistic increment is still waiting for its acknowledgement.
  function pump(){
    if(status!=='ready'||request||retry!==undefined)return
    while(queue.length && queue[0].created<=Date.now()-retryWindow){
      removeBatch()
      failed=refresh=true
      render()
    }
    const batch=queue[0]
    if(!batch && (!refresh||!open||document.hidden))return
    request=batch?.id??requestID()
    const sent=batch?client.heartAdd(batch.id,batch.adds):client.heartCounts(request)
    if(!sent)return retryLater()
    timeout=window.setTimeout(retryLater,10_000)
  }

  function flush(){
    if(!taps)return
    window.clearTimeout(idleTimer)
    window.clearTimeout(maxTimer)
    const batch={id:requestID(),adds:draft,created:Date.now()}
    try{localStorage.setItem(storagePrefix+batch.id,JSON.stringify(batch))}catch{}
    queue.push(batch)
    draft={}
    taps=0
    pump()
  }

  function show(){
    if(!open)return
    refresh=true
    pump()
  }
  function enabled(){return !!counts && status==='ready' && !failed}
  window.addEventListener('pagehide',flush)
  document.addEventListener('visibilitychange',()=>document.hidden?flush():show())

  return {
    onChange(fn:typeof render){render=fn},
    setOpen(value:boolean){
      open=value
      window.clearInterval(poll)
      if(open){
        client.reopenAfterFlood()
        show()
        poll=window.setInterval(show,15_000)
        render()
      }else flush()
    },
    status(next:ChatStatus){
      status=next
      window.clearTimeout(timeout)
      window.clearTimeout(retry)
      request=retry=undefined
      refresh=open
      pump()
      render()
    },
    receive(event:ChatEvent){
      if(!request||!('requestId' in event)||event.requestId!==request)return
      if(event.type==='error'){
        if(event.code!=='invalid')return retryLater()
        // Older server or removed post. Do not retry a permanently invalid batch.
        if(queue[0]?.id===request)removeBatch()
        failed=true
        refresh=false
        counts=undefined
      }else if(event.type==='heartSaved'&&queue[0]?.id===request){
        const {adds}=removeBatch()
        if(counts)for(const [id,n] of Object.entries(adds))counts[id]=(counts[id]??0)+n
      }else if(event.type==='heartCounts'){
        counts=event.counts
        refresh=false
        failed=false
      }else return
      window.clearTimeout(timeout)
      request=undefined
      retries=0
      render()
      pump()
    },
    notice(){
      if(failed)return '하트를 동기화하지 못했습니다. 대자보를 다시 열어 주세요.'
      if((queue.length||taps)&&(retries||status!=='ready'))return '하트 저장 대기 중 · 자동으로 다시 시도합니다.'
      if(status==='disabled')return '하트 서버에 연결할 수 없습니다.'
      if(status==='reconnecting'||retries)return '하트 다시 연결 중…'
      return ''
    },
    enabled,
    count(id:number){
      if(!counts)return undefined
      let n=(counts[id]??0)+(draft[id]??0)
      for(const batch of queue)n+=batch.adds[id]??0
      return n
    },
    add(id:number){
      if(!enabled())return
      draft[id]=(draft[id]??0)+1
      if(++taps===1)maxTimer=window.setTimeout(flush,2500)
      window.clearTimeout(idleTimer)
      if(taps===100)flush()
      else idleTimer=window.setTimeout(flush,700)
      render(id)
    },
  }
}
