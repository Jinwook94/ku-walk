import {drawServiceGarden} from './ku-main-service-garden'
import {drawHallDrive} from './ku-hall-drive'
import {drawHallGarden,hallTopiary} from './ku-hall-garden'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex, Normal } from './meshes'
import { campusWorld, campusYaw } from './ku-campus-layout'
import { lawnPines, cheekWidth, lawnBase, lawnCrest, lawnFlights, lawnLift, lawnRise, lawnSteps, lawnToe } from './ku-main-hall-lawn-layout'
import { drawSpreadingPine } from './pruned-pines'
import { tube } from './traffic-fixtures'

const slab=new Color('#c6c4ba'),joint=new Color('#999993'),cap=new Color('#eae7d7')
const face=new Color('#928e86'),stake=new Color('#286347'),cord=new Color('#eeeadd')
const up:Normal=[0,1,0],front:Normal=[Math.sin(campusYaw),0,Math.cos(campusYaw)]
function at(u:number,v:number,y:number):Vertex {
  const [x,z]=campusWorld(u,v)
  return [x,y,z]
}

export function drawMainLawn(batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number,pigment:Color,kind:number)=>void) {
  drawHallGarden(batch,geo,pave)
  drawServiceGarden(batch,geo,pave)
  drawHallDrive(batch,geo,pave)
  const strip=(l:number,r:number,a:number,b:number,tint=slab,offset=0)=>
    pave([campusWorld(l,a),campusWorld(r,a),campusWorld(r,b),campusWorld(l,b)],lawnLift+offset,tint,20)
  const depth=(lawnCrest-lawnToe)/lawnSteps, rise=lawnRise/lawnSteps
  const base=lawnBase+lawnLift
  strip(-60,60,115.25,117.45)
  strip(-60,60,lawnCrest,128)
  for(const {u,half} of lawnFlights){
    const l=u-half,r=u+half
    const start=Math.abs(u)<1 ? 78 : 117.45
    strip(l,r,start,lawnToe,joint,.002)
    for(let end=lawnToe;end>start;end-=1.23){
      const begin=Math.max(start,end-1.21)
      const columns=half>3?6:3, width=(r-l)/columns
      for(let col=0;col<columns;col++){
        if(end>begin)strip(l+col*width+.012,l+(col+1)*width-.012,begin,end,slab,.015)
      }
    }
    for(let i=0;i<lawnSteps;i++){
      const v=lawnToe+i*depth,y=base+(i+1)*rise
      batch.quad(at(l,v,y),at(r,v,y),at(r,v+depth,y),at(l,v+depth,y),slab,up,20)
      batch.quad(at(l,v,y-rise),at(r,v,y-rise),at(r,v,y-.027),at(l,v,y-.027),face,front,20)
      batch.quad(at(l,v,y-.027),at(r,v,y-.027),at(r,v,y),at(l,v,y),cap,front,6)
    }
    for(const a of [l-cheekWidth,r]){
      const b=a+cheekWidth
      const wall=(v:number,w:number,y:number,h:number)=>{
        batch.quad(at(a,v,y),at(b,v,y),at(b,w,h),at(a,w,h),cap,up,20)
        batch.quad(at(a,v,base-.2),at(b,v,base-.2),at(b,v,y),at(a,v,y),slab,front,20)
        for(const side of [-1,1]){
          const x=side<0?a:b
          batch.quad(at(x,v,base-.2),at(x,w,base-.2),at(x,w,h),at(x,v,y),slab,
            [side*Math.cos(campusYaw),0,-side*Math.sin(campusYaw)],20)
        }
      }
      wall(lawnToe,lawnToe+.48,base+.41,base+.41)
      wall(lawnToe+.48,lawnCrest-.48,base+.51,base+lawnRise+.19)
      wall(lawnCrest-.48,lawnCrest,base+lawnRise+.29,base+lawnRise+.29)
      batch.quad(at(a,lawnCrest,base+lawnRise),at(b,lawnCrest,base+lawnRise),
        at(b,lawnCrest,base+lawnRise+.29),at(a,lawnCrest,base+lawnRise+.29),slab,[-front[0],0,-front[2]],20)
    }
  }
  const ground=(u:number,v:number)=>geo.meshHeight(...campusWorld(u,v))
  function rope(a:number,b:number,v:number){
    const n=Math.ceil((b-a)/4.5)
    for(let i=0;i<=n;i++){
      const u=a+(b-a)*i/n,y=ground(u,v)
      tube(batch,at(u,v,y),at(u,v,y+.52),.029,stake)
      if(!i)continue
      let prev=at(u-(b-a)/n,v,y+.45)
      for(let k=1;k<=6;k++){
        const t=k/6,next=at(u-(b-a)*(1-t)/n,v,y+.45-.66*t*(1-t))
        tube(batch,prev,next,.014,cord,.014,5)
        prev=next
      }
    }
  }
  for(const v of [109.8,114.9,118.1]){
    for(let i=1;i<lawnFlights.length;i++){
      const left=lawnFlights[i-1],right=lawnFlights[i]
      rope(left.u+left.half+.5,right.u-right.half-.5,v)
    }
  }
  for(const {x,z,h,seed,trained} of lawnPines){
    const origin:Vertex=[x,geo.meshHeight(x,z),z]
    if(trained)hallTopiary(batch,origin,h,seed)
    else drawSpreadingPine(batch,origin,h,seed)
  }
}
