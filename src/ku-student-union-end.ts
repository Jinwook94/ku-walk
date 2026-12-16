import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { studentUnionSideCanopy, studentUnionBalconyDrop, studentUnionEndCorners, studentUnionEndLength, studentUnionEndPoint,
  studentUnionEndRibs, studentUnionRoofRise } from './ku-student-union-end-layout'

const paleStone = new Color('#d9d9d4')
const limestone = new Color('#bebfbd')
const stoneSeam = new Color('#c5c6c3')
const joint = new Color('#989c9c')
const windowFrame = new Color('#3e4448')
const pane = new Color('#5e737d')
const balconyGlazing = new Color('#778584')
const roofGlazing = new Color('#35566f')
const soffit = new Color('#e3e2d9')
const pavers = new Color('#a7a8a3')
const darkFascia = new Color('#3f4243')
const down:Normal = [0,-1,0]

function window(wall:Wall,center:number,span:number,bottom:number,top:number,depth:number) {
  const l=center-span*.5,r=center+span*.5
  wall.surface(l-.055,r+.055,bottom-.065,top+.065,limestone,depth-.014,21)
  wall.surface(l,r,bottom,top,windowFrame,depth,6)
  wall.surface(l+.044,r-.044,bottom+.048,top-.045,pane,depth+.014,22,.48)
  wall.surface(l+.035,r-.035,bottom+.35,bottom+.406,windowFrame,depth+.031,6)
  wall.surface(center-.017,center+.017,bottom,bottom+.38,windowFrame,depth+.034,6)
}

// The underside is continuous from the face of each rib to the recessed
// wall. Use the same elliptical section for the fascia and the soffit.
export function studentUnionArch(batch:GeometryBatch,wall:Wall,base:number,l:number,r:number,spring:number,head:number,back:number,origin:readonly [number,number]=studentUnionEndCorners[0]) {
  const steps=20,mid=(l+r)*.5,rx=(r-l)*.5,ry=head-spring-.17
  const ax=wall.normal[2],az=-wall.normal[0]
  const at=(u:number,y:number,d:number):Vertex=>[origin[0]+ax*u-az*d,base+y,origin[1]+az*u+ax*d]
  const cross=(i:number):[number,number]=>[mid-rx*Math.cos(i*Math.PI/steps),spring+ry*Math.sin(i*Math.PI/steps)]
  const normal=(i:number):Normal=>{
    const u=ry*Math.cos(i*Math.PI/steps),v=-rx*Math.sin(i*Math.PI/steps)
    const length=Math.hypot(u,v)
    return [ax*u/length,v/length,az*u/length]
  }
  for(let i=0;i<steps;i++) {
    const p=cross(i),q=cross(i+1)
    wall.face([p,q,[q[0],head],[p[0],head]],.544,paleStone,20)
    batch.quad(at(...p,back),at(...q,back),at(...q,.544),at(...p,.544),
      soffit,[normal(i),normal(i+1),normal(i+1),normal(i)],20)
  }
}

