import { tube } from './traffic-fixtures'
import { kuPlazaRunningBond, kuTactileDots, kuTactileGuide, kuRoadAsphalt, kuRoadPaint, kuCampusBlockPavers } from './ku-street-materials'
import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { studentUnionForecourtGeometry, studentUnionLamps, studentUnionOutside, studentUnionPlanters, studentUnionSaplings, studentUnionRampRails } from './ku-student-union-forecourt'

const stone = new Color('#bfbcb1')
const brick = new Color('#9a5742')
const brickEdge = new Color('#7f4533')
const benchTop = new Color('#6b4636')
const planting = new Color('#5e713a')
const treadEdge = new Color('#d2cfc5')
const railPaint = new Color('#303635')
const warningTiles = new Color('#d0a62d')
const up: Normal = [0,1,0]

export function studentUnionForecourtMesh(
  batch: GeometryBatch, terrain: (x:number,z:number)=>number, rawHeight: (x:number,z:number)=>number,
) {
  const {at,height,across,stations,stairBottom,stairTop}=studentUnionForecourtGeometry(terrain,rawHeight)
  unionStreetFurniture(batch,terrain)
  const vertex = (u: number,v: number,treadAt=v,lift=0): Vertex => {
    const [x,z]=at(u,v)
    return [x,height(u,v,treadAt)+lift,z]
  }
  for (let i=1;i<across.length;i++) {
    const a=across[i-1],b=across[i]
    for (let j=1;j<stations.length;j++) {
      const c=stations[j-1],d=stations[j]
      const interior=(c+d)/2
      const p=vertex(a,c,interior),q=vertex(a,d,interior),r=vertex(b,d,interior),s=vertex(b,c,interior)
      const central=a>=-4 && b<=4
      batch.quad(p,q,r,s,central ? brick : stone,up,central ? kuPlazaRunningBond : 8)
      if (!central) {
        const band=Math.ceil(c-.369)+.24
        const near=Math.max(c,band),far=Math.min(d,band+.13)
        if (near<far) {
          batch.quad(vertex(a,near,interior,.014),vertex(a,far,interior,.014),
            vertex(b,far,interior,.014),vertex(b,near,interior,.014),brick,up,kuPlazaRunningBond)
        }
      }
      if (d>stairBottom && d<=stairTop) {
        const next=stations[j+1]
        const outer=(d+next)/2
        const u=vertex(a,d,outer),w=vertex(b,d,outer)
        if (Math.abs(u[1]-q[1])+Math.abs(w[1]-r[1])>.002) {
          const [x,z]=at(0,0),[nx,nz]=at(0,1)
          batch.quad(q,r,w,u,treadEdge,[nx-x,0,nz-z],20)
        }
      }
    }
  }
  const stripe=(left: number,right: number,near: number,far: number,kind=kuTactileDots)=>{
    const middle=(near+far)/2
    batch.quad(vertex(left,near,middle,.018),vertex(left,far,middle,.018),
      vertex(right,far,middle,.018),vertex(right,near,middle,.018),warningTiles,up,kind)
  }
  for (let u=-14;u<14;u+=.25) stripe(u,u+.248,6.28,6.57)
  for (let v=.36;v<stairBottom-.26;v+=.24) stripe(-.18,.18,v,v+.238,kuTactileGuide)
  stripe(-1.35,1.35,stairBottom-.33,stairBottom-.05)

  for (const {left,right,near,far} of studentUnionPlanters) {
    const top=(u: number,v: number)=>terrain(...at(u,v))+.08
    const shell=(u: number,v: number,y: number): Vertex=>{
      const [x,z]=at(u,v)
      return [x,y,z]
    }
    const rim=(u: number,v: number,lift=0)=>shell(u,v,top(u,v)+lift)
    const corners=[[left,near],[left,far],[right,far],[right,near]] as const
    const [a,b,c,d]=corners.map(([u,v])=>rim(u,v))
    batch.quad(a,b,c,d,planting,up,0)
    for (let i=0;i<corners.length;i++) {
      const [u,v]=corners[i], [nextU,nextV]=corners[(i+1)%corners.length]
      const low=vertex(u,v), nextLow=vertex(nextU,nextV)
      const high=rim(u,v), nextHigh=rim(nextU,nextV)
      const dx=nextLow[0]-low[0],dz=nextLow[2]-low[2],span=Math.hypot(dx,dz)
      batch.quad(low,nextLow,nextHigh,high,brickEdge,[dz/span,0,-dx/span],23,0,span,high[1]-low[1])
    }
    const seatHeight=.44
    for (let u=left;u<right;u+=.23) {
      const end=Math.min(u+.213,right)
      const y=height(u,near)+seatHeight
      const edge=near-.4
      batch.quad(shell(u,edge,y),shell(u,near,y),shell(end,near,y),shell(end,edge,y),benchTop,up,20)
    }
    batch.quad(rim(left,near,.05),rim(left,near+.10,.05),
      rim(right,near+.10,.05),rim(right,near,.05),brickEdge,up,20)
    const edge=near-.4
    const [x,z]=at(0,0),[nx,nz]=at(0,1)
    batch.quad(vertex(left,edge),vertex(right,edge),vertex(right,edge,edge,seatHeight),
      vertex(left,edge,edge,seatHeight),brickEdge,[x-nx,0,z-nz],23,0,right-left,seatHeight)
  }

  for(const {u,v} of studentUnionSaplings) {
    const level=terrain(...at(u,v))+.061
    const on=(x:number,d:number,y=0):Vertex=>{
      const [px,pz]=at(u+x,v+d)
      return [px,level+y,pz]
    }
    const corners=[[-.89,-.94],[-.89,.94],[.89,.94],[.89,-.94]] as const
    const bed=corners.map(([x,d])=>on(x,d))
    batch.quad(bed[0],bed[1],bed[2],bed[3],planting,up,0)
    for(const [i,[x,d]] of corners.entries()) {
      const [ex,ed]=corners[(i+1)%4]
      const a=on(x,d,.034),b=on(ex,ed,.034)
      const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz)
      batch.quad(on(x,d,-.88),on(ex,ed,-.88),b,a,brickEdge,[dz/len,0,-dx/len],23,0,len,.914)
      batch.quad(a,b,on(ex*.87,ed*.87,.034),on(x*.87,d*.87,.034),brick,up,kuPlazaRunningBond)
    }
    for(let j=0;j<3;j++) {
      const a=Math.PI*2*j/3
      tube(batch,on(Math.cos(a)*.72,Math.sin(a)*.72),on(Math.cos(a)*.08,Math.sin(a)*.08,1.55),.037,benchTop,.037,7)
    }
    for(let i=0;i<48;i++) {
      const x=Math.sin(83*i)*.64,d=Math.cos(19*i)*.71
      const tint=i%2?planting:new Color('#415a32')
      batch.tri(on(x-.05,d),on(x+.05,d),on(x+.06,d+.09,.12+(i%4)*.025),tint,up,6)
    }
  }

  // The rails span the stair noses on a continuous incline.
  for(const {u,from,to} of studentUnionRampRails) {
    const low=height(u,from),high=height(u,to)
    const rail=(v:number,lift:number):Vertex=>{
      const [x,z]=at(u,v)
      return [x,low+(high-low)*(v-from)/(to-from)+lift,z]
    }
    for(const lift of [.15,.54,.92]) {
      tube(batch,rail(from,lift),rail(to,lift),.022,railPaint,.022,8)
    }
    for(let j=0;j<=3;j++) {
      const v=from+(to-from)*j/3
      tube(batch,vertex(u,v,v,-.035),rail(v,.92),.023,railPaint,.023,8)
    }
    for(const v of [from,to]) tube(batch,vertex(u,v),vertex(u,v,v,.055),.065,railPaint,.065,10)
  }
}

