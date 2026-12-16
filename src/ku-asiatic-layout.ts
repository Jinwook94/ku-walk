import { bannerContact } from './ku-banner-contact.ts'
type Ground = (x:number,z:number)=>number

const origin = [-171.2,-124.5] as const
export const asiaticName = '아세아문제연구원'
export const asiaticFrontWidth = Math.hypot(3,3.5)
const tx=3/asiaticFrontWidth,tz=-3.5/asiaticFrontWidth
export const asiaticFloor = 41.55
export const asiaticDoor = {left:.35,right:3.19,center:1.48,half:.83,recess:1.26,depth:5.88}
export const asiaticBanner = {left:10.04,right:15.41,near:3.32,far:3.42}
export const asiaticMarker = {left:13.91,right:15.85,near:4.99,far:5.72}
export const asiaticPines = [[-.68,-5.62,1.85],[-.74,-3.93,2.12],[-.77,-2.26,2.40]] as const
export const asiaticLabels = [
  {text:'아세아문제연구원',caption:'ASIATIC RESEARCH INSTITUTE',background:'#dbd9d1',ink:'#692f39',width:3.78,height:.66},
  {text:'ASIATIC',caption:'RESEARCH INSTITUTE',background:'#cec7b2',ink:'#262821',width:.61,height:.39},
  {text:'조선·대만에서 본 일본제국의 통치와 해체',caption:'아세아문제연구원 학술회의',background:'#e6e1dd',ink:'#39312d',width:5.27,height:.71},
  {text:'제1차 한·중앙아시아 정상회의',caption:'개최 결과 평가 및 향후 이행 과제',background:'#b96d68',ink:'#f4ded3',width:5.27,height:.77},
  {text:bannerContact,artwork:'dakjang-contact',background:'#fffaf6',ink:'#782338',width:5.27,height:.71},
  {text:'아세아문제연구원',background:'transparent',ink:'#974b50',width:1.39,height:.26},
] as const

export function asiaticPoint(u:number,d:number):[number,number] {
  return [origin[0]+tx*u-tz*d,origin[1]+tz*u+tx*d]
}

function local(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [tx*dx+tz*dz,-tz*dx+tx*dz] as const
}

function view(u:number,d:number,a:number,b:number) {
  const [x,z]=asiaticPoint(u,d),[cx,cz]=asiaticPoint(a,b)
  return [x,z,Math.atan2(cx-x,cz-z)] as const
}

export const asiaticStreetView = view(4.75,18.50,6.22,.7)
export const asiaticDoorView = view(-.46,6.62,2.40,-.8)
export const asiaticRampView = view(14.52,3.95,4.11,3.87)
export const asiaticLobbyView = view(1.61,-4.85,1.49,1.0)

export const asiaticRamp = {left:4.48,right:13.75,near:3.15,far:4.61}
export const asiaticStairs = {left:.21,right:3.03,near:.82,far:2.43,steps:4}
const entry = {left:.10,right:4.54,near:-asiaticDoor.recess,far:.84}
const turn = {left:3.00,right:4.54,near:.80,far:4.61}
type Rect = {left:number;right:number;near:number;far:number}
export const asiaticRails = [
  [3.00,.83,3.00,4.62],
  [3.00,4.61,13.74,4.61],
  [4.52,3.14,13.75,3.14],
] as const

export function asiaticRampBottom(terrain:Ground) {
  return terrain(...asiaticPoint(asiaticRamp.right,asiaticRamp.far-.5))+.16
}
export function asiaticStairBottom(terrain:Ground) {
  return terrain(...asiaticPoint(1.41,asiaticStairs.far))+.16
}
const inside=(r:Rect,u:number,d:number,margin=0)=>u>=r.left-margin && u<=r.right+margin && d>=r.near-margin && d<=r.far+margin
const nearby=(x:number,z:number)=>x>-182 && x<-150 && z>-142 && z<-114

export function asiaticSupport(u:number,d:number,terrain:Ground) {
  if (inside(entry,u,d) || inside(turn,u,d)) return asiaticFloor
  if (inside(asiaticStairs,u,d)) {
    const {near,far,steps}=asiaticStairs
    const level=Math.min(steps,Math.floor((far-d)*steps/(far-near))+1)
    const bottom=asiaticStairBottom(terrain)
    return bottom+(asiaticFloor-bottom)*level/steps
  }
  if (inside(asiaticRamp,u,d)) {
    const bottom=asiaticRampBottom(terrain)
    return asiaticFloor+(bottom-asiaticFloor)*(u-asiaticRamp.left)/(asiaticRamp.right-asiaticRamp.left)
  }
  return undefined
}

export function asiaticHeight(x:number,z:number,previous:number,terrain:Ground) {
  if(!nearby(x,z)) return
  const [u,d]=local(x,z)
  const {left,right,depth,recess}=asiaticDoor
  const floor=d< -recess && d> -depth && u>left && u<right ? asiaticFloor : asiaticSupport(u,d,terrain)
  if(floor!==undefined && Math.abs(previous-floor)<.8) return floor
}

export function asiaticPortalAllows(x:number,z:number,y:number,radius:number,headroom:number) {
  if(!nearby(x,z) || Math.abs(y-asiaticFloor)>.24 || radius>.45 || headroom>2.28) return false
  const [u,d]=local(x,z),{left,right,recess,depth,center,half}=asiaticDoor
  if (d>radius+.30 || d< -depth+radius || u<left+radius || u>right-radius) return false
  return Math.abs(d+recess)>radius+.06 || Math.abs(u-center)<half-radius
}

export function asiaticFootOnly(x:number,z:number,y:number) {
  if(!nearby(x,z) || y>asiaticFloor+.36) return false
  const [u,d]=local(x,z)
  return inside(asiaticRamp,u,d,.04) || inside(asiaticStairs,u,d,.04) || inside(turn,u,d,.04) || inside(entry,u,d,.04)
}

export function asiaticFixturesBlock(x:number,z:number,y:number,radius:number,terrain:Ground) {
  if(!nearby(x,z)) return false
  const [u,d]=local(x,z)
  const ground=terrain(x,z)
  if ((inside(asiaticMarker,u,d,radius) || asiaticPines.some(([a,b])=>Math.hypot(u-a,d-b)<radius+.16)) && y<ground+1.12) return true
  if (Math.abs(d-asiaticBanner.near)<radius+.11 && y<ground+2.48 &&
      (Math.abs(u-asiaticBanner.left)<radius+.06 || Math.abs(u-asiaticBanner.right)<radius+.06)) return true
  return asiaticRails.some(([a,b,c,e])=>{
    const dx=c-a,dz=e-b
    const t=Math.max(0,Math.min(1,((u-a)*dx+(d-b)*dz)/(dx*dx+dz*dz)))
    const su=a+t*dx,sd=b+t*dz
    if (Math.hypot(su-u,sd-d)>radius+.054) return false
    const rail=asiaticSupport(su,sd,terrain) ?? asiaticSupport(su,sd+.015,terrain) ?? asiaticFloor
    return y>rail-.58 && y<rail+.87
  })
}
