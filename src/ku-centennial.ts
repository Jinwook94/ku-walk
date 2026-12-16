import { Color, ShapeUtils, Vector2, Vector3 } from 'three'
import { drawMuseumRotunda } from './ku-museum-rotunda'
import { drawCrimsonStore } from './ku-crimson-store'
import { Wall } from './gwanak-facades'
import { kuForecourtAggregate, kuSidewalkPavers } from './ku-street-materials'
import {
  centennialCourt, centennialBrickLift, centennialArcadeLevel, centennialEastArcade, centennialEntrances, centennialFront, centennialPoint,
  museumDepth, museumDoors, museumFloor, museumPoint, museumStep, crimsonStore, storePoint, centennialRear, centennialSide, centennialSouthArcade, centennialStepY,
} from './ku-centennial-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const granite=new Color('#a6a398')
const cutStone=new Color('#b7b3a8')
const sill=new Color('#bab6ab')
const grout=new Color('#918d84')
const shade=new Color('#676760')
const glass=new Color('#456072')
const black=new Color('#333a3a')
const iron=new Color('#5a554c')
const yellow=new Color('#c7aa47')
const tile=new Color('#90776a')
const tileAccent=new Color('#a29a83')
const roof=new Color('#626b6a')
const up:Normal=[0,1,0]
const stoneKind=21,rough=9.35

function windowRect(wall:Wall,l:number,r:number,low:number,high:number) {
  wall.fixture(l-.13,r+.13,low-.11,high+.12,-.25,.075,cutStone,stoneKind,1)
  wall.glass(l,r,low,high,glass,5,.090,.50)
  wall.fixture(l-.21,r+.21,high+.11,high+.21,-.08,.24,sill,stoneKind,1)
  wall.fixture(l-.10,r+.10,high-.09,high,.081,.132,shade)
  const mid=(l+r)*.5
  wall.fixture(mid-.05,mid+.05,low,high,.086,.119,black)
  wall.fixture(l-.16,r+.16,low-.14,low-.040,-.13,.135,sill,stoneKind,1)
}

function gothicWindow(wall:Wall,l:number,r:number,sillY:number,spring:number,archRise:number) {
  const center=(l+r)*.5,half=(r-l)*.5
  const profile=(t:number)=>spring+archRise*Math.pow(Math.max(0,1-Math.abs(t)),.59)
  wall.glass(l,r,sillY,spring,glass,4,.078,.48)
  for(let i=0;i<16;i++) {
    const a=-1+i/8,b=-1+(i+1)/8
    const x=center+a*half,y=center+b*half
    const p=profile(a),q=profile(b)
    wall.face([[x,spring],[y,spring],[y,q],[x,p]],.078,glass,22,.49)
    wall.face([[x,p],[y,q],[y,q+.132],[x,p+.132]],.109,sill,stoneKind,1)
  }
  for(const u of [l,r]) wall.fixture(u-.055,u+.055,sillY,spring,-.02,.128,sill,stoneKind,1)
  wall.fixture(center-.045,center+.045,sillY,spring+.12,.075,.14,sill,stoneKind,1)
  // Fork the centre mullion into two curved stone ribs below the pointed head.
  for(const direction of [-1,1]) {
    const rib=(t:number)=>[center+direction*half*.72*t*t,spring+.09+archRise*.39*(2*t-t*t)] as const
    for(let i=0;i<6;i++) {
      const [a,b]=rib(i/6),[c,d]=rib((i+1)/6)
      wall.face([[a,b],[c,d],[c-direction*.08,d+.07],[a-direction*.08,b+.07]],.138,sill,stoneKind,1)
    }
  }
  wall.disc(center,spring+archRise*.74,.119,.145,cutStone)
  wall.fixture(l-.15,r+.15,sillY-.111,sillY-.038,-.14,.153,sill,stoneKind,1)
}

type Entry=typeof centennialFront
type Arcade=typeof centennialEastArcade | typeof centennialSouthArcade
type Panel={l:number,r:number,low:number,high:number}
const pointsFor=(ring:number[])=>Array.from({length:ring.length/2},(_,i)=>new Vector2(ring[2*i],ring[2*i+1]))

function makeWall(batch:GeometryBatch,base:number,a:Vector2,b:Vector2,height:number) {
  const w=a.distanceTo(b)
  return new Wall(batch,[a.x,base,a.y],[b.x,base,b.y],[(a.y-b.y)/w,0,(b.x-a.x)/w],height)
}

