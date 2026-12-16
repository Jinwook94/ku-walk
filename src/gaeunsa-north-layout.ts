import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {frontage} from './gaeunsa-stop-layout'

// Surveyed frontages are registered to the two mapped intersections. The
// panorama GPS at GS25 is further south than the in-game temple crossing.
function unit(name:string,x:number,z:number,side:number,slope:number,w:number,d:number,
  base:number,floors:number,paint:string,door?:number,parking=0){
  const frame=frontage(x,z,side,slope)
  const p=frame.point
  const building:Building=[floors*2.94+.74,floors,0,0,name,[[...p(0),...p(w),...p(w,d),...p(0,d)]]]
  const shop:ShopFront|undefined=door===undefined?undefined:{...frame,name,base,plan:{
    left:parking+.16,right:w-.16,depth:d-.22,doorLeft:door-.67,doorRight:door+.67,floor:0,soffit:2.76,
    obstacles:[{left:parking+.18,right:parking+1.02,near:1.7,far:d-.3},{left:w-1.23,right:w-.17,near:1.6,far:d-.3},
      {left:parking+1,right:w-1,near:d-1.55,far:d-.24}],
  }}
  return {name,frame,w,d,base,floors,paint,building,shop}
}
export const hair=unit("I’HAIR",-551.3,124.7,1,.034,10.83,11.8,30.18,4,'#c69369',7.7)
export const meal=unit('밀플랜비고려대점',-551.92,108.46,1,.045,11.47,12,31.06,5,'#864d39',3.15)
export const church=unit('로뎀나무교회',-566.2,120,-1,.042,12.18,12.1,31.16,5,'#b6aaa0')
export const reason=unit('REASON STORE',-561.92,33,1,.198,16.45,12,35.21,5,'#c6c2b9',11.85,7.14)
export const mart=unit('승가마트',-551.3,68.3,1,.98,8.1,7.4,34.91,3,'#80443a',3.25)
export const northUnits=[
  hair,meal,church,reason,mart,
  unit('개운사길 서측 석재동',-565.2,138.53,-1,.035,16.33,12,30.11,6,'#dbd4c5'),
  unit('개운사길 서측 유리동',-567.26,104.8,-1,.041,13.1,12,32.44,5,'#984e3c'),
  unit('개운사길 동측 벽돌동',-553.4,96.55,1,.055,10.36,9.7,32.29,4,'#774e43'),
  unit('사찰 맞은편 벽돌동',-557.63,51.65,1,.199,8.95,9,35.15,2,'#a35943'),
  unit('개운사길 청색 공사망',-564.3,20.92,1,.195,10.34,10,35.2,4,'#3455af'),
  unit('개운사길 북측 주택',-563.7,6.65,1,-.16,11.31,9.2,35.03,5,'#946050'),
  unit('승가원 남측 주택',-554.95,-16.94,1,-.45,8.4,10.1,35.26,4,'#9b7066'),
  unit('기숙사 언덕 서측 주택',-569.17,-14.5,-1,-.45,14.7,9.85,35.57,4,'#d0c9bb'),
]
export type NorthUnit=typeof hair

// Exact unnamed source rings only. One small shed occupied the east sidewalk.
const oldCorners=[[-553.8,144.5],[-578.5,100.4],[-573.5,125.4],[-573.7,118.5],[-534.1,118.1]]
export function oldNorthRoof([,,,,name,[ring]]:Building){
  return !name&&oldCorners.some(([x,z])=>ring[0]===x&&ring[1]===z)
}
export function northApron(x:number,z:number){
  if(x< -585||x> -532||z<26||z>142)return
  for(const {frame:f,w,shop,base} of northUnits){
    if(!shop)continue
    const u=(x-f.x)*f.ax+(z-f.z)*f.az,d=(x-f.x)*f.az-(z-f.z)*f.ax
    if(u>=0&&u<=w&&d>=-1.21&&d<=0)return base
  }
}
