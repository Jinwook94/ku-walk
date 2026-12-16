import type {Building,Point} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const mattaccoRow={x:-532.55,z:528.704,ax:0,az:1,width:1}
export const point27=(u:number,d:number):[number,number]=>[mattaccoRow.x+d,mattaccoRow.z+u]
export const width=10.79,depth=9.63,core=2.18,door=6.403,base=25.164,upper=base+3.493
export const start=1.565,run=.263,count=20,end=start+run*count
export const step27=(d:number)=>base+(upper-base)*Math.min(count,Math.max(0,1+Math.floor((d-start)/run)))/count
export const shop27:ShopFront={...mattaccoRow,name:'고려대로24길 27 · 맛닭꼬·베나레스',base,
  plan:{left:0,right:width,doorLeft:door-.65,doorRight:door+.65,depth,soffit:6.55,floor:0,obstacles:[]}}
export const block27:Building=[12.615,4,0,0,shop27.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point27(u,d))]]
export function old27([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-524.4&&r[1]===536.9&&r[4]===-533.8&&r[5]===527.4
}
export const north27=-2.377,landing27=1.47
export const pole27=[-1.778,-2.086,.378,.378],pit27=[3.257,-2.093,.774,.826]
export function tree27(p:Point):Point{
  if(p[0]!==4||p[1]!==-537.8||p[2]!==527.7)return p
  const moved:Point=[...p]
  const [x,z]=point27(pit27[0],pit27[1])
  moved[1]=x;moved[2]=z
  return moved
}
export const porch27=[[north27+.124,.735,.248,landing27], [north27/2,landing27-.071,-north27,.142],
  [-1.967,-.525,.419,.442],pole27,[pit27[0],pit27[1],.218,.218],[4.838,-2.136,.478,.459]]
export const fixtures27=[[8.823,-.782,3.741,.084],[6.981,-.401,.061,.763],[10.662,-.401,.061,.763],
  [1.974,-.663,.569,.552],[2.821,-.365,.563,.389]]
export const kitchen=[[3.752,1.724,2.773,3.022],[4.145,4.108,3.41,.784],[4.099,8.974,3.349,.845]]
export const pubTables=[1.658,4.653,7.648].map(d=>[8.844,d,2.633,2.428])
export const curryTables=[3.611,6.362,9.214].flatMap(u=>[1.596,4.589].map(d=>[u,d,1.948,2.233]))
export const buffet=[[8.325,8.799,4.126,1.02],[9.965,7.242,.894,2.132]]
function overlaps(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outside27(x:number,z:number,r:number){
  const u=z-mattaccoRow.z,d=x-mattaccoRow.x
  if(u<north27-r||u>width+r||d>landing27+r||d< -2.6-r)return false
  return overlaps(fixtures27,u,d,r)||overlaps(porch27,u,d,r)
}
export function level27(x:number,z:number,previous:number){
  const u=z-mattaccoRow.z,d=x-mattaccoRow.x
  if(u>=north27&&u<0&&d>=0&&d<landing27)return base
  if(u<0||u>width||d<0||d>depth)return
  return u<core?step27(d):previous>upper-.443?upper:base
}
export function allows27(x:number,z:number,y:number,r:number,h:number){
  const u=z-mattaccoRow.z,d=x-mattaccoRow.x,high=Math.abs(y-upper)<.292
  if(u<.265+r&&d<landing27-.17-r&&Math.abs(y-base)<.29)return h<=2.28
  if(u<.156+r||u>width-.156-r||d>depth-.15-r||h>2.28)return false
  if(Math.abs(u-core)<.086+r&&(!high||d<end+.211+r))return false
  if(u<core)return Math.abs(y-step27(d))<.342&&u>.265+r&&u<core-.226-r
    ||high&&d>end+.212+r&&u>.265+r
  if(d<.187+r&&(high||Math.abs(u-door)+r>.65))return false
  if(high)return !overlaps(curryTables,u,d,r)&&!overlaps(buffet,u,d,r)
  return Math.abs(y-base)<.36&&!overlaps(kitchen,u,d,r)&&!overlaps(pubTables,u,d,r)
}
