import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { streetShrub } from './kkachigogae-street'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { drawPrunedPine } from './pruned-pines'
import { tube } from './traffic-fixtures'
import { kuForecourtAggregate, kuSidewalkPavers } from './ku-street-materials'
import { asiaticBanner, asiaticDoor, asiaticFloor, asiaticLabels, asiaticMarker, asiaticPines,
  asiaticPoint, asiaticRails, asiaticRamp, asiaticRampBottom, asiaticStairBottom, asiaticStairs, asiaticSupport } from './ku-asiatic-layout'

const faced = new Color('#d8d7d1')
const seam = new Color('#b6b4aa')
const recessed = new Color('#b8b6ac')
const bronze = new Color('#585b56')
const glass = new Color('#6b7774')
const glassSheet = new Color('#87958c')
const blinds = ['#b3aa91','#a6a89b','#bfc0a8','#c4bba0'].map(value=>new Color(value))
const limestone = new Color('#c5b69c')
const curb = new Color('#8b8a81')
const metal = new Color('#9ba29e')
const paving = new Color('#a7a497')
const asphalt = new Color('#827b6d')
const black = new Color('#3b3d37')
const amber = new Color('#d5a134')
const maroon = new Color('#803a42')
const light = new Color('#ece6d8')
const up:Normal = [0,1,0]
const down:Normal = [0,-1,0]

const isEntrance=(x:number,z:number)=>Math.hypot(x+169.7,z+126.25)<.20

function tileWall(wall:Wall,left:number,right:number,low:number,high:number,depth=.001) {
  wall.surface(left,right,low,high,faced,depth,21,1)
  for(let y=low+.65;y<high-.05;y+=.68) wall.surface(left,right,y,y+.008,seam,depth+.014,6)
  for(let x=left+.91;x<right-.07;x+=.98) wall.surface(x,x+.009,low,high,seam,depth+.012,6)
}

function windowBand(wall:Wall,a:number,b:number,bottom:number,top:number,panes:number,floor:number,entrance:boolean) {
  wall.fixture(a-.035,b+.035,bottom-.04,top+.05,-.10,.011,recessed,21,1)
  const paneWidth=(b-a)/panes
  for (let i=0;i<panes;i++) {
    const l=a+i*paneWidth,r=l+paneWidth
    const mid=bottom+.66
    const shade=entrance || (i+floor)%5<2
    wall.glass(l+.032,r-.036,mid,top-.041,glass,1,.024,.48)
    if(shade) {
      const tone=blinds[(i+floor*3)%blinds.length]
      const edge=(i+floor)%3===0 ? top-.28 : top-.065
      wall.surface(l+.071,r-.071,mid+.053,edge,tone,.036,6)
      wall.surface(l+.070,r-.070,edge-.026,edge-.009,recessed,.040,6)
    }
    wall.glass(l+.034,r-.033,bottom+.105,mid-.037,glass,2,.021,.34)
    wall.fixture(l-.023,l+.024,bottom,top,-.064,.053,bronze)
    wall.face([[l+.04,bottom+.19],[l+.10,bottom+.19],[r-.045,bottom+.48],[r-.045,bottom+.51]],.036,bronze)
    if ((i+floor)%6===2) {
      wall.face([[l+.077,bottom+.24],[r-.065,bottom+.24],[r-.065,bottom+.44],[l+.077,bottom+.46]],.058,glassSheet)
    }
  }
  for (const y of [bottom+.07,bottom+.63,top-.028]) wall.fixture(a,b,y-.024,y+.026,-.058,.047,bronze)
  wall.fixture(b-.028,b+.029,bottom,top,-.060,.053,bronze)
  wall.fixture(a-.055,b+.06,bottom-.085,bottom+.017,-.038,.105,faced,21,1)
}

