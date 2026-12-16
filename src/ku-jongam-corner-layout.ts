import type { ShopFront, ShopPlan } from './naks-shop-layout'

type Fixture = {left:number,right:number,near:number,far:number}
type BuildingBounds = readonly [number,number,number,number]

const ruruTables = [
  {u:1.24,d:1.46},{u:1.24,d:3.29},{u:1.24,d:5.12},{u:1.24,d:6.95},
  {u:5.36,d:2.34},{u:5.36,d:4.2},{u:5.36,d:6.20},
]
const gsAisles = [
  {left:1.63,right:2.39,near:2.04,far:6.87},
  {left:3.55,right:4.35,near:2.04,far:6.87},
]
export const ruruFixtures = {
  tables:ruruTables,
  kitchen:{left:.46,right:6.38,near:8.87,far:10.85},
  welcome:{left:5.90,right:6.38,near:.55,far:1.72},
}
export const stationGsFixtures = {
  aisles:gsAisles,
  refrigerators:{left:.39,right:1.20,near:1.23,far:8.84},
  drinks:{left:1.22,right:7.27,near:8.03,far:8.89},
  checkout:{left:6.61,right:7.48,near:.79,far:3.46},
}

function storeInfo(name:string,bounds:BuildingBounds,x:number,z:number,width:number,base:number,
  door:number,plan:ShopPlan) {
  const length=Math.hypot(.1,width), ax=-.1/length, az=width/length
  return {bounds,length,door,front:{name,x,z,ax,az,width:1,base,plan} satisfies ShopFront}
}

const ruruDoor=3.78, gsDoor=5.73
export const jongamRuru = storeInfo('종암로 2-1',[91.6,-104.6,109.2,-93.1],91.7,-104.6,9.8,22.59,ruruDoor,{
  left:.42,right:6.43,depth:10.92,floor:0,soffit:2.76,
  doorLeft:ruruDoor-.66,doorRight:ruruDoor+.66,landing:{depth:.65,rise:.235,run:1.03},
  obstacles:[ruruFixtures.kitchen,ruruFixtures.welcome,...ruruTables.map(({u,d}):Fixture=>({
    left:u-.67,right:u+.67,near:d-.60,far:d+.60,
  }))],
})
export const jongamGs = storeInfo('종암로 2',[91.5,-91.9,109.5,-82.6],91.6,-91.9,8.3,22.54,gsDoor,{
  left:.32,right:7.66,depth:8.95,floor:0,soffit:2.75,
  doorLeft:gsDoor-.72,doorRight:gsDoor+.72,landing:{depth:.42,rise:.19,run:.86},
  obstacles:[...gsAisles,stationGsFixtures.refrigerators,stationGsFixtures.drinks,stationGsFixtures.checkout],
})

export function jongamCornerStore(bounds:BuildingBounds) {
  return [jongamGs,jongamRuru].find(store=>store.bounds.every((side,i)=>Math.abs(side-bounds[i])<.095))
}

export function jongamCornerPoint(store:typeof jongamGs,u:number,d:number):[number,number] {
  const {x,z,ax,az}=store.front
  return [x+ax*u+az*d,z+az*u-ax*d]
}

export const jongamCornerView = [74.0,-98.8,1.24] as const
export const ruruDoorView = [...jongamCornerPoint(jongamRuru,ruruDoor,-3.45),1.5606] as const
export const stationGsDoorView = [...jongamCornerPoint(jongamGs,gsDoor,-3.4),1.5587] as const

export const jongamCornerLabels = [
  {text:'GS25',caption:'Lifestyle Platform',background:'#273f4b',ink:'#d6edf1',width:3.48,height:.45},
  {text:'ATM',background:'#317fa3',ink:'#f2f5ea',width:.49,height:.22},
  {text:'로뎀',caption:'RODEM BUILDING',background:'transparent',ink:'#8b8575',width:2.46,height:.42},
  {text:'루루반점',background:'#a64c45',ink:'#fbdfbd',width:1.63,height:.42},
  {text:'루루반점',caption:'짜장 · 짬뽕 · 탕수육',background:'#34322c',ink:'#f2dcc1',width:.68,height:.94},
  {text:'종암로 2-1',background:'#30465d',ink:'#ebf0ef',width:.49,height:.30},
] as const

export function jongamCornerFixtureBlocks(x:number,z:number,radius:number) {
  if(x<88.9-radius || x>92.2 || z< -105.2 || z> -82.9) return false
  for(const store of [jongamRuru,jongamGs]) {
    const {front}=store
    const dx=x-front.x,dz=z-front.z
    const u=dx*front.ax+dz*front.az,d=dx*front.az-dz*front.ax
    if(store===jongamGs && u>.67-radius && u<1.44+radius && d> -1.61-radius && d< -1.05+radius) return true
    if(store===jongamRuru && d> -1.27-radius && d< -1.18+radius &&
       u>.27-radius && u<6.55+radius &&
       (u<front.plan.doorLeft-.12+radius || u>front.plan.doorRight+.12-radius)) return true
  }
  return false
}
