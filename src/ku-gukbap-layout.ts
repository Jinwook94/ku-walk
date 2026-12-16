import { tacoFrame,tacoUnits } from './ku-goryeodae-100-layout'
import type { ShopFront } from './naks-shop-layout'

export const gukbapStair={base:tacoUnits[1].y,start:1.65,count:19,run:.25,split:13.8,rise:.18,left:12.87,right:15.34}
export const gukbapFloor=gukbapStair.base+gukbapStair.count*gukbapStair.rise
export const gukbapDoor:ShopFront={...tacoFrame,name:'미스터국밥 계단',base:gukbapStair.base,plan:{
  left:12.87,right:15.34,doorLeft:13.01,doorRight:15.2,depth:8.22,floor:0,soffit:13.23,obstacles:[],
}}
export const diningTables=[16.58,20.17].flatMap(u=>[1.51,3.88,6.25].map(d=>({u,d})))
export const diningFixtures=[
  ...diningTables.map(({u,d})=>({left:u-.73,right:u+.73,near:d-.91,far:d+.91})),
  {left:17.03,right:21.28,near:7.96,far:10.34},
]
function local(x:number,z:number){
  const {ax,az}=tacoFrame,a=x-tacoFrame.x,b=z-tacoFrame.z
  return [a*ax+b*az,a*az-b*ax]
}
const flight=gukbapStair.count*gukbapStair.rise
export const studioFloor=gukbapFloor+flight
export const weightsFloor=studioFloor+flight
export const stairEnd=gukbapStair.start+gukbapStair.count*gukbapStair.run
export const studioMachines=[{u:16.69,d:3.13},{u:16.69,d:5.52},{u:19.99,d:4.75}]
export const racks=[3.51,6.23]
export const belts=[16.14,17.32,18.5]
export const studioFixtures=[
  ...studioMachines.map(({u,d})=>({left:u-.83,right:u+.83,near:d-.88,far:d+.88})),
  {left:20.56,right:21.28,near:.27,far:3.51},
  {left:18.15,right:21.28,near:7.16,far:8.22},
]
export const weightsFixtures=[
  ...racks.map(d=>({left:18.96,right:21.28,near:d-1.15,far:d+1.15})),
  ...belts.map(u=>({left:u-.489,right:u+.489,near:.34,far:2.38})),
  {left:15.55,right:16.126,near:3.31,far:6.4},
]
export function gukbapHeight(x:number,z:number,previous:number){
  const s=gukbapStair,[u,d]=local(x,z)
  if(d<0 || d>8.22 || u<s.left || u>21.28)return
  if(u>s.right){
    if(previous>weightsFloor-.69)return weightsFloor
    if(previous>studioFloor-.69)return studioFloor
    if(previous>gukbapFloor-.69)return gukbapFloor
    return
  }
  // Flights one and three overlap in plan. Only the middle flight faces the street.
  if(u<s.split){
    if(previous>weightsFloor-.69 && d>=stairEnd)return weightsFloor
    if(previous<gukbapFloor-.69)return d<s.start?s.base:undefined
    return gukbapFloor+s.rise*Math.min(s.count,Math.max(0,Math.floor((stairEnd-d)/s.run)+1))
  }
  const base=previous>gukbapFloor+flight/2?studioFloor:s.base
  return base+s.rise*Math.min(s.count,Math.max(0,Math.floor((d-s.start)/s.run)+1))
}
export function gukbapPassage(x:number,z:number,y:number,r:number,headroom:number){
  const [u,d]=local(x,z),s=gukbapStair
  if(r>.35 || u-r<s.left || u+r>21.28 || d+r>8.22 || headroom>2.84)return false
  const third=Math.abs(y-studioFloor)<.25,fourth=Math.abs(y-weightsFloor)<.25
  if(u<=s.right){
    if(y<s.base+.25 && d-r<1.12 && (u-r<13.01 || u+r>15.2))return false
    if(y>s.base+.25 && d-r<.18)return false
    if(d+r>s.start && d-r<stairEnd){
      if(Math.abs(u-s.split)<r+.042)return false
      if(u<s.split && (y<gukbapFloor-.1 || fourth))return false
    }
  }
  if(u+r>s.right && u-r<15.55){
    if(third ? d+r>1.63 : d-r<stairEnd)return false
  }
  if(u<=s.right)return true
  if(d-r<.18 || (!third && !fourth && Math.abs(y-gukbapFloor)>.25))return false
  if(u-r<16.8 && ((third && Math.abs(d-1.665)<r+.025) || (fourth && Math.abs(d-stairEnd)<r+.025)))return false
  const fixtures=third?studioFixtures:fourth?weightsFixtures:diningFixtures
  return !fixtures.some(b=>u+r>b.left && u-r<b.right && d+r>b.near && d-r<b.far)
}