export function drawCentennialHall(batch:GeometryBatch,geo:Geography,ring:number[],holes:number[][],base:number,height:number,sign:number) {
  const shell=pointsFor(ring),inner=holes.map(pointsFor),vertices=shell.concat(...inner)
  const toRoof=(index:number):Vertex=>[vertices[index].x,base+height,vertices[index].y]
  for(const [a,b,c] of ShapeUtils.triangulateShape(shell,inner)) batch.tri(toRoof(a),toRoof(b),toRoof(c),roof,up,stoneKind)
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  for(const [i,a] of shell.entries()) {
    if(i>6 && i<=9) continue
    const b=i===6 ? shell[10] : shell[(i+1)%shell.length]
    const entry=i===3 ? centennialFront : i===6 ? centennialSide : i===10 ? centennialRear : undefined
    const arcade=i===3 ? centennialSouthArcade : i===4 ? centennialEastArcade : undefined
    const wall=makeWall(batch,base,a,b,height)
    const lower=Math.min(ground(a.x,a.y),ground(b.x,b.y))-base-.60
    drawStoneFacade(wall,base,lower,entry,arcade,ground,i)
    if(i===4)drawMuseumEast(batch,base+height-museumFloor,sign)
    if(i===5){
      museumBay(batch,wall.raisedBy(museumFloor-base),storePoint,2.23,base+height-museumFloor)
      drawCrimsonStore(batch,sign)
    }
    if(arcade) drawArcade(batch,base,arcade,ground)
    if(entry) drawPortal(batch,entry,sign)
  }
  for(const hole of inner) for(const [i,a] of hole.entries()) {
    const b=hole[(i+1)%hole.length]
    const wall=makeWall(batch,base,b,a,height)
    wall.surface(0,wall.width,-2,height,granite,0,stoneKind,rough)
  }
}

function arcadeHead(arc:Arcade,ground:(x:number,z:number)=>number) {
  return Math.max(...Array.from({length:arc.bays+1},(_,i)=>
    centennialArcadeLevel(arc,arc.from+(arc.to-arc.from)*i/arc.bays,ground)))+4.08
}

