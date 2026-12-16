import { drawPoscoBend } from './ku-posco-bend'
import { drawTigerStairs } from './ku-tiger-stairs'
import { drawInclineEntry } from './ku-incline-entry'
import { lyceumPorchPoint } from './ku-station-court-layout'
import { drawClippedCrown } from './ku-library-walk'
import { tube } from './traffic-fixtures'
import { drawSpreadingPine } from './pruned-pines'
import { poscoWestDoor, poscoWestPoint, poscoWestPortal, poscoWestTrees, poscoWestWalk } from './ku-posco-west-layout'
import { Color, Vector3 } from 'three'
import { Wall } from './gwanak-facades'
import { kuEvergreenFoliage, kuForecourtAggregate, kuSidewalkPavers } from './ku-street-materials'
import {
  exitOneSignPost, bendHedge, bendTrees, exitOneLamp, exitOneLowerShrubs, exitOneHedge, exitOneIncline, tigerStair, tigerStairY, plantedBankY, inclinePoint, inclineY, exitOneCourtPine, exitOneCurbRails, exitOneFrontBollards, exitOneFrontPlaza, exitOneFlight, exitOneLevels, exitOneLowerLink, exitOnePassage, exitOnePassagePoint,
  exitOneRampY, exitOneStepsY, exitOneUpperWalk, exitOneLimit, exitOneMarker, exitOneTaxi, exitOneTaxiPoint,
} from './ku-exit-one-approach-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Pave = (outline:[number,number][],height:number,color:Color,kind:number)=>void
const warm = new Color('#928786')
const concrete = new Color('#bbb9b1')
const curb = new Color('#a6a5a0')
const terrazzo = new Color('#9a9592')
const pink = new Color('#936c74')
const inlay = new Color('#c4aa82')
const bark = new Color('#564535')
const stone = new Color('#8f8c85')
const rail = new Color('#948e7f')
const shadeMetal = new Color('#555a55')
const riser = new Color('#9e9b92')
const up:Normal=[0,1,0]

function ribbon(path:readonly (readonly [number,number,number])[],width=0) {
  return path.map(([x,z,w],i)=>{
    const [ax,az]=path[Math.max(0,i-1)], [bx,bz]=path[Math.min(path.length-1,i+1)]
    const n=Math.hypot(bx-ax,bz-az)
    return (side:number):[number,number]=>[x-(bz-az)*(w+width)*side/n,z+(bx-ax)*(w+width)*side/n]
  })
}
function paveRibbon(path:Parameters<typeof ribbon>[0],pave:Pave,lift:number,pigment:Color,kind:number) {
  const points=ribbon(path)
  for(const [i,from] of points.slice(0,-1).entries()) {
    const to=points[i+1]
    pave([from(-1),to(-1),to(1),from(1)],lift,pigment,kind)
  }
}

function beam(batch:GeometryBatch,a:Vertex,b:Vertex,radius:number,tint:Color) {
  const tangent=new Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
  const sideways=new Vector3(tangent.z,0,-tangent.x)
  if(sideways.lengthSq()<.001) sideways.set(1,0,0)
  sideways.normalize()
  const vertical=new Vector3().crossVectors(tangent,sideways).normalize()
  const point=(position:Vertex,segment:number):Vertex=>{
    const angle=Math.PI*segment/4
    const offset=sideways.clone().multiplyScalar(Math.cos(angle)*radius).addScaledVector(vertical,Math.sin(angle)*radius)
    return [position[0]+offset.x,position[1]+offset.y,position[2]+offset.z]
  }
  for(let i=0;i<8;i++) {
    const angle=Math.PI*(i+.5)/4
    const normal=sideways.clone().multiplyScalar(Math.cos(angle)).addScaledVector(vertical,Math.sin(angle))
    batch.quad(point(a,i),point(b,i),point(b,i+1),point(a,i+1),tint,[normal.x,normal.y,normal.z],6)
  }
}

