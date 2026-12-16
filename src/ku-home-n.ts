import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { homeNDepth, homeNHeight, homeNPlanter, homeNPoint, homeNRails, homeNWidth } from './ku-home-n-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const granite=new Color('#b9b9b5')
const graniteJoint=new Color('#9e9e98')
const basalt=new Color('#535558')
const basaltJoint=new Color('#44474a')
const mortar=new Color('#a0a19a')
const light=new Color('#ceccc5')
const glass=new Color('#456470')
const blueGlass=new Color('#425d70')
const shopGlass=new Color('#8c9e9b')
const silver=new Color('#8f9290')
const trim=new Color('#2f3337')
const clay=new Color('#818279')
const blind=new Color('#a7aaa4')
const darkBlind=new Color('#888e89')
const brass=new Color('#9b7854')
const brassDark=new Color('#644932')
const asphalt=new Color('#656664')
const soil=new Color('#51463d')
const silverLeaf=new Color('#819353')

function clad(wall:Wall,left:number,right:number,bottom:number,top:number,dark=false) {
  const tint=dark?basalt:granite,joint=dark?basaltJoint:graniteJoint
  wall.surface(left,right,bottom,top,tint,0,21)
  for(let u=left+1.05;u<right;u+=1.05) wall.surface(u-.006,u+.006,bottom,top,joint,.007,6)
  for(let y=bottom+.58;y<top;y+=.58) wall.surface(left,right,y-.004,y+.004,joint,.008,6)
}

function glazing(wall:Wall,left:number,right:number,low:number,high:number,tint=glass,frame=trim) {
  wall.fixture(left-.054,right+.054,low-.051,high+.055,-.030,.060,frame)
  wall.surface(left,right,low,high,tint,.068,22,.64)
  wall.fixture(left,right,low-.039,low+.014,.058,.097,frame)
  wall.fixture(right-.72,right-.678,low,high,.068,.086,frame)
}

