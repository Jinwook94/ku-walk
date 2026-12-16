import { inchonCourtHeight, inchonCourtLamps } from './ku-inchon-court-layout'
import { Color, ShapeUtils, Vector2 } from 'three'
import type { Building, Geography } from './geo'
import { anamSign } from './anam-signs'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  inchonAxis, inchonCenter, inchonDoor, inchonFloor, inchonLocal, inchonOut, inchonPlanters, inchonPoint,
  inchonStairs, inchonTowerTop, inchonWidth,
} from './ku-inchon-hall-layout'

const stone=new Color('#b1ada2')
const cut=new Color('#c3bfb1')
const stoneShade=new Color('#aba79d')
const recess=new Color('#6b6a61')
const doorway=new Color('#252a28')
const roof=new Color('#4b4741')
const glass=new Color('#40515b')
const frame=new Color('#3c3c36')
const polished=new Color('#a8a093')
const auditorium=new Color('#aca89c')
const up:Normal=[0,1,0]
const outside:Normal=[inchonOut[0],0,inchonOut[1]]
const masonry=9.35
const eaves=12.25
const towerHalf=6.35
const towerCrown=inchonTowerTop-2.4
const gable=9.25
const spring=3.42
const key=5.26

// Each side of the pointed arch grows independently from its spring to the apex.
function archRise(t:number) {
  return Math.sqrt(Math.max(0,1-((t+.38)/1.38)**2))/.9613371901
}

function lancet(wall:Wall,u:number,half:number,low:number,high:number,depth:number,topRise=0) {
  const sill=high-topRise
  wall.surface(u-half-.13,u+half+.13,low-.10,sill+.06,cut,depth,21)
  wall.surface(u-half,u+half,low,sill,frame,depth+.023,6)
  wall.glass(u-half+.04,u+half-.04,low+.08,sill-.02,glass,4,depth+.044,1.2)
  if(topRise>0) {
    for(const side of [-1,1]) for(let i=0;i<8;i++) {
      const a=i/8,b=(i+1)/8
      for(const [width,h,tint,d,kind] of [
        [half+.14,topRise+.13,cut,depth,21],
        [half,topRise,frame,depth+.025,6],
        [half-.043,topRise-.068,glass,depth+.046,22],
      ] as const) {
        const x=u+side*a*width,z=u+side*b*width
        wall.face([[x,sill],[z,sill],[z,sill+h*archRise(b)],[x,sill+h*archRise(a)]],d,tint,kind)
      }
    }
  }
  wall.fixture(u-half-.17,u+half+.17,low-.13,low-.05,depth-.045,depth+.22,cut,21)
}

function crenellate(wall:Wall,left:number,right:number,top:number,depth:number) {
  wall.fixture(left,right,top-.21,top-.05,depth-.18,depth+.13,cut,21)
  const count=Math.round((right-left)/1.18)
  const bay=(right-left)/count
  for(let i=0;i<count;i++) {
    const u=left+bay*(i+.5)
    wall.fixture(u-bay*.31,u+bay*.31,top-.05,top+.38,depth-.35,depth+.07,stone,21,masonry)
    wall.fixture(u-bay*.33,u+bay*.33,top+.37,top+.45,depth-.37,depth+.09,cut,21)
  }
}

function wing(wall:Wall,left:number,right:number) {
  const bay=(right-left)/5
  for(const y of [.48,8.33,eaves-.78]) wall.fixture(left,right,y,y+.13,0,.14,cut,21)
  for(let i=0;i<5;i++) {
    const u=left+bay*(i+.5)
    for(const delta of [-.58,.58]) {
      lancet(wall,u+delta,.40,.87,3.12,.018)
      lancet(wall,u+delta,.43,4.03,6.48,.018)
      lancet(wall,u+delta,.51,8.42,11.22,.055,.89)
    }
    wall.fixture(u-.06,u+.06,8.45,10.62,.06,.22,cut,21)
    const edge=left+bay*i
    wall.fixture(edge-.15,edge+.15,.03,eaves+.33,-.07,.28,stone,21,masonry)
    wall.fixture(edge-.21,edge+.21,eaves-.26,eaves+.37,.04,.34,cut,21)
  }
  crenellate(wall,left,right,eaves,.06)
}

