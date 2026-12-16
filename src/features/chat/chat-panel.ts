import { bindGuestbook } from '../guestbook/guestbook'
import { bindHearts } from '../daejabo/hearts'
import { trackButton } from '../analytics/page'
import { formatNumber, onLocaleChange, t, type Message } from '../../i18n'
import { ChatClient, type ChatEvent, type ChatMessage, type ChatStatus, type Guest } from './chat-client'
import './chat-panel.css'

const textLimit = 280
const historyPrefetchDistance = 140
const unreadLimit = 300
const readThroughKey = 'ku-walk-chat-read-through'
const messageCursor = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z#[0-9a-f]{32}#[0-9a-f-]{36}$/
const statusLabels:Record<Exclude<ChatStatus, 'ready'>, Message> = {
  connecting:'chatConnecting', reconnecting:'chatReconnecting', disabled:'chatUnavailable',
}
type Draft = {id:string; text:string}

function requestID() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6] & 15) | 64
  bytes[8] = (bytes[8] & 63) | 128
  const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('')
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-')
}

function messageKey(message:ChatMessage) {
  return message.createdAt+'#'+message.id
}

function storedReadThrough() {
  try {
    const value = localStorage.getItem(readThroughKey) ?? ''
    return messageCursor.test(value) ? value : ''
  } catch { return '' }
}

function lowerBound(length:number, before:(index:number) => boolean) {
  let first = 0
  while (first < length) {
    const middle = Math.floor((first + length) / 2)
    if (before(middle)) first = middle + 1
    else length = middle
  }
  return first
}