function drawStoneFacade(wall:Wall,base:number,ground:number,entry:Entry|undefined,arcade:Arcade|undefined,
  land:(x:number,z:number)=>number,face:number) {
  const w=face===4?wall.width-7.5:wall.width,h=wall.height
  const portal=face===5 ? {l:crimsonStore.left,r:crimsonStore.right,low:ground,high:crimsonStore.floor-base+4.24} : entry && {l:entry.u-entry.span/2,r:entry.u+entry.span/2,low:Math.min(ground,entry.floor-base-.43),high:entry.floor-base+4.20}
  const recess=arcade && {l:arcade.from,r:arcade.to,low:ground,high:arcadeHead(arcade,land)-base}
  const maxHead=Math.max(-4,portal?.high ?? -4,recess?.high ?? -4)
  const sillBase=Math.max(2.02,maxHead+.66,(portal?.high ?? -4)+1.06)
  const top=h-1.0
  const split=[0,...[portal,recess].filter((p):p is Panel=>p!==undefined).flatMap(p=>[p.l,p.r]),w].sort((a,b)=>a-b)
  for(let i=1;i<split.length;i++) {
    const l=split[i-1],r=split[i],mid=(l+r)*.5
    const opening=[portal,recess].find(p=>p && mid>p.l && mid<p.r)
    if (opening) wall.surface(l,r,opening.high,sillBase,granite,0,stoneKind,rough)
    else wall.surface(l,r,ground,sillBase,granite,0,stoneKind,rough)
  }

  const edges=face===4?[0,3.8,7.6,11.4,15.2,19.1,w]:face===5?[0,2.45,...Array.from({length:5},(_,i)=>crimsonStore.left+i*crimsonStore.bay),w]:undefined
  const count=edges?edges.length-1:Math.max(1,Math.round(w/3.82)),bay=w/count
  const height=Math.max(3,top-sillBase)
  for(let i=0;i<count;i++) {
    const l=edges?.[i]??i*bay,r=edges?.[i+1]??(i+1)*bay,mid=(l+r)*.5
    wall.surface(l,r,sillBase,top,granite,-.062,stoneKind,rough)
    wall.fixture(l+.02,l+Math.min(.40,bay*.17),sillBase-.12,top+.08,-.11,.147,granite,stoneKind,rough)
    if (i===count-1) wall.fixture(r-.36,r,sillBase-.12,top+.08,-.11,.151,granite,stoneKind,rough)
    if((face===4 && i===count-1) || (face===5 && i<2))continue
    const width=Math.min(1.13,(r-l)*.33)
    for(const [bottom,head] of [[.034,.276],[.355,.597]]) {
      windowRect(wall,mid-width,mid+width,sillBase+bottom*height,sillBase+head*height)
    }
    const archFloor=sillBase+.680*height
    gothicWindow(wall,mid-width,mid+width,archFloor,archFloor+.204*height,.094*height)
    if(![portal,recess].some(block=>block && mid+width>block.l && mid-width<block.r)) {
      const lower=Math.max(ground+.58,sillBase-3.55)
      if(sillBase-lower>1.41) windowRect(wall,mid-width,mid+width,lower,sillBase-.44)
    }
  }
  if(face===3 || face===10) {
    const center=face===3 ? 5.72 : centennialRear.u
    const wing=3.7
    for(const offset of [-wing,wing]) {
      const a=Math.max(.03,center+offset-1.03),b=Math.min(w-.03,center+offset+1.03)
      if (b-a<.31) continue
      wall.fixture(a,b,top-.23,h+1.31,-2.09,.35,granite,stoneKind,rough)
      wall.fixture(a-.07,b+.07,h+1.07,h+1.34,-2.16,.42,sill,stoneKind,1)
      for(let u=a+.09;u<b-.19;u+=.77) wall.fixture(u,u+.44,h+1.31,h+1.66,-2.17,.44,cutStone,stoneKind,1)
    }
  }
  wall.fixture(0,w,top-.089,top+.093,-.11,.15,sill,stoneKind,1)
  wall.fixture(0,w,top,h+.10,-.11,.05,granite,stoneKind,rough)
  wall.fixture(0,w,h-.104,h+.166,-.10,.24,cutStone,stoneKind,1)
  for(let u=.24;u<w-.51;u+=1.21) wall.fixture(u,u+.58,h+.15,h+.48,-.30,.23,cutStone,stoneKind,1)

}

