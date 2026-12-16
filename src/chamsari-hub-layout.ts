import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// North is 고려대로24가길. The east face returns south along 고려대로26길.
export const hubRow={x:-497.917,z:499.348,ax:-1,az:0,width:1}
export const point8=(u:number,d:number):[number,number]=>[hubRow.x-u,hubRow.z+d]
export const width=10.571,depth=14.226,core=7.136,split=8.854,up=7.995,down=9.712
export const estate=7.258,partition=5.659,officeDoor=13.054,grillDoor=5.354
export const base=25.079,lower=base-3.47,upper=base+3.639,start=1.656,run=.261,count=21,end=start+run*count
export function stair(d:number,descend:boolean){
  const steps=Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))
  return base+((descend?lower:upper)-base)*steps/count
}
export const shop8:ShopFront={...hubRow,name:'고려대로24가길 8 · The HUB·이룬삼겹·맥주창고·고대부동산',base,
  plan:{left:0,right:width,doorLeft:grillDoor-.62,doorRight:grillDoor+.62,depth,soffit:6.63,floor:0,obstacles:[],
    basement:{bottom:lower-base,floorAt:(u,d)=>u>split?stair(d,true)-base:0}}}
export const block8:Building=[13.394,4,0,0,shop8.name,[[[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point8(u,d))]]
export function old8([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-504.7&&r[1]===505.2&&r[4]===-499.9&&r[5]===499.9
}
export const truckU=2.817,truckD=-2.224,roadY=25.065
const [x,z]=point8(truckU,truckD)
export const truck8={x,z,angle:-Math.PI/2,model:'porter',paint:'#ece9e3'} as const
export const ads=[[6.538,-.78,1.041,.438],[-.307,-1.588,1.571,.441],[-1.176,-.258,.477,1.156]]
export const fixtures8=[...ads,[truckU,truckD,5.106,1.808],[10.342,-.414,.51,.834],[7.227,-.426,.299,.806],
  [-.411,.982,.698,.988],[-.398,1.992,.607,.672],[-.472,7.566,.412,.423],[-1.771,8.961,.493,.681],
  [-1.615,.658,.249,.249],[-.408,-.852,.662,.662]]
export const meat=[[1.672,1.661],[1.672,4.646],[4.021,4.646],[6.028,4.646]]
export const grillPrep=[[3.704,1.297,1.414,2.206],[3.681,6.722,6.525,.781]]
export const desks=[[.707,9.999,.883,3.799],[3.989,11.114,2.528,1.177],[4.798,8.824,1.199,2.393],[4.965,13.209,1.124,1.528]]
export const beer=[1.539,3.184,4.829,6.474].flatMap((d,i)=>i===3?[[1.478,d]]:[[1.478,d],[4.294,d]])
export const lounge=[1.568,4.716,7.897].flatMap(d=>[[1.539,d],[4.575,d]])
export const bar=[[3.407,11.799,6.248,1.186],[3.458,13.775,6.359,.615],[8.472,12.632,2.674,2.793]]
export const fridges=[[3.458,13.609,6.422,.914],[.642,10.483,.822,4.051],[8.739,11.99,3.28,3.853]]
function hit(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(u-a)<w/2+r&&Math.abs(d-b)<l/2+r)
}
export function outside8(x:number,z:number,r:number){
  const u=hubRow.x-x,d=z-hubRow.z
  return u> -2.1-r&&u<11+r&&d> -3.21-r&&d<9.5+r&&hit(fixtures8,u,d,r)
}
export function level8(x:number,z:number,previous:number){
  const u=hubRow.x-x,d=z-hubRow.z
  if(u>=-.849&&u<0&&Math.abs(d-officeDoor)<.843)return base-.176
  if(u<0||u>width||d<0||d>depth)return
  if(u>core&&d<end+.199){
    if(previous<lower+.39&&u<split)return lower
    return stair(d,u>split)
  }
  if(previous<lower+.431)return lower
  return previous>upper-.447?upper:base
}
export function allows8(x:number,z:number,y:number,r:number,h:number){
  const u=hubRow.x-x,d=z-hubRow.z,high=Math.abs(y-upper)<.285,low=Math.abs(y-lower)<.285
  if(h>2.235||u>width-.157-r||d>depth-.154-r)return false
  if(u<.171+r&&(low||high||Math.abs(d-officeDoor)+r>.607))return false
  if(u>core&&d<end+.256+r){
    if(low&&u<split-.091-r)return false
    if(high&&u>split+.091+r)return false
    return Math.abs(u-(u>split?down:up))+r<.637&&Math.abs(y-stair(d,u>split))<.321
  }
  if(Math.abs(u-core)<.088+r&&(d<end+.218+r||!high&&!low))return false
  if(d<.172+r&&(low||high||Math.abs(u-grillDoor)+r>.599))return false
  if(low||high){
    if(u>core&&d<end+.219+r)return false
    if(u>core&&d<end+1.08+r&&Math.abs(u-split)<.091+r)return false
    return !hit(high?fridges:bar,u,d,r)&&!(high?beer:lounge).some(([a,b])=>Math.abs(u-a)<1.041+r&&Math.abs(d-b)<(high?.759:1.033)+r)
  }
  if(Math.abs(y-base)>.31||Math.abs(d-estate)<.081+r)return false
  if(d>estate)return u<partition-.082-r&&!hit(desks,u,d,r)
  return !hit(grillPrep,u,d,r)&&!meat.some(([a,b])=>Math.abs(u-a)<.932+r&&Math.abs(d-b)<.983+r)
}
