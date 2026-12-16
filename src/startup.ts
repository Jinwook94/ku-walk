import {formatPercent,onLocaleChange,t} from './i18n'
import {track} from './features/analytics/client'

const screen=document.getElementById('startup')!
const app=document.getElementById('app')!
const destination=document.getElementById('startup-destination')!
const message=document.getElementById('startup-message')!
const percent=document.getElementById('startup-percent')!
const bar=document.getElementById('startup-progress')!
const retry=document.getElementById('startup-retry') as HTMLButtonElement

let active=true
let progress=0
let status=()=>t('startupStarting')
let interruption: (()=>string) | undefined
let place: (()=>string) | undefined
let retryAction: (()=>void) | undefined

function updateLabels() {
  if(!active) return
  message.textContent=(interruption??status)()
  percent.textContent=formatPercent(progress/100)
  if(place) destination.textContent=t('startupDestination',{place:place()})
}

function updateProgress() {
  bar.style.setProperty('--startup-progress',progress+'%')
  bar.setAttribute('aria-valuenow',String(progress))
}

function showTouchHints() {
  if (!navigator.maxTouchPoints && !matchMedia('(any-pointer: coarse)').matches) return

  // The old rotation-only tip is not an acknowledgement of both messages.
  const storageKey = 'ku-walk.touch-hints-v2-seen'
  try {
    if (sessionStorage.getItem(storageKey)) return
  } catch {}

  const hint = document.getElementById('landscape-hint')!
  const rotate = document.createElement('span')
  rotate.textContent = t('landscapeHint')
  const desktop = document.createElement('span')
  desktop.textContent = t('desktopHint')
  hint.replaceChildren(desktop, rotate)

  // Start after paint. A background tab or a stalled first frame must not
  // consume the reading time or suppress the next load.
  let remaining = 5000
  let lastFrame: number | undefined
  const resetFrame = () => { lastFrame = undefined }
  function countVisibleTime(now: number) {
    if (document.visibilityState === 'visible') {
      if (lastFrame !== undefined) remaining -= Math.min(now - lastFrame, 250)
      lastFrame = now
    } else resetFrame()
    if (remaining > 0) {
      requestAnimationFrame(countVisibleTime)
      return
    }
    document.removeEventListener('visibilitychange', resetFrame)
    hint.replaceChildren()
    try { sessionStorage.setItem(storageKey,'1') } catch {}
  }
  document.addEventListener('visibilitychange', resetFrame)
  requestAnimationFrame(countVisibleTime)
}

onLocaleChange(updateLabels)
retry.addEventListener('click',()=>{
  const action=retryAction
  if(!action) return
  progress=0
  updateProgress()
  action()
})

export const startup = {
  get active() { return active },
  setInterruption(text?:()=>string) {
    interruption=text
    updateLabels()
  },
  setDestination(label:()=>string) {
    place=label
    destination.hidden=false
    updateLabels()
  },
  advance(value:number,text:()=>string) {
    if(!active) return
    delete screen.dataset.failed
    retryAction=undefined
    retry.hidden=true
    progress=Math.max(progress,value)
    status=text
    updateLabels()
    updateProgress()
  },
  fail(text:()=>string,action:()=>void) {
    if(!active) return
    status=text
    retryAction=action
    screen.dataset.failed=''
    retry.hidden=false
    updateLabels()
    retry.focus()
  },
  finish() {
    if(!active) return
    track('game_ready', {page_name: 'game', duration_ms: Math.round(performance.now())})
    progress=100
    updateLabels()
    updateProgress()
    active=false
    screen.inert=true
    app.inert=false
    screen.dataset.leaving=''
    const revealGame = () => {
      screen.hidden = true
      showTouchHints()
    }
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) revealGame()
    else window.setTimeout(revealGame,480)
  },
}
