import { Color } from 'three'
import { marniPoint, marniPole, marniWidth } from './ku-marni-layout'
import { darlingStreetPole } from './ku-darling-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const position=[-501.64,314.04] as const
const concrete=new Color('#6c6352')
const steel=new Color('#a29e88')
const cable=new Color('#2d2823')

export function kuRearUtilityBlocks(x:number,z:number,radius=0) {
  return Math.hypot(x-position[0],z-position[1])<.14+radius ||
    Math.hypot(x-darlingStreetPole[0],z-darlingStreetPole[1])<.177+radius ||
    Math.hypot(x-marniPole[0],z-marniPole[1])<.177+radius
}

export function kuRearUtilities(batch:GeometryBatch,geo:Geography,site:'gate' | 'print' | 'marni'='gate') {
  const printCorner=site!=='gate'
  const [x,z]=site==='marni' ? marniPole : site==='print' ? darlingStreetPole : position
  const y=geo.meshHeight(x,z)-.06
  const tube=(bottom:number,top:number,baseRadius:number,tipRadius:number,pigment:Color,dx=0,dz=0)=> {
    const at=(i:number,h:number,r:number):Vertex=>[x+dx+r*Math.cos(i*Math.PI/6),y+h,z+dz+r*Math.sin(i*Math.PI/6)]
    for(let side=0;side<12;side++) {
      const angle=(side+.5)*Math.PI/6
      batch.quad(at(side,bottom,baseRadius),at(side+1,bottom,baseRadius),at(side+1,top,tipRadius),at(side,top,tipRadius),
        pigment,[Math.cos(angle),0,Math.sin(angle)],20)
    }
  }
  tube(0,printCorner ? 9.08 : 7.53,printCorner ? .177 : .142,.088,concrete)
  for(const h of [.96,1.23,2.06,2.88,4.12,6.78]) tube(h,h+.062,printCorner ? .178 : .145,printCorner ? .178 : .145,steel)
  tube(6.1,6.43,.167,.166,concrete)
  tube(6.43,6.49,.172,.172,steel)
  const box=([left,bottom,near]:Vertex,[right,top,far]:Vertex)=>{
    batch.quad([left,bottom,far],[right,bottom,far],[right,top,far],[left,top,far],steel,[0,0,1],20)
    batch.quad([right,bottom,near],[left,bottom,near],[left,top,near],[right,top,near],steel,[0,0,-1],20)
    batch.quad([right,bottom,far],[right,bottom,near],[right,top,near],[right,top,far],concrete,[1,0,0],20)
    batch.quad([left,bottom,near],[left,bottom,far],[left,top,far],[left,top,near],concrete,[-1,0,0],20)
    batch.quad([left,top,near],[left,top,far],[right,top,far],[right,top,near],steel,[0,1,0],20)
  }
  if (printCorner) {
    const guard=new Color('#282824'),amber=new Color('#d5aa38')
    tube(.06,1.01,.181,.174,guard)
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4,b=a+Math.PI/9
      const at=(q:number,h:number):Vertex=>[x+.183*Math.cos(q),y+h,z+.183*Math.sin(q)]
      batch.quad(at(a,.12),at(b,.27),at(b,.84),at(a,.69),amber,[Math.cos((a+b)*.5),0,Math.sin((a+b)*.5)],6)
    }
    if(site==='print') {
      const wrap=new Color('#817e8b')
      tube(.35,1.94,.188,.18,wrap)
      for(const h of [.38,1.65,1.92,2.83]) tube(h,h+.032,.192,.192,steel)
      tube(2.84,3.01,.18,.18,steel)
      box([x-.19,y+1.55,z+.115],[x+.064,y+1.99,z+.29])
      tube(.13,1.6,.026,.026,cable,-.06,.215)
    }
    box([x-.78,y+7.96,z-.27],[x+.64,y+8.035,z+.22])
    for (const [dx,dz] of [[-.43,.01],[.36,-.07]]) {
      tube(8.033,8.76,.24,.25,steel,dx,dz)
      tube(8.69,8.785,.259,.260,concrete,dx,dz)
      tube(8.768,8.93,.065,.038,cable,dx,dz)
    }
    box([x-.27,y+5.72,z-.146],[x+.097,y+6.06,z+.17])
  }
  box([x-.29,y+3.75,z-.14],[x-.04,y+4.22,z+.13])
  box([x+.055,y+5.53,z-.17],[x+.28,y+5.93,z+.14])
  const wire=(a:Vertex,b:Vertex,sag:number,radius=.021)=>{
    const dx=b[0]-a[0],dz=b[2]-a[2],span=Math.hypot(dx,dz)
    const ux=-dz/span*radius,uz=dx/span*radius
    const sideNormal:Normal=[-dz/span,0,dx/span]
    const at=(t:number,u:number,v:number):Vertex=>[
      a[0]+t*dx+u*ux,a[1]+t*(b[1]-a[1])-4*sag*t*(1-t)+v*radius,a[2]+t*dz+u*uz,
    ]
    for(let i=0;i<10;i++) {
      const t=i/10,q=(i+1)/10
      batch.quad(at(t,0,-1),at(q,0,-1),at(q,0,1),at(t,0,1),cable,sideNormal,6)
      batch.quad(at(t,-1,0),at(q,-1,0),at(q,1,0),at(t,1,0),cable,[0,1,0],6)
    }
  }
  if (printCorner) {
    const [sx,sz]=site==='marni' ? darlingStreetPole : position,sy=geo.meshHeight(sx,sz)
    for(let lane=0;lane<4;lane++){
      const d=lane*.12
      wire([x-.04,y+8.82-d,z+d*.43],[sx-.03,sy+7.28-d,sz+d*.35],.38,.014)
    }
    if(site==='marni') {
      const [fx,fz]=marniPoint(marniWidth-.04,-.13)
      for (let strand=0; strand<4; strand++) {
        const d=strand*.08
        wire([x+.07,y+5.9+d,z-.06],[fx,y+5.62+d,fz],.24,.016)
      }
      box([x-.17,y+6.57,z-.22],[x+.91,y+6.64,z-.14])
      box([x+.79,y+6.59,z-.29],[x+1.11,y+6.67,z-.075])
      return
    }
    wire([x+.041,y+5.88,z-.06],[-502.6,y+4.55,331.2],.12,.016)
    wire([x+.09,y+6.76,z+.058],[-505.9,y+5.75,325.21],.13,.013)
    return
  }
  for(let lane=0;lane<3;lane++) {
    const gap=lane*.16
    wire([x-.09,y+7.39-gap,z],[-515.3,y+8.02-gap,289.2],.41)
    wire([x+.08,y+7.38-gap,z],[-480.6,y+8.11-gap,321.7],.52)
  }
  wire([x-.04,y+5.5,z+.11],[-511.6,y+5.20,329.7],.36,.012)
  wire([x+.06,y+5.32,z-.04],[-498.7,y+4.79,307.81],.16,.013)
}
