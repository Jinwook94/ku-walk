import type {Building,Point} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {stairAccess} from './chamsari-stair-layout'

export const baguetteRow={x:-537.24,z:430.18,ax:0,az:1,width:1}
export const point9=(u:number,d:number):[number,number]=>[baguetteRow.x+d,baguetteRow.z+u]
export const w=7.319,l=9.446,core=4.815,mid=(core+w)/2,up=(core+mid)/2,down=(mid+w)/2,door=1.225
export const y=26.181,basement=y-3.277,dining=y+3.673,studio=dining+3.422
export const start=1.774,steps=21,run=.25,end=start+run*steps,landing=end+.948
export function stair(d:number,flight:number){
 const t=Math.max(0,Math.min(steps,1+Math.floor((d-start)/run)))/steps
 return flight===0?y+(basement-y)*t:flight===1?y+(dining-y)*t:studio+(dining-studio)*t
}
export const shop9:ShopFront={...baguetteRow,name:'고려대로24길 9 · JS 꼬마빌딩',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:door-.637,doorRight:door+.637,soffit:studio-y+2.73,floor:0,obstacles:[],
 basement:{bottom:basement-y,floorAt:(u,d)=>u>mid?stair(d,0)-y:0}}}
export const block9:Building=[16.972,5,0,0,shop9.name,[[...point9(0,0),...point9(w,0),...point9(w,l),...point9(0,l)]]]
export function old9([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-527.7&&r[1]===437.1&&r[4]===-537.2&&r[5]===430.8
}
export const cases=[[.44,4.15,.552,4.978],[2.381,4.021,1.062,4.322],[4.339,3.843,.61,6.148],[2.398,8.016,4.394,.821]]
export const tables=[.993,3.822].flatMap(u=>[1.404,3.623,5.842].map(d=>[u,d,1.448,1.976]))
export const counter=[[2.312,8.886,4.273,.754]]
export const photo:number[][]=[]
export const dance=[[.827,4.585,1.254,7.424],...[1.674,3.929,6.184].map(d=>[3.683,d,1.661,2.007])]
export const pit9=[1.886,-3.776] as const
export function tree9(p:Point):Point{
 if(p[0]!==4||p[1]!==-541.3||p[2]!==436.5)return p
 const tree:Point=[...p]
 ;[tree[1],tree[2]]=point9(...pit9)
 return tree
}
export const street=[[...pit9,.412,.412],[-2.594,4.316,5.188,8.383],[-7.654,4.012,1.723,2.028],[-5.629,5.112,.689,.636],[-7.942,.578,.937,.672],[-5.367,-.285,.273,.273],
 [-.937,-.461,1.647,.886],[4.493,-.223,.55,.387],[4.995,-.59,.326,.892],[7.267,-.408,.492,.553],[4.151,-2.449,.596,.467]]
export const {outside:outside9,level:level9,allows:allows9}=stairAccess({row:baguetteRow,w,l,core,mid,door,y,basement,dining,studio,start,end,landing,stair,cases,dance,photo,tables,counter,street})