function drawPortal(batch:GeometryBatch,entry:Entry,sign:number) {
  const {u,span,depth,floor,apron,steps}=entry
  const l=u-span/2,r=u+span/2
  const point=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=centennialPoint(entry,s,d)
    return [x,y+floor,z]
  }
  const wall=new Wall(batch,point(0,0,0),point(1,0,0),[-entry.dz,0,entry.dx],4.25)
  const high=4.20
  wall.entrance(l,r,0,high,depth,shade,cutStone)
  wall.shopfront(l+.20,r-.20,0,3.96,u,1.92,iron,glass,-depth+.05)
  wall.fixture(l-.37,r+.37,high-.02,high+.19,-.30,.54,sill,stoneKind,1)
  wall.fixture(l-.47,r+.47,high+.19,high+.81,-.27,.68,cutStone,stoneKind,1)
  wall.fixture(l-.58,r+.58,high+.81,high+1.04,-.37,.86,sill,stoneKind,1)
  wall.signFace(sign,4.85,.22,u,high+.111,.59)
  const bottom=Math.min(0,entry.landing-floor)-.13
  for(const dir of [-1,1]) {
    const edge=dir<0 ? l : r
    for(let i=0;i<3;i++) {
      const x=edge+dir*(.056+i*.107)
      wall.fixture(x-.052,x+.052,bottom,high,-.19,.27+.092*i,sill,stoneKind,1)
    }
  }
  for(const d of [.34,1.37,2.40]) {
    wall.fixture(l,r,high-.09,high,-d-.12,-d,granite,stoneKind,1)
    for(const x of [u-1.6,u+1.6]) wall.fixture(x-.09,x+.09,high-.12,high-.09,-d-.13,-d,cutStone)
  }
  for(const y of [.91,1.04]) wall.fixture(u-.94,u+.94,y,y+.034,-depth+.14,-depth+.16,sill)
  for(const x of [u-.15,u+.15]) wall.fixture(x-.022,x+.022,.72,1.57,-depth+.15,-depth+.23,sill)
  for(const s of [l-.50,r+.08]) {
    wall.fixture(s,s+.42,bottom,high+.84,-.36,.61,granite,stoneKind,rough)
    wall.fixture(s-.04,s+.46,bottom,.55,-.36,.66,cutStone,stoneKind,1)
    wall.fixture(s-.06,s+.48,high-.12,high+.06,-.36,.72,sill,stoneKind,1)
    wall.fixture(s+.092,s+.328,1.12,2.16,.60,.67,shade)
    wall.fixture(s+.13,s+.30,1.22,2.05,.60,.75,cutStone,stoneKind,1)
    for(const y of [1.26,1.48,1.70,1.92]) wall.fixture(s+.115,s+.307,y,y+.028,.731,.772,iron)
  }
  for(let s=l+.11;s<r-.38;s+=.40) {
    wall.face([[s,high+.30],[s+.17,high+.53],[s+.20,high+.50],[s+.035,high+.28]],.687,grout,stoneKind,1)
    wall.face([[s+.17,high+.53],[s+.35,high+.30],[s+.318,high+.28],[s+.15,high+.50]],.687,grout,stoneKind,1)
  }
  const start=-apron+.48, tread=-start/steps
  const flat=(a:number,b:number,y:number)=>batch.quad(point(l,a,y),point(l,b,y),point(r,b,y),point(r,a,y),cutStone,up,kuForecourtAggregate,0,b-a,span)
  flat(-apron,start,entry.landing-floor)
  for(let i=0;i<steps;i++) {
    const a=start+i*tread,b=a+tread,y=centennialStepY(entry,a)-floor,top=centennialStepY(entry,b)-floor
    flat(a,b,y)
    const normal:Normal=top>y ? [-entry.dz,0,entry.dx] : [entry.dz,0,-entry.dx]
    batch.quad(point(l,b,y),point(r,b,y),point(r,b,top),point(l,b,top),sill,normal,stoneKind,1,span,Math.abs(top-y))
    const at=top>y ? b-.025 : b+.012
    batch.quad(point(l+.02,at,y+.009),point(r-.02,at,y+.009),point(r-.02,at-.027,y+.009),
      point(l+.02,at-.027,y+.009),grout,up,6)
    const highSide=y+.34,endSide=top+.34
    for(const side of [l-.23,r+.23]) {
      const inner=side+(side<u ? .24 : -.24)
      for(const x of [side,inner]) {
        const direction=(x<u ? -1 : 1)*(x===side ? 1 : -1)
        batch.quad(point(x,a,y-.24),point(x,b,top-.24),point(x,b,endSide),point(x,a,highSide),
          granite,[direction*entry.dx,0,direction*entry.dz],stoneKind,1)
      }
      if(!i) wall.fixture(Math.min(side,inner),Math.max(side,inner),y-.24,highSide,-a,-a+.48,sill,stoneKind,1)
      batch.quad(point(side,a,highSide),point(inner,a,highSide),point(inner,b,endSide),point(side,b,endSide),sill,up,stoneKind,1)
    }
  }
}

