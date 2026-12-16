import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const row45={x:-529.79,z:601.29,ax:0,az:1,width:1}
export const alley45={x:row45.x+14.55,z:row45.z,ax:-1,az:0,width:1}
export const point45=(u:number,d:number):[number,number]=>[row45.x+d,row45.z+u]
export const ventiY=24.073,greekY=24.245,ricoY=24.39
export const step45={count:20,run:.264,start:1.31,rise:.176}
export const lower45=ricoY-step45.count*step45.rise,upper45=ricoY+step45.count*step45.rise
export const backRise=(ventiY-lower45)/step45.count
export const stair45=(a:number,back=false,up=false)=>{
  const n=Math.min(step45.count,Math.max(0,1+Math.floor((a-step45.start)/step45.run)))
  return back?ventiY-n*backRise:ricoY+(up?1:-1)*n*step45.rise
}
export const shop45:ShopFront={...row45,name:'고려대로24길 45 · 더벤티와 리코스타',base:ricoY,
  plan:{left:0,right:15.42,doorLeft:12.35,doorRight:13.74,depth:14.55,soffit:7.05,floor:0,obstacles:[],
    basement:{bottom:lower45-ricoY,floorAt:(_,d)=>stair45(d)-ricoY}}}
export const block45:Building=[16.82,5,0,0,shop45.name,
  [[...point45(0,0),...point45(15.42,0),...point45(15.42,14.55),...point45(0,14.55)]]]
export function old45([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-529.2&&r[1]===601.1
}
export const ventiBars=[[2.41,5.03,.24,1.08],[2.58,4.77,2.59,3.46],[.39,1,4.14,6.72],[3.87,5,4.79,6.95]]
export const greekCases=[[7.38,8.54,.36,2.12],[5.38,5.95,2.72,5.29],[7.44,8.56,3.38,5.29],[5.39,8.59,6.43,7.23]]
export const posts45=[[2.689,-1.93,.128],[7.57,-1.55,.422],[-.739,5.55,.14],[-.65,6.131,.166]]
export const booths45=[[.2,1,5],[4.12,-1,5],[6.41,1,4],[9.77,-1,4]].flatMap(([u,face,count])=>
  Array.from({length:count},(_,i)=>({u,face,d:.189+i*2.176})))
export function level45(x:number,z:number,previous:number){
  const u=z-row45.z,d=x-row45.x
  if(u<0||u>15.42||d<0||d>14.55)return
  if(u>=12.17&&d<6.79)return stair45(d,false,u>13.79)
  if(previous>upper45-.58)return upper45
  if(d>=12.46&&u<6.79)return stair45(u,true)
  if(previous<lower45+.61)return lower45
  return u<5.21?ventiY:u<8.77?greekY:ricoY
}
export function allows45(x:number,z:number,y:number,r:number,h:number){
  const u=z-row45.z,d=x-row45.x
  if(u>15.26-r||d>14.39-r||y+h>upper45+3.43)return false
  const at=(v:number)=>Math.abs(y-v)<.41
  if(u>=12.17&&d<6.86+r){
    if(u<12.25+r||Math.abs(u-13.79)<.067+r&&d>1-r)return false
    if(d<.13+r&&(u<12.34+r||u>15.14-r))return false
    return at(stair45(d,false,u>13.79))
  }
  if(at(upper45))return u>.15+r&&d>.15+r&&!(u>12.08-r&&u<14+r&&d<7.12+r)
  if(d>12.46&&u<6.86+r){
    if(u<.16+r&&(d<12.599+r||d>14.24-r))return false
    return d>12.53+r&&at(stair45(u,true))
  }
  if(at(lower45)){
    if(d<.15+r||u<.15+r||u>13.71-r&&d<7.16+r||Math.abs(d-12.46)<.08+r&&u<7.15+r)return false
    if(u>12.07-r&&u<12.17&&d<7.03+r)return false
    return !booths45.some(b=>{
      const a=b.face>0?u-b.u:b.u+2.29-u,t=d-b.d
      if(a< -r||a>2.29+r||t< -r||t>2.176+r)return false
      if(t<.077+r||t>2.099-r||a<.57+r)return true
      return a>2.19-r&&Math.abs(t-1.088)+r>.56
    })
  }
  if(u<.15+r||u>8.665-r||Math.abs(u-5.21)<.079+r||d>7.35-r)return false
  if(d<.16+r&&Math.abs(u-(u<5.21?1.272:6.331))+r>.75)return false
  return !(u<5.21?ventiBars:greekCases).some(([a,b,l,t])=>u>a-r&&u<b+r&&d>l-r&&d<t+r)
}
export function outside45(x:number,z:number,r:number){
  const u=z-row45.z,d=x-row45.x
  if(u< -1.1-r||u>7.6+r||d< -2.12-r||d>6.45+r)return false
  return posts45.some(([a,b,s])=>Math.hypot(u-a,d-b)<r+s)
}