export function bindChatPanel() {
  const button = document.querySelector<HTMLButtonElement>('#chat')!
  const panel = document.getElementById('chat-panel')!
  const badge = document.getElementById('chat-unread')!
  const online = document.getElementById('online-count')!
  const list = document.querySelector<HTMLOListElement>('#chat-messages')!
  const statusLine = document.getElementById('chat-status')!
  const nickname = document.getElementById('chat-nickname')!
  const placeholder = document.getElementById('chat-empty')!
  const form = document.querySelector<HTMLFormElement>('#chat-form')!
  const input = document.querySelector<HTMLTextAreaElement>('#chat-input')!
  const submit = document.querySelector<HTMLButtonElement>('#chat-send')!
  const notice = document.getElementById('chat-notice')!
  const loadingHistory = document.getElementById('chat-history-loading')!
  const retryHistory = document.getElementById('chat-history-retry')!
  const rows = new Map<string, HTMLLIElement>()
  const ordered:ChatMessage[] = []
  const beforeSnapshot:ChatMessage[] = []
  let nextBefore:string | null = null
  let historyRequest:{id:string; timer:number} | undefined
  let hasSnapshot = false
  let previousScrollTop = 0
  let closedScrollTop = 0
  let timeFormat = new Intl.DateTimeFormat(document.documentElement.lang || undefined, {hour:'numeric', minute:'2-digit'})
  let status:ChatStatus = 'connecting'
  let presence:{count:number; at:number} | undefined
  let guest:Guest | undefined
  let readThrough = storedReadThrough()
  let unreadKeys:string[] = []
  let draft:Draft | undefined
  let ackTimer:number | undefined
  let error:Message | undefined
  let scrollOnOpen = true

  const client = new ChatClient(import.meta.env.VITE_CHAT_WS_URL?.trim() ?? '', updateStatus, receive, () => readThrough)

  const guestbook = bindGuestbook(client,requestID)
  const hearts = bindHearts(client,requestID)

  function refresh() {
    panel.dataset.status = status
    statusLine.hidden = status === 'ready' || error === 'chatRateLimitKick'
    statusLine.textContent = status === 'ready' ? '' : t(statusLabels[status])
    nickname.hidden = !guest || !statusLine.hidden
    nickname.textContent = guest?.nickname ?? ''
    input.placeholder = t('chatPlaceholder')
    notice.textContent = error ? t(error) : ''
    input.readOnly = ackTimer !== undefined
    submit.disabled = status !== 'ready' || ackTimer !== undefined || !draftText() || Array.from(draftText()).length > textLimit
    placeholder.hidden = rows.size > 0 || status !== 'ready'
  }

  function updateStatus(next:ChatStatus) {
    guestbook.status(next)
    hearts.status(next)
    status = next
    if (next !== 'ready') {
      presence = undefined
      hasSnapshot = false
      if (historyRequest) finishHistory()
      if (ackTimer !== undefined) finishSend('chatSendFailed')
    }
    showPresence()
    refresh()
  }

  function makeRow(message:ChatMessage) {
    const item = document.createElement('li')
    const meta = document.createElement('div')
    const name = document.createElement('bdi')
    const time = document.createElement('time')
    const text = document.createElement('p')
    name.textContent = message.sender.nickname
    time.dateTime = message.createdAt
    time.textContent = timeFormat.format(new Date(message.createdAt))
    item.toggleAttribute('data-own', message.sender.id === guest?.id)
    text.textContent = message.text
    text.dir = 'auto'
    meta.append(name,time)
    item.append(meta,text)
    return item
  }

  function localizeRows() {
    for (const message of ordered) {
      const row = rows.get(message.id)!
      row.querySelector('time')!.textContent = timeFormat.format(new Date(message.createdAt))
      row.toggleAttribute('data-own', message.sender.id === guest?.id)
    }
  }

  function atLatest() {
    return list.scrollHeight - list.scrollTop - list.clientHeight < 30
  }

  function append(incoming:ChatMessage[], followLatest = true) {
    if (!incoming.length) return
    const following = followLatest && atLatest()
    const viewportTop = list.getBoundingClientRect().top
    const anchor = following || panel.hidden ? undefined :
      list.children[lowerBound(ordered.length, index => list.children[index].getBoundingClientRect().bottom <= viewportTop)]
    const anchorTop = anchor?.getBoundingClientRect().top ?? 0
    for (const message of incoming) {
      if (rows.has(message.id)) continue
      const key = messageKey(message)
      const index = lowerBound(ordered.length, index => messageKey(ordered[index]) < key)
      const row = makeRow(message)
      rows.set(message.id,row)
      ordered.splice(index,0,message)
      list.insertBefore(row,list.children[index] ?? null)
    }
    if (following) list.scrollTop = list.scrollHeight
    else if (anchor) list.scrollTop += anchor.getBoundingClientRect().top - anchorTop
    previousScrollTop = list.scrollTop
    refresh()
  }

  function fetchHistory() {
    if (panel.hidden || !hasSnapshot || !nextBefore || historyRequest) return
    const id = requestID()
    if (!client.loadHistory(id, nextBefore)) return
    historyRequest = {id, timer:window.setTimeout(() => finishHistory(true), 10_000)}
    retryHistory.hidden = true
    loadingHistory.hidden = false
  }

  function finishHistory(failed = false) {
    window.clearTimeout(historyRequest?.timer)
    historyRequest = undefined
    loadingHistory.hidden = true
    retryHistory.hidden = !failed
  }

  function showPresence() {
    const total = presence?.count ?? 0
    const visible = status === 'ready' && total >= 2
    if (!visible && document.activeElement === online) online.blur()
    online.tabIndex = visible ? 0 : -1
    online.setAttribute('aria-hidden', String(!visible))
    if (!visible) return
    const count = formatNumber(total)
    online.textContent = count
    online.setAttribute('aria-label', t('onlineCount',{count}))
  }

  function showUnread() {
    const unread = unreadKeys.length
    badge.hidden = unread === 0
    badge.textContent = String(unread)
    button.setAttribute('aria-label', unread ? t('chatUnread',{count:badge.textContent}) : t('chatTitle'))
  }

  function updateUnread(keys:string[] = []) {
    unreadKeys = [...new Set([...unreadKeys, ...keys])]
      .filter(key => key > readThrough).sort().slice(-unreadLimit)
    showUnread()
  }

  function markLatestRead() {
    if (panel.hidden || document.visibilityState !== 'visible' || !atLatest()) return
    const latest = ordered.at(-1)
    if (!latest) return
    const cursor = messageKey(latest)
    if (cursor <= readThrough) return

    const stored = storedReadThrough()
    readThrough = stored > cursor ? stored : cursor
    if (readThrough > stored) {
      try { localStorage.setItem(readThroughKey, readThrough) } catch {}
    }
    updateUnread()
  }

  function addRecentMessages(messages:ChatMessage[]) {
    append(messages)
    markLatestRead()
    updateUnread(messages.filter(message => message.sender.id !== guest?.id).map(messageKey))
  }

  function receive(event:ChatEvent) {
    if (event.type === 'presence' || event.type === 'pong') {
      if (event.at !== undefined && event.count !== undefined && event.at >= (presence?.at ?? 0)) {
        presence = {at:event.at, count:event.count}
        showPresence()
      }
      return
    }
    guestbook.receive(event)
    hearts.receive(event)
    if (event.type === 'ready') {
      if (error === 'chatRateLimitKick') error = undefined
      const guestChanged = event.guest.id !== guest?.id
      guest = event.guest
      // Keep the loaded range only when the new snapshot overlaps it.
      if (!event.messages.some(message => rows.has(message.id))) {
        nextBefore = event.nextBefore ?? null
        rows.clear()
        ordered.length = 0
        list.replaceChildren()
        finishHistory()
        scrollOnOpen = true
      }
      addRecentMessages(event.messages)
      if (guestChanged) localizeRows()
      hasSnapshot = true
      addRecentMessages(beforeSnapshot.splice(0))
      refresh()
    } else if (event.type === 'unread') {
      updateUnread(event.keys)
    } else if (event.type === 'message') {
      if (hasSnapshot) addRecentMessages([event.message])
      else beforeSnapshot.push(event.message)
    } else if (event.type === 'history' && event.requestId === historyRequest?.id) {
      nextBefore = event.nextBefore ?? null
      finishHistory()
      append(event.messages,false)
    } else if (event.type === 'sent') {
      append([event.message])
      markLatestRead()
      if (draft?.id !== event.requestId) return
      if (draftText() === draft.text) input.value = ''
      draft = undefined
      finishSend()
    } else if (event.type === 'error' && event.code === 'rateLimitKick') {
      finishSend('chatRateLimitKick')
    } else if (event.type === 'error' && event.requestId === historyRequest?.id) {
      finishHistory(true)
    } else if (event.type === 'error' && event.requestId === draft?.id) {
      finishSend(event.code === 'rateLimit' ? 'chatRateLimit' : event.code === 'invalid' ? 'chatInvalid' : 'chatSendFailed')
    }
  }

  function draftText() {
    return input.value.trim().replace(/[\r\n]+/g,' ')
  }

  function finishSend(nextError?:Message) {
    window.clearTimeout(ackTimer)
    ackTimer = undefined
    error = nextError
    refresh()
  }

  function nearHistoryStart() {
    return list.scrollTop <= Math.min(historyPrefetchDistance, list.clientHeight / 2)
  }

  list.addEventListener('scroll', () => {
    markLatestRead()
    const top = list.scrollTop
    const movedUp = top < previousScrollTop
    previousScrollTop = top
    if (movedUp && retryHistory.hidden && nearHistoryStart()) fetchHistory()
  }, {passive:true})
  document.addEventListener('visibilitychange', markLatestRead)
  window.addEventListener('storage', event => {
    if (event.key !== readThroughKey) return
    const stored = storedReadThrough()
    if (stored <= readThrough) return
    readThrough = stored
    updateUnread()
  })
  list.addEventListener('wheel', event => {
    if (event.deltaY < 0 && retryHistory.hidden && nearHistoryStart()) fetchHistory()
  }, {passive:true})
  retryHistory.addEventListener('click', fetchHistory)

  form.addEventListener('submit', event => {
    event.preventDefault()
    const text = draftText()
    if (status !== 'ready' || !text || ackTimer !== undefined) return
    if (Array.from(text).length > textLimit) {
      finishSend('chatInvalid')
      return
    }
    if (draft?.text !== text) draft = {id:requestID(),text}
    if (!client.send(draft.id, draft.text)) {
      finishSend('chatSendFailed')
      return
    }
    trackButton(submit)
    error = undefined
    ackTimer = window.setTimeout(() => finishSend('chatSendFailed'), 10_000)
    refresh()
  })
  input.addEventListener('input', () => {
    if (error !== 'chatRateLimitKick') error = Array.from(draftText()).length > textLimit ? 'chatInvalid' : undefined
    refresh()
  })
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229) return
    event.preventDefault()
    form.requestSubmit()
  })
  onLocaleChange(() => {
    timeFormat = new Intl.DateTimeFormat(document.documentElement.lang || undefined, {hour:'numeric', minute:'2-digit'})
    refresh()
    localizeRows()
    // Static DOM localization also restores the base button label.
    showUnread()
    showPresence()
  })
  refresh()

  return {
    button,
    panel,
    guestbook,
    hearts,
    start:() => client.start(),
    setOpen(open:boolean) {
      if (!open) {
        scrollOnOpen = atLatest()
        closedScrollTop = list.scrollTop
        return
      }
      client.reopenAfterFlood()
      list.scrollTop = scrollOnOpen || unreadKeys.length ? list.scrollHeight : closedScrollTop
      previousScrollTop = list.scrollTop
      markLatestRead()
      if (matchMedia('(pointer:fine)').matches) input.focus({preventScroll:true})
    },
  }
}