function drawArcade(batch:GeometryBatch,base:number,arc:Arcade,ground:(x:number,z:number)=>number) {
  const point=(u:number,d:number,y:number):Vertex=>{const [x,z]=centennialPoint(arc,u,d);return [x,y,z]}
  // Both colonnades terminate on the same mitre at their shared corner.
  // Intersect the two offset lines for the outer and inner pavement edges.
  const south=centennialSouthArcade,east=centennialEastArcade
  const corner=(d:number):Vertex=>{
    const scale=d/(1+south.dx*east.dx+south.dz*east.dz)
    return [east.start[0]+scale*(south.dz+east.dz),centennialArcadeLevel(east,east.from,ground),
      east.start[1]-scale*(south.dx+east.dx)]
  }
  const step=(arc.to-arc.from)/arc.bays
  const normal:Normal=[-arc.dz,0,arc.dx]
  const wall=new Wall(batch,point(0,0,base),point(1,0,base),normal,5.8)
  const head=arcadeHead(arc,ground)-base
  wall.fixture(arc.from-.48,arc.to+.48,head-.04,head+.58,-2.57,.35,cutStone,stoneKind,1)
  wall.fixture(arc.from-.52,arc.to+.52,head+.55,head+.71,-.18,.52,sill,stoneKind,1)
  for(let i=0;i<=arc.bays;i++) {
    const u=arc.from+i*step,y=centennialArcadeLevel(arc,u,ground)-base
    wall.fixture(u-.49,u+.49,y-.21,y+.33,-.85,.40,sill,stoneKind,1)
    wall.fixture(u-.43,u+.43,y+.33,head-.37,-.80,.33,cutStone,stoneKind,1)
    for(let z=y+.46;z<head-.41;z+=.311) wall.fixture(u-.43,u+.43,z,z+.023,-.80,.343,grout,stoneKind,1)
    wall.fixture(u-.65,u+.65,head-.38,head+.06,-1.00,.51,sill,stoneKind,1)
    wall.fixture(u-.48,u+.48,head-.53,head-.37,-.88,.43,sill,stoneKind,1)
    wall.fixture(u-.27,u+.27,head-.07,head+.53,.34,.47,granite,stoneKind,1)
    wall.fixture(u-.18,u+.18,head+.02,head+.44,.47,.50,cutStone,stoneKind,1)
    if(i===arc.bays) break
    const v=u+step,next=centennialArcadeLevel(arc,v,ground)-base
    const end=Math.min(v-.06,arc.w)
    const level=Math.min(y,next)
    wall.entrance(u+.46,end-.42,level,head-.36,2.57,shade,null)
    wall.glass(u+.58,end-.53,level+.13,head-.46,black,2,-2.554,.35)
    wall.fixture(u+.38,end-.35,head-.37,head+.02,-2.57,.28,sill,stoneKind,1)
    const left=(d:number)=>arc===east && i===0 ? corner(d) : point(u,d,y+base)
    const right=(d:number)=>arc===south && i===arc.bays-1 ? corner(d) : point(v,d,next+base)
    batch.quad(left(-.98),right(-.98),right(2.57),left(2.57),tile,up,
      kuSidewalkPavers,0,step,3.5)
  }
}

type Pave=(outline:[number,number][],height:number,tint:Color,kind:number)=>void
export function centennialPaving(pave:Pave) {
  pave([storePoint(0,0),storePoint(18.32,0),storePoint(18.32,-4.96),storePoint(0,-2.54)],.251,tile,kuSidewalkPavers)
  pave(centennialCourt,centennialBrickLift,tile,kuSidewalkPavers)
  pave([[-85.87,72.86],[-66.21,49.07],[-61.93,52.14],[-81.89,76.41],[-89.96,83.12]],
    .222,tile,kuSidewalkPavers)
  for(const entry of centennialEntrances) {
    const side=entry===centennialSide
    const at=(u:number,d:number)=>centennialPoint(entry,entry.u+u,d)
    const width=entry.span/2+(side ? 3.15 : 4.31),start=-entry.apron
    pave([at(-width,start),at(width,start),at(width,start-3.7),at(-width,start-3.7)],.234,tile,kuSidewalkPavers)
    if(!side) for(const [l,r,a,b] of [
      [-entry.span*.47,entry.span*.43,start-.49,start-.14],[-.17,.17,start-2.97,start-.49],
    ]) pave([at(l,a),at(r,a),at(r,b),at(l,b)],.262,yellow,8)
    else for(let u=-width;u<width;u+=2.63) for(let d=start-3.55;d<start-.36;d+=2.09) {
      pave([at(u,d),at(u+1.29,d),at(u+1.29,d+.96),at(u,d+.96)],.241,tileAccent,kuSidewalkPavers)
    }
  }
}