export function drawHomeN(batch:GeometryBatch,geo:Geography,count:number) {
  const w=homeNWidth,d=homeNDepth,h=homeNHeight
  const floor=geo.meshHeight(...homeNPoint(.90,3.9))+.18
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=homeNPoint(u,depth)
    return [x,floor+y,z]
  }
  const south=new Wall(batch,at(0,0,0),at(w,0,0),[.2786,0,.9604],h)
  const west=south.segment([0,0],[0,-d])
  const east=south.segment([w,-d],[w,0])
  const rear=south.segment([0,-d],[w,-d])
  const corner=south.segment([.65,0],[0,-.68])
  const tile=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,depth:number)=>
    wall.signFace(anamSign(key,count),width,height,u,y,depth)

  // The stair core is the full register height. The sixth floor is set back
  // above the southern front, behind a roof terrace and dark steel railing.
  clad(south,.65,2.74,2.91,h,true)
  clad(west,.68,2.03,2.91,h,true)
  clad(corner,0,corner.width,-.43,h,true)
  clad(south,2.74,w,2.91,14.91)
  clad(west,2.03,d,2.91,16.61)
  clad(east,0,east.width,-.54,16.61)
  clad(rear,0,rear.width,-.41,16.61)
  for(const y of [3.63,6.36,9.06,11.76,14.47,16.31]) {
    glazing(south,.91,2.51,y,y+.39,blueGlass)
    glazing(west,.81,1.94,y,y+.39,blueGlass)
  }
  for(let i=0;i<4;i++) {
    const y=3.94+i*2.69
    glazing(south,6.46,9.42,y,y+.91)
    glazing(west,7.1,8.35,y+.36,y+1.18)
    glazing(west,10.79,11.64,y+.26,y+1.20)
    glazing(east,2.1,4.64,y-.15,y+.80)
    glazing(east,7.75,9.59,y-.27,y+.73)
    for(const [l,r] of [[1.39,3.9],[7.04,9.69]]) glazing(rear,l,r,y-.04,y+.86)
  }

  west.fixture(2.05,4.67,3.05,16.65,-.023,.044,trim,21)
  for(let i=0;i<24;i++) {
    const y=3.13+i*.55
    west.surface(2.12,4.60,y,y+.526,blueGlass,.058,22,.67)
    west.fixture(2.12,4.60,y+.518,y+.547,.066,.088,trim)
  }
  for(const u of [2.13,3.37,4.59]) west.fixture(u-.022,u+.022,3.12,16.38,.059,.083,trim)
  west.ramp(2.09,4.64,.05,.29,4.22,3.94,blueGlass)
  west.fixture(2.06,4.70,3.905,3.955,.243,.313,silver)
  south.deck(2.74,w,14.91,-d,0,clay,20)
  const coreRoof:[[number,number],[number,number],[number,number],[number,number],[number,number]]=
    [[.65,0],[2.74,0],[2.74,2.03],[0,2.03],[0,.68]]
  for(let i=0;i<coreRoof.length;i++) {
    const [u,d]=coreRoof[i],[v,e]=coreRoof[(i+1)%coreRoof.length]
    batch.tri(at(1.22,1.02,h),at(u,d,h),at(v,e,h),trim,[0,1,0],20)
  }
  const towerEast=south.segment([2.74,-2.03],[2.74,0])
  const towerBack=south.segment([0,-2.03],[2.74,-2.03])
  clad(towerEast,0,towerEast.width,14.90,h,true)
  clad(towerBack,0,towerBack.width,16.61,h,true)
  west.fixture(.68,2.24,h-.24,h,-.068,.124,light,21)
  south.fixture(.65,2.74,h-.22,h,-.064,.128,light,21)
  south.fixture(2.78,w,14.61,14.97,-.22,.112,light,21)

  const penthouse=new Wall(batch,at(2.75,2.52,0),at(w,2.52,0),south.normal,h)
  clad(penthouse,0,penthouse.width,14.87,16.61)
  glazing(penthouse,2.29,4.04,15.02,16.20)
  glazing(penthouse,4.23,6.50,15.02,16.19)
  penthouse.fixture(-.15,penthouse.width+.12,16.47,16.68,-.015,.38,trim)
  south.deck(2.73,w,16.64,-d,-2.52,asphalt,20)
  rear.fixture(0,rear.width,16.43,16.67,-.028,.144,trim)
  for(let u=2.86;u<w;u+=.74) south.fixture(u-.014,u+.014,14.96,15.83,-.107,-.078,trim)
  for(const y of [15.05,15.40,15.80]) south.fixture(2.79,w,y,y+.032,-.118,-.074,trim)

  tile(south,'homeNTop',1.74,.63,1.67,17.06,.026)
  tile(west,'homeNTop',1.12,.46,1.35,17.14,.023)

  clad(west,.68,d,-.42,2.94,true)
  clad(south,.65,4.41,-.47,2.97,true)
  clad(south,w-.35,w,-.48,2.97,true)
  west.fixture(3.02,5.24,-.045,2.68,-.12,.046,trim)
  west.fixture(3.29,4.98,.01,2.52,.045,.081,trim,21)
  for(const u of [3.45,4.21,4.82]) west.fixture(u-.026,u+.026,.03,2.51,.075,.092,basalt)
  for(const u of [3.71,4.39]) {
    west.glass(u-.205,u+.205,.82,2.15,glass,1,.095,.18)
    west.fixture(u-.087,u-.055,.82,1.51,.097,.158,brassDark)
  }
  west.fixture(2.81,5.52,2.59,2.94,-.087,.217,light,21)
  tile(west,'homeNEntry',.89,.48,2.26,1.62,.037)
  tile(west,'homeNNumber',.23,.17,1.82,1.94,.037)
  for(const u of [5.28,5.68]) {
    west.fixture(u-.144,u+.14,1.21,1.61,.028,.064,silver,21)
    for(let i=0;i<4;i++) west.surface(u-.091,u+.092,1.30+i*.060,1.317+i*.060,basalt,.066,6)
  }
  west.glass(6.93,9.53,.16,2.66,shopGlass,1,.019,.47)
  for(const u of [6.92,7.79,8.62,9.53]) west.fixture(u-.022,u+.022,.119,2.73,-.047,.055,silver)
  for(const y of [.124,2.69]) west.fixture(6.87,9.59,y,y+.035,-.045,.059,silver)
  for(let i=0;i<3;i++) west.fixture(3.11,5.13,.012-i*.046,.058-i*.046,.08+i*.13,.23+i*.13,granite,21)

  // The street window and the sliding doors are closed behind grey vertical blinds.
  south.shopfront(4.45,w-.35,-.025,2.79,8.84,1.86,silver,shopGlass,.026)
  south.fixture(6.67,7.04,-.052,2.85,-.10,.093,basalt,21)
  for(const [l,r] of [[4.54,6.60],[7.08,w-.41]]) {
    for(let u=l+.047,i=0;u<r;u+=.095,i++)
      south.surface(u,u+.061,.152,2.385,i%4===2?darkBlind:blind,.048,6)
  }
  for(const u of [4.46,5.49,6.66,7.03,7.90,8.84,9.77,10.37,w-.35])
    south.fixture(u-.024,u+.024,.04,2.77,.046,.081,silver)
  south.fixture(4.28,w-.18,2.45,3.19,-.077,.224,light,21)
  tile(south,'homeNPilates',4.28,.44,8.26,2.85,.243)
  tile(south,'homeNParking',.49,.36,3.25,1.52,.021)
  for(const u of [5.51,8.43]) {
    south.fixture(u-.23,u+.23,.91,1.18,.067,.088,shopGlass)
    south.surface(u-.14,u+.145,.98,1.10,light,.089,6)
  }

  const connector=(u:number,depth:number,height:number):Vertex=>{
    const [x,z]=homeNPoint(u,depth)
    return [x,geo.meshHeight(x,z)+height,z]
  }
  for(let i=1;i<homeNPlanter.length;i++) {
    const [u,d]=homeNPlanter[i-1],[v,e]=homeNPlanter[i]
    const a=connector(u,d,0),b=connector(v,e,0)
    const dx=b[0]-a[0],dz=b[2]-a[2],length=Math.hypot(dx,dz)
    const wall=new Wall(batch,a,b,[-dz/length,0,dx/length],.49)
    wall.fixture(0,wall.width,.04,.435,-.095,.016,basalt,23)
    for(let y=.11;y<.43;y+=.088) wall.surface(0,wall.width,y,y+.009,mortar,.019,6)
    for(let j=0;j<4;j++) for(let u=j%2?.12:.05;u<wall.width;u+=.167)
      wall.surface(u,Math.min(u+.010,wall.width),.049+j*.088,.117+j*.088,mortar,.019,6)
  }
  const center=connector(.18,.40,.431)
  for(let i=1;i<homeNPlanter.length;i++) {
    const [a,b]=homeNPlanter[i-1],[c,d]=homeNPlanter[i]
    batch.tri(center,connector(a,b,.431),connector(c,d,.431),soil,[0,1,0],21)
  }
  for(let i=0;i<7;i++) {
    const r=homeNPlanter[i]
    const tip=connector(r[0]*.83,r[1]*.83,.51+i%3*.069)
    tube(batch,center,tip,.033,silverLeaf,.014,5)
  }
  for(const {u,d,width} of homeNRails) {
    const l=u-width*.5,r=u+width*.5
    const rail=[
      connector(l,d,.142),connector(l,d,.54),connector(l+.095,d,.646),
      connector(r-.095,d,.646),connector(r,d,.54),connector(r,d,.142),
    ]
    for(let i=1;i<rail.length;i++) tube(batch,rail[i-1],rail[i],.034,trim,.034,7)
    for(const e of [l,r]) {
      tube(batch,connector(e,d,.40),connector(e,d,.455),.038,brass,.038,7)
      tube(batch,connector(e,d,.19),connector(e,d,.245),.038,brass,.038,7)
    }
  }
}

export function drawHomeNPaving(
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  const p=(outline:[number,number][],lift:number,tint:Color,kind:number)=>
    pave(outline.map(([u,d])=>homeNPoint(u,d)),lift,tint,kind)
  p([[.64,-1.46],[homeNWidth+1.10,-1.46],[homeNWidth+1.05,.03],[.64,.01]],.207,granite,25)
  p([[-1.07,1.20],[.02,1.20],[.02,homeNDepth+1.12],[-1.02,homeNDepth+1.1]],.208,granite,25)
  p([[-1.07,1.20],[-.89,.16],[-.34,-.78],[.64,-1.46],[.64,.04],[.04,.68],[.025,1.20]],.208,granite,25)
  p([[4.48,-1.21],[10.86,-1.21],[10.86,-1.08],[4.48,-1.08]],.213,clay,21)
  p([[4.34,-1.21],[4.48,-1.21],[4.48,.05],[4.34,.05]],.213,clay,21)
  p([[-.91,3.54],[-.24,3.54],[-.24,4.32],[-.91,4.32]],.216,brass,45)
}
