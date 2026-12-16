import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  alphaEntry, alphaTread, juniperBase, juniperFrontNormal, juniperPoint, juniperRing, juniperRoof,
} from './ku-juniper-layout'
import { kuForecourtAggregate, kuPoliticalGatePavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Sign=(key:Parameters<typeof anamSign>[0])=>number
const ink=(hex:string)=>new Color(hex)
const white=ink('#e0dfd3'), trim=ink('#c0beb1'), stone=ink('#a3a096')
const charcoal=ink('#414750'), teal=ink('#65918d'), blueGlass=ink('#4c6b73')
const black=ink('#272d2f'), coffee=ink('#716157'), wood=ink('#a98061')
const orange=ink('#ab603f'), ochre=ink('#a89160'), metal=ink('#8d928b')
const slab=ink('#706c61'), yellow=ink('#d8b67a')

function fixedWindow(wall:Wall,l:number,r:number,b:number,t:number,divisions:number,blind=false) {
  wall.fixture(l-.033,r+.033,b-.039,t+.052,-.029,.085,charcoal,20)
  wall.glass(l+.035,r-.033,b+.032,t-.037,blind?teal:blueGlass,2,.090,.54)
  for(let i=1;i<divisions;i++) {
    const u=l+(r-l)*i/divisions
    wall.fixture(u-.022,u+.022,b,t,.089,.116,charcoal,6)
  }
  const bar=b+(t-b)*.27
  wall.fixture(l,r,bar-.021,bar+.022,.092,.117,charcoal,6)
  if(blind) {
    for(let y=t-.11;y>bar+.16;y-=.048) {
      wall.surface(l+.065,r-.061,y,y+.016,teal,.109,6)
    }
  }
  wall.fixture(l-.057,r+.053,b-.061,b-.032,-.018,.149,trim,6)
}

function floorFront(wall:Wall,left:number,right:number,sign:Sign,east:boolean) {
  wall.surface(left,right,-.59,2.91,coffee,-.062,21,1)
  for(let u=left+.12;u<right-1.21;u+=2.40) {
    const r=Math.min(right-.02,u+2.31)
    wall.fixture(u-.031,r+.033,.155,2.53,-.047,.027,black,20)
    wall.glass(u,r,.18,2.49,blueGlass,1,.032,.30)
    wall.surface(u+.023,r-.024,.19,.43,wood,.041,20)
    wall.fixture(u+(r-u)*.5-.021,u+(r-u)*.5+.021,.18,2.51,.035,.086,charcoal,6)
  }
  wall.fixture(left,right,2.72,3.06,-.052,.257,white,21,1)
  wall.fixture(left-.041,left+.14,-.43,3.04,-.045,.225,white,21,1)
  wall.fixture(right-.14,right+.039,-.43,3.04,-.047,.224,white,21,1)
  if(east) wall.signFace(sign('juniperVacant'),1.31,.34,left+2.63,1.51,.079)
}

function alphaStairs(batch:GeometryBatch,wall:Wall,base:number,sign:Sign) {
  const e=alphaEntry,center=(e.left+e.right)*.5, w=e.right-e.left
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=juniperPoint(u,d)
    return [x,base+y,z]
  }
  wall.fixture(e.left-.13,e.right+.13,2.01,2.67,-.063,.287,orange,20)
  wall.signFace(sign('juniperAlpha'),w+.225,.63,center,2.34,.294)
  for(const [l,r] of [[e.left-.125,e.left+e.jamb],[e.right-e.jamb,e.right+.125]]) {
    wall.fixture(l,r,-.185,2.03,-.27,.227,orange,20)
    wall.signFace(sign('juniperAlphaSide'),.23,1.84,(l+r)*.5,1.02,.238)
  }
  wall.deck(e.left,e.right,e.threshold,-e.first,.203,stone,kuForecourtAggregate)
  for(let i=1;i<=e.count;i++) {
    const d=e.first+(i-1)*e.run,y=alphaTread(i)
    wall.deck(e.left,e.right,y,-d-e.run,-d,slab,kuForecourtAggregate)
    wall.surface(e.left,e.right,y,y+e.rise,slab,-d-.005,6)
    wall.surface(e.left+.033,e.right-.033,y-.019,y+.022,trim,-d+.057,6)
  }
  const landingStart=e.first+e.count*e.run,y=alphaTread(e.count)
  wall.deck(e.left,e.right,y,-e.landingEnd,-landingStart,stone,kuForecourtAggregate)
  for(const u of [e.left,e.right]) {
    const direction=u===e.left?1:-1
    wall.side(u,-2.50,2.12,-e.landingEnd,0,direction,yellow,20)
    for(const d of [.37,1.38,2.48,3.62,4.77]) {
      const step=Math.min(e.count,Math.max(0,Math.floor((d-e.first)/e.run)+1))
      const floor=alphaTread(step)
      tube(batch,at(u+.040*direction,d,floor+.14),at(u+.040*direction,d,floor+.88),.019,metal)
    }
    tube(batch,at(u+.06*direction,e.first-.13,e.threshold+.84),at(u+.06*direction,landingStart,y+.84),.024,metal)
    tube(batch,at(u+.06*direction,landingStart,y+.84),at(u+.06*direction,e.landingEnd-.13,y+.84),.024,metal)
  }
  wall.deck(e.left,e.right,2.14,-1.16,0,ochre,20,[0,-1,0])
  wall.ramp(e.left,e.right,-3.58,-1.16,.12,2.14,ochre,-1)
  wall.deck(e.left,e.right,.12,-e.landingEnd,-3.58,wood,20,[0,-1,0])
  wall.surface(e.left,e.right,y,.10,coffee,-e.landingEnd,20)
  wall.fixture(center-.55,center+.55,y,y+2.10,-e.landingEnd-.05,-e.landingEnd+.051,black,20)
  wall.glass(center-.49,center+.49,y+.39,y+1.94,blueGlass,2,-e.landingEnd+.056,.29)
  wall.signFace(sign('juniperAlpha'),.92,.28,center,y+1.49,-e.landingEnd+.068)
  for(const d of [.74,3.28,4.87]) {
    const h=d<1.20?2.132:d<3.58?.358:.109
    wall.deck(center-.24,center+.24,h,-d-.09,-d+.09,white,19,[0,-1,0])
  }
}

