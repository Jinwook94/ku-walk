import english from './locales/en.json'

export type Message = keyof typeof english.messages
type Catalog = {messages: Record<Message,string>; places: Record<string,string>}

const catalogImports = import.meta.glob<Catalog>(['./locales/*.json','!./locales/en.json'],{import:'default'})
const languages = new Set(['en',...Object.keys(catalogImports).map(path=>path.slice(10,-5))])
const subscribers = new Set<()=>void>()
const catalogs = new Map<string,Catalog>([['en',english]])
type Locale = { language:string; locale:string }
type CurrentLocale = Locale & { catalog:Catalog }
type LocaleState =
  | {kind:'ready'; current:CurrentLocale}
  | {kind:'loading'; current:CurrentLocale; target:Locale}
const englishLocale = {language:'en',locale:'en',catalog:english}
let state:LocaleState = {kind:'ready',current:englishLocale}
const numbers = new Map<string,Intl.NumberFormat>()

export function resolveLocale(preferences:readonly string[]) {
  for (const preference of preferences) {
    try {
      const locale = new Intl.Locale(preference)
      const {language,script} = locale.maximize()
      const resource = language==='zh' || language==='yue' ? (script==='Hant' ? 'zh-Hant' : 'zh-Hans') : language
      if (languages.has(resource)) return {language:resource, locale:locale.toString()}
    } catch {
      // Invalid preferences are ignored in favor of the next language.
    }
  }
  return {language:'en',locale:'en'}
}

export const language = () => state.current.language

export function localeSnapshot() {
  return { phase:state.kind, language:state.current.language,
    target:state.kind === 'loading' ? state.target.language : undefined }
}
export const direction = () => state.current.language==='ar' ? 'rtl' : 'ltr'

export function t(key:Message, values:Readonly<Record<string,string>> = {}) {
  return (state.current.catalog.messages[key] ?? english.messages[key]).replace(/\{(\w+)\}/g,(match,name:string) => {
    const value = values[name]
    if (value===undefined) return match
    return direction()==='rtl' ? '\u2068'+value+'\u2069' : value
  })
}

export function placeTranslation(source:string) {
  return Object.hasOwn(state.current.catalog.places,source) ? state.current.catalog.places[source] : undefined
}

function numberFormatter(style:'decimal'|'percent'|'unit',digits:number,unit?:string) {
  const key = [style,digits,unit].join(':')
  let formatter = numbers.get(key)
  if (!formatter) {
    formatter = new Intl.NumberFormat(state.current.locale,{style,unit,
      minimumFractionDigits:digits,maximumFractionDigits:digits})
    numbers.set(key,formatter)
  }
  return formatter
}

export const formatNumber = (value:number,digits=0) => numberFormatter('decimal',digits).format(value)
export const formatPercent = (value:number) => numberFormatter('percent',0).format(value)
export const formatUnit = (value:number,unit:string,digits=0) => numberFormatter('unit',digits,unit).format(value)
export const unitLabel = (unit:string) => numberFormatter('unit',0,unit).formatToParts(0)
  .find(part=>part.type==='unit')?.value ?? unit

export function onLocaleChange(subscriber:()=>void) {
  subscribers.add(subscriber)
}

async function loadLanguage() {
  const target = resolveLocale(navigator.languages?.length ? navigator.languages : [navigator.language])
  const request = {kind:'loading',current:state.current,target} as const
  state = request
  let next = target
  let resource = catalogs.get(target.language)
  if (!resource) {
    try {
      resource = await catalogImports[`./locales/${next.language}.json`]()
      catalogs.set(next.language,resource)
    } catch (error) {
      console.warn('Could not load translations',next.language,error)
      next = englishLocale
      resource = english
    }
  }
  if (state!==request) return
  state = {kind:'ready',current:{...next,catalog:resource}}
  numbers.clear()
  document.documentElement.lang = next.language
  document.documentElement.dir = direction()
  for (const subscriber of subscribers) subscriber()
}

export async function initializeLocale() {
  await loadLanguage()
  window.addEventListener('languagechange',()=>void loadLanguage())
}
