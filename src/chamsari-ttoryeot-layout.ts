import {stairAccess} from './chamsari-stair-layout'
import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const ttoryeotRow={x:-537.17,z:441.71,ax:0,az:1,width:1}
export const point11=(u:number,d:number):[number,number]=>[ttoryeotRow.x+d,ttoryeotRow.z+u]
export const w=9.927,l=10,core=6.823,mid=(core+w)/2,up=(core+mid)/2,down=(mid+w)/2,door=3.468
export const y=25.93,basement=y-3.277,dining=y+3.673,studio=dining+3.422
export const start=1.774,steps=21,run=.25,end=start+run*steps,landing=end+.948
export function stair(d:number,flight:number){
 const t=Math.max(0,Math.min(steps,1+Math.floor((d-start)/run)))/steps
 return flight===0?y+(basement-y)*t:flight===1?y+(dining-y)*t:studio+(dining-studio)*t
}
export const shop11:ShopFront={...ttoryeotRow,name:'고려대로24길 11 · 또렷안경원',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:door-.637,doorRight:door+.637,soffit:studio-y+2.73,floor:0,obstacles:[],
 basement:{bottom:basement-y,floorAt:(u,d)=>u>mid?stair(d,0)-y:0}}}
export const block11:Building=[13.38,4,0,0,shop11.name,[[...point11(0,0),...point11(w,0),...point11(w,l),...point11(0,l)]]]
export function old11([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-528&&r[1]===443.2&&r[4]===-536.6&&r[5]===451.5
}
export const cases=[[.54,4.663,.702,8.064],[6.244,4.677,.747,7.515],[1.965,4.311,1.312,4.482],[4.801,4.311,1.312,4.482],[3.393,8.758,4.516,.922]]
export const tables=[1.199,5.657].flatMap(u=>[2.011,4.131,6.251].map(d=>[u,d,1.914,1.411]))
export const counter=[[3.244,9.173,5.728,1.093]]
export const photo=[[1.086,4.874,1.75,4.537],[5.804,4.874,1.75,4.537],[3.311,8.934,6.221,1.57]]
export const dance=[1.391,5.341].flatMap(u=>[1.349,3.819,6.289].map(d=>[u,d,1.804,2.183]))
export const parked11=[{x:ttoryeotRow.x+3.371,z:ttoryeotRow.z-1.698,angle:-Math.PI/2,model:'avante' as const,paint:'#777d86'}]
export const street=[[-1.698,3.371,1.969,4.813],[-4.011,.176,.335,.398],[6.713,-.39,.535,.599],[9.68,-.354,.52,.524],[1.438,-2.615,.317,.317],[2.138,-2.615,.211,.698]]
export const {outside:outside11,level:level11,allows:allows11}=stairAccess({row:ttoryeotRow,w,l,core,mid,door,y,basement,dining,studio,start,end,landing,stair,cases,dance,photo,tables,counter,street})