export function studentUnionEndWall(batch:GeometryBatch,base:number,top:number) {
  const [a,b]=studentUnionEndCorners
  const [nx,nz]=studentUnionEndPoint(0,1)
  const normal:Normal=[nx-a[0],0,nz-a[1]]
  const wall=new Wall(batch,[a[0],base,a[1]],[b[0],base,b[1]],normal,top-base)
  const width=wall.width,roof=wall.height-studentUnionRoofRise,balcony=roof-studentUnionBalconyDrop
  const spring=balcony-1.94
  const infillLeft=2.73,infillRight=21.55
  wall.surface(infillLeft,infillRight,-.32,balcony,paleStone,-.082,20)
  wall.surface(.60,infillLeft,-.32,balcony,limestone,-.85,20)
  wall.surface(infillRight,width-.72,-.32,balcony,limestone,-.85,20)
  wall.side(infillLeft,-.31,balcony,-.87,-.082,-1,paleStone,21)
  wall.side(infillRight,-.31,balcony,-.87,-.082,1,paleStone,21)
  studentUnionArch(batch,wall,base,.61,2.68,spring,balcony-.29,-.85)
  studentUnionArch(batch,wall,base,21.59,width-.69,spring,balcony-.29,-.85)
  for(const y of [2.68,5.91,9.11,12.33]) wall.surface(infillLeft,infillRight,y,y+.035,stoneSeam,-.064,6)

  // Six window bays and the canopy at the first-floor side entrance, viewed from 4.18 Hall.
  const columns=studentUnionEndRibs
  for(let i=0;i<columns.length-1;i++) {
    const l=columns[i],r=columns[i+1],u=(l+r)*.5
    studentUnionArch(batch,wall,base,l+.16,r-.16,spring,balcony-.29,-.082)
    for(const [floor,y] of [3.71,6.70,9.69].entries()) {
      window(wall,u+(i===0?.10:0),i===0?1.20:1.46,y,y+1.76,-.058)
      if(floor===2 && (i===1 || i===4)) wall.surface(u-.46,u+.46,y+1.49,y+1.52,soffit,-.024,14)
    }
    if(i>0 && i!==2) window(wall,u,1.22,.92,1.83,-.058)
    for(const x of [u-.81,u+.81]) wall.surface(x-.017,x+.017,.08,balcony-.31,stoneSeam,-.061,6)
  }
  for(const u of columns) {
    const half=u===columns[0]||u===columns.at(-1) ? .226 : .163
    wall.fixture(u-half,u+half,-.22,balcony-.22,-.098,.548,paleStone,20)
    wall.fixture(u-half-.034,u+half+.034,-.22,.31,-.105,.565,limestone,21)
  }
  wall.fixture(-.20,.63,-.25,balcony-.20,-.16,.56,paleStone,21)
  wall.fixture(width-.71,width+.25,-.25,balcony-.18,-.17,.57,paleStone,21)

  // Dark metal canopy, glazed pair and the two-leaf service grille visible
  // from the 4.18 Hall pavement (g23Oo51nmbA32bV46v4NGg, 199°).
  const door=4.5
  const seal=new Color('#202122'),trim=new Color('#545451')
  wall.fixture(door-.85,door+.85,.025,2.32,-.08,.005,seal)
  for(const side of [-1,1]) {
    const u=door+side*.394
    wall.surface(u-.35,u+.35,.19,2.164,pane,.012,22,.72)
    wall.fixture(u-.375,u+.375,.06,.19,.005,.028,trim)
    const pull=door+side*.109
    wall.round(pull,.138,.71,1.426,.016,.016,joint)
    for(const y of [.746,1.361]) wall.fixture(pull-.017,pull+.017,y,y+.033,.012,.134,joint)
    for(let j=0;j<3;j++) wall.surface(u-.34,u+.34,.813+j*.072,.832+j*.072,joint,.019,6)
  }
  const {left,right,depth}=studentUnionSideCanopy
  wall.fixture(left+.02,right-.02,2.29,2.62,-.08,depth-.02,darkFascia)
  wall.fixture(left,right,2.59,2.64,-.08,depth,windowFrame)
  wall.deck(left+.07,right-.08,2.289,-.07,depth-.06,soffit,6,down)
  for(const u of [door-.63,door+.63]) wall.ceilingRing(u,.82,2.282,.063,.06,soffit,14)

  const vent=(columns[2]+columns[3])*.5
  wall.fixture(vent-1.24,vent+1.24,.09,2.43,-.082,-.037,limestone)
  for(const side of [-1,1]) {
    const center=vent+side*.60
    wall.surface(center-.575,center+.575,.132,2.392,joint,-.031,6)
    for(let i=0;i<32;i++) {
      const bottom=.136+i*.07
      wall.fixture(center-.574,center+.574,bottom,bottom+.043,-.031,.024,stoneSeam)
    }
    wall.fixture(center-.59,center+.59,1.22,1.284,-.032,.037,limestone)
  }
  wall.fixture(vent-.026,vent+.026,.10,2.42,-.036,.043,stoneSeam)

  wall.fixture(-.48,width+.48,balcony-.34,balcony+.40,-.16,1.40,paleStone,21)
  wall.deck(-.49,width+.49,balcony-.345,-.20,1.41,soffit,6,down)
  wall.fixture(-.75,width+.73,roof-.21,roof+.035,-.30,1.72,paleStone,21)
  wall.deck(-.74,width+.72,roof-.214,-.25,1.71,soffit,6,down)
  wall.surface(0,width,balcony+.38,roof-.23,limestone,-.10,20)
  for(let i=0;i<10;i++) {
    const x=width*i/10,w=width/10
    const high=i===3 || i===7 ? roof-.29 : balcony+1.96
    wall.surface(x+.08,x+w-.08,balcony+.4,high,windowFrame,-.078,6)
    wall.surface(x+.14,x+w-.14,balcony+.46,high-.06,balconyGlazing,-.066,22,.52)
    wall.surface(x+w*.5-.025,x+w*.5+.025,balcony+.41,high,windowFrame,-.05,6)
    wall.surface(x+.12,x+w-.12,high-.44,high-.39,windowFrame,-.05,6)
    wall.surface(x-.012,x+.012,balcony+.4,roof-.22,joint,-.048,6)
  }
  for(let at=.72;at<width;at+=2.61) {
    wall.fixture(at-.10,at+.10,balcony+.38,roof-.23,.91,1.19,soffit,21)
  }
  for(const y of [balcony+.52,balcony+.76,balcony+1.03]) wall.fixture(.19,width-.18,y,y+.034,1.21,1.27,windowFrame)
  for(let u=.20;u<width;u+=1.29) wall.fixture(u,u+.037,balcony+.39,balcony+1.07,1.21,1.268,windowFrame)
}

export function studentUnionPenthouse(batch:GeometryBatch,top:number) {
  const floor=top-studentUnionRoofRise
  const [a,b,c,d]=[[3.69,-2.12],[studentUnionEndLength-3.69,-2.12],
    [studentUnionEndLength-3.69,-54.3],[3.69,-54.3]].map(([u,v])=>studentUnionEndPoint(u,v))
  const corners=[a,b,c,d,a]
  const roof=([x,z]:[number,number]):Vertex=>[x,top,z]
  batch.quad(roof(a),roof(b),roof(c),roof(d),darkFascia,[0,1,0],21)
  for(let i=0;i<4;i++) {
    const [x,z]=corners[i],[ex,ez]=corners[i+1]
    const width=Math.hypot(ex-x,ez-z),normal:Normal=[-(ez-z)/width,0,(ex-x)/width]
    const wall=new Wall(batch,[x,floor,z],[ex,floor,ez],normal,top-floor)
    wall.surface(0,width,.01,top-floor,roofGlazing,0,22,.66)
    for(let u=0;u<width;u+=.89) wall.surface(u,u+.024,.00,top-floor,windowFrame,.010,6)
    for(let y=.52;y<top-floor;y+=.65) wall.surface(0,width,y,y+.028,windowFrame,.013,6)
    wall.surface(0,width,top-floor-.086,top-floor,windowFrame,.015,6)
  }
}

export function studentUnionEndPaving(paint:(ring:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  paint([studentUnionEndPoint(-.32,.02),studentUnionEndPoint(studentUnionEndLength+.18,.02),
    studentUnionEndPoint(studentUnionEndLength+.22,2.56),studentUnionEndPoint(-.51,2.70)],.103,pavers,8)
}
