import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { kuLawCafePoint } from './ku-law-cafe-layout'
import { kuLawGatePoint, kuLawGateTrees } from './ku-law-rear-gate-layout'
import { garagePines } from './ku-law-garage-layout'
import { kuEvergreenFoliage } from './ku-street-materials'
import { tube } from './traffic-fixtures'

const bark=new Color('#594336'), branch=new Color('#49392f')
const shade=new Color('#253832'), mid=new Color('#405842'), sun=new Color('#76933d')
const [ox,oz]=kuLawCafePoint(0,0), [px,pz]=kuLawCafePoint(1,0)
const ax=px-ox,az=pz-oz

// Crossed sprays stay fixed to their twigs even when looking directly up.
// Their local UVs run from the woody base to the fresh, more open tips.
function spray(batch:GeometryBatch,root:Vertex,angle:number,length:number,lift:number,tint:Color) {
  const dx=Math.cos(angle),dz=Math.sin(angle), flat=Math.sqrt(1-lift*lift)
  const offset=(u:number,v:number,h:number):Vertex=>[
    root[0]+length*(dx*u-dz*v),root[1]+length*h,root[2]+length*(dz*u+dx*v),
  ]
  for(const s of [-1,1]){
    const corner=(side:number,t:number)=>{
      const r=side*(.26+t*.11)
      return offset(t*flat-r*lift*s*.68,r*.73,t*lift+r*flat*s*.68)
    }
    const n:Normal=[dx*.6,.8,dz*.6]
    batch.quad(corner(-1,0),corner(1,0),corner(1,1),corner(-1,1),tint,n,kuEvergreenFoliage,2,1,1)
  }
}

export function drawLawPines(batch:GeometryBatch,geo:Geography){
  const foreground=garagePines.map(tree=>({...tree,point:kuLawCafePoint(tree.u,tree.d)}))
  // The gate inventory also drives the trunk colliders. Retain those roots
  // and use a sparser set of shoots on the screened second row.
  const background=kuLawGateTrees.filter(([u])=>u<0).map(([u,v,height],i)=>({
    point:kuLawGatePoint(u,v),height,radius:.16,lean:.28*Math.sin(i*2),reach:2.04,
  })).filter(({point})=>geo.walkable(...point))
  drawPineStand(batch,geo,[...foreground,...background],foreground.length)
}

type Pine={point:readonly [number,number],height:number,radius:number,lean:number,reach:number,baseY?:number}
export function drawPineStand(batch:GeometryBatch,geo:Geography,trees:Pine[],foregroundCount=0,setting:'gate'|'incline'='gate'){
  for(const [index,{point:[x,z],height,radius,lean,reach,baseY}] of trees.entries()){
    const back=index>=foregroundCount
    const ground=baseY??geo.meshHeight(x,z)
    const at=(a:number,b:number,y:number):Vertex=>[x+ax*a+az*b,ground+y,z+az*a-ax*b]
    const pier=setting==='gate' && index===0 && !back
    const phase=1.3+index*2.74
    const stem=(t:number)=>at(lean*t+.074*Math.sin(t*10+phase)*t,.21*t+.08*Math.sin(t*13)*t,t*height)
    let last=at(0,0,-.15)
    let size=radius*1.41
    for(let i=0;i<11;i++){
      const t=.05+i*.09, next=stem(t), r=radius*(1.02-t*.93)
      tube(batch,last,next,size,bark,r,9)
      last=next
      size=r
    }
    // The lower tier by the gate leans toward the road above the stone pier.
    // The higher whorls spread along the facade, clear of the garage sign.
    for(let i=0;i<21;i+=back?2:1){
      const t=back ? .28+i*.033 : .33+i*.031
      const angle=phase+2.4*i
      const front=pier && i<8
      const a=front ? -.38+.29*i : angle
      const span=reach*(.82+.17*Math.sin(i*4+phase))*(1-.61*Math.max(0,(t-.66)/.3))
      const du=front ? -1.08-.22*(i%4) : span*Math.cos(a)
      const dd=front ? 2.28+.26*(i%4) : span*.70*Math.sin(a)
      const y=back ? Math.max(3.05,height*t) : height*t
      const elbow=at(lean*t+du*.54,dd*.52+.18,y+.23)
      tube(batch,stem(t),elbow,.055-.032*t,branch,.026-.014*t,5)
      for(let j=-1;j<=1;j++){
        const side=j*span*.29
        const tip=at(lean*t+du-side*Math.sin(a),dd+.14+side*Math.cos(a),y+.42+.24*Math.cos(i+j))
        tube(batch,elbow,tip,.021,branch,.008,4)
        for(let k=0;k<(back?5:7);k++){
          const turn=phase+i*3.51+j*1.71+k*2.4
          const length=(.67+.19*Math.sin(i*3+j+k*4))*(1.22-.39*t)*(back?1.17:1)
          const lift=.13+(back ? .20 : .13)*k
          const sunlit=setting==='incline' ? t>.69 : front || (index===1 && i>11) || (pier && dd>.82)
          const tint=shade.clone().lerp(mid,.16+.6*lift+.19*Math.cos(turn))
          if(sunlit)tint.lerp(sun,(index===1 ? .09 : .22)+.41*lift)
          spray(batch,tip,turn,length,lift,tint)
        }
      }
    }
  }
}