const shrubTones=['#213623','#2f4927','#405730','#516431','#627239'].map(t=>new Color(t))

function clippedShrub(batch:GeometryBatch,x:number,y:number,z:number,h:number,r:number,seed:number) {
  const sides=16
  const rings=[[.05,.63],[.22,.94],[.55,1],[.77,.91],[.91,.66],[.98,.32],[1,0]]
  const at=(i:number,j:number):Vertex=>{
    const angle=i*2*Math.PI/sides
    const [level,width]=rings[j]
    const radius=r*width*(1+.064*Math.cos(17*i+seed+j*2))
    return [x+radius*Math.cos(angle),y+h*level+.027*width*Math.sin(7*i+seed),z+radius*Math.sin(angle)]
  }
  for(let i=0;i<sides;i++) for(let j=0;j<rings.length-1;j++) {
    const angle=(i+.5)*2*Math.PI/sides,tilt=Math.max(0,j-1)*.36
    const tone=Math.floor((j+1)*.47+1.6*(.5+.5*Math.sin(i*17+j*23+seed)))
    const normal:Normal=[Math.cos(angle)*Math.cos(tilt),Math.sin(tilt),Math.sin(angle)*Math.cos(tilt)]
    if(j===rings.length-2) batch.tri(at(i,j),at(i,j+1),at(i+1,j),shrubTones[tone],normal,kuEvergreenFoliage,1)
    else batch.quad(at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j),shrubTones[tone],normal,kuEvergreenFoliage,1)
  }
}

function drawIncline(batch:GeometryBatch,geo:Geography) {
  const {length,half,forecourt,bank}=exitOneIncline
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const at=(s:number,d:number,lift=0):Vertex=>{
    const [x,z]=inclinePoint(s,d)
    return [x,inclineY(s,d,ground)+lift,z]
  }
  const [x,z]=inclinePoint(0,0)
  const soil=new Color('#4d552f')
  for(let i=0;i<37;i++) {
    const s=5.02+i*.64,d=3.37+.19*Math.cos(i*2)
    const [x,z]=inclinePoint(s,d)
    const height=i<5 ? .56+.16*Math.cos(i*1.89) : 1.12+.36*Math.cos(i*1.89)
    clippedShrub(batch,x,plantedBankY(s,d,ground)-.15,z,height,.67,i)
    if(i%2) {
      const [a,b]=inclinePoint(s,-3.56)
      clippedShrub(batch,a,ground(a,b),b,1.32+.41*Math.sin(i*2.14),.96,i)
    }
  }
  const bankAt=(s:number,d:number):Vertex=>{
    const [x,z]=inclinePoint(s,d)
    return [x,plantedBankY(s,d,ground),z]
  }
  // Carry continuous local metres across the bend-side cut, centre and tree bed.
  // A shared origin keeps the granite joints aligned on the two different grades.
  const paving=(a:number,b:number,l:number,r:number,pt:typeof bankAt)=>{
    const p=pt(a,l),q=pt(a,r),t=pt(b,r),u=pt(b,l)
    const along=new Vector3(u[0]-p[0],u[1]-p[1],u[2]-p[2])
    const normal:Normal=new Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]).cross(along).normalize().toArray()
    batch.tri(p,q,t,concrete,normal,kuSidewalkPavers,11,[[l,a],[r,a],[r,b]])
    batch.tri(p,t,u,concrete,normal,kuSidewalkPavers,11,[[l,a],[r,b],[l,b]])
  }
  const segments=Math.ceil((length-forecourt)/.4)
  const stations=Array.from({length:segments+1},(_,i)=>forecourt+i*(length-forecourt)/segments)
  stations.push(tigerStair.start,1.6,2.9,3.31,3.4)
  stations.sort((a,b)=>a-b)
  const strips=Array.from({length:13},(_,i)=>half+i*(bank-half)/12)
  strips.push(tigerStair.left)
  strips.sort((a,b)=>a-b)
  for(let i=1;i<stations.length;i++) {
    const a=stations[i-1],b=stations[i]
    for(let j=1;j<strips.length;j++) {
      const l=strips[j-1],r=strips[j]
      if(a>=tigerStair.start && a<3.4 && l>=tigerStair.left)continue
      if(a<3.31)paving(a,b,l,r,bankAt)
      else batch.quad(bankAt(a,l),bankAt(a,r),bankAt(b,r),bankAt(b,l),soil,up,0,0,r-l,b-a)
    }
    for(const side of [-1,1]) {
      const d=side*half
      const [px,pz]=inclinePoint(0,side)
      const normal:Normal=[px-x,0,pz-z]
      const p=at(a,d),q=at(b,d)
      paving(a,b,Math.min(0,d),Math.max(0,d),at)
      // Seal both the cut and the exposed downhill edge against the original bank.
      const low=(v:Vertex):Vertex=>[v[0],Math.min(v[1],ground(v[0],v[2]))-.08,v[2]]
      const high=(v:Vertex):Vertex=>[v[0],Math.max(v[1],ground(v[0],v[2])+.23),v[2]]
      const face:Normal=p[1]>ground(p[0],p[2])+.23 ? normal : [-normal[0],0,-normal[2]]
      if(side<0) batch.quad(low(p),low(q),high(q),high(p),stone,face,21,1,b-a,high(p)[1]-low(p)[1])
      else batch.quad(p,q,bankAt(b,d),bankAt(a,d),shadeMetal,[-normal[0],0,-normal[2]],21,8)
      if(a<3.05 || b>length-4) continue
      const inner=d-side*.16
      const lip=(s:number):Vertex=>{
        const v=at(s,inner)
        v[1]+=.65
        return v
      }
      const cap=(s:number):Vertex=>{
        const v=at(s,d)
        v[1]=lip(s)[1]
        return v
      }
      batch.quad(at(a,inner),at(b,inner),lip(b),lip(a),shadeMetal,[-normal[0],0,-normal[2]],21,8,b-a,lip(a)[1]-p[1])
      batch.quad(p,q,cap(b),cap(a),shadeMetal,normal,21,8)
      batch.quad(cap(a),cap(b),lip(b),lip(a),curb,up,6)
    }
  }
}

