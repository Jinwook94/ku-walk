import type {Building} from './geo'

const span=Math.hypot(3.3,2.1)
export const templeFrame={x:-571.42,z:73.1,ax:3.3/span,az:-2.1/span,width:1}
export function oldTemple([height,,,,name,[ring]]:Building){
  return height===4 && !name && ring[0]===-572.7 && ring[1]===74.7
}
export function templePoint(u:number,d:number):[number,number]{
  const {x,z,ax,az}=templeFrame
  return [x+ax*u+az*d,z+az*u-ax*d]
}
export const templePosts=[-3.25,3.25]
export const templeBase=34.67
export function templeBlocks(x:number,z:number,r:number,head:number){
  if(x< -586||x> -559||z<56||z>89)return false
  const {x:cx,z:cz,ax,az}=templeFrame
  const u=(x-cx)*ax+(z-cz)*az,d=(x-cx)*az-(z-cz)*ax
  if(Math.abs(u)<4.88+r && Math.abs(d)<1.9+r && head>templeBase+3.82)return true
  if(Math.abs(Math.abs(u)-3.25)<.79+r && Math.abs(d)<.76+r)return true
  if(Math.abs(u)>4-r && u> -12-r && u<7+r && Math.abs(d)<.32+r)return true
  if(Math.hypot(u+2.87,d+6.43)<r+.09)return true
  return Math.abs(u-4.44)<.58+r && Math.abs(d+1.05)<.16+r
}
