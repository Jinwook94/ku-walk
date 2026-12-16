import { language, onLocaleChange } from './i18n'
import { bootLocalization } from './i18n/dom'
import { trackPage } from './features/analytics/page'

trackPage('data_sources')

onLocaleChange(()=>{
  const original = language()==='ko'
  document.querySelector<HTMLElement>('#localized-sources')!.hidden = original
  document.querySelector<HTMLDetailsElement>('#source-notes')!.open = original
})

void bootLocalization()
