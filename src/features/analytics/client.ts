import '../../migrate-storage'
import schema from '../../../serverless-sam-go/internal/analytics/events.json'

type ClientEvent = Exclude<keyof typeof schema.events, 'api_called'>

type Values<Fields> = {
  [Field in keyof Fields]: Field extends 'visited_cells' ? string[] :
    Field extends 'click_offsets_ms' ? number[] :
    Field extends `${string}_ms` | `${string}_cm` | `${string}_deg` | `${string}_m` ? number : string
}
type EventProperties<Name extends ClientEvent> =
  Values<typeof schema.events[Name]['required']> & Partial<Values<typeof schema.events[Name]['optional']>>

type BrowserContext = {
  $device_id: string
  session_id: string
  client_app_version: string
  browser_language: string
  time_zone: string
  browser: string
  operating_system: string
  initial_referrer: string
  raw_user_agent: string
  screen_height: number
  screen_width: number
}

type PendingEvent = {
  event: ClientEvent
  schema_version: number
  context: BrowserContext
  time: number
  event_sent_at: string
  $insert_id: string
  properties: object
}

const endpoint = import.meta.env.VITE_ANALYTICS_URL?.trim()
export const analyticsEnabled = Boolean(endpoint && window.crypto?.getRandomValues)
let timeZone: string | undefined
function browserZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || '' } catch { return '' }
}
const version = import.meta.env.VITE_CLIENT_APP_VERSION?.trim() || 'unknown'
const storagePrefix = 'ku-walk.analytics.'
const batchLimit = 12
const flushInterval = 1500
const utcDay = 86_400_000
const queue: PendingEvent[] = []
// Only unsent clicks can be extended. Retried batches keep their original
// payload and insert ID even if the first request committed before timing out.
const bursts = new Map<string, {start:number; offsets:number[]}>()
let timer: ReturnType<typeof setTimeout> | undefined
let sending = false
let retryDelay = flushInterval
let browserIdentity: {device: string; session: string; initial: string} | undefined

function uuid() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6] & 15) | 64
  bytes[8] = (bytes[8] & 63) | 128
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-')
}

function stored(scope: 'localStorage' | 'sessionStorage', key: string, create: () => string) {
  try {
    const storage = window[scope]
    const saved = storage.getItem(storagePrefix + key)
    if (saved !== null) return saved
    const value = create()
    storage.setItem(storagePrefix + key, value)
    return value
  } catch {
    return create()
  }
}

function initialReferrer() {
  try {
    const url = new URL(document.referrer)
    if (!['http:', 'https:'].includes(url.protocol) || url.origin === location.origin) return ''
    return url.origin
  } catch {
    return ''
  }
}

function browserName(ua: string) {
  if (/Edg(?:e|A|iOS)?\//.test(ua)) return 'Edge'
  if (/SamsungBrowser\//.test(ua)) return 'Samsung Internet'
  if (/OPR\/|Opera\/|OPiOS\//.test(ua)) return 'Opera'
  if (/Firefox\/|FxiOS\//.test(ua)) return 'Firefox'
  if (/Chrome\/|CriOS\//.test(ua)) return 'Chrome'
  if (/Safari\//.test(ua) && /Version\//.test(ua)) return 'Safari'
  return 'Unknown'
}

function operatingSystem(ua: string) {
  if (/iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iOS'
  if (/Android/.test(ua)) return 'Android'
  if (/Windows/.test(ua)) return 'Windows'
  if (/Macintosh/.test(ua)) return 'macOS'
  if (/CrOS/.test(ua)) return 'ChromeOS'
  if (/Linux/.test(ua)) return 'Linux'
  return 'Unknown'
}

export function analyticsContext(): BrowserContext | undefined {
  if (!endpoint || !window.crypto?.getRandomValues) return
  browserIdentity ??= {
    device: stored('localStorage', 'device', uuid),
    session: stored('sessionStorage', 'session', uuid),
    initial: stored('localStorage', 'initial-referrer', initialReferrer),
  }
  const ua = navigator.userAgent
  return {
    $device_id: browserIdentity.device,
    session_id: browserIdentity.session,
    client_app_version: version,
    browser_language: navigator.language,
    time_zone: timeZone ??= browserZone(),
    browser: browserName(ua),
    operating_system: operatingSystem(ua),
    initial_referrer: browserIdentity.initial,
    raw_user_agent: ua.slice(0, 1024),
    screen_height: screen.height,
    screen_width: screen.width,
  }
}

function schedule() {
  if (!queue.length || sending) return
  const full = queue.length >= batchLimit && retryDelay === flushInterval
  if (timer !== undefined) {
    if (!full) return
    clearTimeout(timer)
  }
  timer = setTimeout(() => {
    timer = undefined
    void flush()
  }, full ? 0 : retryDelay)
}

async function flush() {
  if (!endpoint || sending || !queue.length) return
  sending = true
  bursts.clear()
  const batch = queue.splice(0, batchLimit)
  try {
    const response = await fetch(endpoint, {
      method: 'POST', credentials: 'omit',
      body: JSON.stringify(batch), keepalive: true,
    })
    if (response.status === 429 || response.status >= 500) throw new Error('retry analytics')
    retryDelay = flushInterval
  } catch {
    queue.unshift(...batch)
    bursts.clear()
    queue.length = Math.min(queue.length, 120)
    retryDelay = Math.min(30_000, retryDelay * 2)
  } finally {
    sending = false
    schedule()
  }
}

export function track<Name extends ClientEvent>(event: Name, properties: EventProperties<Name>) {
  const context = analyticsContext()
  if (!context) return
  if (queue.length >= 120) {
    bursts.clear()
    queue.shift()
  }
  const pending = {
    event, context, properties, schema_version: schema.version,
    time: Date.now(), event_sent_at: new Date().toISOString(), $insert_id: uuid(),
  }
  queue.push(pending)
  schedule()
  return pending.time
}

export function trackRepeatedClick(properties: EventProperties<'button_clicked'>) {
  if (!endpoint) return
  const key = [properties.button_name, properties.location_id, properties.page_name, properties.target_resource_id].join(':')
  const burst = bursts.get(key)
  if (burst && burst.offsets.length < 100) {
    const offset = Date.now() - burst.start
    // The reporting index assigns a whole record to its first click's UTC day.
    if (offset >= burst.offsets[burst.offsets.length - 1] && offset <= flushInterval && burst.start % utcDay + offset < utcDay) {
      burst.offsets.push(offset)
      return
    }
  }
  const offsets = [0]
  const start = track('button_clicked', {...properties, click_offsets_ms: offsets})
  if (start !== undefined) bursts.set(key, {start, offsets})
}

let beforeSend: (() => void) | undefined
export function onAnalyticsExit(save: () => void) {
  beforeSend = save
}

if (endpoint) {
  const sendRemaining = () => {
    beforeSend?.()
    bursts.clear()
    while (queue.length) {
      const batch = queue.slice(0, batchLimit)
      if (!navigator.sendBeacon?.(endpoint, JSON.stringify(batch))) {
        void flush()
        break
      }
      queue.splice(0, batch.length)
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') sendRemaining()
  })
  window.addEventListener('pagehide', sendRemaining)
}