// The chamfered bays straddle the bend in the survey footprint. Each
// projects normal to its own wing, with the glazing on the broad face.
function museumBay(batch:GeometryBatch,wall:Wall,point:typeof storePoint,x:number,roofY:number) {
  const box=wall.fixture.bind(wall)
  const outline=[[x-2.14,0],[x-2.14,.86],[x-1.25,1.62],[x+1.25,1.62],[x+2.14,.86],[x+2.14,0]] as const
  const levels=[-.64,4.16,4.16+(roofY-4.16)*.34,4.16+(roofY-4.16)*.68,roofY+.54]
  for(let i=1;i<outline.length;i++) {
    const side=wall.segment(outline[i],outline[i-1]),w=side.width
    side.surface(0,w,-.64,roofY+.68,granite,0,stoneKind,rough)
    for(const h of levels.slice(1))side.fixture(-.04,w+.04,h-.09,h+.12,-.12,.105,sill,stoneKind,1)
    side.fixture(-.03,w+.03,-.65,.16,-.1,.08,cutStone,stoneKind,1)
  }
  box(x-2.14,x+2.14,roofY+.55,roofY+.67,-.22,.87,cutStone)
  box(x-1.26,x+1.26,roofY+.55,roofY+.67,.86,1.63,cutStone)
  const cap=(u:number,d:number):Vertex=>{
    const [a,b]=point(x+u,-d)
    return [a,museumFloor+roofY+.67,b]
  }
  for(const dir of [-1,1])batch.tri(cap(dir*1.26,.87),cap(dir*2.14,.87),cap(dir*1.26,1.62),cutStone,up,stoneKind,1)
  for(let i=0;i<4;i++) {
    const low=i===0?.18:levels[i]+.71,high=levels[i+1]-.5
    const width=i===0?1.06:.72
    box(x-width-.105,x+width+.105,low-.08,high+.09,1.61,1.665,cutStone,stoneKind,1)
    wall.glass(x-width,x+width,low,high,i?glass:shade,1,1.68,.54)
    box(x-.038,x+.038,low,high,1.68,1.736,iron)
    for(let j=1;j<(i?4:6);j++){
      const h=low+(high-low)*j/(i?4:6)
      box(x-width,x+width,h-.036,h+.036,1.68,1.744,iron)
    }
    box(x-width-.18,x+width+.18,high+.09,high+.225,1.6,1.82,sill,stoneKind,1)
  }
}

