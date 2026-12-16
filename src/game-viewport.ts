export function bindGameViewport(container: HTMLElement) {
  const viewport = window.visualViewport
  if (!viewport) return

  const chatInput = document.querySelector<HTMLTextAreaElement>('#chat-input')
  let keyboardVisible = false
  let blurTimer = 0
  let frame: 'idle' | 'queued' = 'idle'
  let rotation: {kind:'stable'} | {kind:'settling'; timer:number} = {kind:'stable'}
  let applied: {width:number;height:number} | undefined

  const sync = () => {
    frame = 'idle'
    // Keep the layout stable while the browser magnifies the page.
    if (Math.abs(viewport.scale - 1) > .01) return

    const width = Math.round(viewport.width)
    const visibleHeight = Math.round(viewport.height)
    if (width <= 0 || visibleHeight <= 0) return

    // A touch keyboard reduces the visible area without changing the world
    // camera's layout. Use the last unobstructed height at the current width.
    const focused = chatInput !== null && document.activeElement === chatInput
    const previousHeight = applied?.width === width ? applied.height : undefined
    const fullHeight = previousHeight ?? window.innerHeight
    keyboardVisible = navigator.maxTouchPoints > 0 && (focused || keyboardVisible) &&
      fullHeight - visibleHeight > (previousHeight === undefined ? 70 : 0)

    const height = keyboardVisible ? fullHeight : visibleHeight
    if (keyboardVisible) {
      const top = Math.max(0,Math.round(viewport.offsetTop))
      // iOS can pan the visual viewport to bring the focused field into view.
      container.style.setProperty('--game-viewport-top', `${top}px`)
      container.style.setProperty('--chat-viewport-bottom', `${visibleHeight}px`)
    } else {
      container.style.removeProperty('--game-viewport-top')
      container.style.removeProperty('--chat-viewport-bottom')
    }
    if (applied?.width === width && applied.height === height) return

    applied = {width,height}
    container.style.setProperty('--game-width', `${width}px`)
    container.style.setProperty('--game-height', `${height}px`)
  }

  function scheduleSync() {
    if (frame === 'queued') return
    frame = 'queued'
    requestAnimationFrame(sync)
  }

  function onRotation() {
    scheduleSync()
    // The browser can publish its final viewport after the rotation event.
    if (rotation.kind === 'settling') window.clearTimeout(rotation.timer)
    rotation = {kind:'settling',timer:window.setTimeout(()=>{
      rotation = {kind:'stable'}
      scheduleSync()
    },320)}
  }

  chatInput?.addEventListener('focus', () => {
    window.clearTimeout(blurTimer)
    scheduleSync()
  })
  chatInput?.addEventListener('blur', () => {
    // Keep the game steady until the keyboard's dismissal animation ends.
    window.clearTimeout(blurTimer)
    blurTimer = window.setTimeout(() => {
      keyboardVisible = false
      scheduleSync()
    }, 450)
  })
  viewport.addEventListener('resize', scheduleSync)
  viewport.addEventListener('scroll', scheduleSync)
  window.addEventListener('resize', scheduleSync)
  window.addEventListener('pageshow', scheduleSync)
  if (screen.orientation) screen.orientation.addEventListener('change', onRotation)
  else window.addEventListener('orientationchange', onRotation)
  sync()
}