function portal(batch:GeometryBatch,wall:Wall,at:HallPoint,sign:number) {
  const {half,depth}=inchonDoor
  const left=inchonCenter-half,right=inchonCenter+half
  wall.surface(inchonCenter-towerHalf,left,-3,key,stone,0,21,masonry)
  wall.surface(right,inchonCenter+towerHalf,-3,key,stone,0,21,masonry)
  wall.surface(inchonCenter-towerHalf,inchonCenter+towerHalf,key,towerCrown,stone,0,21,masonry)
  wall.side(left,0,spring,-depth,.16,1,cut,21)
  wall.side(right,0,spring,-depth,.16,-1,cut,21)
  for(const side of [-1,1]) {
    const jamb=inchonCenter+side*half
    for(let band=0;band<3;band++) {
      const distance=band*.17
      const inner=jamb+side*distance,outer=inner+side*.17
      wall.fixture(Math.min(inner,outer),Math.max(inner,outer),0,spring,0,.28-distance*.34,band===1?recess:cut,21)
    }
    for(let i=0;i<15;i++) {
      const a=i/15,b=(i+1)/15
      const height=(t:number)=>spring+(key-spring)*archRise(t)
      const p=(t:number,band:number):[number,number]=>[
        inchonCenter+side*(half+band*.17)*t,height(t)+band*.146*(1-t),
      ]
      const [pa,pb]=[p(a,0),p(b,0)]
      const slope=(pb[1]-pa[1])/(pb[0]-pa[0])
      const length=Math.hypot(1,slope)
      const inward:Normal=[inchonAxis[0]*slope/length,-1/length,inchonAxis[1]*slope/length]
      batch.quad(at(pa[0],.18,pa[1]),at(pb[0],.18,pb[1]),at(pb[0],-depth,pb[1]),at(pa[0],-depth,pa[1]),
        cut,inward,21,1,Math.hypot(pb[0]-pa[0],pb[1]-pa[1]),depth+.18)
      wall.face([pa,pb,[pb[0],key],[pa[0],key]],0,stone,21,masonry)
      for(let band=0;band<3;band++) {
        wall.face([p(a,band),p(b,band),p(b,band+1),p(a,band+1)],.28-band*.054,band===1?recess:cut,21)
      }
    }
  }
  wall.surface(left,right,0,key,doorway,-depth,6)
  wall.glass(left+.10,right-.10,3.115,key,doorway,3,-depth+.02,.19)
  wall.surface(left+.05,right-.05,2.47,3.10,frame,-depth+.03,6)
  wall.signFace(sign,3.5,.46,inchonCenter,2.82,-depth+.05)
  for(const center of [inchonCenter-1.52,inchonCenter-.51,inchonCenter+.51,inchonCenter+1.52]) {
    wall.glass(center-.48,center+.48,.06,2.17,doorway,1,-depth+.022,.12)
    wall.surface(center-.036,center+.036,.91,1.10,cut,-depth+.076,6)
  }
  wall.surface(left,right,2.17,2.32,frame,-depth+.05,6)
  wall.deck(left,right,0,-depth,.02,polished,21)
}

type HallPoint = (u:number,d:number,h:number)=>Vertex

function stoneTurret(batch:GeometryBatch,at:HallPoint,u:number,d:number) {
  const sides=12
  const section=(angle:number,r:number,y:number)=>at(u+r*Math.cos(angle),d+r*Math.sin(angle),y)
  for(let i=0;i<sides;i++) {
    const a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides
    const m=(a+b)*.5,c=Math.cos(m),s=Math.sin(m)
    const normal:Normal=[inchonAxis[0]*c+inchonOut[0]*s,0,inchonAxis[1]*c+inchonOut[1]*s]
    batch.quad(section(a,1.47,-2),section(b,1.47,-2),section(b,1.44,inchonTowerTop),section(a,1.44,inchonTowerTop),
      i%2?stoneShade:stone,normal,21,masonry,.75,inchonTowerTop+2)
    batch.tri(section(a,1.44,inchonTowerTop),section(b,1.44,inchonTowerTop),at(u,d,inchonTowerTop),roof,up,20)
  }
}