function drawMuseumEast(batch:GeometryBatch,roofY:number,sign:number) {
  const v=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=museumPoint(u,d)
    return [x,museumFloor+y,z]
  }
  const wall=new Wall(batch,v(0,0,0),v(1,0,0),[-centennialEastArcade.dz,0,centennialEastArcade.dx],roofY)
  const box=wall.fixture.bind(wall)
  museumBay(batch,wall,museumPoint,-5.98,roofY)
  const sky=new Color('#415f78'),light=new Color('#fff0cb')
  // Continuous curtain wall, three lights wide with paired pointed heads.
  box(-3.75,3.75,3.54,roofY,-.23,.02,granite,stoneKind,rough)
  for(const x of [-2.5,0,2.5]){
    const bottom=5.13,top=roofY-.69
    wall.glass(x-1.09,x+1.09,bottom,top,sky,1,.06,.59)
    for(let i=1;i<9;i++) {
      const y=bottom+(top-bottom)*i/9,t=i%3===0?.083:.022
      box(x-1.09,x+1.09,y-t,y+t,.06,.18,black)
    }
    box(x-.028,x+.028,bottom,top,.06,.145,iron)
    for(const direction of [-1,1]){
      for(let j=0;j<8;j++){
        const a=x+direction*j*.136,b=x+direction*(j+1)*.136
        const h=(k:number)=>top-.53+.51*Math.sin(k*Math.PI/8)
        wall.face([[a,h(j)],[b,h(j+1)],[b,top+.02],[a,top+.02]],.19,sill,stoneKind,1)
      }
    }
    wall.disc(x,top-.47,.20,.119,cutStone)
  }
  for(const x of [-3.75,-1.25,1.25,3.75]){
    box(x-.166,x+.166,4.95,roofY+.21,-.08,.47,cutStone,stoneKind,1)
    box(x-.074,x+.074,5.06,roofY+.23,.47,.59,sill,stoneKind,1)
  }
  for(let x=-3.5;x<3.5;x+=.30)box(x,x+.15,roofY-.60,roofY-.42,.025,.16,sill)
  box(-3.86,3.86,4.86,5.13,-.14,.63,sill,stoneKind,1)
  box(-3.76,3.76,3.51,3.84,-.12,.53,cutStone,stoneKind,1)
  for(let j=0;j<7;j++)box(-3.71,3.71,3.85+j*.14,3.98+j*.14,.03,.19,granite,stoneKind,1)
  wall.signFace(sign,4.85,.22,0,3.685,.54)
  box(-.66,.66,3.83,4.87,.19,.29,sill,stoneKind,1)
  // Faceted stone relief. Each pair below gives lateral offset and
  // projection from the wall for a horizontal section of the carving.
  const rows=[
    [4.77,0,.39,.14,.35,.28,.32,.33,.30],
    [4.68,0,.48,.18,.46,.31,.41,.39,.38],
    [4.55,0,.55,.14,.56,.24,.51,.40,.37],
    [4.45,0,.59,.14,.46,.22,.48,.36,.44],
    [4.34,0,.67,.12,.57,.23,.52,.39,.39],
    [4.25,0,.68,.13,.64,.19,.55,.32,.41],
    [4.16,0,.61,.12,.59,.18,.52,.29,.35],
    [4.06,0,.56,.11,.54,.14,.49,.20,.34],
    [3.97,0,.45,.06,.44,.10,.38,.13,.31],
  ]
  for(const s of [-1,1]){
    const vertex=(i:number,j:number)=>v(s*rows[i][1+2*j],-rows[i][2+2*j],rows[i][0])
    const facet=(a:Vertex,b:Vertex,c:Vertex,tint:Color)=>{
      const p=new Vector3(...a),q=new Vector3(...b),r=new Vector3(...c)
      const n=q.sub(p).cross(r.sub(p)).normalize()
      if(n.x*wall.normal[0]+n.z*wall.normal[2]<0)n.negate()
      batch.tri(a,b,c,tint,[n.x,n.y,n.z],6)
    }
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<3;j++){
      const a=vertex(i,j),b=vertex(i,j+1),c=vertex(i+1,j+1),d=vertex(i+1,j)
      facet(a,b,c,i===2 && j===1?shade:grout)
      facet(a,c,d,i===4 && j===0?shade:granite)
      if(j===2) {
        const e=v(.31*s,-.29,rows[i][0]),f=v(.31*s,-.29,rows[i+1][0])
        facet(b,e,f,shade)
        facet(b,f,c,grout)
      }
    }
    facet(v(.24*s,-.37,4.61),v(.385*s,-.4,4.78),v(.39*s,-.42,4.56),shade)
    facet(v(.085*s,-.555,4.49),v(.235*s,-.536,4.53),v(.148*s,-.52,4.43),black)
  }
  for(const s of [-1,1]){
    const x=s*3.61
    box(x-.15,x+.15,-.58,3.61,-museumDepth,.19,cutStone,stoneKind,1)
    box(x-.23,x+.23,-.58,3.54,-.06,.48,granite,stoneKind,rough)
    box(x-.29,x+.29,3.30,3.55,-.06,.63,sill,stoneKind,1)
  }
  // Two low risers next to the short ramp on the store side.
  for(let i=0;i<2;i++){
    const d=-1.58+i*.60
    box(-3.46,2.08,-.58,museumStep(0,d+.30)-museumFloor+.012,-d-.6,-d,sill,stoneKind,1)
  }
  batch.quad(v(2.08,-1.58,-.278),v(2.08,-.38,.012),v(3.46,-.38,.012),v(3.46,-1.58,-.278),sill,up,stoneKind,1)
  box(-3.47,3.47,-.47,0,-museumDepth,.38,grout)
  box(-3.5,3.5,3.49,3.58,-museumDepth,.1,sill)
  for(let i=0;i<14;i++)for(let j=0;j<8;j++){
    const u=-3.46+j*.865,d=-.38+i*.85
    box(u,u+.858,0,.012,-d-.843,-d,(i+j)%2?cutStone:sill,stoneKind,1)
  }
  for(const d of museumDoors){
    wall.shopfront(-3.45,3.45,0,2.81,0,2.1,black,glass,-d,true)
    wall.glass(-3.45,3.45,2.81,3.5,glass,1,-d,.48)
    for(const s of [-1,1]){
      const l=s<0?-3.45:1.05
      box(l,l+2.40,.94,1.01,-d-.045,-d+.055,iron)
      for(const offset of [1.06,1.95,2.93]){
        const u=s*offset
        box(u-.037,u+.037,0,3.50,-d-.056,-d+.07,black)
      }
      box(l+.96,l+1.48,.944,1.023,-d+.055,-d+.06,light)
    }
  }
  for(const d of [.15,2.96,5.26,7.84,10.38])for(const x of [-2.17,0,2.17])
    box(x-.27,x+.27,3.455,3.49,-d-.12,-d+.12,light,14)
  drawMuseumRotunda(batch,wall,roofY,sign)
}
