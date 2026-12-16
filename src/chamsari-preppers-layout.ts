import type {Building,Point} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const prepRow={x:-533.14,z:513.227,ax:0,az:1,width:1}
export const point25=(u:number,d:number):[number,number]=>[prepRow.x+d,prepRow.z+u]
export const width=13.1,depth=9.54,split=5.14,core=10.2,mid=11.65
export const base=25.208,level=(n:number)=>base+3.425*n
export const start=1.83,run=.258,count=20,end=start+run*count
export function stair(d:number,back:boolean){
  const t=Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
  return level(back?2-t:t)
}
export const shop25:ShopFront={...prepRow,name:'고려대로24길 25 · 프레퍼스·K대 인형뽑기 학과·예쁨살롱',base,
  plan:{left:0,right:width,doorLeft:.312,doorRight:1.63,depth,soffit:10.26,floor:0,obstacles:[]}}
export const block25:Building=[13.365,4,0,0,shop25.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point25(u,d))]]
export function old25([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-524.7&&r[1]===523.4&&r[4]===-533.2&&r[5]===513.5
}
export const north25=-2.833
export const pit25=[8.983,-2.345]
export function tree25(p:Point):Point{
  if(p[0]!==4||p[1]!==-538.2||p[2]!==520.9)return p
  const tree:Point=[...p], [x,z]=point25(pit25[0],pit25[1])
  tree[1]=x;tree[2]=z
  return tree
}
export const fixtures25=[[north25-.128,.545,.256,1.345],[...pit25,.404,.404],[-.733,.887,1.465,2.063],[-1.599,.884,.268,2.223],[-2.283,.41,1.1,.162],[.228,-.655,.156,1.303],[4.678,-.571,.615,.623],
  [5.492,-.399,.363,.387],[10.21,-.534,.485,.547]]
export const salad=[[3.321,.827,3.074,1.286],[3.954,4.363,1.87,4.751],[2.599,8.311,4.524,1.867],[.738,4.577,1.094,3.739]]
export const machines=[5.853,9.469].flatMap((u,i)=>Array.from({length:8},(_,j)=>({u,d:1.119+j*.967,face:i?-1:1})))
export const nabeTables=[1.591,5.002,8.528].flatMap(u=>[1.716,4.506].map(d=>[u,d,2.189,2.26]))
export const bar=[[7.344,8.668,4.963,1.078],[2.126,8.556,3.796,1.527]]
export const styling=[2.935,4.641,6.347,8.053].flatMap(d=>[1.239,8.946].map(u=>[u,d,2.019,1.31]))
export const desk=[[4.969,3.381,2.627,.952],[5.054,8.13,3.429,1.349]]
function hit(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outside25(x:number,z:number,r:number){
  const u=z-prepRow.z,d=x-prepRow.x
  return u>north25-.256-r&&u<10.55+r&&d<2.029+r&&d> -2.65-r&&hit(fixtures25,u,d,r)
}
export function level25(x:number,z:number,previous:number){
  const u=z-prepRow.z,d=x-prepRow.x
  if(u<0||u>width||d<0||d>depth)return
  if(u<core)return level(Math.round((previous-base)/3.425))
  if(d>end)return level(1)
  if(d<start&&previous>level(1.5))return level(2)
  if(u>mid&&previous<level(.5))return base
  return stair(d,u>mid)
}
export function allows25(x:number,z:number,y:number,r:number,h:number){
  const u=z-prepRow.z,d=x-prepRow.x
  if(u<.147+r||u>width-.147-r||d>depth-.147-r||h>2.274)return false
  const at=(n:number)=>Math.abs(y-level(n))<.268
  if(Math.abs(u-core)<.083+r&&!(at(1)&&d>end+.19+r||at(2)&&d<start-.089-r))return false
  if(u>=core){
    if(d<.177+r&&(at(2)||u<core+.315+r||u>width-.328-r))return false
    if(Math.abs(u-mid)<.069+r&&d>1.316-r&&d<end+.128+r&&y<level(1.91))return false
    if(u>mid&&at(0))return d<1.453-r
    if(u<=mid&&at(2))return d<start-.146-r
    return Math.abs(y-stair(d,u>mid))<.323
  }
  if(at(1))return d>.19+r&&!hit(nabeTables,u,d,r)&&!hit(bar,u,d,r)
  if(at(2))return d>.19+r&&!hit(styling,u,d,r)&&!hit(desk,u,d,r)
  if(!at(0)||Math.abs(u-split)<.082+r)return false
  if(u<split)return (d>.224+r||Math.abs(u-.971)+r<.659)&&!hit(salad,u,d,r)
  return (d>.198+r||Math.abs(u-7.693)+r<.92)&&!machines.some(m=>Math.abs(m.u-u)<.468+r&&Math.abs(m.d-d)<.466+r)
}
