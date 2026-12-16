import { Color } from 'three'
import type { Geography, RoadSegment } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { kuExpresswayDecks } from './ku-expressway'
import { kuExpresswaySoffitDepth } from './ku-road-elevations'
import { kuBridgeConcrete, kuParapetFlutes } from './ku-street-materials'

const deckEdge = new Color('#a39d8e')
const slopedWeb = new Color('#8c8474')
const underside = new Color('#817c71')

function sectionNormal(segment:RoadSegment,adjacent?:RoadSegment):[number,number] {
  const x=-segment.dz/segment.length,z=segment.dx/segment.length
  if (!adjacent) return [x,z]
  const sx=x-adjacent.dz/adjacent.length,sz=z+adjacent.dx/adjacent.length
  const length=Math.hypot(sx,sz)
  const cosine=(sx*x+sz*z)/length
  return [sx/(length*cosine),sz/(length*cosine)]
}

function drawSoffit(deck:RoadSegment[],tile:(x:number,z:number)=>GeometryBatch,expressway:boolean) {
  for (const [i,s] of deck.entries()) {
    const {ax,az,ay,bx,bz,by,dx,dz,length}=s
    const [nx,nz]=sectionNormal(s)
    const [naX,naZ]=sectionNormal(s,deck[i-1])
    const [nbX,nbZ]=sectionNormal(s,deck[i+1])
    const half=s.road[1]*.5+.44
    // Each carriageway has its own tapered box with a flange at the deck edge.
    const profile = expressway ? [
      [-half,-.28],[-half+.80,-.46],[-half+2.04,-kuExpresswaySoffitDepth],
      [half-2.04,-kuExpresswaySoffitDepth],[half-.80,-.46],[half,-.28],
    ] : [[-half,-.27],[-half+.69,-.65],[half-.69,-.65],[half,-.27]]
    const a=(across:number,lift:number):Vertex=>[ax+naX*across,ay+lift,az+naZ*across]
    const b=(across:number,lift:number):Vertex=>[bx+nbX*across,by+lift,bz+nbZ*across]
    const batch=tile(ax,az)

    for (let j=1;j<profile.length;j++) {
      const [left,nearY]=profile[j-1],[right,farY]=profile[j]
      const width=right-left,rise=farY-nearY
      const sectionLength=Math.hypot(width,rise)
      const grade=(by-ay)/length
      const normal:Normal=[(nx*rise+dx/length*grade*width)/sectionLength,-width/sectionLength,
        (nz*rise+dz/length*grade*width)/sectionLength]
      const tint=rise===0 ? underside : Math.abs(rise)>.5 ? slopedWeb : deckEdge
      batch.quad(a(left,nearY),b(left,nearY),b(right,farY),a(right,farY),
        tint,normal,kuBridgeConcrete,0,length,sectionLength)
    }
  }
}

export function drawKuExpresswaySoffits(geo:Geography,tile:(x:number,z:number)=>GeometryBatch) {
  for (const deck of kuExpresswayDecks(geo)) drawSoffit(deck,tile,true)
  const crossStreet=geo.segments.filter(s=>s.road[5]==='회기로' && s.road[3] && s.ax>260 && s.az<-166 && s.az>-178)
  if (crossStreet.length) drawSoffit(crossStreet,tile,false)
}

// Crossheads seen from Wolgok-ro 10-gil. Align the visible shafts against the
// two mapped deck axes. Longitudinal positions and sections are photo estimates.
const pierStations = [-377,-330,-281,-235,-187] as const
const pierFoot = [[-.89,-.84],[-.70,-1.02],[.70,-1.02],[.89,-.84],
  [.89,.84],[.70,1.02],[-.70,1.02],[-.89,.84]] as const
const shaftConcrete = new Color('#a39a88')
const capConcrete = new Color('#aaa18e')
const bridgeBearing = new Color('#4a4942')

type Pier = {
  x:number
  z:number
  dx:number
  dz:number
  base:number
  head:number
}
const pierCache = new WeakMap<Geography,Pier[]>()

