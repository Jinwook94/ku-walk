import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// West wall runs south (+u), depth is east. The two entrances face
// different streets and have independent thresholds on the sloping site.
export const cornerFrame={x:-540.65,z:411.65,ax:0,az:1,width:1}
export const cornerPoint=(u:number,d:number):[number,number]=>[cornerFrame.x+d,cornerFrame.z+u]
export const seven:ShopFront={
  x:cornerFrame.x+11,z:cornerFrame.z,ax:-1,az:0,width:1,
  name:'세븐일레븐 · 춘리마라탕',base:26.48,
  plan:{left:.14,right:10.86,doorLeft:8.52,doorRight:10.44,soffit:2.64,depth:6.62,floor:0,
    obstacles:[[.21,.88,1,6.35],[1.48,4.02,.35,1.24],[2,7.77,2.35,3.08],[2,7.77,4.43,5.16],
      [1.14,10.68,5.96,6.51],[10.02,10.79,1.89,5.5]].map(([left,right,near,far])=>({left,right,near,far}))},
}
export const steps=18,run=.286,rise=.17,landing=.72
export const basementLevel=(depth:number)=>-rise*Math.min(steps,Math.max(0,Math.floor((depth-landing)/run)+1))
export const pub:ShopFront={
  ...cornerFrame,name:'별난주점 고대점',base:26.21,
  plan:{left:6.86,right:9.86,doorLeft:7.12,doorRight:9.6,soffit:2.52,depth:10.84,floor:0,
    basement:{bottom:-steps*rise,floorAt:(_,depth)=>basementLevel(depth)},
    obstacles:[{left:7,right:7.81,near:6.44,far:10.75},{left:9.04,right:9.74,near:6.44,far:10.75}]},
}
function block(shop:ShopFront,a:number,b:number):Building{
  return [12.72,4,0,0,shop.name,[[...cornerPoint(a,0),...cornerPoint(b,0),...cornerPoint(b,11),...cornerPoint(a,11)]]]
}
export const cornerBlocks=[block(seven,0,6.72),block(pub,6.72,10)]
export function oldCorner([,,,,name,[ring]]:Building){
  return !name && ring.length===8 && ring[0]===-528.6 && ring[1]===420.6
}
