import { cornerTree } from './ku-anam130-layout'
import type { Building,Point } from './geo'
import type { ShopFront } from './naks-shop-layout'
import { row138Frame,row138Point } from './ku-anam138-layout'

// Same survey axis as 136. The break between the pavements is Jegi-ro.
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
const tables=(x:number)=>[1.14,3.61].map(v=>fixture(x,x+1.73,v,v+1.97))
export const anamSouth=[
  {name:'DS종합인테리어',left:67.94,right:73.79,door:69.28,base:22.99,obstacles:[
    fixture(70.76,73.47,1.21,2.19),fixture(71.07,73.44,3.36,4.39),fixture(68.17,73.49,6.3,7.19)]},
  {name:'DS건축',left:73.79,right:78.32,door:74.69,base:23.02,obstacles:[
    fixture(75.92,78.09,.58,1.24),fixture(76.04,78.04,2.6,4.17),fixture(74.12,78.09,6.3,7.21)]},
  {name:'아이비공인중개사',left:78.32,right:82.48,door:80.97,base:23.04,obstacles:[
    fixture(78.61,80.06,1.25,2.58),fixture(78.61,80.06,3.58,4.91),fixture(78.61,82.15,6.18,7.31)]},
  {name:'튄닥 VS 꾼닥',left:82.48,right:88.35,door:85.62,base:23.06,obstacles:[
    ...tables(82.99),...tables(86.39),fixture(82.79,88.06,6.41,7.45)]},
  {name:'카페 대즐링',left:92.48,right:97.94,door:94.28,base:23.04,obstacles:[
    ...tables(95.59),fixture(92.76,93.46,1.51,4.23),fixture(92.74,97.63,6.32,7.41)]},
]
function footprint(a:number,b:number){
  return [[...row138Point(a),...row138Point(b),...row138Point(b,8),...row138Point(a,8)]]
}
export const southBuildings=anamSouth.map<Building>(({left,right,name},i)=>
  [i<3?7.55:13.31,i<3?2:4,0,0,name,footprint(left,right)])
southBuildings.push([13.31,4,0,0,'안암로 132 계단실',footprint(88.35,92.48)])
export function oldSouthRoof([h,,,,name,[ring]]:Building){
  if(name || h!==10.2)return false
  const key=ring.join(',')
  return key==='-164,303.1,-173.6,298.3,-177.8,306.8,-168.2,311.6' ||
    key==='-181,325.5,-176.3,317.3,-182.5,313.7,-187.2,322'
}
export function southShop(name:string):ShopFront|undefined{
  const unit=anamSouth.find(s=>s.name===name)
  if(!unit)return
  const {left,right,base,door,obstacles}=unit
  return {...row138Frame,name,base,plan:{left:left+.11,right:right-.11,depth:7.81,
    doorLeft:door-.62,doorRight:door+.62,floor:0,soffit:2.36,obstacles}}
}
export const southY=(u:number,d:number)=>22.98+.005*Math.min(u-68,15)-.063*d
export function southPaving(x:number,z:number){
  if(x> -170 || x< -198 || z<295 || z>324)return
  const dx=x-row138Frame.x,dz=z-row138Frame.z
  const u=dx*row138Frame.ax+dz*row138Frame.az,d=dx*row138Frame.az-dz*row138Frame.ax
  if(u>=67.76 && u<=97.94 && d>=-5.78 && d<=0)return southY(u,d)
}
export const southPosts=[
  {u:78.62,d:-.29,r:.386},{u:92.99,d:-.32,r:.398},{u:97.54,d:-.28,r:.336},
  {u:77.85,d:-5.01,r:.115},{u:82.98,d:-4.96,r:.197},{u:83.58,d:-5.12,r:.077},
  {u:82.44,d:-4.75,r:.15},
  ...[83.12,83.55,83.98].map(u=>({u,d:-.39,r:.27})),
  ...[85.18,85.68,86.18].map(u=>({u,d:-4.63,r:.264})),
].map(p=>({...p,point:row138Point(p.u,p.d)}))

// Keep the rendered trees and their motion blockers in the same two tree pits.
export function southTree(point:Point):Point{
  const [kind,x,z]=point
  if(kind!==4)return point
  const site=x===-179.9 && z===299.8 ? row138Point(73.03,-4.86)
    : x===-191.3 && z===318.8 ? row138Point(94.96,-4.85) : undefined
  if(!site)return cornerTree(point)
  const aligned:Point=[...point]
  aligned[1]=site[0]
  aligned[2]=site[1]
  return aligned
}
