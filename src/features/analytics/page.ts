import { track } from './client'

type Page = 'game' | 'data_sources' | 'daejabo_list' | 'daejabo_detail'

const pages = {
  game: {page_name: 'game', name_kor: '고려대 산책', route_name: '/'},
  data_sources: {page_name: 'data_sources', name_kor: '지도 출처', route_name: '/data-sources.html'},
  daejabo_list: {page_name: 'daejabo_list', name_kor: '대자보 목록', route_name: '/'},
  daejabo_detail: {page_name: 'daejabo_detail', name_kor: '대자보 상세', route_name: '/'},
} satisfies Record<Page, {page_name: string; name_kor: string; route_name: string}>

let page: Page

export function pageProperties(current: Page) {
  const descriptor = pages[current]
  return {...descriptor, url: new URL(descriptor.route_name, location.origin).href}
}

export function trackButton(element: HTMLElement) {
  const name = element.dataset.analyticsButton
  if (!page || !name || element.matches(':disabled,[aria-disabled="true"]')) return
  track('button_clicked', {
    ...pageProperties(page),
    button_name: name,
    name_kor: element.dataset.analyticsLabel ?? element.dataset.geoText ?? name,
    section_name: element.dataset.analyticsSection,
    target_resource_type: element.dataset.scene ? 'location' : undefined,
    target_resource_id: element.dataset.scene,
  })
}

export function trackPage(current: Page) {
  page = current
  const recordPage = () => {
    let referrer: string | undefined
    if (document.referrer) {
      const url = new URL(document.referrer)
      if (url.origin === location.origin) {
        referrer = Object.values(pages).find(item => item.route_name === url.pathname)?.page_name
      }
    }
    track('page_viewed', {...pageProperties(current), referrer_page_name: referrer})
  }
  if (document.visibilityState !== 'visible') {
    function onVisible() {
      if (document.visibilityState !== 'visible') return
      document.removeEventListener('visibilitychange', onVisible)
      recordPage()
    }
    document.addEventListener('visibilitychange', onVisible)
  } else recordPage()
  window.addEventListener('pageshow', event => { if (event.persisted) recordPage() })

  document.addEventListener('click', event => {
    const button = event.target instanceof Element
      ? event.target.closest<HTMLElement>('[data-analytics-button]')
      : null
    if (button && !button.matches('[data-pedal],#chat-send')) trackButton(button)
  }, {capture: true})
}
