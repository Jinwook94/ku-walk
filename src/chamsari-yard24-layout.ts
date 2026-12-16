import type {Building,Point} from './geo'
import {point24,l,w} from './chamsari-insaeng-layout'

export const [east,north]=point24(w,l)
export const span=5.688,depth=11.582,west=east-span
export const yardRow={x:east,z:north,ax:-1,az:0,width:1}
export const yardTree:Point=[4,west+1.205,north+depth+1.443,'느티나무']
export const pairPole=[west+.077,north-.394] as const
export const parked24=[
 {x:east-1.417,z:north+3.323,angle:Math.PI,model:'sonata-the-edge',paint:'#202124',followGrade:true},
 {x:east-4.038,z:north+3.852,angle:Math.PI,model:'sonata-the-edge',paint:'#f1f2f0',followGrade:true},
 {x:east-1.532,z:north+8.553,angle:Math.PI,model:'sportage',paint:'#363940',followGrade:true},
] as const
export function yardBlocks(x:number,z:number,r:number){
 if(x>east+r||x<west-.27-r||z<north-1-r||z>north+depth+.18+r)return false
 if(Math.hypot(x-pairPole[0],z-pairPole[1])<.151+r)return true
 const u=east-x,v=z-north
 if(v< -r)return false
 if(Math.abs(v-depth)<.123+r||Math.abs(u-span)<.112+r||u<.223+r&&v>4.475-r)return true
 return parked24.some(c=>Math.abs(x-c.x)<.944+r&&Math.abs(z-c.z)<(c.model==='sportage'?2.339:2.456)+r)
}
// The sloping gutter meets a nearly level double parking bay. Ease out the
// crossfall behind the gutter so the downhill wheels still rest on the slab.
export function yardGrade(x:number,z:number,sample:(x:number,z:number)=>number){
 if(x>east||x<west||z<north||z>north+depth)return
 const t=Math.min(1,(z-north)/(depth*7/64))
 return sample(x,north)*(1-t)+t*(29.478+.012*(z-north))
}
export function yardNeighbour([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-565.8&&r[1]===510.7&&r[2]===-565.9&&r[3]===500.6
}
export function trimYard(b:Building):Building{
 if(!yardNeighbour(b))return b
 const copy:Building=[...b]
 copy[5]=[[west,510.7,west,north,-581,north,-581,510.7]]
 return copy
}
