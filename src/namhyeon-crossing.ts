import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Site } from './sadang-landmarks'
import { namhyeonCornerBollards, namhyeonCrossingRails, namhyeonShade } from './namhyeon-crossing-layout'

const darkBrick=new Color('#554640')
const brownBrick=new Color('#946a58')
const limestone=new Color('#b7a890')
const cream=new Color('#c1bcb0')
const metal=new Color('#363d3c')
const blueSteel=new Color('#5b818b')
const blueGlass=new Color('#4c8794')
const greyGlass=new Color('#485552')
const darkGlass=new Color('#313e3b')
const asphalt=new Color('#686a64')
const paver=new Color('#9d9d96')
const tactile=new Color('#c3a144')
const shrub=new Color('#4f6547')
const canopy=new Color('#1888ad')

export function namhyeonAutoFacade(wall:Wall,offset:number){
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.84&&w>13
  wall.surface(0,w,front?2.94:0,h,darkBrick,0,23,1.15)
  if(!front){
    if(w>6)for(let y=4.1;y<h-1.3;y+=3.10)wall.glass(w*.23,w*.81,y,y+1.28,darkGlass,1,.045,.55)
    return
  }
  for(let i=0;i<4;i++){
    const x=w*(.18+i*.19)
    wall.fixture(x-.10,x+.09,.33,h-.63,0,.177,darkBrick,23,1.15)
  }
  wall.fixture(.03,w-.035,h-.126,h-.035,.007,.18,darkBrick,20)
  for(const u of [.18,.25,.34,.43,.48,.56,.63,.68,.75]){
    wall.round(w*u,-.34,h-.08,h+.73+(u% .1)*3.6,.246,.139,shrub,shrub,29)
  }
  const stairsLeft=w*.859
  wall.fixture(stairsLeft,w-.098,.23,h-.05,0,.29,darkBrick,23,1.15)
  for(let y=3.8;y<h-1.48;y+=1.58)wall.glass(stairsLeft+.21,w-.32,y,y+1.33,greyGlass,1,.317,.50)
  for(let level=0;level<3;level++){
    const sill=4.36+level*3.08
    for(let bay=0;bay<4;bay++){
      const a=w*(.034+bay*.192),b=a+w*.144
      wall.panel(a-.057,b+.057,sill-.06,sill+1.37,metal,.042)
      wall.glass(a,b,sill,sill+1.31,greyGlass,1,.064,.58)
      if(level===0&&bay===1)wall.fixture(a+.08,a+.52,sill-.30,sill-.065,0,.204,cream,20)
    }
  }
  // Paired pale arches at the parapet rather than additional windows.
  const mid=h-.72
  for(let arch=0;arch<8;arch++){
    const u=w*(.071+arch*.101)
    const radius=w*.039
    for(let i=0;i<9;i++){
      const a=Math.PI*i/9,b=Math.PI*(i+1)/9
      const at=(t:number,r:number):[number,number]=>[u-r*Math.cos(t),mid+r*.67*Math.sin(t)]
      wall.face([at(a,radius-.078),at(b,radius-.078),at(b,radius),at(a,radius)],.13,limestone,20)
    }
  }
  wall.fixture(w*.026,w*.832,2.94,3.45,.008,.19,metal,20)
  wall.naksSign('namhyeonMagicTouch',offset,w*.444,3.19,.208)
  for(const [a,b] of [[0,.027],[.269,.288],[.608,.628],[.83,1]])wall.surface(a*w,b*w,0,2.95,darkBrick,0,23,1.15)
  for(const [a,b,d] of [[.027,.269,.13],[.288,.608,.45],[.628,.83,.17]]){
    wall.entrance(a*w,b*w,.27,2.92,d,metal,paver)
    wall.surface(a*w,b*w,0,.27,metal,0,20)
    wall.shopfront((a+.006)*w,(b-.009)*w,.27,2.86,w*(a+b)*.5,Math.min(1.82,w*(b-a)-.45),metal,darkGlass,-d+.058)
  }
  for(const x of [.035,.281,.39,.596,.636,.824]){
    wall.fixture(w*x-.095,w*x+.101,.31,2.76,.022,.18,cream,20)
  }
}

const jeongyunBands=[
  {sill:3.9,sign:'jeongyunGallery',signY:3.48},
  {sill:7.09,sign:'jeongyunGym',signY:6.69},
  {sill:10.28,sign:'jeongyunPilates',signY:9.88},
  {sill:13.47,sign:'jeongyunChurch',signY:13.07},
] as const

