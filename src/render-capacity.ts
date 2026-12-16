// Touch devices share a much tighter GPU budget. An absent deviceMemory is
// normal in Safari, so use core count and input capabilities there as well.
type Device=Pick<Navigator,'maxTouchPoints'|'hardwareConcurrency'> & {
  deviceMemory?:number
  connection?:{saveData?:boolean,effectiveType?:string,downlink?:number,rtt?:number}
}
export function canWarmSurroundings(device:Device=globalThis.navigator) {
  return device?.maxTouchPoints===0 && device.hardwareConcurrency>=6 && (device.deviceMemory??8)>=8
}

export function canPrefetchSurroundings(device:Device=globalThis.navigator) {
  return canWarmSurroundings(device) && !avoidSpeculation(device)
}

// A large touch viewport can expose both sides of a street in a single turn.
// Keep this tier separate from the desktop policy for the larger working set.
export function tabletView(device:Device=globalThis.navigator,display=globalThis.screen) {
  return !!display && device?.maxTouchPoints>0 && device.hardwareConcurrency>=4 &&
    (device.deviceMemory??4)>=4 && Math.min(display.width,display.height)>=600
}

export function canPrimeTablet(device:Device=globalThis.navigator,display=globalThis.screen) {
  return tabletView(device,display) && !avoidSpeculation(device)
}

// Only optional transfers are tuned. The street radius, visible textures,
// final roster and geometry stay identical on every connection.
export function preloadPlan(device:Device=globalThis.navigator,bytesPerMs?:number) {
  const link=device?.connection
  const cores=device?.hardwareConcurrency??4
  const memory=device?.deviceMemory??4
  const limited=cores<4 || memory<4 || avoidSpeculation(device) ||
    (bytesPerMs!==undefined ? bytesPerMs<900 : (link?.downlink??Infinity)<4 || (link?.rtt??0)>=400)
  if(limited)return {tier:'limited',people:1,lanes:1,forecast:2} as const
  // A cached response is not evidence of a fast network. Require a
  // measured transfer before increasing concurrency, especially on Safari.
  if(cores>=8 && memory>=8 && (bytesPerMs??0)>8000 && (link?.rtt??0)<150)
    return {tier:'fast',people:5,lanes:3,forecast:12} as const
  return {tier:'balanced',people:3,lanes:2,forecast:6} as const
}

// Chrome's estimated downlink can lag a network change. Keep the shared
// preview atlas on 4G so a low estimate doesn't force hundreds of repaints.
function avoidSpeculation(device:Device){
  const link=device?.connection
  return !!link?.saveData || !!(link?.effectiveType && link.effectiveType!=='4g')
}

export function surveyRate(url:string){
  const sample=performance.getEntriesByName(url,'resource').at(-1) as PerformanceResourceTiming|undefined
  if(!sample || !sample.transferSize || sample.encodedBodySize<65536)return
  const ms=sample.responseEnd-sample.responseStart
  if(ms>=5)return sample.encodedBodySize/ms
}
