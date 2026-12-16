import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { kuSidewalkPavers } from './ku-street-materials'
import {
  tStationBayStacks,tStationDivider,tStationFloor,tStationGaragePoint,tStationGarageWidth,tStationHeight,tStationOutline,
  tStationPoint,tStationSideWall,tStationStacks,tStationTools,tStationWidth,
} from './ku-seongbuk-tstation-layout'
import type { GeometryBatch,Normal,Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const orange=new Color('#c55030')
const orangeSeam=new Color('#ac462b')
const orangeLip=new Color('#cb5d39')
const gray=new Color('#aeada8')
const graySeam=new Color('#828786')
const grayLip=new Color('#d1cfca')
const roof=new Color('#625752')
const steel=new Color('#808784')
const dark=new Color('#292c2b')
const rubber=new Color('#242525')
const rubberSide=new Color('#393939')
const cream=new Color('#b5b1a5')
const glass=new Color('#536669')
const floor=new Color('#797772')
const pink=new Color('#97695e')
const oil=new Color('#595953')
const up:Normal=[0,1,0]

export function drawTStation(batch:GeometryBatch,geo:Geography,count:number,pave:Paint) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=tStationFloor(terrain),h=tStationHeight,w=tStationWidth
  const vertex=([x,z]:Ground,y:number):Vertex=>[x,base+y,z]
  const outline:Ground[]=Array.from({length:tStationOutline.length/2},(_,i)=>[tStationOutline[i*2],tStationOutline[i*2+1]])
  const edge=(a:Ground,b:Ground)=>{
    const span=Math.hypot(b[0]-a[0],b[1]-a[1])
    return new Wall(batch,vertex(a,0),vertex(b,0),[(a[1]-b[1])/span,0,(b[0]-a[0])/span],h)
  }
  const front=edge(outline[0],outline[1]),garage=edge(tStationGaragePoint(0),tStationGaragePoint(tStationGarageWidth))
  const sheet=(wall:Wall,l:number,r:number,lo:number,hi:number,warm:boolean)=>{
    wall.surface(l,r,lo,hi,warm?orange:gray,0,6)
    for(let y=Math.ceil(lo/.137)*.137;y<hi-.019;y+=.137) {
      wall.surface(l,r,y,y+.019,warm?orangeSeam:graySeam,.012,6)
      wall.surface(l,r,y+.019,y+.031,warm?orangeLip:grayLip,.011,6)
    }
  }
  const sign=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,depth:number)=>
    wall.signFace(anamSign(key,count),width,height,u,y,depth)
  const glazing=(wall:Wall,l:number,r:number,lo:number,hi:number)=>{
    wall.fixture(l-.044,r+.044,lo-.051,hi+.052,-.024,.045,steel)
    wall.surface(l,r,lo,hi,glass,.051,22,.16)
    wall.surface(l,r,lo,lo+(hi-lo)*.21,dark,.059,22,.08)
    wall.surface(l,r,hi-.04,hi,cream,.062,6)
  }
  const logo=(wall:Wall,u:number,y:number,scale:number)=>{
    sign(wall,'tStationShadow',5.25*scale,1.35*scale,u+.061,y-.057,.061)
    sign(wall,'tStationLogo',5.25*scale,1.35*scale,u,y,.104)
    wall.disc(u+3.0*scale,y,.104,.20*scale,dark)
    wall.disc(u+3.0*scale,y,.110,.14*scale,cream)
    wall.disc(u+3.0*scale,y,.116,.095*scale,orangeSeam)
  }
  const overhang=(wall:Wall)=>wall.fixture(0,wall.width,h-.14,h+.035,-.07,.094,roof)
  sheet(front,0,w,3.45,h,true)
  sheet(front,0,.55,-.32,3.45,true)
  sheet(front,w-.54,w,-.32,3.45,true)
  for(let i=0;i<5;i++) glazing(front,.59+i*1.55,2.095+i*1.55,.07,2.09)
  front.fixture(.58,w-.54,2.04,3.43,0,.052,pink)
  sign(front,'tStationPhone',w-.96,1.39,w*.5,2.741,.064)
  front.fixture(.98,w-.99,3.83,4.34,-.022,.079,dark)
  sign(front,'tStationService',w-2.04,.43,w*.5,4.08,.094)
  logo(front,3.91,7.13,.94)
  for(const u of [.66,1.95,3.24,4.53,5.82,7.11,8.41]) {
    tube(batch,vertex(tStationPoint(u),h+.045),vertex(tStationPoint(u,-.48),h+.30),.015,steel)
    front.fixture(u-.076,u+.076,h+.267,h+.315,.46,.57,steel)
  }
  for(const u of [1.36,3.67,6.37,7.64]) {
    front.surface(u-.44,u+.45,.37,1.19,oil,.065,22,.15)
    for(const y of [.39,.66,.92,1.18]) front.surface(u-.44,u+.45,y,y+.021,steel,.068,6)
    for(const l of [u-.43,u+.41]) front.surface(l,l+.025,.37,1.20,steel,.069,6)
  }
  overhang(front)

  const south=edge(outline[1],outline[2])
  sheet(south,0,11.47,-.32,h,true)
  sheet(south,11.47,south.width,-.32,h,false)
  for(const l of [12.32,15.06,17.82,20.65]) glazing(south,l,l+1.83,6.69,7.64)
  for(const u of [.13,11.45,15.60,20.78]) south.fixture(u-.037,u+.037,-.27,h-.10,.012,.072,graySeam)
  overhang(south)
  tube(batch,vertex(tStationPoint(w+.024,.045),.04),vertex(tStationPoint(w+.024,.045),h),.050,grayLip)

  for(let i=2;i<=6;i++) {
    const wall=edge(outline[i],outline[i+1])
    sheet(wall,0,wall.width,-.32,h,false)
    if(i===4||i===6) glazing(wall,.37,wall.width-.34,.19,2.55)
    if(i===6) {
      wall.fixture(.45,wall.width-.15,2.65,3.34,-.022,.066,orangeSeam)
      sign(wall,'tStationReception',2.22,.62,wall.width*.57,2.994,.072)
    }
    overhang(wall)
  }
  for(const [a,b,c] of ShapeUtils.triangulateShape(outline.map(([x,z])=>new Vector2(x,z)),[]))
    batch.tri(vertex(outline[c],h-.08),vertex(outline[b],h-.08),vertex(outline[a],h-.08),roof,up,20)

  sheet(garage,0,4.21,3.47,h,false)
  sheet(garage,4.21,garage.width,3.47,h,true)
  sheet(garage,0,.37,-.28,3.47,false)
  sheet(garage,15.45,garage.width,-.28,3.47,true)
  garage.fixture(tStationDivider.left,tStationDivider.right,-.10,3.48,-tStationDivider.far,.038,gray)
  const inside=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    garage.fixture(l,r,y,top,-f,-n,tint,kind)
  logo(garage,10.15,7.43,1.04)
  sign(garage,'tStationTechnology',3.91,.69,2.08,6.75,.055)
  garage.fixture(.38,3.87,4.11,6.12,-.01,.049,dark)
  sign(garage,'tStationPoster',3.43,1.78,2.12,5.09,.061)
  overhang(garage)
  for(let i=0;i<14;i++) {
    const l=.12+i*1.105,r=l+1.105
    garage.ramp(l,r,.018,1.16,3.47,3.14,i%2===0?orangeLip:dark)
    garage.surface(l,r,3.01,3.14,i%2===0?orangeLip:dark,1.16,6)
    if(i%2===1) sign(garage,'tStationLogo',.73,.119,(l+r)*.5,3.073,1.166)
  }
  for(const u of [.64,2.55,4.14,5.84,7.65,9.38,11.19,13.08,14.91]) {
    const end=vertex(tStationGaragePoint(u,-.55),h+.34)
    tube(batch,vertex(tStationGaragePoint(u),h+.09),end,.017,steel)
    garage.fixture(u-.093,u+.093,h+.30,h+.365,.51,.65,steel)
  }

  garage.deck(.015,15.65,.002,-6.72,.105,floor,20)
  inside(0,15.67,6.60,6.76,-.18,3.62,cream)
  inside(0,.17,0,6.69,-.18,3.62,cream)
  inside(15.47,15.68,0,6.69,2.12,3.62,cream)
  const insideDisplay=edge(tStationGaragePoint(15.47,0),tStationGaragePoint(15.47,6.69))
  for(let i=0;i<5;i++) glazing(insideDisplay,.08+i*1.30,1.33+i*1.30,.14,2.09)
  inside(.01,15.67,0,6.69,3.60,3.73,gray)
  garage.surface(.26,15.22,.82,1.25,oil,-6.595,6)
  garage.surface(5,9.18,2.50,3.05,orangeSeam,-6.591,6)
  sign(garage,'tStationLogo',1.89,.34,7.08,2.78,-6.585)
  for(const u of [1.81,5.91,10.32,13.85]) {
    inside(u-.68,u+.68,.79,5.92,3.552,3.60,steel)
    garage.deck(u-.60,u+.60,3.548,-5.82,-.95,cream,6,[0,-1,0])
  }
  for(const [i,tool] of tStationTools.entries()) {
    const {left,right,near,far}=tool
    if(i===3||i===4) {
      inside(left,right,near,far,0,.095,dark,20)
      const mid=(left+right)*.5
      inside(mid-.091,mid+.091,far-.26,far,0,2.86,steel)
      garage.deck(left,right,.101,-far+.02,-near-.02,steel,20)
      for(let d=near+.14;d<far-.10;d+=.21) garage.deck(left,right,.108,-d-.037,-d,dark,6)
      continue
    }
    inside(left,right,near,far,.06,.94,i===1?orangeSeam:graySeam)
    inside(left-.022,right+.027,near-.025,far+.026,.93,1.024,dark,20)
    for(let u=left+.13;u<right-.10;u+=.34) {
      const top=1.14+.075*(Math.floor(u*10)%4)
      inside(u,u+.14,near+.13,near+.28,1.027,top,u%2<1?cream:orangeLip)
    }
  }
  for(const u of [.78,1.55,2.30,3.08,4.70,5.47,6.22,6.99,8.54,9.31,10.08,10.77,11.55,12.29,13.05,13.82,14.57])
  {
    garage.disc(u,2.115,-6.578,.194,dark)
    garage.disc(u,2.115,-6.575,.135,steel)
    garage.disc(u,2.115,-6.573,.113,dark)
    for(let i=0;i<5;i++) {
      const angle=i*Math.PI*.4
      garage.disc(u+.077*Math.cos(angle),2.115+.077*Math.sin(angle),-6.570,.032,grayLip)
    }
  }

  const apron=(points:Ground[])=>points.map(([u,d])=>tStationPoint(u,d))
  const service=(points:Ground[])=>points.map(([u,d])=>tStationGaragePoint(u,d))
  pave(apron([[-4.42,-3.78],[10.63,-3.78],[10.63,-.13],[-4.23,-.13]]),.040,pink,kuSidewalkPavers)
  pave(apron([[-4.73,-5.72],[11.51,-4.48],[10.63,-3.78],[-4.42,-3.78]]),.047,cream,kuSidewalkPavers)
  pave(service([[-4.48,-5.48],[15.73,-5.83],[17.1,-1.42],[15.68,.08],[.06,.08],[-4.48,-2.76]]),.039,floor,20)
  for(const u of [4.0,11.88])
    pave(service([[u,-5.18],[u+.072,-5.18],[u+.072,.04],[u,.04]]),.046,oil,6)
  const curb=tStationSideWall
  front.fixture(curb.left,curb.right,-.27,.99,-curb.far,-curb.near,cream,21)
  front.fixture(curb.left-.024,curb.right+.024,.98,1.035,-curb.far,-curb.near,grayLip,21)
  for(let d=curb.near+.18;d<curb.far-.08;d+=.355)
    front.fixture(curb.right,curb.right+.006,.10,.974,-d-.010,-d,graySeam)
  for(const {u,d,r,count:layers} of tStationStacks) tireStack(tStationPoint,u,d,r,layers,terrain(...tStationPoint(u,d))+.045)
  for(const {u,d,r,count:layers} of tStationBayStacks) tireStack(tStationGaragePoint,u,d,r,layers,
    d<0?terrain(...tStationGaragePoint(u,d))+.042:base+.01)

  function tireStack(point:(u:number,d:number)=>Ground,u:number,d:number,r:number,layers:number,y:number) {
    const [x,z]=point(u,d),inside=r*.62
    const rim=(angle:number,radius:number,height:number):Vertex=>[x+Math.cos(angle)*radius,height,z+Math.sin(angle)*radius]
    for(let layer=0;layer<layers;layer++) {
      const bottom=y+layer*.194,top=bottom+.182
      for(let i=0;i<16;i++) {
        const a=i*Math.PI/8,b=(i+1)*Math.PI/8,mid=(a+b)*.5
        const outward:Normal=[Math.cos(mid),0,Math.sin(mid)]
        batch.quad(rim(b,r,bottom+.018),rim(a,r,bottom+.018),rim(a,r,top-.019),rim(b,r,top-.019),
          i%3===0?rubberSide:rubber,outward,6)
        batch.quad(rim(a,r,top-.019),rim(a,inside,top),rim(b,inside,top),rim(b,r,top-.019),rubberSide,up,6)
        batch.quad(rim(a,inside,bottom),rim(b,inside,bottom),rim(b,inside,top),rim(a,inside,top),
          rubber,[-outward[0],0,-outward[2]],6)
      }
    }
  }
}