function jeongyunWindow(wall:Wall,left:number,right:number,sill:number){
  wall.panel(left-.025,right+.026,sill-.047,sill+1.49,metal,.038)
  wall.glass(left,right,sill,sill+1.44,greyGlass,1,.066,.68)
  wall.panel(left,right,sill+1.44,sill+1.53,cream,.084)
}

export function jeongyunFacade(wall:Wall,offset:number){
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.87&&w>15
  wall.surface(0,w,front?3.08:0,h,brownBrick,0,23,1.15)
  if(!front){
    // The rounded front corners carry the ribbon windows around the side.
    if(w>.74)for(const {sill} of jeongyunBands){
      if(w<1.58&&normal[2]<-.1)jeongyunWindow(wall,.012,w-.015,sill)
      if(w>5.2)jeongyunWindow(wall,w*.21,w*.83,sill)
    }
    if(w>6&&normal[0]>.63){
      wall.panel(w*.21,w*.38,3.13,h-1.87,metal,.086)
      wall.glass(w*.224,w*.37,3.22,h-1.99,blueGlass,11,.105,1.17)
    }
    return
  }
  const sashLeft=w*.447,sashRight=w*.552
  wall.fixture(sashLeft-.12,sashRight+.11,3.59,h-1.47,0,.094,metal,20)
  wall.glass(sashLeft,sashRight,3.73,h-1.61,blueGlass,13,.122,1.17)
  wall.panel(sashLeft,sashRight,8.09,8.14,blueSteel,.149)
  for(const {sill,sign,signY} of jeongyunBands){
    jeongyunWindow(wall,.026,w*.360,sill)
    jeongyunWindow(wall,w*.665,w-.023,sill)
    wall.naksSign(sign,offset,w*.202,signY,.127)
  }
  for(const [a,b] of [[0,.036],[.382,.411],[.567,.59],[.969,1]])wall.surface(a*w,b*w,0,3.08,brownBrick,0,23,1.15)
  for(const [a,b,door] of [[.036,.382,.206],[.411,.567,.486],[.59,.969,.773]]){
    wall.entrance(a*w,b*w,.24,3.08,.46,metal,paver)
    wall.surface(a*w,b*w,0,.24,brownBrick,0,23,1.15)
    wall.shopfront((a+.006)*w,(b-.007)*w,.24,3.03,door*w,1.45,metal,darkGlass,-.36)
  }
  wall.panel(w*.071,w*.16,.40,1.38,new Color('#a76639'),-.302)
  wall.naksSign('jeongyunRealSound',offset,w*.782,2.99,.158)
}

type Point=[number,number]
type Pave=(ring:Point[],height:number,tint:Color,kind:number)=>void

const curb:readonly [number,number,number][]=[
  [833.3,145.8,10.22],[843,142.7,11.08],[854.3,139.15,10.14],
  [864.7,136.20,9.10],[874.5,133.63,8.07],[877.3,133.66,6.50],[878.65,135.11,5.17],
]

// The split road mapping leaves a tiled strip here. The July roadview shows
// flush asphalt between the two carriageways and painted exclusion wedges.
function engineeringCrossingRoad(pave:Pave){
  const sections=[[814,136.53,2.58],[834,130.32,2.66],[846.7,126.24,2.57],
    [857.3,123.08,2.50],[869.0,119.78,2.28]] as const
  for(let i=1;i<sections.length;i++){
    const [ax,az,aw]=sections[i-1],[bx,bz,bw]=sections[i]
    pave([[ax,az-aw],[bx,bz-bw],[bx,bz+bw],[ax,az+aw]],.171,asphalt,4)
  }
  const paint=new Color('#c7a348')
  const point=(u:number,v:number):Point=>[857.09+.960*u+.279*v,122.82-.279*u+.960*v]
  const stripe=(a:Point,b:Point,width:number)=>{
    const length=Math.hypot(b[0]-a[0],b[1]-a[1])
    const x=(a[1]-b[1])*width*.5/length,z=(b[0]-a[0])*width*.5/length
    pave([point(a[0]+x,a[1]+z),point(b[0]+x,b[1]+z),
      point(b[0]-x,b[1]-z),point(a[0]-x,a[1]-z)],.215,paint,5)
  }
  for(const [left,right] of [[-14.2,-4.60],[4.56,12.45]]){
    const halfWidth=1.52
    for(const side of [-1,1])stripe([left,side*halfWidth],[right,side*halfWidth],.115)
    for(const edge of [left,right])stripe([edge,-halfWidth],[edge,halfWidth],.115)
    for(let u=left+.14;u+1.35<right;u+=1.27)stripe([u,-halfWidth],[u+1.20,halfWidth],.122)
  }
}