export function asiaticWall(wall:Wall,x:number,z:number,bottom:number,sign:number) {
  const {width:w,height:h,normal}=wall
  if (isEntrance(x,z)) {
    const y=asiaticFloor-bottom
    const {left,right,center,half,recess}=asiaticDoor
    tileWall(wall,0,w,0,y-.016)
    tileWall(wall,0,left,y,h)
    tileWall(wall,right+.92,w,y,h)
    const portalL=left,portalR=right+.92
    wall.deck(portalL,portalR,y+2.87,-recess,.09,faced,21,down)
    wall.shopfront(portalL,right,y,y+2.57,center,half*2,bronze,glass,-recess,true)
    const leaf=wall.segment([center+half,-recess+.018],[center+half,-recess-.65],y)
    leaf.glass(.055,leaf.width-.058,.09,2.19,glassSheet,1,.027,.71)
    leaf.fixture(leaf.width-.057,leaf.width,0,2.26,-.034,.062,bronze)
    leaf.fixture(leaf.width-.14,leaf.width-.10,.95,1.29,-.10,.09,metal)
    wall.fixture(right,portalR,y,y+2.87,-recess-.09,-recess+.018,faced,21,1)
    const side=wall.segment([portalR,-.11],[portalR,-recess],y)
    side.fixture(0,side.width,0,2.87,-.04,.073,faced,21,1)
    side.signFace(sign+1,.58,.42,side.width*.43,1.98,.083)
    wall.fixture(center-1.05,center+.98,y+2.718,y+2.78,-recess,-.20,light,14)
    wall.fixture(portalL-.075,portalR+.042,y+2.87,y+3.53,-.12,.09,faced,21,1)
    wall.signFace(sign,asiaticLabels[0].width,asiaticLabels[0].height,(portalL+portalR)/2,y+3.211,.10)
    for (let floor=0;floor<3;floor++) {
      const low=y+3.53+floor*2.68,top=Math.min(h-.56,low+1.78)
      tileWall(wall,left,portalR,Math.max(y+3.53,low-.88),low-.015)
      windowBand(wall,left+.05,portalR-.065,low,top,4,floor,true)
      tileWall(wall,left,portalR,top+.036,Math.min(h,low+2.68))
    }
    return
  }
  const roadSide=normal[0]<-.55 && normal[2]>.56
  const front=normal[0]>.49 && normal[2]>.48 && w>17
  if (roadSide || w<5.1) {
    tileWall(wall,0,w,0,h+.04)
    return
  }
  const bands=front ? 4 : 3
  const levels=front ? [1.14,4.28,7.48,10.68] : [3.60,6.83,10.15]
  const margin=front ? 1.42 : 1.02
  const span=(w-2*margin)/bands
  tileWall(wall,0,margin,0,h)
  tileWall(wall,w-margin,w,0,h)
  let y=0
  for (const [floor,low] of levels.entries()) {
    const top=Math.min(low+1.71,h-.56)
    tileWall(wall,margin,w-margin,y,low-.03)
    for(let i=0;i<bands;i++) {
      const a=margin+i*span,b=a+span
      windowBand(wall,a+.05,b-.27,low,top,Math.max(2,Math.round(span/.92)),floor,false)
      tileWall(wall,b-.26,b+.06,low-.06,top+.035,.044)
    }
    y=top+.033
  }
  tileWall(wall,margin,w-margin,y,h)
  wall.fixture(0,w,h-.22,h+.08,-.10,.088,faced,21,1)
}

export function drawAsiaticLobby(batch:GeometryBatch) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=asiaticPoint(u,d)
    return [x,asiaticFloor+y,z]
  }
  const a=at(0,0,0),b=at(1,0,0)
  const wall=new Wall(batch,a,b,[a[2]-b[2],0,b[0]-a[0]],2.81)
  const {left,right,depth,recess}=asiaticDoor
  wall.deck(left,right,0,-depth,-recess+.02,paving,45)
  wall.deck(left+.18,right-.16,.013,-2.56,-recess-.07,black,20)
  wall.deck(left,right,2.81,-depth,-recess+.015,light,21,down)
  for(const u of [left-.10,right]) wall.fixture(u,u+.10,0,2.82,-depth,-recess,faced,21,1)
  wall.fixture(left,right,0,2.82,-depth-.13,-depth,recessed,21,1)
  wall.shopfront(left+.33,right-.27,.03,2.45,(left+right)*.5,1.34,bronze,glass,-depth+.018)
  for(const d of [-2.18,-4.35]) wall.deck(left+.55,right-.51,2.792,d-.098,d+.098,light,14,down)
}

