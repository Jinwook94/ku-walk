import {stairAccess} from './chamsari-stair-layout'
import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const polarisRow={x:-536.69,z:457.776,ax:0,az:1,width:1}
export const point15=(u:number,d:number):[number,number]=>[polarisRow.x+d,polarisRow.z+u]
export const w=8.971,l=10.323,core=6.046,mid=(core+w)/2,up=(core+mid)/2,down=(mid+w)/2,door=3.694
export const y=25.372,basement=y-3.277,dining=y+3.673,studio=dining+3.422
export const start=1.774,steps=21,run=.25,end=start+run*steps,landing=end+.948
export function stair(d:number,flight:number){
 const t=Math.max(0,Math.min(steps,1+Math.floor((d-start)/run)))/steps
 return flight===0?y+(basement-y)*t:flight===1?y+(dining-y)*t:studio+(dining-studio)*t
}
export const shop15:ShopFront={...polarisRow,name:'고려대로24길 15 · 정암빌딩',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:door-.637,doorRight:door+.637,soffit:studio-y+2.73,floor:0,obstacles:[],
 basement:{bottom:basement-y,floorAt:(u,d)=>u>mid?stair(d,0)-y:0}}}
export const block15:Building=[15.683,5,0,0,shop15.name,[[...point15(0,0),...point15(w,0),...point15(w,l),...point15(0,l)]]]
export function old15([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-526.1&&r[1]===466.5&&r[4]===-536.2&&r[5]===458.1
}
export const cases=[[.54,4.663,.702,8.064],[5.459,4.677,.747,7.515],[2.267,3.932,1.295,3.852],[2.988,8.763,3.621,1.072]]
export const tables=[1.406,4.466].flatMap(u=>[3.136,5.682].map(d=>[u,d,1.643,2.044]))
export const counter=[[2.963,1.023,5.451,1.597],[2.99,9.586,5.696,1.174]]
export const photo=[[1.056,1.246,1.482,1.676],[4.413,3.475,.676,.656],[3.292,6.563,.702,.702],[4.482,8.337,.816,.781],[2.921,9.697,5.349,.672]]
export const dance=[[.71,5.816,.908,4.192],[3.116,9.625,5.68,.807],[5.449,2.462,.729,1.512]]
export const cars=[[-4.233,4.144],[-1.441,6.093]]
export const parked15=cars.map(([u,d],i)=>({x:polarisRow.x+d,z:polarisRow.z+u,angle:i?Math.PI/2:-Math.PI/2,
 model:i?'sportage' as const:'avante' as const,paint:i?'#ecece6':'#262534'}))
export const street=[...cars.map(([a,b])=>[a,b,1.969,4.813]),[-5.807,.176,.357,.398],[8.881,-.561,.534,.518]]
export const {outside:outside15,level:level15,allows:allows15}=stairAccess({row:polarisRow,w,l,core,mid,door,y,basement,dining,studio,start,end,landing,stair,cases,dance,photo,tables,counter,street})