function forecourt(batch:GeometryBatch,wall:Wall,at:HallPoint,terrain:(x:number,z:number)=>number,floor:number) {
  const paving=new Color('#aea9a1')
  const onGrade=(u:number,d:number):Vertex=>{
    const [x,z]=inchonPoint(u,d)
    return [x,terrain(x,z)+.079,z]
  }
  for(let u=3;u<68;u+=.72) {
    const depth=Math.abs(u-inchonCenter)<22?24:13.4
    for(let d=5.45;d<depth;d+=.72) {
      const end=Math.min(d+.72,depth)
      batch.quad(onGrade(u,d),onGrade(u,end),onGrade(u+.72,end),onGrade(u+.72,d),paving,up,70,1)
    }
  }
  const soil=new Color('#5b5941')
  for(const [left,right] of inchonPlanters) {
    wall.fixture(left,right,-2,-.15,1.60,5.90,stone,21,masonry)
    wall.fixture(left-.06,right+.06,-.15,.01,5.54,5.96,cut,21)
    wall.deck(left,right,-.12,1.62,5.54,soil,20)
    for(let u=left+.57;u<right-.35;u+=.82) {
      const height=.27+.22*Math.sin(u*2.1)**2
      wall.round(u,5.01,-.13,height,.53,.21,new Color('#516136'),new Color('#455432'))
    }
  }
  for(const [u,d] of inchonCourtLamps) drawLamp(batch,at,u,d,terrain,floor)
}

function drawLamp(batch:GeometryBatch,at:HallPoint,u:number,d:number,terrain:(x:number,z:number)=>number,floor:number) {
  const lights=new Color('#334040'), translucent=new Color('#9eaa9d')
  const [x,z]=inchonPoint(u,d)
  const base=(inchonCourtHeight(x,z,terrain) ?? terrain(x,z))-floor
  const p=(x:number,v:number,y:number)=>at(u+x,d+v,base+y)
  tube(batch,p(0,0,0),p(0,0,.49),.18,lights,.135,10)
  tube(batch,p(0,0,.49),p(0,0,3.48),.076,lights,.053,10)
  for(const h of [.34,.58,.91,3.41]) tube(batch,p(0,0,h),p(0,0,h+.083),.115,lights,.10)
  for(const [x,v,h] of [[-.56,0,3.83],[.56,0,3.83],[0,.16,4.05]]) {
    tube(batch,p(0,0,3.43),p(x*.62,v*.62,3.52),.039,lights)
    tube(batch,p(x*.62,v*.62,3.52),p(x,v,h),.039,lights)
    tube(batch,p(x,v,h),p(x,v,h+.09),.094,lights,.117,4)
    tube(batch,p(x,v,h+.09),p(x,v,h+.59),.117,translucent,.235,4)
    tube(batch,p(x,v,h+.59),p(x,v,h+.71),.253,lights,.14,4)
    for(const [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1]]) {
      tube(batch,p(x+.116*dx,v+.116*dz,h+.08),p(x+.234*dx,v+.234*dz,h+.62),.019,lights)
    }
  }
}

