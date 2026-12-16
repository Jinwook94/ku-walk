import { lowerPassage } from './ku-campus-layout'
export { lowerPassage }
import { businessEntry } from './ku-business-court-layout'
import { businessFloors, businessY, hallStairs, routeFits, type RouteRect } from './ku-business-route'

// User-reported indoor connection. The grade changes and passage centreline
// are fitted between the POSCO escalator landing and Business Main vestibule.
export const businessBasement='경영본관 지하 연결통로'
export const businessReception=businessFloors.ground
const p=lowerPassage
const rooms:RouteRect[]=[
  [189.1,p.front,p.right,p.back],[p.left,p.back,p.right,p.last[1]],
  p.landing,p.lobby,[232.64,107.79,235,110.09],
]
const rise=(x:number,[a,b]:readonly number[])=>Math.max(0,Math.min(1,(x-a)/(b-a)))
export function passageY(u:number,v:number){
  return businessY.transfer+(p.shelf-businessY.transfer)*rise(u,p.first)+
    (p.basement-p.shelf)*rise(v,p.second)+(businessEntry.floor-p.basement)*rise(v,p.last)
}

export function walkBusinessBasement(u:number,v:number,y:number,section:string){
  const fromPosco=section===businessFloors.lower
  const active=section===businessBasement || section===businessReception
  const vestibule=Math.abs(v-p.door)<.91
  if(!active){
    if(fromPosco){
      if(u<189.56 || u>190.16 || Math.abs(v-p.axis)>1.07 || Math.abs(y-businessY.transfer)>.25)return
    }else if(section || !vestibule || u<233.4 || u>234.88 || Math.abs(y-businessEntry.floor)>.38)return
  }
  if(u<189.56 && active && Math.abs(v-p.axis)<=1.07)return {section:businessFloors.lower,y:businessY.transfer}
  if(active && vestibule && u<233.4 && u>232.84)return {section:'',y:businessEntry.floor}
  // The stairs take over slightly before the lobby collision margin.
  if(section===businessReception && v>=hallStairs.front-.24 && u>=hallStairs.left && u<=hallStairs.right)return
  if(!routeFits(u,v,rooms))return false
  if(u<190.27 && Math.abs(v-p.axis)>1.07)return false
  if(u<235.05 && v>105 && !vestibule)return false
  if(v>105.38 && v<105.8 && u>235 && u<241.4)return false
  if(u>235 && u<241.2 && v>112.63)return false
  if(u>247.5 && u<251.8 && v>105 && v<106.63)return false
  if(u<239.81 && v>89 && v<97)return false
  if(Math.abs(v-78.8)<.34 && Math.abs(u-p.turn)>1.05)return false
  const height=passageY(u,v)
  if(Math.abs(height-y)>.24)return false
  return {section:v>=p.last[1]?businessReception:businessBasement,y:height}
}
