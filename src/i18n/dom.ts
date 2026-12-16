import {formatNumber, formatUnit, initializeLocale, onLocaleChange, t, unitLabel, type Message} from '.'
import {localizePlace} from './places'

const translatedAttributes = {'data-i18n-aria':'aria-label','data-i18n-title':'title','data-i18n-content':'content'} as const

function formatText(key:Message) {
  if (key==='boostHelp') return t(key,{speed:formatUnit(180,'kilometer-per-hour')})
  return t(key)
}

export function setPlaceText(element:HTMLElement,source:string) {
  element.dataset.geoText = source
  element.textContent = localizePlace(source)
}

function localizeDocument() {
  for (const element of document.querySelectorAll<HTMLElement>('[data-i18n]')) {
    element.textContent = formatText(element.dataset.i18n as Message)
  }
  for (const element of document.querySelectorAll<HTMLElement>('[data-i18n-number]')) {
    element.textContent = formatNumber(Number(element.dataset.i18nNumber))
  }
  for (const element of document.querySelectorAll<HTMLElement>('[data-geo-text]')) {
    setPlaceText(element,element.dataset.geoText ?? '')
  }
  for (const [from,to] of Object.entries(translatedAttributes)) {
    for (const element of document.querySelectorAll(`[${from}]`)) {
      const label = t(element.getAttribute(from) as Message)
      const key = element.getAttribute('data-i18n-key')
      element.setAttribute(to,to==='title' && key ? t('shortcut',{label,key}) : label)
    }
  }
  const speedUnit = document.querySelector('.speed-line .unit')
  if (speedUnit) speedUnit.textContent = unitLabel('kilometer-per-hour')
}

export async function bootLocalization() {
  onLocaleChange(localizeDocument)
  await initializeLocale()
  document.documentElement.removeAttribute('data-i18n-pending')
}