function kuExpresswayPiers(geo:Geography) {
  const cached=pierCache.get(geo)
  if (cached) return cached
  const northbound=kuExpresswayDecks(geo).find(deck=>deck[0].dz<0)
  const piers:Pier[]=[]
  if (northbound) {
    for (const z of pierStations) {
      const segment=northbound.find(s=>s.bz<=z && s.az>=z)
      if (!segment) continue
      const t=(z-segment.az)/segment.dz
      const x=segment.ax+segment.dx*t
      const dx=segment.dx/segment.length,dz=segment.dz/segment.length
      const head=segment.ay+(segment.by-segment.ay)*t-kuExpresswaySoffitDepth
      piers.push({x,z,dx,dz,head,base:geo.meshHeight(x,z)-.28})
    }
  }
  pierCache.set(geo,piers)
  return piers
}

export function kuExpresswayPierBlocks(geo:Geography,x:number,z:number,ground:number,radius:number,headroom:number) {
  if (x<250 || x>366 || z<-405 || z>-179) return false
  return kuExpresswayPiers(geo).some(pier=>{
    if (ground >= pier.head-1.00 || ground+headroom <= pier.base) return false
    const relX=x-pier.x,relZ=z-pier.z
    const across=Math.abs(-pier.dz*relX+pier.dx*relZ)
    const along=Math.abs(pier.dx*relX+pier.dz*relZ)
    if (across>.89+radius || along>1.02+radius) return false
    return across+along<1.72+radius*Math.SQRT2
  })
}

export function drawKuExpresswayPiers(geo:Geography,tile:(x:number,z:number)=>GeometryBatch) {
  for (const {x,z,dx,dz,base,head} of kuExpresswayPiers(geo)) {
    const neck=head-1.16
    const batch=tile(x,z)
    const vertex=(u:number,v:number,y:number):Vertex=>[x-dz*u+dx*v,y,z+dx*u+dz*v]
    for (const [i,[u,v]] of pierFoot.entries()) {
      const [nextU,nextV]=pierFoot[(i+1)%pierFoot.length]
      const du=nextU-u,dv=nextV-v
      const length=Math.hypot(du,dv)
      const normal:Normal=[(-dz*dv-dx*du)/length,0,(dx*dv-dz*du)/length]
      batch.quad(vertex(u,v,base),vertex(nextU,nextV,base),
        vertex(nextU,nextV,neck+.02),vertex(u,v,neck+.02),
        shaftConcrete,normal,kuBridgeConcrete,0,length,neck-base)
    }
    const lid = [[-2.70,-1.12],[2.70,-1.12],[2.70,1.12],[-2.70,1.12]] as const
    const stem = [[-.89,-1.02],[.89,-1.02],[.89,1.02],[-.89,1.02]] as const
    const sides:Normal[]=[[-dx,-.20,-dz],[-dz,-.53,dx],[dx,-.20,dz],[dz,-.53,-dx]]
    for (const [i,[u,v]] of lid.entries()) {
      const j=(i+1)%lid.length
      const [nextU,nextV]=lid[j]
      const [footU,footV]=stem[i],[endU,endV]=stem[j]
      batch.quad(vertex(footU,footV,neck),vertex(endU,endV,neck),
        vertex(nextU,nextV,head-.16),vertex(u,v,head-.16),
        capConcrete,sides[i],kuBridgeConcrete)
    }
    for (const u of [-1.55,1.55]) {
      for (const v of [-1.12,1.12]) {
        batch.quad(vertex(u-.36,v,head-.17),vertex(u+.36,v,head-.17),
          vertex(u+.36,v,head+.028),vertex(u-.36,v,head+.028),
          bridgeBearing,[dx*Math.sign(v),0,dz*Math.sign(v)],6)
      }
    }
  }
}

const parapetStart = -405
const parapetEnd = -185
const parapetHeight = .98
const topNormal:Normal=[0,1,0]
const parapetConcrete = new Color('#a5aaab')
const parapetPanels = new Color('#999fa3')
const parapetEdges = new Color('#aeb3b3')
type ParapetSegment = { ax:number; az:number; bx:number; bz:number }
const parapetCache = new WeakMap<Geography,ParapetSegment[]>()