type Pave = (outline:[number,number][],lift:number,pigment:Color,kind:number)=>void
export function drawAsiaticApproach(batch:GeometryBatch,geo:Geography,pave:Pave,sign:number) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=asiaticPoint(u,d)
    return [x,y,z]
  }
  const base=(u:number,d:number)=>terrain(...asiaticPoint(u,d))
  const origin=at(0,0,0),along=at(1,0,0)
  const forward:Normal=[origin[2]-along[2],0,along[0]-origin[0]]
  const pad=(a:number,b:number,n:number,f:number,lift:number,tint:Color,kind:number)=>
    pave([[a,n],[b,n],[b,f],[a,f]].map(([u,d])=>asiaticPoint(u,d)),lift,tint,kind)
  pad(-1.29,16.30,2.32,13.29,.191,asphalt,kuForecourtAggregate)
  pad(3.45,19.22,13.28,18.72,.188,asphalt,kuForecourtAggregate)
  pad(-5.08,-1.29,-10.99,12.24,.303,paving,kuSidewalkPavers)
  pad(-3.58,-3.31,-10.95,10.55,.317,amber,9)
  pad(-3.57,-1.28,10.27,10.53,.317,amber,9)
  pad(-1.27,-.13,-6.73,-1.18,.146,new Color('#707658'),0)
  for(const [i,[u,d,h]] of asiaticPines.entries()) drawPrunedPine(batch,at(u,d,base(u,d)+.147),h,i+1)
  const riser=(a:number,b:number,n:number,f:number,ay:number,by:number,lowerA:number,lowerB:number)=>{
    batch.quad(at(a,f,ay),at(b,f,by),at(b,n,by),at(a,n,ay),limestone,up,21,1,b-a,f-n)
    batch.quad(at(a,f,lowerA),at(b,f,lowerB),at(b,f,by),at(a,f,ay),curb,forward,21,1,b-a,ay-lowerA)
  }
  const y=asiaticFloor,step=asiaticStairs
  const bottom=asiaticStairBottom(terrain)
  const tread=(step.far-step.near)/step.steps,rise=(y-bottom)/step.steps
  for(let i=0;i<step.steps;i++) {
    const f=step.far-i*tread
    riser(step.left,step.right,f-tread,f,bottom+(i+1)*rise,bottom+(i+1)*rise,bottom+i*rise,bottom+i*rise)
  }
  riser(.10,4.54,-1.283,.837,y,y,y-.075,y-.075)
  riser(3.00,4.55,.82,4.611,y,y,base(3,4.611)+.193,base(4.55,4.611)+.193)
  const ramp=asiaticRamp
  const low=asiaticRampBottom(terrain)
  for(let i=0;i<12;i++) {
    const a=ramp.left+(ramp.right-ramp.left)*i/12,b=ramp.left+(ramp.right-ramp.left)*(i+1)/12
    const l=y+(low-y)*i/12,r=y+(low-y)*(i+1)/12
    riser(a,b,ramp.near,ramp.far,l,r,base(a,ramp.far)+.154,base(b,ramp.far)+.154)
  }
  for(const [a,b,c,e] of asiaticRails) {
    const rail=(t:number,lift:number)=>{
      const u=a+(c-a)*t,d=b+(e-b)*t
      const height=asiaticSupport(u,d,terrain) ?? asiaticSupport(u,d+.015,terrain) ?? y
      return at(u,d,height+lift)
    }
    const count=Math.ceil(Math.hypot(c-a,e-b)/1.10)
    for(let i=0;i<=count;i++) tube(batch,rail(i/count,.019),rail(i/count,.84),.025,metal,.022,7)
    tube(batch,rail(0,.84),rail(1,.84),.021,metal,.021,8)
  }
  const grate=(a:number,b:number,n:number,f:number)=>pad(a,b,n,f,.201,black,6)
  grate(.65,2.65,2.74,3.15)
  for(let k=0;k<15;k++) {
    const u=.66+k*.132
    pad(u,u+.046,2.752,3.143,.205,curb,6)
  }

  const banner=asiaticBanner
  const board=new Wall(batch,at(banner.left,banner.near,base(banner.left,banner.near)),
    at(banner.right,banner.near,base(banner.right,banner.near)),forward,3.42)
  for (let i=0;i<12;i++) {
    const u=banner.left+.24+i*.45,d=banner.near-.09
    const [x,z]=asiaticPoint(u,d)
    streetShrub(batch,x,terrain(x,z)+.16,z,75+i,.33)
  }
  for(const u of [banner.left-.08,banner.right+.08]) tube(batch,at(u,banner.near,base(u,banner.near)),at(u,banner.near,base(u,banner.near)+3.21),.036,metal)
  for (let i=0;i<3;i++) {
    const h=2.765-i*.745
    board.fixture(.04,board.width-.038,h-.348,h+.35,-.036,.038,i===1 ? maroon : light)
    board.signFace(sign+2+i,board.width-.088,.68,board.width*.5,h,.045)
  }
  const marker=asiaticMarker
  const stone=new Wall(batch,at(marker.left,marker.far,base(marker.left,marker.far)),
    at(marker.right,marker.far,base(marker.right,marker.far)),forward,.76)
  stone.fixture(0,stone.width,0,.17,-.71,.05,maroon,21,1)
  stone.fixture(.026,stone.width-.031,.17,.72,-.65,0,recessed,21,8)
  stone.signFace(sign+5,1.41,.26,stone.width/2,.47,.016)
}
