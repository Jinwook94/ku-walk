import {frontage,stopLocal} from './gaeunsa-stop-layout'

export const daeheung=frontage(-547.3,223,1,.1/Math.hypot(6.4,.1))
export const ediyaFloor=29.76+.31,baekFloor=29.76+3.19
export const baekTables=[1.07,3.81].flatMap(u=>[1.84,4.29,6.74,10.42].map(d=>({u,d})))
export function daeheungFloor(x:number,z:number,previous:number){
  const [u,d]=stopLocal(daeheung,x,z)
  if(d<0||d>13.8||u<0||u>6.4)return
  if(u>4.93)return ediyaFloor+Math.min(16,Math.max(0,1+Math.floor((d-1.78)/.31)))*.18
  if(previous>baekFloor-.36)return baekFloor
}
export function baekPassage(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=stopLocal(daeheung,x,z)
  if(u-r<.13||u+r>6.24||d+r>13.56||head>2.73||y<ediyaFloor-.3||y>baekFloor+.11)return false
  if(Math.abs(u-4.93)<.066+r&&(d-r<8.02||d+r>9.93))return false
  if(u>4.93)return (d-r>.28||Math.abs(u-5.58)+r<.513)&&d+r<11.76
  if(y<baekFloor-.21||d-r<.15||d+r>11.57)return false
  return !baekTables.some(t=>Math.abs(t.u-u)<.694+r&&Math.abs(t.d-d)<.94+r)
}
export const garden=frontage(-561.56,238.96,-1,.013)
export const gardenPole=garden.point(5.28,-3.15)
export const shadeTrees=[6.28,9.87,13.03,17.44,19.23]
function car(row:typeof garden,u:number,d:number,model:'ray'|'avante'|'sonata-the-edge',forward=true){
  const [x,z]=row.point(u,d),side=forward?-1:1
  return {x,z,angle:Math.atan2(row.az*side,-row.ax*side),model,paint:'#edece6'}
}
export const laneCars=[
  car(daeheung,7.83,1.71,'ray'),
  car(daeheung,10.34,2.83,'avante'),
  car(daeheung,-2.02,1.9,'sonata-the-edge'),
  car(garden,1.24,9.89,'sonata-the-edge')
]
export function gardenBlocks(x:number,z:number,r:number,y:number,head:number){
  if(x< -580-r||x> -529+r||z<217-r||z>240+r)return false
  const [a,b]=stopLocal(daeheung,x,z)
  if(Math.abs(a-7.83)<r+.8&&Math.abs(b-1.71)<r+1.8||
    Math.abs(a-10.34)<r+.91&&Math.abs(b-2.83)<r+2.36||
    Math.abs(a+2.02)<r+.94&&Math.abs(b-1.9)<r+2.47)return true
  if(Math.abs(a-6.56)<.1+r&&Math.abs(b+2.72)<.1+r)return true
  if(Math.abs(a-6.62)<.31+r&&Math.abs(b+1.31)<.265+r)return true
  const [u,d]=stopLocal(garden,x,z)
  if(u+r<0||u-r>21.18)return false
  if(Math.hypot(u-9.64,d+3.07)<r+.12||Math.abs(u-12.17)<r+.29&&Math.abs(d+3.02)<r+.204)return true
  if(d+r<0||d-r>14)return false
  if(u-r<.84&&d-r<.1)return true
  if(u+r>5.12||d+r>13.65)return true
  if(u+r>3.71&&d-r<2.28||Math.abs(u-1.24)<.94+r&&Math.abs(d-9.89)<2.47+r)return true
  return y+head>32.77&&d-r<.93
}
