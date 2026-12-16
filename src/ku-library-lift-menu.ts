import './ku-library-lift-menu.css'

export function createLibraryLiftMenu(app:HTMLElement) {
  const dialog=document.createElement('dialog')
  dialog.className='library-lift-menu'
  dialog.id='library-lift-menu'
  dialog.setAttribute('aria-labelledby','library-lift-title')
  dialog.innerHTML=`
    <header>
      <h2 id="library-lift-title" data-i18n="lift">엘리베이터</h2>
      <form method="dialog"><button type="submit" aria-label="고려대 산책으로 돌아가기" data-i18n-aria="back">
        <svg class="hud-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button></form>
    </header>
    <div class="library-lift-floors">
      <button type="button" data-library-floor="4">4F</button>
      <button type="button" data-library-floor="3">3F</button>
      <button type="button" data-library-floor="2">2F</button>
      <button type="button" data-library-floor="1">1F</button>
    </div>`
  app.append(dialog)
  return {dialog,buttons:Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-library-floor]'))}
}
