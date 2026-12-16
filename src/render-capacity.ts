// Touch devices share a much tighter GPU budget. An absent deviceMemory is
// normal in Safari, so use core count and input capabilities there as well.
type Device=Pick<Navigator,'maxTouchPoints'|'hardwareConcurrency'> & {
  deviceMemory?:number
  connection?:{saveData?:boolean,effectiveType?:string}
}
export function canWarmSurroundings(device:Device=globalThis.navigator) {
  return device?.maxTouchPoints===0 && device.hardwareConcurrency>=6 && (device.deviceMemory??8)>=8
}

export function canPrefetchSurroundings(device:Device=globalThis.navigator) {
  if(!canWarmSurroundings(device))return false
  const {connection}=device
  return !connection?.saveData && (!connection?.effectiveType || connection.effectiveType==='4g')
}

// A large touch viewport can expose both sides of a street in a single turn.
// Keep this tier separate from the desktop policy for the larger working set.
export function tabletView(device:Device=globalThis.navigator,display=globalThis.screen) {
  return !!display && device?.maxTouchPoints>0 && device.hardwareConcurrency>=4 &&
    (device.deviceMemory??4)>=4 && Math.min(display.width,display.height)>=600
}

export function canPrimeTablet(device:Device=globalThis.navigator,display=globalThis.screen) {
  const link=device?.connection
  return tabletView(device,display) && !link?.saveData && (!link?.effectiveType || link.effectiveType==='4g')
}
