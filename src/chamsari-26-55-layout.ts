import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// Goryeodae-ro 26-gil, separate from no. 55 on 24-gil (Lang Study).
const length=Math.hypot(3.4,11.3)
export const salmonRow={x:-489.1,z:643.6,ax:-3.4/length,az:11.3/length,width:1}
export function salmonPoint(u:number,d:number):[number,number]{
  return [salmonRow.x+salmonRow.ax*u+salmonRow.az*d,salmonRow.z+salmonRow.az*u-salmonRow.ax*d]
}
function local(x:number,z:number){
  const a=x-salmonRow.x,b=z-salmonRow.z
  return [a*salmonRow.ax+b*salmonRow.az,a*salmonRow.az-b*salmonRow.ax]
}
export const width=12.32,depth=93.72/width,core=2.83,divider=6.57
export const salmonFloor=(n:number)=>24.899+3.245*n
export const start=1.442,run=.249,count=19,end=start+run*count
export function step(n:number,d:number){
  const t=Math.min(count,Math.max(0,Math.floor((d-start)/run)+1))/count
  return salmonFloor(n+(n===0?t:1-t))
}
export const salmonShop:ShopFront={...salmonRow,name:'고려대로26길 55 · 연어집·황제곱창',base:salmonFloor(0),
  plan:{left:0,right:width,depth,doorLeft:.19,doorRight:2.642,soffit:9.735,floor:0,obstacles:[],
    basement:{bottom:-3.245,floorAt:(u,d)=>u<core/2?step(-1,d)-salmonFloor(0):0}}}
export const salmonBlock:Building=[10.063,3,0,0,salmonShop.name,[
  [...salmonPoint(0,0),...salmonPoint(width,0),...salmonPoint(width,depth),...salmonPoint(0,depth)]
]]
export function oldSalmon([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-485.7&&r[1]===657&&r[4]===-489.1
}
export const tables=[
  [4.13,6.751,9.181,11.318].flatMap(u=>[1.452,4.198].map(d=>[u,d])),
  [[5.514,1.598],[5.514,4.386],[8.05,2.033],[8.05,4.889],[11.174,2.036],[11.174,4.89]],
  [4.242,6.791,9.147,11.31].flatMap(u=>[1.412,4.297].map(d=>[u,d])),
]
export const boards=[[-.484,-.979,.672,.553],[2.922,-.611,.512,.453],[6.519,-.676,.526,.651]]
export const coolers=[4.73,6.079,7.146]
export const pots=[1.719,2.331,2.898,3.552,4.136,4.717]
export const streetFixtures=[...boards,...coolers.map(d=>[-.354,d,.709,.939]),
  ...pots.map(d=>[width+.31,d,.568,.537]),[-.394,.175,.721,.381]]
export function outsideSalmon(x:number,z:number,r:number){
  if(x< -495-r||x> -480+r||z<641-r||z>659+r)return false
  const [u,d]=local(x,z)
  return streetFixtures.some(([a,b,w,h])=>Math.abs(u-a)<w/2+r&&Math.abs(d-b)<h/2+r)
}
export function salmonLevel(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u<0||u>width||d< -1.112||d>depth)return
  if(d<0)return salmonFloor(0)-(d<-.69?.254:.125)
  if(u>core)return salmonFloor(Math.round((previous-salmonFloor(0))/3.245))
  if(d<start)return salmonFloor(previous>salmonFloor(1)?2:0)
  if(d>=end)return salmonFloor(previous<salmonFloor(0)?-1:1)
  if(u>core/2)return step(0,d)
  return previous>step(-1,d)+3.245?step(1,d):step(-1,d)
}
export function allowsSalmon(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z)
  if(u<.159+r||u>width-.159-r||d>depth-.155-r||y+h>salmonFloor(3)-.183)return false
  const on=(n:number)=>Math.abs(y-salmonFloor(n))<.226
  const landing=d>end+.121+r&&(on(1)||on(-1))||d<start-.119-r&&on(2)
  if(Math.abs(u-core)<.079+r&&!landing)return false
  if(u<core){
    if(d<.153+r&&!on(0))return false
    if(u>core/2&&((on(-1)&&d<end+.09+r)||(on(2)&&d>start-.122-r)))return false
    if(d>start-.137-r&&d<end+.129+r&&Math.abs(u-core/2)<.066+r)return false
    return Math.abs(salmonLevel(x,z,y)!-y)<.234
  }
  if(d<.16+r&&(!on(0)||Math.abs(u-(u<divider?3.792:9.617))+r>.71))return false
  if(on(2))return true
  if(on(0)&&Math.abs(u-divider)<.083+r)return false
  const n=Math.round((y-salmonFloor(0))/3.245)
  return !!tables[n+1]&&(d<6.438-r||n!==0&&u<4.76-r)&&
    !tables[n+1].some(([a,b])=>Math.abs(u-a)<.685+r&&Math.abs(d-b)<.875+r)
}