export function drawExitOneApproach(batch:GeometryBatch,geo:Geography,pave:Pave) {
  drawExitPlaza(batch,geo,pave)
  drawIncline(batch,geo)
  drawInclineEntry(batch,geo)
  drawTigerStairs(batch,geo)
  for(let i=0;i<30;i++) {
    const s=5.15+i*.81
    for(const d of [4.34,7.14]) {
      const [x,z]=inclinePoint(s,d)
      const y=tigerStairY(s)
      const base=d<5?y-.15:Math.max(y,geo.meshHeight(x,z))+.04
      if(d<5) {
        const [a,b]=inclinePoint(s+.81,d)
        const bank=new Wall(batch,[x,base,z],[a,base,b],[(b-z)/.81,0,(x-a)/.81],5)
        bank.fixture(-.405,.405,plantedBankY(s,d,(u,v)=>geo.meshHeight(u,v))-base-.18,.08,-.40,.40,shadeMetal,21,8)
      }
      clippedShrub(batch,x,base,z,.82+.28*Math.cos(i*2.13+d),.46,i)
    }
  }
  // Keep the bend's first edge perpendicular to the straight section.
  const lower=ribbon(exitOneLowerLink)
  lower[3]=side=>inclinePoint(exitOneIncline.length,side*exitOneIncline.half)
  for(let i=3;i<lower.length-1;i++) {
    const a=lower[i],b=lower[i+1]
    pave([a(-1),b(-1),b(1),a(1)],.22,warm,kuSidewalkPavers)
  }
  paveRibbon(exitOneUpperWalk,pave,.27,pink,kuSidewalkPavers)
  paveRibbon(poscoWestWalk,pave,.25,pink,kuSidewalkPavers)
  paveRibbon([exitOneUpperWalk[exitOneUpperWalk.length-1],poscoWestWalk[poscoWestWalk.length-1]],
    pave,.244,pink,kuSidewalkPavers)
  const {left:doorLeft,right:doorRight}=poscoWestPortal
  const entry=(l:number,r:number,a:number,b:number,lift:number,tint:Color,kind:number)=>
    pave([[l,a],[r,a],[r,b],[l,b]].map(([u,d])=>poscoWestPoint(u,d)),lift,tint,kind)
  entry(doorLeft-.13,doorRight+.13,-2.49,.01,.242,concrete,kuSidewalkPavers)
  entry(poscoWestDoor-.16,poscoWestDoor+.16,-2.44,-.05,.272,inlay,8)
  for(const [i,[x,z,height]] of poscoWestTrees.entries()) {
    drawSpreadingPine(batch,[x,geo.meshHeight(x,z)+.07,z],height,i)
  }
  const foliage=new Color('#405630')
  // Carry the stone walk around the corner past the bike rack.
  const corner=inclinePoint(31.56,15.30)
  paveRibbon([[...corner, .94],[-29.28,22.90,1.04],[-31.91,25.95,1.24]],pave,.255,concrete,kuSidewalkPavers)
  for(let i=0;i<7;i++) {
    const [x,z]=poscoWestPoint(5.94+i*.66,-1.11-.13*Math.sin(i))
    const shrub=new Wall(batch,[x,geo.meshHeight(x,z),z],[x+1,geo.meshHeight(x,z),z],[0,0,-1],.67)
    const height=.41+.08*Math.cos(i*3.4)
    shrub.round(0,0,.02,height,.45,.33,foliage,foliage,29)
    shrub.leaves(0,0,.07,height+.15,.69)
  }
  drawPoscoBend(batch,geo,pave)
  const edges=ribbon(exitOneUpperWalk)
  for(const [i,edge] of edges.slice(0,-1).entries()) {
    const [x,z]=edge(0),[nx,nz]=edges[i+1](0)
    const length=Math.hypot(nx-x,nz-z),dx=(nx-x)/length,dz=(nz-z)/length
    const count=Math.max(1,Math.round(length/1.25))
    for(let j=0;j<count;j++) {
      const s=(j+.5)*length/count
      const tile=(u:number,d:number):[number,number]=>[x+u*dx-d*dz,z+u*dz+d*dx]
      for(const offset of [-.85,0,.85]) {
        const t=s+(offset===0 ? .31 : -.15)
        pave([tile(t-.095,offset-.12),tile(t+.095,offset-.12),
          tile(t+.095,offset+.12),tile(t-.095,offset+.12)],.287,inlay,6)
      }
    }
  }

  const {top,bottom}=exitOneLevels((x,z)=>geo.meshHeight(x,z))
  const {run,left,division,right}=exitOnePassage
  const vertex=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=exitOnePassagePoint(u,d)
    return [x,y,z]
  }
  const ramp=(u:number)=>exitOneRampY(u,top,bottom)
  const steps=(u:number)=>exitOneStepsY(u,top,bottom)
  // The top of the bank is level with the landing even where the terrain
  // grid falls sharply. Keep the root ball and hedge above the retaining wall.
  function crown(x:number,z:number,y:number,r:number,h:number,seed:number) {
    drawClippedCrown(batch,[x,y,z],r,h,seed,true)
  }
  for(const [i,[x,z]] of exitOneHedge.entries()) {
    const base=Math.max(geo.meshHeight(x,z),steps(.52+i*.49)-.07)
    const h=1.64+.13*Math.cos(i*2.13)
    crown(x,z,base+h*.32,.53,h*.38,i+7)
    crown(x,z,base+h*.61,.53,h*.52,i)
  }
  for(const [i,[x,z,h]] of bendTrees.entries()) {
    const base=geo.meshHeight(x,z)
    const root:Vertex=[x,base-.05,z]
    if(i<4) {
      const trunk=(t:number):Vertex=>[x+.22*Math.sin(t*4+i)*t,base+h*t,z+.42*Math.sin(i+t*3)*t]
      for(let n=0;n<6;n++)tube(batch,n===0?root:trunk(n/6),trunk((n+1)/6),.194-.027*n,bark,.167-.027*n,9)
      for(let j=0;j<10;j++) {
        const a=2.4*j+i
        const fraction=.49+j*.055,reach=2.42-j*.187
        const stem=trunk(fraction-.09)
        const joint:Vertex=[stem[0]+reach*.54*Math.cos(a),base+h*fraction-.41,stem[2]+reach*.54*Math.sin(a)]
        tube(batch,stem,joint,.067,bark,.041,7)
        for(const side of [-1,1]) {
          const turn=a+side*.29
          const tip:Vertex=[stem[0]+reach*Math.cos(turn),base+h*fraction+side*.13,stem[2]+reach*Math.sin(turn)]
          tube(batch,joint,tip,.041,bark,.021,6)
          crown(tip[0],tip[2],tip[1]+.22,.72+.17*Math.cos(i+j),.48+.09*side,i+j+side+1)
        }
      }
    } else {
      const fork:Vertex=[x+.24*Math.sin(i),base+h*.38,z-.17]
      beam(batch,root,fork,.152,bark)
      for(let j=0;j<7;j++) {
        const a=2.41*j+i,spread=h*(.31-.031*j)
        const end:Vertex=[x+spread*Math.cos(a),base+h*(.56+.055*j),z+spread*Math.sin(a)]
        const elbow:Vertex=[fork[0]+spread*.4*Math.cos(a),end[1]-.92,fork[2]+spread*.4*Math.sin(a)]
        beam(batch,fork,elbow,.082,bark)
        beam(batch,elbow,end,.049,bark)
        crown(end[0],end[2],end[1],1.11+.78*Math.sin(j*4+i)**2,.72+.45*Math.cos(i+j)**2,i*7+j)
      }
    }
  }
  for(let i=0;i<17;i++) {
    const s=1.61+i*.78,d=-3.77-.23*Math.sin(i*4.2)
    const [x,z]=exitOnePassagePoint(s,d)
    const base=geo.meshHeight(x,z)
    const y=Math.max(ramp(s)+.47,base+.51)+.24*Math.sin(i*2.41)
    crown(x,z,y,.98,.63,i)
    crown(x,z-.64,y+.28,.84,.77,i+3)
  }
  // Two hedges flank the stone path south of the stairs.
  for(const [i,[x,z]] of bendHedge.entries()) {
    const y=geo.meshHeight(x,z)
    crown(x,z,y+.64,.59,.74,i)
    crown(x,z,y+1.24,.55,.55,i+1)
  }
  const flat=(a:number,b:number,l:number,r:number,ya:number,yb:number,tint:Color,kind=6)=>
    batch.quad(vertex(a,l,ya),vertex(a,r,ya),vertex(b,r,yb),vertex(b,l,yb),tint,up,kind,0,r-l,b-a)
  flat(-.82,1,left,right,top,top,concrete,kuForecourtAggregate)
  flat(1,run-.92,left,division,top,bottom,concrete,kuForecourtAggregate)
  flat(run-.92,run+.75,left,division,bottom,bottom,concrete,kuForecourtAggregate)

  let start=1
  for(const flight of exitOneFlight) {
    if(start<flight.from) flat(start,flight.from,division,right,steps(start),steps(start),concrete,kuSidewalkPavers)
    const spacing=(flight.to-flight.from)/flight.treads
    for(let i=0;i<flight.treads;i++) {
      const a=flight.from+i*spacing,b=a+spacing,y=steps(a),next=steps(b)
      flat(a,b,division,right,y,y,terrazzo,kuForecourtAggregate)
      flat(b-.053,b,division+.035,right-.035,y+.012,y+.012,curb)
      const [px,pz]=exitOnePassagePoint(a,0),[qx,qz]=exitOnePassagePoint(b,0)
      batch.quad(vertex(b,division,y),vertex(b,right,y),vertex(b,right,next),vertex(b,division,next),
        riser,[(qx-px)/spacing,0,(qz-pz)/spacing],6)
    }
    start=flight.to
  }
  flat(start,run+.75,division,right,bottom,bottom,concrete,kuSidewalkPavers)

  // Narrow grooves run down the upper landing before the first stair.
  for(let i=0;i<22;i++) {
    const d=division+.13+i*.106
    flat(-.69,.94,d,d+.024,top+.011,top+.011,curb)
  }
  for(let i=0;i<6;i++) {
    const d=left+.14+i*.52
    flat(-.73,.96,d,d+.012,top+.01,top+.01,stone)
  }
  const sideWall=(d:number,isRight:boolean)=>{
    const count=Math.ceil(run/.47)
    for(let i=0;i<count;i++) {
      const a=i*run/count,b=(i+1)*run/count
      const q=isRight ? steps : ramp
      const profile=isRight ? (a<1.31 ? .73 : a<5.65 ? 1.72 : a<9.05 ? 1.03 : a<12.30 ? .76 : .44) : .49
      const bottomA=q(a)-.25,bottomB=q(b)-.25,topA=q(a)+profile,topB=q(b)+profile
      const width=isRight ? .34 : -.27
      const [x,z]=exitOnePassagePoint(a,d),[ox,oz]=exitOnePassagePoint(a,d+width)
      const normal:Normal=[(x-ox)/Math.abs(width),0,(z-oz)/Math.abs(width)]
      batch.quad(vertex(a,d,bottomA),vertex(b,d,bottomB),vertex(b,d,topB),vertex(a,d,topA),stone,normal,21,1,b-a,profile+.25)
      batch.quad(vertex(b,d+width,bottomB),vertex(a,d+width,bottomA),vertex(a,d+width,topA),vertex(b,d+width,topB),
        stone,[-normal[0],0,-normal[2]],21,1,b-a,profile+.25)
      batch.quad(vertex(a,d,topA),vertex(b,d,topB),vertex(b,d+width,topB),vertex(a,d+width,topA),curb,up,6)
      for(let row=1;row*.19<profile;row++) {
        const q=row*.19
        const offset=isRight?-.008:.008
        batch.quad(vertex(a,d+offset,topA-q),vertex(b,d+offset,topB-q),vertex(b,d+offset,topB-q+.014),
          vertex(a,d+offset,topA-q+.014),shadeMetal,normal,6)
      }
      batch.quad(vertex(a,d,bottomA),vertex(a,d,topA),vertex(a,d+width,topA),vertex(a,d+width,bottomA),stone,[-normal[2],0,normal[0]],21)
    }
  }
  const [lx,lz]=exitOneLamp
  const pole=new Color('#b9bbb7'), shade=new Color('#555c5a')
  const lamp=new Wall(batch,[lx,top,lz],[lx+1,top,lz],[0,0,-1],3.74)
  lamp.fixture(-.103,.103,-.52,.20,-.103,.103,shade)
  lamp.fixture(-.057,.057,.20,3.54,-.057,.057,pole)
  lamp.fixture(-.58,.06,3.48,3.57,-.10,.10,pole)
  lamp.fixture(-.55,-.13,3.44,3.48,-.085,.085,concrete)

  for(const [i,[x,z,s]] of exitOneLowerShrubs.entries()) {
    const ground=geo.meshHeight(x,z)
    const base=Math.max(ground,steps(s)-.10)
    const shrub=new Wall(batch,[x,base,z],[x+1,base,z],[0,0,-1],1.5)
    const h=1.17+.11*Math.sin(i*1.73)
    shrub.round(0,0,ground-base-.05,.31,.10,.065,rail,rail,6)
    clippedShrub(batch,x,base,z,h,.39,i)
  }
  // Thin dark reveals between ashlar blocks, staggered by half a unit.
  for(const [d,profile] of [[left,.49],[right,.73]]) {
    for(let j=0;j<Math.floor(profile/.19);j++) {
      for(let i=0;i<2;i++) {
        const a=.12+.49*i+.22*(j%2),q=top+profile-j*.19
        const e=d+(d===left?.01:-.01)
        batch.quad(vertex(a,e,q-.19),vertex(a+.012,e,q-.19),vertex(a+.012,e,q),vertex(a,e,q),
          shadeMetal,[0,0,d===left?1:-1],6)
      }
    }
  }
  const [x,z]=exitOneSignPost
  const post=new Wall(batch,[x,geo.meshHeight(x,z),z],[x+1,geo.meshHeight(x,z),z],[0,0,-1],4.1)
  post.round(0,0,-.05,3.78,.059,.04,rail,rail,6)
  post.fixture(-.39,.39,3.47,3.68,-.082,.082,bark)
  post.fixture(-.33,.33,3.54,3.58,-.088,.088,curb)
  sideWall(left,false)
  sideWall(right,true)

  for(const [d,start,end] of [[left+.085,1.17,run-1.27],[division,.48,run-.66]]) {
    const count=Math.ceil((end-start)/1.06)
    for(let i=0;i<=count;i++) {
      const at=start+(end-start)*i/count
      const y=ramp(at)
      beam(batch,vertex(at,d,y+.024),vertex(at,d,y+.90),.027,rail)
      if(i===count) break
      const next=start+(end-start)*(i+1)/count
      for(const high of [.52,.86]) beam(batch,vertex(at,d,y+high),vertex(next,d,ramp(next)+high),.024,rail)
    }
  }
}