export function namhyeonCrossingStreet(batch:GeometryBatch,geo:Geography,pave:Pave){
  engineeringCrossingRoad(pave)
  for(let i=1;i<curb.length;i++){
    const [ax,az,aw]=curb[i-1],[bx,bz,bw]=curb[i]
    const at=(u:number,d:number):Point=>[ax+u*(bx-ax),az+u*(bz-az)+d]
    const ribbon=(a:number,b:number,l:number,r:number,h:number,tint:Color,kind:number)=>
      pave([at(0,a),at(1,b),at(1,r),at(0,l)],h,tint,kind)
    ribbon(-.53,-.53,.12,.12,.161,asphalt,4)
    ribbon(.09,.09,aw,bw,.225,paver,36)
    ribbon(.02,.02,.20,.20,.242,cream,20)
    ribbon(2.65,2.65,2.92,2.92,.247,tactile,9)
    const length=Math.hypot(bx-ax,bz-az)
    const normal:Normal=[(bz-az)/length,0,(ax-bx)/length]
    const wall=(t:number,y:number):Vertex=>{
      const [x,z]=at(t,.021)
      return [x,geo.meshHeight(x,z)+y,z]
    }
    batch.quad(wall(0,.155),wall(1,.155),wall(1,.242),wall(0,.242),cream,normal,20)
  }
  pave([[855.74,139.17],[861.69,137.39],[861.18,136.54],[855.45,138.23]],.252,tactile,9)
  for(const [[ax,az],[bx,bz]] of namhyeonCrossingRails){
    const span=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/span,dz=(bz-az)/span
    const ground=(u:number,d:number):Point=>[ax+u*dx-dz*d,az+u*dz+dx*d]
    const steps=Math.max(1,Math.round(span/1.65))
    for(let section=0;section<steps;section++){
      const a=section*span/steps,b=(section+1)*span/steps
      const [px,pz]=ground(a,0),[qx,qz]=ground(b,0)
      const base=geo.meshHeight(...ground((a+b)*.5,0))+.19
      const rail=new Wall(batch,[px,base,pz],[qx,base,qz],[dz,0,-dx],1)
      rail.fixture(.022,rail.width,.07,.114,-.024,.024,metal,20)
      rail.fixture(.022,rail.width,.766,.811,-.025,.025,metal,20)
      for(let u=.027;u<rail.width;u+=.144)rail.fixture(u-.016,u+.015,.085,.781,-.014,.014,metal)
      rail.fixture(0,.053,-.045,.81,-.031,.031,metal)
      const moss=new Wall(batch,[px,base+.04,pz],[qx,base+.04,qz],[dz,0,-dx],1)
      moss.leaves(rail.width*.48,.39,.08,.57,.51)
      moss.round(rail.width*.48,.36,.09,.61,.57,.43,shrub,shrub,29)
    }
  }
  for(const [x,z] of namhyeonCornerBollards){
    const bollard=new Site(batch,x,z,geo.meshHeight(x,z)+.09,1,0)
    bollard.column(0,0,0,.72,.075,metal)
    bollard.column(0,0,.54,.574,.077,cream)
    bollard.column(0,0,.628,.652,.077,cream)
  }

  const [x,z]=namhyeonShade
  const y=geo.meshHeight(x,z)+.218
  const shade=new Site(batch,x,z,y,.96,-.28)
  shade.column(0,0,0,2.64,.112,metal)
  shade.column(0,0,.40,.49,.62,metal)
  shade.column(0,0,2.61,2.69,.17,blueSteel)
  const tips=[shade.point(-1.48,1.26,2.53),shade.point(1.48,1.26,2.49),
    shade.point(1.48,-1.16,2.71),shade.point(-1.48,-1.16,2.71)]
  const crown=shade.point(0,0,2.88)
  for(let i=0;i<tips.length;i++){
    const a=tips[i],b=tips[(i+1)%tips.length]
    batch.tri(a,b,crown,canopy,[0,1,0],20)
    batch.tri(b,a,crown,canopy,[0,-1,0],20)
  }
}
