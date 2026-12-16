import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'
import { exit2Frame,exit2Point } from './ku-anam-exit2-layout'

const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const exit2Shops=[
  {name:'오렌즈 안암',a:-20.69,b:-14.08,d:3.34,len:2.49,y:28.37,door:-17.87,
    obstacles:[fixture(-20.37,-14.31,1.64,2.37),fixture(-16.45,-14.35,.43,1.08)]},
  {name:'탑부동산',a:-14.08,b:-11.28,d:3.34,len:2.49,y:28.37,door:-12.64,
    obstacles:[fixture(-13.89,-11.48,1.55,2.36)]},
  {name:'KT 안암역',a:-11.28,b:1.04,d:4.46,len:8.36,y:28.48,door:-4.24,
    obstacles:[fixture(-10.97,-9.94,.86,6.08),fixture(-9.04,-6.59,1.46,2.48),fixture(-9.04,-6.59,3.91,4.93),
      fixture(-2.58,.58,1.44,2.36),fixture(-2.58,.58,4.11,5.15),fixture(-10.76,.71,6.31,7.13)]},
  {name:'고려대로 91-1 계단',a:1.04,b:3.44,d:4.46,len:8.36,y:28.48,door:2.14,
    obstacles:[fixture(1.14,3.34,1.77,8.25)]},
  {name:'PHONE SSAYU',a:4.18,b:17.72,d:4.45,len:7.26,y:28.68,door:9.69,
    obstacles:[fixture(4.35,5.96,.16,6.99),fixture(6.49,8.23,1.36,2.1),fixture(6.49,8.23,3.52,4.31),
      fixture(11.19,15.46,1.38,2.25),fixture(11.19,15.46,3.64,4.52),fixture(6.16,17.43,5.79,6.73)]},
]
export const exit2Rooms=exit2Shops.map<ShopFront>(({name,a,b,d,len,y,door,obstacles})=>{
  const [x,z]=exit2Point(0,d)
  return {...exit2Frame,x,z,name,base:y,plan:{left:a+.1,right:b-.1,doorLeft:door-.71,doorRight:door+.71,
    depth:len-.11,soffit:2.615,floor:0,obstacles}}
})
export const exit2Buildings=exit2Shops.map<Building>(({name,a,b,d,len},i)=>[
  [10.12,10.12,7.84,7.84,7.06][i],i<2?3:2,0,0,name,
  [[...exit2Point(a,d),...exit2Point(b,d),...exit2Point(b,d+len),...exit2Point(a,d+len)]],
])
export function oldExit2Roof([h,,,,name,[ring]]:Building){
  return !name && h===10.2 && ring.length===8 && ring[0]===-514.5 && ring[1]===359.4
}
