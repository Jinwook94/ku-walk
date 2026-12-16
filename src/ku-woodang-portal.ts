import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { democracyPlazaLabels } from './ku-democracy-plaza-layout'
import { woodangGardenPoint } from './ku-woodang-garden-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const limestone=new Color('#c7bfb4')
const trim=new Color('#ded7ca')
const joint=new Color('#948d84')
const reveal=new Color('#756f68')
const steel=new Color('#777974')
const inside=new Color('#252728')
const glass=new Color('#435152')
const normal:Normal=[.652,0,-.758]

// The three arches share a recessed curtain wall. Sample the curve from
// spring to apex so the voussoirs also follow the nearly vertical haunch.
export function woodangPortal(batch:GeometryBatch,base:number,signOffset:number) {
  const point=(u:number,y:number,d:number):Vertex=>{
    const [x,z]=woodangGardenPoint(u,d)
    return [x,base+y,z]
  }
  const wall=new Wall(batch,point(0,0,0),point(1,0,0),normal,6.66)
  const front=1.42
  const spring=3.46
  for(const c of [-4.02,0,4.02]) {
    const radius=c===0?2.08:1.08
    const rise=c===0?1.89:1.31
    const left=c-radius,right=c+radius
    const opening=c===0?1.13:0
    for(const side of [-1,1]) {
      const jamb=c+side*radius
      const edge=c+side*opening
      const l=Math.min(jamb,edge),r=Math.max(jamb,edge)
      wall.surface(l,r,.02,2.65,inside,.098,6)
      wall.surface(l+.055,r-.055,.22,2.48,glass,.118,22,.2)
      for(const y of [.14,1.07,2.36]) wall.surface(l,r,y,y+.055,steel,.15,6)
      wall.fixture(edge-.047,edge+.047,.04,2.62,.09,.21,steel)
      if(c===0) {
        wall.side(edge,.06,2.53,.16,1.05,-side,glass,22,.5)
        wall.fixture(edge-.046,edge+.046,0,2.58,1.04,1.1,steel)
        wall.fixture(edge-.065,edge+.065,.88,1.32,.88,.92,trim)
      }
      wall.side(jamb-side*.012,.01,spring,.08,front,-side,reveal,20)
      for(let i=1;i<9;i++) wall.side(jamb-side*.019,i*.38,i*.38+.009,.09,front,-side,joint)
      const arc=(i:number,offset:number):[number,number]=>{
        const a=i*Math.acos(.32)/12
        return [c+side*(radius+offset)*(Math.cos(a)-.32)/.68,spring+(rise+offset)*Math.sin(a)/Math.sqrt(1-.32**2)]
      }
      for(let i=0;i<12;i++) {
        const a=arc(i,0),b=arc(i+1,0)
        const dx=Math.abs(a[0]-b[0]),dy=b[1]-a[1],len=Math.hypot(dx,dy)
        const n:Normal=[.758*side*dy/len,-dx/len,.652*side*dy/len]
        batch.quad(point(...a,.08),point(...b,.08),point(...b,front),point(...a,front),reveal,n,20)
        wall.face([a,b,[b[0],5.81],[a[0],5.81]],front,limestone,20)
      }
      // Stepped archivolts and matching ribs down both jambs.
      for(let j=0;j<4;j++) {
        const off=j*.096,depth=front+.05+j*.034
        const u=jamb+side*off
        wall.fixture(Math.min(u,u+side*.096),Math.max(u,u+side*.096),.24,spring,front,depth,trim,20)
        wall.surface(u-.009,u+.009,.24,spring,joint,depth+.004,6)
        for(let i=0;i<12;i++) {
          wall.face([arc(i,off),arc(i+1,off),arc(i+1,off+.096),arc(i,off+.096)],depth,trim,20)
          wall.face([arc(i,off),arc(i+1,off),arc(i+1,off+.014),arc(i,off+.014)],depth+.005,joint)
        }
      }
    }
    wall.surface(left,right,2.61,5.61,inside,.11,6)
    wall.surface(left,right,2.65,5.49,glass,.14,22,.34)
    for(let i=1;i<6;i++) {
      const x=left+radius*i/3
      wall.surface(x-.023,x+.023,2.62,5.52,steel,.175,6)
    }
    for(const y of [2.54,3.04,4.11]) wall.fixture(left,right,y,y+(y===2.54 ? .34 : .055),.16,.22,steel)
    wall.deck(left,right,.06,.08,front,joint,20)
    if(c!==0) wall.fixture(left,right,-.62,.055,.04,front,joint,20)
  }
  for(const side of [-1,1]) {
    for(const [a,b] of [[2.08,2.94],[5.1,6.92]]) {
      const [l,r]=side>0?[a,b]:[-b,-a]
      wall.fixture(l,r,0,5.81,.02,front,limestone,21,9.38)
      wall.fixture(l-.04,r+.04,-.62,.27,.02,1.62,joint,20)
    }
    const u=side*6.24
    wall.fixture(u-.53,u+.53,.25,3.18,front,1.6,limestone,21,9.38)
    wall.fixture(u-.62,u+.62,3.18,3.33,front,1.73,trim,20)
    wall.fixture(u-.44,u+.44,3.33,5.79,front,1.56,limestone,21,9.38)
  }
  wall.fixture(-6.95,6.95,5.81,6.68,0,1.55,limestone,20)
  for(const y of [5.75,5.89,6.56,6.68]) wall.panel(-7,7,y,y+.076,trim,1.73,20)
  for(let i=-11;i<=11;i++) {
    const u=i*.59
    if(Math.abs(i)>2) wall.fixture(u-.235,u+.235,6.01,6.49,1.55,1.605,trim,20)
  }
  const label=democracyPlazaLabels[0]
  wall.fixture(-1.54,1.54,5.96,6.54,1.55,1.67,joint,20)
  wall.signFace(signOffset,label.width*1.22,label.height*1.12,0,6.25,1.69)
}