// The brick border of Democracy Plaza runs slightly oblique to the building.
export function studentUnionCrossing(paint:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const at=studentUnionOutside
  const strip=(l:number,r:number,a:number,b:number,y:number,tint:Color,kind:number)=>
    paint([at(l,a),at(r,a),at(r,b),at(l,b)],y,tint,kind)
  const edge=(u:number)=>15.6966+(u+22.1046)*.01694
  const asphalt=new Color('#be6861')
  const white=new Color('#e1dbd0')
  const pavers=new Color('#aaa79d')
  // The underlying road is rendered at .11 + .065 above the terrain.
  paint([at(-24.7,10.36),at(29,10.36),at(29,edge(29)),at(-24.7,edge(-24.7))],.186,asphalt,kuRoadAsphalt)
  for(const [l,r] of [[-24.7,-3.85],[3.85,29]]) strip(l,r,6.60,10.36,.129,pavers,kuCampusBlockPavers)
  strip(-3.85,3.85,6.60,10.36,.129,brick,kuPlazaRunningBond)
  strip(-24.7,29,10.26,10.42,.202,stone,20)
  strip(-.16,.16,6.6,9.92,.15,warningTiles,kuTactileGuide)
  strip(-3.78,3.78,9.92,10.22,.15,warningTiles,kuTactileDots)
  for(let i=0;i<7;i++) {
    const v=10.62+i*.745
    strip(-3.61,3.61,v,v+.366,.207,white,kuRoadPaint)
  }
  strip(5.22,5.55,10.42,edge(5.22),.207,white,kuRoadPaint)
}

function unionStreetFurniture(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const at=studentUnionOutside
  const point=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=at(u,v)
    return [x,terrain(x,z)+h,z]
  }
  const post=new Color('#54473f')
  const lens=new Color('#efeddb')
  for(const {u,v} of studentUnionLamps) {
    const base=point(u,v,.129)[1]
    const p=(x:number,d:number,h:number):Vertex=>{
      const [px,pz]=at(u+x,v+d)
      return [px,base+h,pz]
    }
    for(const side of [-1,1]) for(const end of [-1,1]) {
      tube(batch,p(side*.087,end*.082,0),p(side*.087,end*.082,3.54),.024,post,.024,6)
    }
    for(const [low,high,r] of [[0,.12,.164],[.12,1.17,.132],[3.42,4.18,.172]]) {
      tube(batch,p(0,0,low),p(0,0,high),r,post,r,4)
    }
    tube(batch,p(0,0,3.32),p(0,0,3.44),.118,lens,.118,8)
    batch.quad(p(-.12,-.12,4.18),p(-.12,.12,4.18),p(.12,.12,4.18),p(.12,-.12,4.18),post,up,6)
  }
  const grate=new Color('#69625a'),voidTint=new Color('#28272a')
  for(const [u,v] of [[-4.65,11.83],[3.94,13.76]]) {
    const panel=(l:number,r:number,a:number,b:number,h:number,tint:Color)=>
      batch.quad(point(u+l,v+a,h),point(u+l,v+b,h),point(u+r,v+b,h),point(u+r,v+a,h),tint,up,6)
    panel(-.45,.45,-.45,.45,.193,voidTint)
    for(let i=0;i<=12;i++) {
      const x=-.45+i*.075
      panel(x-.011,x+.011,-.46,.46,.199,grate)
      panel(-.46,.46,x-.011,x+.011,.201,grate)
    }
  }
}