function drawExitPlaza(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const plaza=exitOneFrontPlaza
  // Split at the Lyceum corner to keep the stone apron distinct from the taxi paving.
  const paving=new Color('#b7afa2'),stripe=new Color('#817d75')
  const lower=[...plaza.slice(0,3),...plaza.slice(5)]
  pave(lower.map(([x,z])=>[x,z]),.223,concrete,kuSidewalkPavers)
  pave(plaza.slice(2,6).map(([x,z])=>[x,z]),.223,paving,kuSidewalkPavers)
  for(let i=0;i<5;i++) {
    const u=i*1.65+.65
    const p=(s:number,d:number)=>lyceumPorchPoint(s,-d)
    pave([p(0,u),p(15.8,u),p(15.8,u+.22),p(0,u+.22)],.242,stripe,kuSidewalkPavers)
  }
  const [px,pz]=exitOneCourtPine
  drawSpreadingPine(batch,[px,geo.meshHeight(px,pz)+.235,pz],5.65,1)
  const hedge=new Color('#536536')
  for(let i=-2;i<=2;i++) for(const side of [-1,1]) {
    const x=px+i*.58,z=pz+side*.72,y=geo.meshHeight(x,z)+.215
    const bush=new Wall(batch,[x,y,z],[x+1,y,z],[0,0,-1],.6)
    bush.round(0,0,0,.41,.43,.36,hedge,hedge,29)
    bush.leaves(0,0,.12,.43,.51)
  }
  const point=(x:number,z:number,up:number):Vertex=>[x,geo.meshHeight(x,z)+up,z]
  for(const [[ax,az],[bx,bz]] of exitOneCurbRails) {
    const length=Math.hypot(bx-ax,bz-az),count=Math.ceil(length/1.75)
    for(let i=0;i<=count;i++) {
      const t=i/count,x=ax+(bx-ax)*t,z=az+(bz-az)*t
      beam(batch,point(x,z,.23),point(x,z,1.12),.040,rail)
      if(i===count) break
      const next=t+1/count,a=ax+(bx-ax)*next,b=az+(bz-az)*next
      for(const y of [.44,.67,.89,1.09]) beam(batch,point(x,z,y),point(a,b,y),.023,shadeMetal)
    }
  }
  const normals:Normal[]=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]]
  for(const [x,z] of exitOneFrontBollards) {
    const corners=[[x-.29,z-.29],[x+.29,z-.29],[x+.29,z+.29],[x-.29,z+.29]]
    const low=corners.map(([u,v])=>point(u,v,.21))
    const high=corners.map(([u,v])=>point(u,v,.66))
    batch.quad(high[3],high[2],high[1],high[0],curb,up,21)
    for(let i=0;i<4;i++) {
      const j=(i+1)%4
      batch.quad(low[i],low[j],high[j],high[i],stone,normals[i],21,1,.58,.45)
    }
  }
}

