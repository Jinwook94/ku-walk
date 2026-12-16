import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const artbox:ShopFront={
  name:'아트박스 · 육쌈냉면 · OTSAL',x:-550.9,z:423.45,ax:0,az:-1,width:1,base:28.05,
  plan:{left:.18,right:3.15,doorLeft:1.16,doorRight:2.87,depth:3.77,soffit:2.54,floor:0,obstacles:[],
    adjacent:{left:3.4,right:16.31,doorLeft:9.06,doorRight:10.94,depth:11.54,soffit:2.61,floor:0,
      obstacles:[[3.62,8.12,.25,1.02],[4.01,8.15,2.38,3.48],[4.01,8.15,5.28,6.38],[4.01,8.15,8.22,9.32],
        [11.76,15.86,.32,1.02],[11.76,15.86,2.38,3.48],[11.76,15.86,5.28,6.38],[11.76,15.86,8.22,9.32],
        [3.63,16.1,10.84,11.41]].map(([left,right,near,far])=>({left,right,near,far}))}},
}
export const artPoint=(u:number,d:number):[number,number]=>[artbox.x-d,artbox.z-u]
export const artBlock:Building=[15.84,4,0,0,artbox.name,
  [[...artPoint(0,0),...artPoint(16.5,0),...artPoint(16.5,11.7),...artPoint(0,11.7)]]]
export function oldArtbox([,,,,name,[r]]:Building){
  return !name && r.length===8 && r[0]===-552.4 && r[1]===411.2
}
