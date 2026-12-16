import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { inclinePoint, tigerStair, tigerStairY, tigerStepEdges } from './ku-exit-one-approach-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const ash=new Color('#a9a69e'),stone=new Color('#797971'),cap=new Color('#b5b1a8')
const riser=new Color('#8a857c'),post=new Color('#4b4a44'),drain=new Color('#474641')
const strip=new Color('#ded7c7')

export function drawTigerStairs(batch:GeometryBatch,geo:Geography) {
  const {left,right,turn,end,exit,start,wallStart}=tigerStair
  const point=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=inclinePoint(s,d)
    return [x,y,z]
  }
  const [x,z]=inclinePoint(0,0),[a,b]=inclinePoint(-1,0)
  const wall=new Wall(batch,[x,0,z],point(0,1,0),[a-x,0,b-z],32)
  const slab=(near:number,far:number,lo:number,hi:number,l:number,r:number,color:Color,kind=21,style=1)=>
    wall.fixture(l,r,lo,hi,-far,-near,color,kind,style)

  // Approach slopes away from the subway landing. Break at the same grade changes as the walking surface.
  for(const [s,t] of [[start,1.6],[1.6,3.4],[3.4,tigerStepEdges[0]]]) {
    const y=tigerStairY(s),h=t===tigerStepEdges[0]?tigerStair.bottom:tigerStairY(t)
    wall.ramp(left,right,-t,-s,h,y,ash)
    for(const d of [left,right]) {
      wall.ramp(d-.034,d+.034,-t,-s,h+.006,y+.006,drain)
    }
  }
  const top=tigerStairY(end)
  const mast=bankHeight(4.96)+.08
  tube(batch,point(4.96,right+.01,mast-.12),point(4.96,right+.01,mast+2.87),.052,post,.038,9)
  tube(batch,point(4.96,right+.01,mast+.02),point(4.96,right+.01,mast+.16),.079,cap)
  function bankHeight(s:number) {
    return Math.max(geo.meshHeight(...inclinePoint(s,6.81))+.27,tigerStairY(s)+.12)
  }
  for(const [i,s] of tigerStepEdges.entries()) {
    const t=tigerStepEdges[i+1]??end,y=tigerStairY(s)
    slab(s,t,23.5,y-.052,left,right,riser)
    slab(s-.022,t,y-.052,y,left,right,i%3===1?cap:ash)
    slab(s+.028,s+.059,y,y+.004,left+.07,right-.07,strip,6)
    if(t-s>1) {
      for(let k=s+.56;k<t;k+=.56) slab(k,k+.006,y,y+.003,left,right,stone,6)
    }
  }
  // Turn onto the footpath running behind LG-POSCO.
  slab(turn,end,26.65,top,right,exit,ash,8)
  // Retain the uphill bank at its actual cut elevation, including the
  // sloping seam next to the station landing and the masonry behind the hedge.
  const sections=Math.ceil((turn-wallStart)/.42)
  for(let i=0;i<sections;i++) {
    const s=wallStart+i*(turn-wallStart)/sections,t=wallStart+(i+1)*(turn-wallStart)/sections
    const h=bankHeight(s),k=bankHeight(t)
    const side=wall.segment([right,-s],[right,-t])
    side.face([[0,23.2],[t-s,23.2],[t-s,k],[0,h]],0,stone,21,8)
    wall.ramp(right-.02,right+.22,-t,-s,k,h,cap)
  }
  slab(wallStart,wallStart+.04,24.36,bankHeight(wallStart),right-.02,right+.22,stone,21,8)
  for(const [s,t] of [[start,1.6],[1.6,3.4]]) {
    const edge=wall.segment([left,-s],[left,-t])
    edge.face([[0,23.4],[t-s,23.4],[t-s,tigerStairY(t)],[0,tigerStairY(s)]],0,stone,21,8)
  }
  slab(3.4,4.28,23.4,24.47,left-.015,left+.015,stone)
  const breaks=[3.41,...tigerStepEdges,turn,end]
  for(const [i,s] of breaks.slice(0,-1).entries()) {
    const t=breaks[i+1],y=tigerStairY(s)
    for(const d of [left,right]) {
      if(d===right && s>=turn) continue
      const h=y+(s<18?(d===right?.64:.13):.24)
      slab(s,t,23.55,h-.054,d-.073,d+.073,stone,21,8)
      slab(s,t,h-.054,h,d-.082,d+.082,cap)
    }
  }
  for(const [s,d,r] of [[end,left,exit-.25],[turn,right,exit-.25]]) {
    slab(s-.074,s+.074,26.65,top+.18,d,r,stone,21,8)
    slab(s-.084,s+.084,top+.18,top+.24,d,r,cap)
  }

  // Guard the exposed edges at the upper bend, leaving the walk onto the west pavement open.
  const guard=(s:number,d:number,t:number,u:number)=>{
    const n=Math.ceil(Math.hypot(t-s,u-d)/1.55)
    for(let k=0;k<=n;k++) {
      const p=s+(t-s)*k/n,q=d+(u-d)*k/n
      tube(batch,point(p,q,top+.24),point(p,q,top+1.05),.026,post)
    }
    for(const h of [.66,1.05]) tube(batch,point(s,d,top+h),point(t,u,top+h),.029,post)
  }
  guard(18,left,end,left)
  guard(18,right,turn,right)
  guard(end,left,end,exit-.25)
  guard(turn,right,turn,exit-.25)
}
