// Manual flight uses the camera's height above the terrain. Authored aerial
// views have their own camera boom and are independent of this transition.
export const takeoffHeight=35
export const flightCeiling=520

export function takeoffTarget(ground:number,current:number){
  return Math.min(flightCeiling,Math.max(ground+takeoffHeight,current))
}

export function flightProgress(seconds:number,duration:number){
  const t=Math.max(0,Math.min(1,seconds/duration))
  return t*t*(3-2*t)
}

export function flightDuration(distance:number){
  return Math.min(2.6,Math.max(.45,1.8*Math.sqrt(distance/(takeoffHeight-1.72))))
}
