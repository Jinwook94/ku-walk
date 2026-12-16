import type { Building,Point } from './geo'
import type { ShopFront } from './naks-shop-layout'
import {row138Frame,row138Point} from './ku-anam138-layout'

// The low shop on the bend turns away from Anam-ro. Keep a passage behind
// its narrow end and the clinic rather than filling the whole corner.
const c=.72,s=Math.sqrt(1-c*c)
const [x,z]=row138Point(111.34,3.04)
export const bendFrame={x,z,width:1,ax:row138Frame.ax*c+row138Frame.az*s,az:row138Frame.az*c-row138Frame.ax*s}
export const bendPoint=(u:number,d=0)=>row138Point(111.34+c*u-s*d,3.04+s*u+c*d)
export function bendView(u:number,d:number,to=u){
  const [x,z]=bendPoint(u,d),[a,b]=bendPoint(to)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export const clinicDepth=2.76
const [fx,fz]=row138Point(0,clinicDepth)
const clinicFrame={...row138Frame,x:fx,z:fz}
const clinicPoint=(u:number,d=0)=>row138Point(u,clinicDepth+d)
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const printUnits=[
  {name:'신라기획',left:100.94,right:108.32,door:102.14,depth:8,base:23.01,turn:false,obstacles:[
    fixture(103.61,107.85,1.26,2.19),fixture(104.22,107.91,3.44,4.18),fixture(101.33,107.99,6.16,7.46)]},
  {name:'인쇄·도장',left:4.34,right:7.65,door:5.12,depth:4.35,base:22.82,turn:true,obstacles:[
    fixture(6.08,7.41,.68,1.73),fixture(4.62,7.4,2.96,4.03)]},
  {name:'제일전기',left:7.65,right:10.56,door:8.52,depth:4.35,base:22.66,turn:true,obstacles:[
    fixture(9.38,10.36,.17,1.63),fixture(7.96,10.3,3.03,4.06)]},
]
function shell(name:string,l:number,r:number,d:number,turn:boolean):Building{
  const p=turn?bendPoint:clinicPoint
  return [turn?4.21:11.15,turn?1:3,0,0,name,[[...p(l),...p(r),...p(r,d),...p(l,d)]]]
}
export const cornerBuildings=[
  shell('고려한의원·제자교회 계단',97.94,100.94,8,false),
  shell('모퉁이 셔터',0,1.85,2.26,true),shell('잉크충전 임대 점포',1.85,4.34,4.35,true),
  ...printUnits.map(t=>shell(t.name,t.left,t.right,t.depth,t.turn)),
]
export function cornerShop(name:string):ShopFront|undefined{
  const unit=printUnits.find(t=>t.name===name)
  if(!unit)return
  const {left,right,door,depth,turn,base,obstacles}=unit
  return {...(turn?bendFrame:clinicFrame),name,base,plan:{left:left+.09,right:right-.09,depth:depth-.15,
    doorLeft:door-.595,doorRight:door+.595,floor:0,soffit:2.34,obstacles}}
}
export const cornerPosts=[
  {point:row138Point(107.52,2.38),r:.444},
  {point:row138Point(111.85,.73),r:.204},
  ...[6.09,6.61,7.14].map(u=>({point:bendPoint(u,-.21),r:.184})),
  {point:bendPoint(10.23,-.46),r:.313},
]
export function cornerTree(p:Point):Point{
  if(p[0]!==4)return p
  const site=p[1]===-194.6 && p[2]===326.2 ? row138Point(103.83,-.53) :
    p[1]===-197.4 && p[2]===339.2 ? row138Point(114.65,2.99) : undefined
  if(!site)return p
  const copy:Point=[...p]
  copy[1]=site[0];copy[2]=site[1]
  return copy
}
export const bendEdge=[[97.94,-5.78],[99,-3.15],[100.3,-1.96],[105,-.85],[110,.7],
  [112.1,1.4],[114.8,2.41],[117.6,3.87],[119.5,5.52],[120.84,7.46]]
export function pavementEdge(u:number){
  for(let i=1;i<bendEdge.length;i++){
    const [x,y]=bendEdge[i]
    if(u<=x){
      const [a,b]=bendEdge[i-1]
      return b+(u-a)*(y-b)/(x-a)
    }
  }
  return 7.46
}
export const bendY=(u:number,d:number)=>23.055+.008*(u-97.94)-.063*d+.062*Math.min(1,(u-97.94)/2)
export function cornerPaving(x:number,z:number){
  if(x< -211 || x> -179 || z<317 || z>350)return
  const dx=x-row138Frame.x,dz=z-row138Frame.z,u=dx*row138Frame.ax+dz*row138Frame.az,d=dx*row138Frame.az-dz*row138Frame.ax
  if(u>=97.94 && u<=120.84 && d>=pavementEdge(u) && d<=Math.max(2.76,3.04+(u-111.34)*s/c))return bendY(u,d)
}