function roundWindow(batch:GeometryBatch,at:(u:number,out:number,y:number)=>Vertex,u:number,y:number) {
  const radius=.56
  const outward=[...juniperFrontNormal] as [number,0,number]
  const p=(angle:number,r:number,out:number)=>at(u+Math.cos(angle)*r,out,y+Math.sin(angle)*r)
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12
    batch.tri(at(u,.073,y),p(a,radius-.069,.073),p(b,radius-.069,.073),blueGlass,outward,20)
    batch.quad(p(a,radius-.069,.088),p(a,radius+.027,.092),p(b,radius+.027,.092),p(b,radius-.069,.088),
      trim,outward,21,1)
  }
}

export function drawJuniper(batch:GeometryBatch,geo:Geography) {
  const base=juniperBase((x,z)=>geo.meshHeight(x,z))
  const points=juniperRing.map(([x,z])=>new Vector2(x,z))
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length ?? 0)
  const point=(p:Vector2,y:number):Vertex=>[p.x,base+y,p.y]
  const at=(u:number,out:number,y:number):Vertex=>{
    const [x,z]=juniperPoint(u,-out)
    return [x,base+y,z]
  }
  const roof=juniperRoof
  for(const [a,b,c] of ShapeUtils.triangulateShape(points,[])) {
    batch.tri(point(points[a],roof-.103),point(points[b],roof-.103),point(points[c],roof-.103),slab,[0,1,0],20)
  }
  for(const [i,a] of points.entries()) {
    const b=points[(i+1)%points.length],w=a.distanceTo(b)
    const wall=new Wall(batch,point(a,0),point(b,0),[(a.y-b.y)/w,0,(b.x-a.x)/w],roof)
    wall.fixture(-.039,w+.037,roof-.16,roof+.025,-.08,.095,charcoal,6)
    wall.surface(0,w,2.94,roof-.131,white,0,21,1)
    const groundFront=i<=1
    if(groundFront) {
      if(i===0) floorFront(wall,0,w,sign,false)
      else {
        floorFront(wall,0,alphaEntry.left-.13,sign,true)
        wall.surface(alphaEntry.right+.10,w,-.60,2.97,white,.022,21,1)
        wall.surface(alphaEntry.left-.13,alphaEntry.right+.103,2.65,3.05,white,.023,21,1)
        alphaStairs(batch,wall,base,sign)
      }
      const openings=i===0 ? [[.39,1.26],[2.06,3.45],[4.08,6.35]] : [[.34,2.48],[3.52,5.14],[5.54,w-.28]]
      for(const [row,y] of [4.16,7.13].entries()) {
        for(const [j,[l,r]] of openings.entries()) {
          fixedWindow(wall,l,r,y,y+1.22,j===2&&i===0?3:2,row===0)
        }
      }
      if(i===0) {
        fixedWindow(wall,2.27,3.98,9.92,11.32,2,true)
        fixedWindow(wall,4.86,6.31,9.92,11.32,2,true)
        wall.signFace(sign('juniperWay'),4.65,.91,4.11,9.21,.027)
        wall.signFace(sign('juniperVacant'),1.21,.236,5.29,4.71,.119)
      } else {
        wall.signFace(sign('juniperWayStack'),1.84,1.01,1.41,10.58,.032)
        roundWindow(batch,at,3.96,10.71)
      }
    } else {
      wall.surface(0,w,-.72,2.96,coffee,0,21,1)
      const span=i===3?2.25:2.77
      for(const h of [4.11,7.15,9.81]) {
        for(let u=.88;u<w-1.27;u+=span) {
          fixedWindow(wall,u,u+Math.min(1.20,w-u-.18),h,h+1.11,2,h<8)
        }
      }
      for(const u of [.39,w-.36]) wall.fixture(u-.026,u+.026,.19,roof-.04,.018,.093,metal,6)
    }
  }
  const antennaAt=(u:number,d:number,y:number):Vertex=>at(u,-d,y)
  tube(batch,antennaAt(.65,1.32,roof-.12),antennaAt(.65,1.32,roof+1.52),.062,metal)
  for(const [u,d] of [[.47,1.19],[1.03,1.67],[-.19,1.55]]) {
    tube(batch,antennaAt(u,d,roof+.39),antennaAt(u-.052,d,roof+1.60),.108,trim,.093,6)
  }
}

export function paintJuniperSidewalk(pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  pave([[-449.96,364.31],[-443.43,365.98],[-437.21,364.44],[-436.85,366.92],
    [-443.30,368.86],[-449.97,366.99],[-450.86,366.19]],.219,stone,kuPoliticalGatePavers)
  const tactile=ink('#ccaa59')
  pave([[-450.01,365.68],[-443.32,367.43],[-437.02,365.56],[-436.94,365.77],
    [-443.31,367.67],[-450.08,365.89]],.228,tactile,9)
  pave([[-449.98,365.89],[-449.06,366.15],[-449.27,366.78],[-450.16,366.52]],.229,tactile,9)
}
