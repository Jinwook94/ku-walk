import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const ediyaRow={x:-531.87,z:556.932,ax:0,az:1,width:1}
export const point35=(u:number,d:number):[number,number]=>[ediyaRow.x+d,ediyaRow.z+u]
export const width=9.83,depth=86.19/width,core=6.68,mid=(core+width)/2
export const base=24.917,mala=base+3.366,maker=base-3.422,door=3.469
export const start=1.395,run=.251,count=20,end=start+run*count
export function step35(d:number,up:boolean){
  const f=Math.min(count,Math.max(0,1+Math.floor((d-start)/run)))/count
  return base+f*((up?mala:maker)-base)
}
export const shop35:ShopFront={...ediyaRow,name:'고려대로24길 35 · 이디야·신룽푸마라탕·메이커그라운드',base,
  plan:{left:0,right:width,doorLeft:door-.75,doorRight:door+.75,depth,soffit:6.63,floor:0,obstacles:[],
    basement:{bottom:maker-base,floorAt:(u,d)=>u<mid&&u>core?step35(d,false)-base:0}}}
export const block35:Building=[12.9,4,0,0,shop35.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point35(u,d))]]
export function old35([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-532.1&&r[1]===558&&r[4]===-523.5&&r[5]===562.6
}
export const parked35={x:ediyaRow.x+5.763,z:ediyaRow.z-1.847,angle:Math.PI/2,model:'sonata-the-edge',paint:'#1f2023'} as const
export const fixtures35=[[.815,-.716,.809,.414],[6.069,-.467,.414,.453],[6.832,-.58,.682,.512]]
export const coffeeTables=[[1.344,1.417],[1.344,3.404],[1.344,5.391],[5.196,1.477],[5.196,3.464]]
export const counters=[[4.521,6.187,3.658,.927],[5.991,5.121,.754,1.219],[1.116,7.831,1.618,1.33]]
export const pots=[[1.184,3.586],[1.184,5.527],[3.923,3.586],[3.923,5.527]]
export const foodBar=[[5.999,3.947,.919,4.455],[3.929,.894,4.789,1.328],[2.234,8.202,3.878,.684]]
export const printers=[1.292,2.561,3.83,5.099].flatMap(d=>[[.721,d],[5.949,d]])
export const workbenches=[[3.328,2.019,1.714,1.21],[3.328,4.642,1.714,1.21]]
function touching(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outside35(x:number,z:number,r:number){
  const u=z-ediyaRow.z,d=x-ediyaRow.x
  if(u< -2.95-r||u>7.25+r||d< -1.183-r||d>8.45+r)return false
  return (Math.abs(x-parked35.x)<2.475+r&&Math.abs(z-parked35.z)<.966+r)||touching(fixtures35,u,d,r)
}
export function level35(x:number,z:number,previous:number){
  const u=z-ediyaRow.z,d=x-ediyaRow.x
  if(u<0||u>width||d<0||d>depth)return
  if(u>=core&&d<end)return step35(d,u>mid)
  return previous>mala-.55?mala:previous<maker+.55?maker:base
}
export function allows35(x:number,z:number,y:number,r:number,h:number){
  const u=z-ediyaRow.z,d=x-ediyaRow.x
  if(u<.147+r||u>width-.151-r||d>depth-.151-r||h>2.39)return false
  const high=Math.abs(y-mala)<.267,low=Math.abs(y-maker)<.267
  if(Math.abs(u-core)<.074+r&&(!(low||high)||d<end+.15+r))return false
  if(u>=core){
    if(d<.183+r&&Math.abs(u-mid)+r>1.102)return false
    if(d>1.134-r&&d<end+.149+r&&Math.abs(u-mid)<.062+r)return false
    if(d>end+.149)return high||low
    return Math.abs(y-step35(d,u>mid))<.324
  }
  if(d<.176+r&&(low||high||Math.abs(u-door)+r>.75))return false
  if(high)return !touching(foodBar,u,d,r)&&!pots.some(([a,b])=>Math.abs(u-a)<.903+r&&Math.abs(d-b)<.763+r)
  if(low)return !touching(workbenches,u,d,r)&&!printers.some(([a,b])=>Math.abs(u-a)<.462+r&&Math.abs(d-b)<.584+r)
  return Math.abs(y-base)<.318&&!touching(counters,u,d,r)&&
    !coffeeTables.some(([a,b])=>Math.abs(u-a)<.838+r&&Math.abs(d-b)<.531+r)
}
