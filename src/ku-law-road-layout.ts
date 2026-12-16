const origin = [-166.02,-109.29] as const
const heading = -48.45*Math.PI/180
const forwardX = Math.sin(heading), forwardZ = -Math.cos(heading)
const acrossX = -forwardZ, acrossZ = forwardX

export const lawStreet = {start:-32,end:25,edge:2.16,left:-4.92,right:5.30,roadHeight:.175,walkHeight:.299}
export const lawCrossing = {start:-3.35,firstLanding:-.56,secondLanding:4.02,end:5.91,height:.306}
export const lawRoadPaint = {edgeBreak:[-29.1,-11.7],stop:-6.02,arrow:[-10.05,-7.18],text:[-13.49,-10.84],diamond:[-19.09,-14.69]} as const
export const lawRoadLabel = {text:'일방통행',background:'transparent',ink:'#e8e4d9',width:3.32,height:2.55} as const
export const lawLibraryPines = [
  [-29.84,5.55,2.44],[-26.51,5.61,2.06],[-23.07,5.50,2.59],[-19.61,5.52,2.28],
  [-16.33,5.59,2.31],[-13.33,5.49,1.94],[-10.49,5.39,2.07],[-7.92,5.53,1.72],
] as const

export function lawStreetPoint(s:number,u:number):[number,number] {
  return [origin[0]+forwardX*s+acrossX*u,origin[1]+forwardZ*s+acrossZ*u]
}

export function lawStreetLocal(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*forwardX+dz*forwardZ,dx*acrossX+dz*acrossZ] as const
}

export function lawCrossingLift(s:number) {
  const {start,firstLanding,secondLanding,end,height}=lawCrossing
  const ramp=Math.max(0,Math.min(1,(s-start)/(firstLanding-start),(end-s)/(end-secondLanding)))
  return lawStreet.roadHeight+(height-lawStreet.roadHeight)*ramp
}

export function lawWalkLift(s:number,u:number) {
  const merge=u<0 && s>-29.8 && s<-12.5 ? Math.min(1,(s+29.8)/1.1,(-12.5-s)/1.1) : 0
  return lawStreet.walkHeight-(lawStreet.walkHeight-lawStreet.roadHeight)*merge
}

export function lawStreetEndBlend(s:number) {
  return Math.max(0,Math.min(1,(s-lawStreet.start)*.52,(lawStreet.end-s)*.52))
}

export function lawStreetLift(x:number,z:number) {
  if (x<-191 || x>-136 || z<-134 || z>-82) return
  const [s,u]=lawStreetLocal(x,z)
  if (s<lawStreet.start-.015 || s>lawStreet.end+.015 || u<lawStreet.left-.015 || u>lawStreet.right+.015) return
  const apron=lawStreetEndBlend(s)
  const height=Math.abs(u)<=lawStreet.edge+.025 ? lawCrossingLift(s) : lawWalkLift(s,u)
  return lawStreet.roadHeight+(height-lawStreet.roadHeight)*apron
}

function view(s:number,u:number,lookS:number,lookU:number) {
  const [x,z]=lawStreetPoint(s,u),[tx,tz]=lawStreetPoint(lookS,lookU)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const lawRoadView = view(-23.6,.0,1.0,0)
export const lawCrossingView = view(-8.4,.02,5.9,0)
export const lawReverseCrossingView = view(10.25,.02,-8.45,0)

export const lawStreetRibbonCut = {
  bounds: [-191,-134,-136,-82],
  planes: [
    [forwardX,forwardZ,origin[0]*forwardX+origin[1]*forwardZ+lawStreet.start],
    [-forwardX,-forwardZ,-origin[0]*forwardX-origin[1]*forwardZ-lawStreet.end],
    [acrossX,acrossZ,origin[0]*acrossX+origin[1]*acrossZ+lawStreet.left],
    [-acrossX,-acrossZ,-origin[0]*acrossX-origin[1]*acrossZ-lawStreet.right],
  ] as const,
}
