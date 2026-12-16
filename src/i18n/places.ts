import {formatNumber, language, onLocaleChange, placeTranslation, t, type Message} from '.'
import roadNames from './roads.json'

const roads:Readonly<Record<string,Readonly<Record<string,string>>>> = roadNames
const names = new Map<string,string>()
const lineFacilities:Readonly<Record<string,Message>> = {
  '승강장':'linePlatform','대합실':'lineConcourse','환승':'lineTransfer','환승통로':'transferPassage',
}
const exitFacilities:Readonly<Record<string,Message>> = {
  '정면':'exitFront','엘리베이터':'exitLift',
}
onLocaleChange(()=>names.clear())

function localize(source:string):string {
  const exact = placeTranslation(source)
  if (exact) return exact
  if (source.includes(' · ')) return source.split(' · ').map(localizePlace).join(' · ')
  const road = Object.hasOwn(roads,source) ? roads[source] : undefined
  if (road) return road[language()] ?? road.en ?? source
  if (source==='대합실') return t('concourse')
  if (source==='대합실 통로') return t('hallPassage')
  if (source==='계단') return t('stairs')
  if (source==='에스컬레이터') return t('escalator')
  if (source==='엘리베이터') return t('lift')

  const range = /^출구 (\d+)[–-](\d+)$/.exec(source)
  if (range) return t('exitRange',{from:formatNumber(Number(range[1])),to:formatNumber(Number(range[2]))})
  const exit = /^(?:(.+) )?(\d+)번 (?:출구|출입구)(?: (.+))?$/.exec(source)
  if (exit) {
    const [,station,n,detail] = exit
    const number = formatNumber(Number(n))
    if (detail==='앞거리') return t('exitStreet',{number})
    const text = station ? t('exit',{station:localizePlace(station),number}) : t('exitOnly',{number})
    if (!detail) return text
    const template = exitFacilities[detail]
    return template ? t(template,{exit:text}) : t('exitFacility',{exit:text,facility:localizePlace(detail)})
  }

  const station = /^(.+)역$/.exec(source)
  if (station) return t('station',{place:localizePlace(station[1])})
  const towards = /^(.+) 방면$/.exec(source)
  if (towards) return t('towards',{place:localizePlace(towards[1])})
  const line = /^(\d+)호선(?: (.+))?$/.exec(source)
  if (line) {
    const [,number,facility] = line
    const name = t('line',{number:formatNumber(Number(number))})
    const template = facility && lineFacilities[facility]
    return template ? t(template,{line:name}) : name
  }
  const floor = /^지하 (\d+)층(?: (.+))?$/.exec(source)
  if (floor) return 'B'+floor[1]+(floor[2] ? ' · '+localizePlace(floor[2]) : '')
  const passage = /^(B[1-5]|M1) (.+)$/.exec(source)
  if (passage) return passage[1]+' · '+localizePlace(passage[2])
  const roadDetail = /^(.+) (차로|북측)$/.exec(source)
  if (roadDetail) return localizePlace(roadDetail[1])+' · '+localizePlace(roadDetail[2])
  const address = /^(.+?) (\d+(?:-\d+)?|B2|B1|L2)$/.exec(source)
  if (address) return localizePlace(address[1])+' '+address[2]
  const bus = /^(\d+)번$/.exec(source)
  if (bus) return bus[1]
  const lift = /^(.+호기) 엘리베이터$/.exec(source)
  if (lift) return localizePlace(lift[1])
  return source
}

export function localizePlace(source:string) {
  if (language()==='ko' || !source) return source
  const cached = names.get(source)
  if (cached!==undefined) return cached
  const localized = localize(source)
  names.set(source,localized)
  return localized
}