export function drawExitOneStreetFixtures(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography) {
  const mast=new Color('#adb2ad'), marker=new Color('#2e626b')
  const taxiOrange=new Color('#d5993f'), shelterBlack=new Color('#3d4440')
  const glass=new Color('#9cafaa'), information=new Color('#a3b7b7')
  const [mx,mz]=exitOneMarker.point
  const my=geo.meshHeight(mx,mz)+.223
  beam(batch,[mx,my,mz],[mx,my+exitOneMarker.bottom+.031,mz],.091,mast)
  const pylon=new Wall(batch,[mx-exitOneMarker.half,my,mz-exitOneMarker.half],
    [mx+exitOneMarker.half,my,mz-exitOneMarker.half],[0,0,-1],exitOneMarker.top)
  pylon.fixture(0,exitOneMarker.half*2,exitOneMarker.bottom,exitOneMarker.top,-exitOneMarker.half*2,0,marker)

  const [sx,sz]=exitOneLimit.point
  const sy=geo.meshHeight(sx,sz)
  beam(batch,[sx,sy,sz],[sx,sy+exitOneLimit.center+.08,sz],.057,mast)
  const [x,z]=exitOneTaxi.point
  const y=geo.meshHeight(x,z)+.223
  const [dx,dz]=exitOneTaxi.tangent
  const n:Normal=[-dz,0,dx]
  const [a,b]=exitOneTaxiPoint(-exitOneTaxi.length*.5,0)
  const [c,d]=exitOneTaxiPoint(exitOneTaxi.length*.5,0)
  const shelter=new Wall(batch,[a,y,b],[c,y,d],n,3.3)
  const w=shelter.width
  const roofEdge=exitOneTaxi.roofDepth*.5
  shelter.fixture(-.14,w+.122,2.26,2.385,-roofEdge,roofEdge,mast)
  const taxiPanel=exitOneTaxi.taxiPanel
  shelter.fixture(taxiPanel.left,taxiPanel.right,.04,2.30,-.604,.665,taxiOrange)
  shelter.fixture(taxiPanel.left,taxiPanel.right,2.34,3.21,-.49,taxiPanel.face-.006,information)
  shelter.fixture(.21,1.54,.14,2.17,-.579,-.532,shelterBlack)
  shelter.surface(.25,1.49,.34,2.08,taxiOrange,-.52,6)
  for(const u of [1.64,w-.091]) {
    shelter.fixture(u-.028,u+.028,0,2.277,-.602,-.531,shelterBlack)
    shelter.fixture(u-.051,u+.051,.035,.483,-.483,-.117,shelterBlack)
  }
  for(const h of [.52,2.17]) shelter.fixture(1.63,w-.064,h,h+.041,-.602,-.527,shelterBlack)
  shelter.translucentPane(glazing,1.664,w-.111,.561,2.167,glass,-.569,.27)
  shelter.fixture(1.59,w-.034,.460,.529,-.516,-.045,mast)
  shelter.surface(w*.524,w*.642,1.23,1.91,information,-.551,6)
  shelter.surface(w*.658,w*.840,1.16,1.98,new Color('#d1c9ad'),-.549,6)
  shelter.surface(w*.857,w*.953,1.36,1.87,information,-.548,6)
}
