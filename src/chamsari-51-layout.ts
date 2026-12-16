import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const row51={x:-528.52,z:635.37,ax:0,az:1,width:1}
export const point51=(u:number,d:number):[number,number]=>[row51.x+d,row51.z+u]
export const base51=25.25,rise51=.175,run51=.267,steps51=11
export const ramp51=.56/6.18
export const pitch51=rise51*2*steps51
export const floor51=(i:number)=>base51+pitch51*i
export const stair51=8.22,turn51=stair51+steps51*run51
export const shop51:ShopFront={...row51,name:'고려대로24길 51 · 다이소 안암점',base:base51,
  plan:{left:-4.64,right:18.65,depth:13.42,doorLeft:8.59,doorRight:10.09,soffit:22.91,floor:0,obstacles:[],
    basement:{bottom:-pitch51,floorAt:(_,d)=>-rise51*stepCount(d-1.4,22)}}}
export const block51:Building=[24.34,6,0,0,shop51.name,[[[0,0],[18.65,0],[18.65,13.42],[-4.64,13.42],[-4.64,6.18],[0,6.18]].flatMap(([u,d])=>point51(u,d))]]
export function old51([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-525.5&&r[1]===635.4
}
const stepCount=(t:number,total=steps51)=>Math.max(0,Math.min(total,1+Math.floor(t/run51)))
export const bays51=[[.13,6.66,2.67],[6.78,11.98,9.34],[12.1,15.63,13.91],[15.77,18.49,17.02]]
export const carts51=[[7.57,-.74,1.09,1.28],[11.08,-.86,1.56,1.48],[15.18,-.54,.56,.73],[16.04,-.36,.52,.55]]
type Fixture={u:number,d:number,w:number,t:number,kind:'desk'|'book'|'rack'|'seat'|'counter'|'machine'|'game'|'screen'}
export const fixtures51:Fixture[][]=Array.from({length:7},()=>[])
function fill(i:number,us:number[],ds:number[],w:number,t:number,kind:Fixture['kind']){
  for(const u of us)for(const d of ds)fixtures51[i+1].push({u,d,w,t,kind})
}
fill(-1,[1.72,5.25,8.68],[2.09,5.13,9.18,11.78],2.04,1.78,'game')
fill(-1,[12.09,14.76],[1.83,4.99],1.88,2.26,'screen')
fill(0,[.79,5.24],[2.08,4.46],1.22,1.43,'seat')
fill(0,[4.68],[8.14],3.29,1.17,'counter')
fill(0,[1.52,5.18],[11.38],1.69,1.73,'seat')
fill(0,[7.62,11.05,12.66,15.08],[2.46,5.44,8.42,11.4],.84,2.24,'rack')
fill(1,[1.31,4.76],[1.19,3.65,9.48,11.85],1.47,1.27,'seat')
fill(1,[7.09,9.63,12.17,14.71,17.25],[2.94,10.25],1,4.75,'rack')
fill(2,[1.7,4.57,7.44,10.31,13.18,16.05],[1.69,4.54,9.42,12.03],2.47,1.88,'desk')
fill(3,[1.1,5.65,10.2,14.75],[2.91,10.27],1.17,4.71,'book')
fill(3,[3.26,7.81,12.36,16.91],[1.72,4.58,9.52,12.07],1.63,1.64,'seat')
for(const i of [4,5])fill(i,[1.69,4.31,6.93,9.55,12.17,14.79,17.41],[1.71,4.72,9.69,12.04],1.04,1.99,'machine')

export function level51(x:number,z:number,previous:number){
  const u=z-row51.z,d=x-row51.x
  if(u< -4.64||u>18.65||d>13.42||d< -2.35)return
  if(u<0&&d<6.18){
    if(d<0)return
    return base51+(d-6.18)*ramp51
  }
  if(d<0)return base51-.15*Math.max(0,Math.ceil((-d-1.59)/.31))
  if(u>=15.7&&d<7.5&&previous<base51+1)return base51-rise51*stepCount(d-1.4,22)
  if(u<0&&d>=stair51){
    // Select the nearest half-flight at this position, including when walking backwards.
    const fraction=d>=turn51?.5:(u< -2.32?stepCount(d-stair51):22-stepCount(d-stair51))/22
    return floor51(Math.min(4,Math.max(0,Math.round((previous-base51)/pitch51-fraction)))+fraction)
  }
  return floor51(Math.round((previous-base51)/pitch51))
}

export function allows51(x:number,z:number,y:number,r:number,h:number){
  const u=z-row51.z,d=x-row51.x,i=Math.round((y-base51)/pitch51)
  if(u>18.49-r||d>13.26-r||u< -4.49+r||y+h>floor51(6)-.16)return false
  if(u<0){
    if(d<6.33+r&&(i!==0||Math.abs(u+2.67)+r>.75))return false
    if(d>=stair51-r){
      if(d<turn51+r&&Math.abs(u+2.32)<.056+r)return false
      if(u>-.08-r||(u< -2.32&&y>floor51(5)-.04)||(u> -2.32&&y<base51+.04))return false
    }
    return true
  }
  if(u<.08+r && (i<1||d<6.36+r||d>8.12-r))return false
  if(i===0 && d<.17+r && !bays51.some(([, ,a])=>Math.abs(u-a)+r<.75))return false
  if(u>=15.7&&i<=0&&d<7.52+r)return u>15.78+r&&Math.abs(y-(base51-rise51*stepCount(d-1.4,22)))<.41
  if(i<0){
    if(d<.14+r||Math.abs(y-floor51(-1))>.42)return false
    if(Math.abs(u-15.7)<.08+r&&d<7.52+r)return false
  }else if(i===0){
    if(u>15.62-r||[6.72,12.04].some(a=>Math.abs(u-a)<.062+r))return false
  }else if(d<.15+r||i===1&&Math.abs(u-5.97)<.07+r&&(d<6.34+r||d>8.01-r))return false
  return !fixtures51[i+1]?.some(b=>Math.abs(b.u-u)<b.w/2+r&&Math.abs(b.d-d)<b.t/2+r)
}
export function outside51(x:number,z:number,r:number){
  if(Math.abs(x-row51.x-.72)<.213+r&&Math.abs(z-row51.z+1.23)<.216+r)return true
  return x>row51.x-2-r&&x<row51.x+r&&carts51.some(([a,b,w,t])=>Math.abs(z-row51.z-a)<w/2+r&&Math.abs(x-row51.x-b)<t/2+r)
}