export function drawInchonHall(batch:GeometryBatch,geo:Geography,building:Building) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=inchonFloor(terrain)
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=inchonPoint(u,d)
    return [x,floor+h,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(inchonWidth,0,0),outside,inchonTowerTop)
  const middleLeft=inchonCenter-towerHalf,middleRight=inchonCenter+towerHalf
  wall.surface(0,middleLeft,-3,eaves,stone,0,21,masonry)
  wall.surface(middleRight,inchonWidth,-3,eaves,stone,0,21,masonry)
  wing(wall,gable,middleLeft)
  wing(wall,middleRight,inchonWidth-gable)
  portal(batch,wall,at,anamSign('inchonPlaque',geo.data.storefronts?.length ?? 0))

  for(const [low,high,half,rise,spacing] of [
    [6.38,8.35,.40,0,.96],[8.62,11.90,.52,.98,1.28],
    [13.02,15.22,.31,.44,.88],[16.52,18.36,.34,0,.98],
  ]) {
    for(const delta of [-1.5,-.5,.5,1.5]) lancet(wall,inchonCenter+delta*spacing,half,low,high,.16,rise)
  }
  for(const y of [5.96,8.38,12.21,15.77,18.9]) wall.fixture(middleLeft,middleRight,y,y+.17,0,.27,cut,21)
  crenellate(wall,middleLeft,middleRight,towerCrown,0)
  wall.fixture(middleLeft,middleRight,eaves,towerCrown,-9.3,-.015,stone,21,masonry)
  for(const u of [middleLeft+.76,middleRight-.76]) {
    for(const d of [.46,-8.95]) {
      stoneTurret(batch,at,u,d)
      for(const band of [5.8,11.48,17.84,inchonTowerTop-.15])
        wall.round(u,d,band,band+.16,1.59,1.59,cut,cut,21)
    }
    for(const y of [1.2,6.91,12.59,19.55]) lancet(wall,u,.16,y,y+1.17,1.935)
  }

  for(const left of [0,inchonWidth-gable]) {
    const right=left+gable,center=(left+right)*.5,peak=eaves+3.9
    batch.tri(at(left,0,eaves),at(right,0,eaves),at(center,0,peak),stone,outside,21,masonry)
    wall.gableRoof(left,right,-14.6,.08,eaves,peak,roof)
    const rear=wall.segment([left,-14.59],[right,-14.59])
    rear.face([[0,eaves],[gable,eaves],[gable*.5,peak],[gable*.5,peak]],0,stone,21,masonry)
    for(const side of [-1,1]) {
      const pier=center+side*(gable*.5-.82)
      wall.fixture(pier-.66,pier+.66,-1,eaves+1.87,-.40,.43,stone,21,masonry)
      for(const [y,width] of [[6.22,.77],[11.62,.78],[eaves+1.64,.62],[eaves+2.61,.40]]) {
        wall.fixture(pier-width,pier+width,y,y+.20,-.33,.52,cut,21)
      }
      wall.fixture(pier-.39,pier+.39,eaves+1.65,eaves+3.34,-.21,.37,cut,21)
    }
    wall.fixture(center-2.15,center+2.15,8.7,9,-.01,.66,cut,21)
    wall.fixture(center-2.08,center+2.08,12.29,12.57,-.01,.70,cut,21)
    for(const delta of [-1.55,-.52,.52,1.55]) lancet(wall,center+delta,.42,9.00,12.2,.48,.66)
    for(const delta of [-.99,0,.99]) lancet(wall,center+delta,.36,13.01,14.52,.07)
    for(const [lo,hi] of [[.81,3.2],[4.15,6.72]]) {
      for(const delta of [-1.47,-.49,.49,1.47]) lancet(wall,center+delta,.35,lo,hi,.04)
    }
  }

  const [outline]=building[5]
  const ring=Array.from({length:outline.length/2},(_,i)=>new Vector2(outline[i*2],outline[i*2+1]))
  const areaSign=Math.sign(ShapeUtils.area(ring))
  for(const [a,b,c] of ShapeUtils.triangulateShape(ring,[])) {
    const point=(i:number):Vertex=>[ring[i].x,floor+eaves,ring[i].y]
    batch.tri(point(a),point(b),point(c),roof,up,20)
  }
  for(const [i,a] of ring.entries()) {
    const b=ring[(i+1)%ring.length],len=a.distanceTo(b)
    const [u,d]=inchonLocal((a.x+b.x)*.5,(a.y+b.y)*.5)
    if(Math.abs(d)<1.15 || len<.24) continue
    const normal:Normal=[(b.y-a.y)*areaSign/len,0,(a.x-b.x)*areaSign/len]
    const side=new Wall(batch,[a.x,floor,a.y],[b.x,floor,b.y],normal,eaves)
    const curve=d< -18
    const top=curve?eaves-.63:eaves
    side.surface(0,len,-5,top,curve?auditorium:stone,0,21,curve?.28:masonry)
    if(curve) {
      side.surface(0,len,top,eaves+.16,roof,0,6)
      side.fixture(0,len,top-.15,top,0,.055,cut,21)
      for(const y of [3.33,7.57]) side.surface(0,len,y,y+.075,cut,.031,21)
      if(i%3===0) for(const y of [1.42,5.49]) {
        for(const offset of [-.49,0,.49]) lancet(side,len*.5+offset,.14,y,y+1.19,.018)
      }
    } else if(len>5) {
      const columns=Math.floor(len/3.3)
      for(let col=0;col<columns;col++) {
        const center=len*(col+.5)/columns
        for(const [lo,hi,rise] of [[.85,3.55,0],[4.6,7.59,.68],[8.83,11.62,0]]) {
          for(const gap of [-.48,.48]) lancet(side,center+gap,.35,lo,hi,.03,rise)
        }
      }
      if(u<2 || u>inchonWidth-2) side.fixture(1,1.48,-2,eaves+.67,0,.38,stone,21,masonry)
    }
  }

  const {half,landing,bottom,count}=inchonStairs
  const step=(bottom-landing)/count
  const left=inchonCenter-half,right=inchonCenter+half
  wall.fixture(left,right,-2,0,0,landing,polished,21)
  for(let i=0;i<count;i++) {
    const top=-(i+1)*1.35/count
    wall.fixture(left,right,-2,top,landing+i*step,landing+(i+1)*step,polished,21)
  }
  forecourt(batch,wall,at,terrain,floor)
}
