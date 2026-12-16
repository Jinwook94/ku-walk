import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {fromAnam} from './chamsari-paving-layout'

const [x,z]=fromAnam(4.137,26.52),[a,b]=fromAnam(5.137,26.52)
export const row83={x,z,ax:a-x,az:b-z,width:1}
const {ax,az}=row83
export const point83=(u:number,d:number):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
function local(px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax]
}
export const width=8.4,depth=64.26/width,core=5.82,mid=(width+core)/2
export const start=1.632,count=19,run=.237,end=start+count*run
export const floor83=(n:number)=>25.234+n*3.241
export const shop83:ShopFront={...row83,name:'안암로 83 · 꿈',base:floor83(0),
  plan:{left:0,right:width,depth,doorLeft:mid-.75,doorRight:mid+.75,soffit:18.84,floor:0,obstacles:[]}}
export const block83:Building=[18.99,6,0,0,shop83.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point83(u,d))
]]
export const stalls=[
  {u:2.894,d:5.462,model:'sonata-the-edge',paint:'#ebebed',half:2.455,r:.93},
  {u:2.904,d:2.178,model:'carnival',paint:'#16171c',half:2.578,r:.998},
] as const
export const garageCars=stalls.map(({u,d,model,paint})=>{
  const [x,z]=point83(u,d)
  return {x,z,angle:Math.atan2(-ax,-az),model,paint}
})
export function step83(n:number,d:number){
  const t=Math.min(1,Math.max(0,(Math.floor((d-start)/run)+1)/count))
  return floor83(n+(n%2?1-t:t))
}
export function level83(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u< -1.164||u>width||d<-.819||d>depth)return
  if(u<0||d<0)return floor83(0)-.135
  if(u<core)return floor83(Math.round((previous-floor83(0))/3.241))
  let best=-Infinity
  for(let n=0;n<6;n++){
    if(d<start?n%2!==0:d>=end?n%2===0:n===5||(u<mid)!==!!(n%2))continue
    const y=d<start||d>=end?floor83(n):step83(n,d)
    if(Math.abs(y-previous)<Math.abs(best-previous))best=y
  }
  return best
}
export function allows83(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z),n=Math.round((y-floor83(0))/3.241)
  if(u>width-.135-r||d>depth-.146-r||y+h>floor83(5)+2.512)return false
  const landing=n>0&&(n%2?d>end+.129+r:d<start-.129-r)
  if(Math.abs(u-core)<.071+r&&!landing)return false
  if(u>=core){
    if(d<.165+r&&(n!==0||Math.abs(u-mid)+r>.699))return false
    if(d>start-.128-r&&d<end+.128+r&&Math.abs(u-mid)<.064+r)return false
    if(n===5&&y>floor83(5)-.18&&d<end+.129+r&&u<mid)return false
    return Math.abs(level83(x,z,y)!-y)<.217
  }
  if(d<.161+r)return false
  if(n===0){
    if(u<.16+r&&(d<.683+r||d>depth-.871-r))return false
    return !stalls.some(s=>Math.abs(u-s.u)<s.half+r&&Math.abs(d-s.d)<s.r+r)
  }
  return u>.165+r&&!(u>4.166-r&&d>2.827-r&&d<4.763+r)
}

// The sedan on the Anam-ro apron is outside the two indoor stalls.
const curbU=2.672,curbD=-1.963
const [cx,cz]=point83(curbU,curbD)
export const curb83={x:cx,z:cz,angle:Math.atan2(-ax,-az),model:'avante',paint:'#f5f6f5'} as const
export function outside83(x:number,z:number,r:number){
  if(Math.abs(cx-x)>3.5+r||Math.abs(cz-z)>3.5+r)return false
  const [u,d]=local(x,z)
  return Math.abs(u-curbU)<2.36+r&&Math.abs(d-curbD)<.914+r
}
