import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

const origin=[40.2,-415.17] as const
const ax=-.9604,az=.2786
export const yuseungNormal:[number,0,number]=[-az,0,ax]
export const yuseungWidth=18.8
export const yuseungDepth=15.18
export const yuseungHeight=16.9
export const yuseungName='유승빌딩'

export function yuseungPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const radius=2.10
export const yuseungCurve=Array.from({length:9},(_,i):[number,number]=>{
  const angle=i*Math.PI/16
  return [yuseungWidth-radius+Math.sin(angle)*radius,radius*(1-Math.cos(angle))]
})
export const yuseungOutline:readonly [number,number][]=[
  [.49,0],...yuseungCurve,[18.8,6.80],[16.65,6.80],[16.65,yuseungDepth],
  [0,yuseungDepth],[0,.54],
]
export const yuseungBuilding:Building=[
  yuseungHeight,5,0,4,yuseungName,[yuseungOutline.map(([u,d])=>yuseungPoint(u,d)).flat()],
]

export const hansauRoom={left:.69,right:9.08,depth:12.25,doorLeft:5.06,doorRight:6.71,soffit:2.86}
export const hansauTables=[1.58,4.48,7.49,10.05].flatMap((near,row)=>
  [1.16,7.23].map(left=>({left,right:left+1.29,near,far:near+(row===3?1.07:1.51)})))
export const hansauCounter={left:6.78,right:8.92,near:11.37,far:12.20}
export const hansauCooler={left:.74,right:1.46,near:10.69,far:12.21}
export function hansauFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...yuseungPoint(5.88,-.63))+.33
}

export function hansauFront(terrain:(x:number,z:number)=>number):ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:hansauFloor(terrain),name:'수한사우손두부',
    plan:{...hansauRoom,floor:0,landing:{depth:.43,tread:.28,riser:.108,steps:3},
      obstacles:[...hansauTables.map(box=>({...box,near:box.near-.44,far:box.far+.44})),hansauCounter,hansauCooler]},
  }
}

const heading=Math.atan2(az,-ax)
export const yuseungStreetView=[...yuseungPoint(22,-13.9),heading+.75] as const
export const yuseungJongamView=[60.2,-407.6,-1.53] as const
export const hansauDoorView=[...yuseungPoint(5.88,-3.25),heading] as const
export const hansauRoomView=[...yuseungPoint(5.88,1.37),heading-.19] as const
