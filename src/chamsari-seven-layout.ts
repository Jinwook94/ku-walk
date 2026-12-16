import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const sevenFrame={x:-542.77,z:655.92,ax:0,az:-1,width:1}
export const sevenPoint=(u:number,d:number):[number,number]=>[sevenFrame.x-d,sevenFrame.z-u]
export const sevenY=25.48
export const flight={start:1.44,run:.27,count:21,rise:.18}
export const bowlY=sevenY+flight.count*flight.rise,coinY=sevenY-flight.count*flight.rise
export const sevenShelves=[[.22,.92,.63,10.91],[1.49,2.58,3.26,8.89],[4.23,5.13,3.26,8.89],[5.96,6.79,1.21,6.78],[1.35,6.68,10.27,11.36]]
export const soupTables=[1.36,5.49].flatMap(u=>[1.61,4.44,7.27,10.1].map(d=>({u,d})))
export const booths=[.14,4.48].flatMap(u=>[.16,2.98,5.8,8.62].map(d=>({u,d}))).filter(b=>b.u<4||b.d<8)
export const sevenShop:ShopFront={...sevenFrame,name:'참살이길 · 세븐일레븐과 고대 코인노래연습장',base:sevenY,
  plan:{left:0,right:9.98,depth:11.7,doorLeft:2.64,doorRight:4.14,soffit:7,floor:0,obstacles:[],
    basement:{bottom:coinY-sevenY,floorAt:(u,d)=>sevenStep(d,u>8.43)-sevenY}}}
export const sevenBlock:Building=[16.06,4,0,0,sevenShop.name,
  [[...sevenPoint(0,0),...sevenPoint(9.98,0),...sevenPoint(9.98,11.7),...sevenPoint(0,11.7)]]]
export function oldSeven([,,,,name,[r]]:Building){
  return !name && r.length===8 && r[0]===-554.6 && r[1]===649.9
}
export function sevenStep(d:number,down:boolean){
  const index=Math.max(0,Math.min(flight.count,Math.floor((d-flight.start)/flight.run)+1))
  return sevenY+(down?-1:1)*index*flight.rise
}
export function sevenLevel(x:number,z:number,previous:number){
  const u=sevenFrame.z-z,d=sevenFrame.x-x
  if(u<0||u>9.98||d< -1.07||d>11.7)return
  if(d<0)return sevenY-(d<-.72?.32:d<-.36?.16:0)
  if(d>7 && ((previous>bowlY-.45 && u>8.43)||(previous<coinY+.45 && u<8.43)))return previous
  if(u>=6.94 && d<7.11)return sevenStep(d,u>8.43)
  if(previous>sevenY+.72)return bowlY
  if(previous<sevenY-.72)return coinY
  return sevenY
}
export function sevenAllows(x:number,z:number,y:number,r:number,h:number){
  const u=sevenFrame.z-z,d=sevenFrame.x-x
  if(u<.16+r||u>9.82-r||d>11.52-r||y+h>bowlY+3.46)return false
  if(u>=6.94){
    if(u<7.02+r)return d>7.51+r && Math.abs(y-sevenY)>3.52
    if(d<.15+r && Math.abs(u-8.43)+r>1.24)return false
    if(d<7.41+r){
      if(d>.98-r&&Math.abs(u-8.43)<.057+r)return false
      return Math.abs(y-sevenStep(d,u>8.43))<.44
    }
    return Math.abs(y-sevenY)>3.52
  }
  if(u>6.86-r && (d<7.51+r||Math.abs(y-sevenY)<.5))return false
  if(y<sevenY-.5){
    if(d<.16+r||y+h>sevenY-.18)return false
    return !booths.some(b=>{
      const a=u-b.u,t=d-b.d
      if(a< -r||a>2.32+r||t< -r||t>2.82+r)return false
      if(t<.1+r||t>2.72-r)return true
      if((a<.09+r||a>2.23-r) && (Math.abs(t-1.41)+r>.61 || (b.u===4.48?a>1:a<1)))return true
      return (b.u===4.48?a>1.76-r:a<.56+r)
    })
  }
  if(y>sevenY+.5)return d>.15+r&&!soupTables.some(t=>Math.abs(u-t.u)<.8+r&&Math.abs(d-t.d)<.91+r)
  if(d<.17+r&&Math.abs(u-3.39)+r>.75)return false
  return !sevenShelves.some(([l,b,n,f])=>u>l-r&&u<b+r&&d>n-r&&d<f+r)
}
