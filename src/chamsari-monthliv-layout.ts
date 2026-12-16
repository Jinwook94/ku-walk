import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const monthlyFrame={x:-542.94,z:672.94,ax:0,az:-1,width:1}
export const monthPoint=(u:number,d:number):[number,number]=>[monthlyFrame.x-d,monthlyFrame.z-u]
export const monthSouth={x:monthlyFrame.x-18.56,z:monthlyFrame.z,ax:1,az:0,width:1}
const c=Math.SQRT1_2
export const monthCorner={x:monthlyFrame.x-3.46,z:monthlyFrame.z,ax:c,az:-c,width:1}
export const cuPoint=(a:number,b:number)=>monthPoint((a+b)*c,3.46+(b-a)*c)
export const monthOutline=[[0,3.46],[3.46,0],[13.58,0],[13.58,18.56],[0,18.56]]
export const storeY=24.87,riceY=25.06,cafeY=24.66
export const pingFlight={start:.72,count:21,run:.265,rise:.173}
export const pingY=cafeY-pingFlight.count*pingFlight.rise
export const pingHeight=(u:number)=>cafeY-pingFlight.rise*Math.min(pingFlight.count,
  Math.max(0,Math.floor((u-pingFlight.start)/pingFlight.run)+1))
export const pingTables=[3.19,9.96].flatMap(u=>[4.65,8.89,13.13].map(d=>({u,d})))
export const cuShelves=[[.29,.91,4.14,10.08],[1.95,2.82,4.49,8.71],[4.3,5.14,4.69,8.71],
  [6.55,7.4,3.1,9.91],[1.25,6.15,9.42,10.18],[4.73,7.29,.43,1.32]]
export const riceTables=[8.59,11.91].flatMap(u=>[2.34,4.93,7.52].map(d=>({u,d})))
export const cafeFixtures=[[.77,2.99,10.72,11.53],[3.55,4.36,10.88,14.07],[.6,2.83,14.68,15.42],[6.42,7.82,11.21,14.71]]
export const monthlyShop:ShopFront={...monthlyFrame,name:'고려대로24길 56 · CU와 프리존 탁구',base:cafeY,
  plan:{left:0,right:13.58,depth:18.56,doorLeft:9.31,doorRight:10.81,soffit:3.78,floor:0,obstacles:[],
    basement:{bottom:pingY-cafeY,floorAt:u=>pingHeight(u)-cafeY}}}
export const monthBlock:Building=[15.51,4,0,0,monthlyShop.name,[monthOutline.flatMap(([u,d])=>monthPoint(u,d))]]
export function monthLevel(x:number,z:number,previous:number){
  const u=monthlyFrame.z-z,d=monthlyFrame.x-x
  if(u<0||d<0||u+d<3.46||u>13.58||d>18.56)return
  if(d>15.62)return pingHeight(u)
  if(previous<cafeY-.57)return pingY
  if(d>10.37)return cafeY
  return u>7.55?riceY:storeY
}
export function monthPassage(x:number,z:number,y:number,r:number,h:number){
  const u=monthlyFrame.z-z,d=monthlyFrame.x-x
  const edge=(u+d-3.46)*c
  if(u>13.4-r||d>18.41-r||y+h>28.31)return false
  if(d>15.62){
    if(Math.abs(y-pingHeight(u))>.55)return false
    if(u<.21+r && Math.abs(d-17.15)+r>.79)return false
    return u>6.53+r || d>15.72+r
  }
  if(y<cafeY-.57){
    if(edge<.15+r||u<.15+r||d<.15+r||y+h>24.45||(u<6.53+r&&d>15.52-r))return false
    return !pingTables.some(t=>Math.abs(t.u-u)<1.375+r && Math.abs(t.d-d)<.767+r)
  }
  const clear=(fixtures:number[][])=>!fixtures.some(([a,b,l,f])=>u>a-r&&u<b+r&&d>l-r&&d<f+r)
  if(d>10.37){
    if(d<10.49+r||d>15.49-r||u>8.64-r||(u<.18+r&&Math.abs(d-12.91)+r>.75))return false
    return clear(cafeFixtures)
  }
  if(d>10.25-r)return false
  if(u>7.55){
    if(u<7.66+r||d<.18+r&&Math.abs(u-10.06)+r>.75)return false
    return !riceTables.some(t=>Math.abs(t.u-u)<.72+r && Math.abs(t.d-d)<.72+r)
  }
  if(u<.15+r||u>7.44-r||d<.15+r)return false
  if(edge<.18+r&&Math.abs((u+3.46-d)*c-2.91)+r>.75)return false
  return clear(cuShelves)
}
export const monthlySigns=[[4.63,-.46,.82,.77],[7.79,-.49,.57,.6],[12.99,-.52,.62,.66],[-.98,3.86,.13,.14]]
export function monthOutside(x:number,z:number,r:number){
  if(z<658-r||z>674+r||x< -555-r||x> -541+r)return false
  const u=monthlyFrame.z-z,d=monthlyFrame.x-x
  return monthlySigns.some(([a,b,w,t])=>Math.abs(a-u)<w*.5+r && Math.abs(b-d)<t*.5+r)
}
