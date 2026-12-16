import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  allermanBeds,allermanDepth,allermanDesk,allermanFloor,allermanHeight,allermanLanding,allermanNormal,
  allermanPoint,allermanRoom,allermanShelves,allermanWidth,
} from './ku-allerman-layout'
import { kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const granite=new Color('#a9a8a0')
const seam=new Color('#888780')
const stone=new Color('#8a8177')
const roof=new Color('#555e55')
const teal=new Color('#2e6c61')
const tealShadow=new Color('#365c50')
const red=new Color('#a45b60')
const frame=new Color('#4b514e')
const glass=new Color('#587b8d')
const frost=new Color('#b1c1bc')
const wood=new Color('#78594f')
const paleWood=new Color('#99836d')
const fitnessStone=new Color('#4f4d4d')
const cream=new Color('#d4cebf')
const step=new Color('#95928b')
const floorTile=new Color('#aaa397')
const dark=new Color('#545851')
const linen=['#e4dbcb','#cabfae','#bcbabb','#ddd9d0','#ac9d91','#b3bfc0','#d6cec7'].map(tint=>new Color(tint))

function wallPanels(wall:Wall,l:number,r:number,low:number,high:number) {
  wall.surface(l,r,low,high,granite,0,6)
  for(let y=Math.max(.08,Math.ceil(low/.625)*.625);y<high;y+=.625) wall.surface(l,r,y,y+.008,seam,.022,6)
  for(let u=Math.ceil(l/1.23)*1.23;u<r;u+=1.23) wall.surface(u,u+.007,low,high,seam,.020,6)
}

function upperWindows(wall:Wall,width:number,bays:number) {
  const bay=width/bays
  for(let floor=0;floor<4;floor++) for(let i=0;i<bays;i++) {
    const y=5.36+floor*2.79
    const center=bay*(i+.49)
    const half=(i===0&&bays===3?.84:i%5===4?.67:1.02)
    wall.fixture(center-half-.039,center+half+.039,y-.046,y+1.37,.022,.082,frame)
    wall.surface(center-half,center+half,y,y+1.30,glass,.098,22,.61+((floor+i)%4)*.13)
    wall.fixture(center-.035,center+.036,y+.02,y+1.30,.101,.135,frame)
    wall.fixture(center-half-.105,center+half+.10,y-.101,y-.024,.066,.164,stone,6)
    if((floor+i*3)%6===1) wall.surface(center-half+.052,center-.039,y+.10,y+1.21,tealShadow,.109,6)
  }
}

export function drawAllerman(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,count:number) {
  const base=allermanFloor((x,z)=>geo.meshHeight(x,z))
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=allermanPoint(u,d)
    return [x,base+y,z]
  }
  const w=allermanWidth,depth=allermanDepth,h=allermanHeight,m=allermanRoom
  const front=new Wall(batch,at(0,0,0),at(w,0,0),allermanNormal,h)
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>front.fixture(l,r,y,top,-f,-n,tint,kind)
  const deck=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind=6,under=false)=>
    front.deck(l,r,y,-f,-n,tint,kind,under?[0,-1,0]:undefined)
  const sign=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number)=>
    wall.signFace(anamSign(key,count),width,height,u,y,out)
  const exterior=(u:number,d:number,v:number,e:number)=>{
    const a=at(u,d,0),b=at(v,e,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],h)
  }
  const east=exterior(w,0,w,depth),rear=exterior(w,depth,0,depth),west=exterior(0,depth,0,0)
  const eaves=h-1.91
  for(const [wall,bays] of [[front,6],[east,3],[rear,5],[west,3]] as const) {
    wallPanels(wall,0,wall.width,3.82,eaves)
    upperWindows(wall,wall.width,bays)
    wall.fixture(0,wall.width,h-.54,h,-.11,.24,stone,6)
    wall.fixture(0,wall.width,eaves-.30,eaves+.14,-.042,.16,seam,6)
    const supports=wall===front
      ? [[0,2.26],[3.39,5.41],[6.35,9.02],[w-.65,w]]
      : wall===east
        ? [[0,.59],[5.82,7.37],[8.38,10.37],[11.42,depth]]
        : [[0,.8],[wall.width*.49,wall.width*.49+.8],[wall.width-.8,wall.width]]
    for(const [a,b] of supports) wallPanels(wall,a,b,eaves-.025,h-.15)
  }
  wallPanels(rear,0,w,-.60,3.82)
  wallPanels(west,0,depth,-.60,3.82)
  east.fixture(2.55,7.40,6.86,7.11,.031,.141,dark)
  sign(east,'allermanOlive',3.89,.31,5.05,7.22,.160)
  for(const d of [4.13,7.93,10.97]) east.fixture(d,d+.99,4.26,5.23,.038,.103,frame)
  for(const d of [4.13,7.93,10.97]) for(let y=4.32;y<5.20;y+=.065)
    east.surface(d+.04,d+.94,y,y+.017,seam,.112,6)
  deck(0,w,0,depth,eaves-.09,roof,20)
  box(1.24,6.08,4.13,8.11,eaves-.13,h+.29,granite,6)
  box(1.11,6.22,4,8.22,h+.21,h+.37,stone,20)
  for(const d of [.38,depth-.38]) {
    tube(batch,at(.38,d,eaves+.95),at(w-.38,d,eaves+.95),.030,frame)
    for(let u=.41;u<w-.32;u+=1.81) tube(batch,at(u,d,eaves),at(u,d,eaves+.96),.024,frame)
  }

  front.fixture(.08,m.left,2.81,4.45,-.031,.139,fitnessStone,21)
  front.fixture(.03,1.32,-.62,2.97,-.02,.07,fitnessStone,21)
  front.fixture(7.52,m.left,-.43,2.89,-.048,.063,fitnessStone,21)
  front.fixture(1.32,3.67,-.32,2.94,-.067,.092,fitnessStone,21)
  front.shopfront(3.67,7.52,-.124,2.78,5.69,1.83,frame,tealShadow,-.52)
  sign(front,'allermanFitness',3.42,1.12,5.63,3.57,.156)
  const pulse=new Color('#82a96f')
  const points=[[2.57,3.34],[2.98,3.34],[3.16,3.65],[3.31,3.12],[3.50,3.54],[3.65,3.33],[4.11,3.33]]
  for(let i=1;i<points.length;i++) {
    const [x,y]=points[i-1],[u,v]=points[i]
    front.face([[x,y-.03],[u,v-.03],[u,v+.03],[x,y+.03]],.167,pulse)
  }
  front.surface(4.13,7.22,3.035,3.071,pulse,.168,6)
  sign(front,'allermanNo',.27,.19,1.23,1.71,.084)
  box(3.74,7.48,-.55,.09,-.44,-.155,step,21)

  for(const side of [front,east]) {
    const left=side===front?m.left:0,right=side.width
    side.fixture(left,right,3.06,4.26,.014,.183,teal)
    side.fixture(left,right,3.012,3.067,.091,.216,tealShadow)
    for(let u=left+2.31;u<right;u+=2.31) side.surface(u-.009,u+.009,3.09,4.25,tealShadow,.191,6)
    side.ramp(left,right,.16,.63,3.087,2.881,red)
    side.fixture(left,right,2.757,2.889,.611,.656,red)
    sign(side,'allermanPrimary',4.52,.62,left+(right-left)*.57,3.63,.208)
    sign(side,'allermanAwning',6.34,.22,left+3.28,2.881,.663)
    sign(side,'allermanPromotion',4.57,.195,right-2.42,2.881,.664)
  }

  front.fixture(m.left,m.doorLeft,.014,2.78,-.055,.081,teal)
  front.fixture(w-.64,w,-.49,3.06,-.04,.092,teal)
  const panes=[[11.97,13.65],[13.72,16.46],[16.53,18.87],[18.94,21.65]]
  for(const [left,right] of panes) {
    front.translucentPane(glazing,left,right,.068,2.76,glass,.033,.30)
    front.fixture(left,right,.007,.084,-.043,.058,frame)
  }
  for(const [l,r] of [[13.73,16.45],[18.95,21.62]]) {
    front.surface(l,r,.12,2.44,frost,.048,6)
    sign(front,'allermanWindowFrost',1.18,.15,(l+r)*.5,.35,.053)
  }
  sign(front,'allermanWindow',2.13,1.47,17.67,1.379,.067)
  for(const u of [m.doorLeft,m.doorRight,13.68,16.49,18.90,21.67]) front.fixture(u-.027,u+.028,.012,2.78,-.048,.084,frame)
  front.fixture(m.doorLeft,21.67,2.724,2.827,-.075,.098,frame)
  front.translucentPane(glazing,m.doorLeft,m.doorLeft+.33,.04,2.72,glass,-.035,.25)
  front.fixture(m.doorLeft+.31,m.doorLeft+.36,.037,2.73,-.040,.063,frame)
  for(const y of [.84,.96,1.07]) front.surface(m.doorLeft+.06,m.doorLeft+.26,y,y+.065,cream,.041,6)

  const {depth:landing,tread,riser,steps}=allermanLanding
  const left=m.left,right=13.71
  box(left,right,-landing,.01,-.46,0,step,21)
  for(let i=1;i<=steps;i++) {
    const far=-landing-(i-1)*tread,near=far-tread
    box(left,right,near,far,-.496,-i*riser,step,21)
  }
  const vented=(wall:Wall,l:number,r:number)=>{
    wall.fixture(l,r,-.51,.044,-.02,.32,wood,21)
    for(let u=l+.47;u<r-1.44;u+=2.36) {
      wall.fixture(u,u+1.58,-.379,-.114,.324,.335,dark)
      for(let y=-.341;y<-.121;y+=.049) wall.surface(u+.044,u+1.54,y,y+.013,frame,.344,6)
    }
  }
  vented(front,right,21.71)
  vented(east,.03,depth-.18)
  east.fixture(0,.44,.02,2.76,-.04,.068,teal)
  east.fixture(depth-.28,depth,.02,2.76,-.04,.068,teal)
  for(let d=.46;d<depth-.6;d+=2.39) {
    const far=Math.min(d+2.34,depth-.275)
    east.translucentPane(glazing,d,far,.064,2.75,glass,.035,.3)
    east.fixture(d-.032,d+.024,.02,2.76,-.035,.083,frame)
    if(d<6.3) east.surface(d+.03,far-.02,.148,2.10,frost,.048,6)
  }
  east.fixture(.40,depth-.21,2.723,2.805,-.048,.081,frame)

  box(m.left,m.right,0,m.depth,-.071,-.004,step)
  for(let u=m.left;u<m.right;u+=.46) for(let d=0;d<m.depth;d+=.46) {
    deck(u,Math.min(u+.454,m.right),d,Math.min(d+.454,m.depth),.003,floorTile,6)
  }
  deck(m.left,m.right,0,m.depth,m.soffit,cream,21,true)
  box(m.left,m.left+.095,0,m.depth,.011,m.soffit,cream)
  box(m.left,m.right,m.depth-.06,m.depth,.011,m.soffit,cream)
  for(const d of [1.63,3.94,6.49,8.81,10.62]) for(const u of [9.72,12.54,15.87,19.02,21.17]) {
    box(u-.33,u+.33,d-.089,d+.089,m.soffit-.067,m.soffit-.045,cream,14)
  }
  const display=(l:number,r:number,n:number,f:number,variant:number)=>{
    box(l,r,n,f,.014,.32,paleWood,21)
    box(l-.041,r+.040,n-.047,f+.025,.314,.586,linen[variant%linen.length])
    box(l-.058,r+.057,n-.059,f-.14,.570,.671,linen[(variant+3)%linen.length],21)
    box(l-.027,r+.035,n-.046,n+.035,.327,.645,linen[(variant+3)%linen.length],21)
    for(const [u,v] of [[l+.098,(l+r)*.5-.025],[(l+r)*.5+.039,r-.099]])
      box(u,v,f-.544,f-.198,.586,.727,linen[(variant+1)%linen.length],21)
    box(l-.016,r+.013,f-.14,f+.025,.028,.91,paleWood,21)
  }
  for(const [i,{left:l,right:r,near:n,far:f}] of allermanBeds.entries()) display(l,r,n,f,i*2)
  for(const [i,{left:l,right:r,near:n,far:f}] of allermanShelves.entries()) {
    for(let row=0;row<5;row++) {
      const y=.19+row*.438
      box(l,r,n,f,y,y+.057,paleWood,21)
      for(const u of [l,r-.03]) box(u,u+.031,n,f,y,y+.44,cream)
      const length=i===1?r-l:f-n
      for(let t=.162,k=0;t<length-.43;t+=.483,k++) for(let pile=0;pile<3;pile++){
        const u=i===1?l+t:l+.22,d=i===1?n+.079:n+t
        const offset=pile*.098
        box(u+.019*pile,u+(i===1?.391:.61)-.027*pile,d+.016*pile,d+(i===1?.53:.40)-.019*pile,
          y+.064+offset,y+.15+offset,linen[(row*3+k+pile)%linen.length],21)
      }
    }
  }
  const p=allermanDesk
  box(p.left,p.right,p.near,p.far,0,.941,paleWood,21)
  box(p.left-.026,p.right+.03,p.near-.045,p.far+.027,.920,.99,cream,21)
  box(p.left+.43,p.left+.97,p.near+.22,p.near+.28,.985,1.325,frame)
}

export function drawAllermanPaving(pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const slab=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind:number)=>
    pave([allermanPoint(l,n),allermanPoint(r,n),allermanPoint(r,f),allermanPoint(l,f)],y,tint,kind)
  slab(-.21,allermanWidth+1.45,-1.72,.02,.136,step,kuSidewalkPavers)
  slab(allermanWidth+.03,allermanWidth+1.77,-1.28,allermanDepth+.51,.143,step,kuSidewalkPavers)
  slab(14.92,15.71,-1.46,-.95,.159,frame,6)
}