function riverRoadParapet(geo:Geography) {
  const cached=parapetCache.get(geo)
  if (cached) return cached
  const road=geo.segments.filter(s=>s.road[5]==='월곡로10길' && s.az<parapetEnd && s.bz>parapetStart)
  const sections=road.map((s,i)=>{
    const from=Math.max(0,(parapetStart-s.az)/s.dz)
    const to=Math.min(1,(parapetEnd-s.az)/s.dz)
    const [nx,nz]=sectionNormal(s)
    const [ax,az]=from===0 ? sectionNormal(s,road[i-1]) : [nx,nz]
    const [bx,bz]=to===1 ? sectionNormal(s,road[i+1]) : [nx,nz]
    const edge=s.leftEdge-.66
    return {ax:s.ax+s.dx*from+ax*edge,az:s.az+s.dz*from+az*edge,
      bx:s.ax+s.dx*to+bx*edge,bz:s.az+s.dz*to+bz*edge}
  })
  parapetCache.set(geo,sections)
  return sections
}

export function kuRiverParapetBlocks(geo:Geography,x:number,z:number,ground:number,radius:number) {
  if(x<265 || x>348 || z<parapetStart-1 || z>parapetEnd+1 || ground>geo.meshHeight(x,z)+parapetHeight) return false
  return riverRoadParapet(geo).some(({ax,az,bx,bz})=>{
    const dx=bx-ax,dz=bz-az
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
    const reach=radius+.19
    return (x-ax-dx*t)**2+(z-az-dz*t)**2<reach**2
  })
}

export function drawKuRiverParapet(geo:Geography,tile:(x:number,z:number)=>GeometryBatch) {
  const sections=riverRoadParapet(geo)
  for (const [index,{ax,az,bx,bz}] of sections.entries()) {
    const dx=bx-ax,dz=bz-az,length=Math.hypot(dx,dz)
    const nx=-dz/length,nz=dx/length
    const ay=geo.meshHeight(ax,az),by=geo.meshHeight(bx,bz)
    const batch=tile(ax,az)
    const a=(offset:number,y:number):Vertex=>[ax+nx*offset,ay+y,az+nz*offset]
    const b=(offset:number,y:number):Vertex=>[bx+nx*offset,by+y,bz+nz*offset]
    const face=(offset:number,bottom:number,top:number,tint:Color,normal:Normal,kind=6)=>{
      batch.quad(a(offset,bottom),b(offset,bottom),b(offset,top),a(offset,top),
        tint,normal,kind,0,length,top-bottom)
    }
    const street:Normal=[nx,0,nz],river:Normal=[-nx,0,-nz]
    face(.17,-.26,.26,parapetConcrete,street)
    face(.138,.26,.78,parapetPanels,street,kuParapetFlutes)
    face(.183,.78,parapetHeight,parapetEdges,street)
    face(-.18,-.26,parapetHeight,parapetConcrete,river)
    batch.quad(a(-.18,parapetHeight),b(-.18,parapetHeight),
      b(.183,parapetHeight),a(.183,parapetHeight),parapetEdges,topNormal,6)
    batch.quad(a(.138,.26),b(.138,.26),b(.17,.26),a(.17,.26),parapetConcrete,topNormal,6)
    batch.quad(a(.138,.78),b(.138,.78),b(.183,.78),a(.183,.78),parapetEdges,[0,-1,0],6)
    if (index===0) batch.quad(a(-.18,-.26),a(.18,-.26),a(.18,parapetHeight),a(-.18,parapetHeight),
      parapetConcrete,[-dx/length,0,-dz/length],6)
    if (index===sections.length-1) batch.quad(b(-.18,-.26),b(.18,-.26),b(.18,parapetHeight),b(-.18,parapetHeight),
      parapetConcrete,[dx/length,0,dz/length],6)
  }
}
