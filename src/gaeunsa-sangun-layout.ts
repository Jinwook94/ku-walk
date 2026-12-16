import {frontage,stopLocal} from './gaeunsa-stop-layout'

// Street edges of the mapped footprints, in metres from the left jamb.
export const sangun=frontage(-560.2,217.5,-1,.6/Math.hypot(.6,10.2))
export const ise=frontage(-547.3,211.8,1,.2/Math.hypot(.2,7.1))
export const lobby31=30.03,rise31=3.06
export const chickenTables=[1.32,3.72,6.34].flatMap(u=>[1.97,4.51,7.05,10.91,13.46].map(d=>({u,d})))
export const studyDesks=[1.29,3.55,6.49].flatMap(u=>[1.45,3.39,5.33,7.27,10.81,12.75,14.69].map(d=>({u,d})))
export const iseBikes=[{u:5.92,d:-.776,angle:Math.PI+.06,model:'graphite'}] as const
export const posts31=[1.11,4.69,10.05]
export function sangunBlocks(x:number,z:number,r:number){
  if(z<205-r||z>220+r||x< -562-r||x> -546+r)return false
  const [a,b]=stopLocal(ise,x,z)
  if(Math.abs(a-5.92)<.99+r&&Math.abs(b+.776)<.377+r)return true
  if(Math.abs(a-.663)<.364+r&&Math.abs(b+1.17)<.334+r)return true
  if(Math.abs(a-2.395)<.449+r&&Math.abs(b+.727)<.224+r)return true
  if([3.236,4.883].some(u=>Math.hypot(u-a,b+.44)<r+.173))return true
  const [u,d]=stopLocal(sangun,x,z)
  return posts31.some(t=>Math.hypot(u-t,d+2.1)<r+.074)||
    Math.abs(u-9.974)<.322+r&&Math.abs(d+.704)<.269+r||
    Math.hypot(u-7.193,d+.411)<r+.148
}
export function sangunFloor(x:number,z:number,previous:number){
  const [u,d]=stopLocal(sangun,x,z)
  if(u<0||u>10.16||d<0||d>16.82)return
  if(u>7.55&&d<8.27){
    const count=Math.min(17,Math.max(0,1+Math.floor((d-1.92)/.305)))
    return lobby31+(u<8.8?1:-1)*count*.18
  }
  if(Math.abs(previous-lobby31)>rise31/2)return lobby31+Math.sign(previous-lobby31)*rise31
}
export function sangunAccess(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=stopLocal(sangun,x,z)
  if(u-r<Math.max(.15,d*.031+.12)||u+r>10.03||d+r>16.23||head>2.78||Math.abs(y-lobby31)>rise31+.28)return false
  if(d-r<.15)return Math.abs(y-lobby31)<.3&&Math.abs(u-8.8)+r<1.152
  const upper=y>lobby31
  if(d-r<8.27&&u+r>7.49){
    if(d+r>8.15&&(upper?u+r>8.8:u-r<8.8))return false
    if(Math.abs(u-7.55)<r+.061||d+r>1.52&&Math.abs(u-8.8)<r+.054)return false
    if(d>1.92&&Math.abs(y-(sangunFloor(x,z,y)??y))>.25)return false
    return true
  }
  if(Math.abs(y-lobby31)<rise31-.28)return false
  if(u+r>7.49&&(d-r<8.27||d+r>9.91)&&u-r<7.62)return false
  if(u>7.55&&d+r>11.85)return false
  return upper?!chickenTables.some(t=>Math.abs(t.u-u)<r+.816&&Math.abs(t.d-d)<r+.983)
    :!studyDesks.some(t=>Math.abs(t.u-u)<r+.737&&Math.abs(t.d-d)<r+.771)
}
