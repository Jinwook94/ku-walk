import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  jongam39Depth,jongam39Height,jongam39Marker,jongam39Normal,jongam39Point,jongam39Screens,jongam39Width,
} from './ku-jongam39-layout'
import { kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,pigment:Color,kind:number)=>void
const charcoal=new Color('#46494e')
const panels=new Color('#69665e')
const sidePanels=new Color('#62615e')
const seam=new Color('#555550')
const aluminum=new Color('#a1aca8')
const frame=new Color('#5b6868')
const panes=['#668c8c','#739694','#587a7e','#638486','#91aaa4'].map(tint=>new Color(tint))
const stairGlass=new Color('#52777b')
const entryGlass=new Color('#617b7c')
const condenser=new Color('#aaa89b')
const roof=new Color('#62645e')
const signboard=new Color('#c5b37e')
const stone=new Color('#817f7c')
const paving=new Color('#a19c8d')
const zinc=new Color('#a5b1b3')
const zincEdge=new Color('#819393')
const cream=new Color('#cbc7b8')
const awning=new Color('#775754')
const boot=new Color('#5c5245')
const safetyYellow=new Color('#aa925a')
const rail=new Color('#858a86')

function windowBand(wall:Wall,left:number,right:number,y:number,height:number,seed:number,pitch=.493,offset=0) {
  wall.fixture(left-.048,right+.048,y-.047,y+height+.047,offset+.018,offset+.064,aluminum)
  for(let u=left,i=0;u<right-.07;u+=pitch,i++) {
    const end=Math.min(u+pitch,right),tint=panes[(i*7+seed)%panes.length]
    wall.surface(u+.022,end-.021,y,y+height,tint,offset+.076,22,3.13)
    if((i+seed)%4!==1) wall.surface(u+.018,end-.018,y+.278,y+.303,aluminum,offset+.089,6)
    if((i*3+seed)%13===1) wall.surface(u+.043,end-.038,y+.058,y+height-.043,frame,offset+.094,6)
  }
}

function sign(wall:Wall,count:number,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,depth:number) {
  wall.signFace(anamSign(key,count),width,height,u,y,depth)
}

export function drawJongam39(batch:GeometryBatch,geo:Geography,count:number) {
  const w=jongam39Width,d=jongam39Depth,h=jongam39Height,tower=4.04,eaves=23.46
  const [x,z]=jongam39Point(w*.5,0)
  const base=geo.meshHeight(x,z)+.13
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=jongam39Point(u,depth)
    return [x,base+y,z]
  }
  const edge=(u:number,n:number,v:number,f:number)=>{
    const a=at(u,n,0),b=at(v,f,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],h)
  }
  const front=edge(0,0,w,0),north=edge(w,0,w,d),rear=edge(w,d,0,d),south=edge(0,d,0,0)
  for(const wall of [front,north,rear,south]) {
    wall.surface(0,wall.width,-.44,eaves,wall===front?panels:sidePanels,0,21)
    wall.fixture(0,wall.width,eaves-.19,eaves,-.09,.17,roof,20)
    for(let u=.62;u<wall.width-.14;u+=.58) wall.surface(u,u+.012,3.12,eaves-.23,seam,.013,6)
    wall.fixture(0,wall.width,-.36,.26,-.08,.078,stone,21)
  }

  front.fixture(0,tower,3.12,h,-2.82,.093,charcoal,21)
  south.surface(south.width-2.82,south.width,3.13,h-.047,charcoal,.022,21)
  for(let y=3.15;y<h-.18;y+=2.82) {
    front.surface(.08,1.04,y+.078,Math.min(y+2.755,h-.10),stairGlass,.112,22,3.13)
    south.surface(south.width-1.28,south.width-.016,y+.078,Math.min(y+2.755,h-.10),stairGlass,.043,22,3.13)
    front.surface(0,tower,y,y+.060,aluminum,.128,6)
    south.surface(south.width-2.83,south.width,y,y+.068,aluminum,.069,6)
  }
  for(const u of [.065,1.04,1.88,2.63,3.31,tower-.04]) front.surface(u,u+.025,3.13,h-.07,frame,.136,6)
  for(const u of [south.width-1.30,south.width-.057]) south.surface(u,u+.03,3.15,h-.07,aluminum,.071,6)
  front.fixture(0,tower,h-.13,h,-2.88,.16,roof,20)
  front.deck(tower,w,eaves-.23,-d,0,roof,20)
  front.deck(0,tower,eaves-.23,-d,-2.83,roof,20)

  const rows=[4.58,7.50,10.47,13.43,16.36,19.31]
  for(const [i,y] of rows.entries()) {
    front.surface(tower,w,y-.32,y-.266,seam,.028,6)
    windowBand(front,3.21,3.97,y,.90,i+2,.85,.09)
    windowBand(front,4.56,w-.43,y,1.18,i)
    if(i===1||i===4) {
      for(const u of [6.1,6.93,9.05]) {
        front.fixture(u,u+.62,y-.51,y-.045,.10,.31,condenser,21)
        for(let line=y-.446;line<y-.09;line+=.045) front.surface(u+.049,u+.57,line,line+.012,frame,.324,6)
      }
    }
    windowBand(rear,1.21,rear.width-2.18,y,.95,i+5,.72)
    for(const wall of [north,south]) windowBand(wall,wall.width*.39,wall.width*.60,y,.93,i+3,.66)
  }
  windowBand(front,tower+.19,w-.39,21.23,1.36,3,.73)
  front.fixture(tower+.27,w-.50,22.65,23.41,.058,.172,signboard,21)
  sign(front,count,'jongam39Olive',9.26,.77,(tower+w)*.5,23.03,.184)
  for(const u of [tower+.63,7.27,9.81,12.36,w-.40])
    front.fixture(u,u+.16,23.44,24.10,-.39,-.11,aluminum,21)
  front.fixture(tower,w,24.02,24.23,-.61,.46,roof,20)
  front.fixture(3.44,7.21,23.60,24.22,-8.8,-5.12,sidePanels,21)

  // The 2019–2020 road views show the separate portals behind the later construction screen.
  front.surface(.06,w-.06,.19,3.14,charcoal,.024,21)
  front.surface(.08,1.04,.27,3.11,stairGlass,.075,22,3.13)
  south.surface(south.width-1.28,south.width-.016,.27,3.11,stairGlass,.043,22,3.13)
  for(const y of [.35,1.43,2.62]) {
    front.surface(0,1.04,y,y+.064,aluminum,.091,6)
    south.surface(south.width-1.29,south.width,y,y+.064,aluminum,.062,6)
  }
  front.shopfront(4.35,6.74,.25,2.64,5.53,1.66,frame,entryGlass,.037)
  front.shopfront(7.07,10.01,.25,2.64,8.39,1.72,frame,entryGlass,.037)
  front.shopfront(10.38,13.79,.25,2.64,11.87,1.71,frame,entryGlass,.037)
  for(const [left,right] of [[3.09,5.11],[5.38,13.92]]) {
    front.ramp(left,right,.086,.69,3.16,3.02,awning)
    front.fixture(left,right,2.939,3.04,.665,.704,awning,21)
    front.surface(left,right,2.978,2.999,aluminum,.713,6)
  }
  for(const [left,right] of [[4,4.34],[6.74,7.08],[9.99,10.37],[13.77,14.08]]) {
    front.fixture(left,right,.25,2.77,.043,.137,sidePanels,21)
    front.surface(left,right,1.078,1.137,frame,.144,6)
  }
  for(const [left,right] of [[4.16,6.75],[7.02,13.93]]) {
    front.fixture(left,right,-.042,.22,-.058,.39,stone,21)
    front.fixture(left,right,-.046,.092,.38,.67,stone,21)
  }
  sign(front,count,'jongam39Number',.27,.19,6.91,1.86,.152)
}

function drawMarker(batch:GeometryBatch,geo:Geography,count:number) {
  const {left,right,near,far}=jongam39Marker
  const [x,z]=jongam39Point((left+right)*.5,near)
  const base=geo.meshHeight(x,z)+.13
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=jongam39Point(u,d)
    return [x,base+y,z]
  }
  const marker=new Wall(batch,at(left,near,0),at(right,near,0),jongam39Normal,1.05)
  const width=right-left,depth=far-near
  marker.fixture(0,width,0,.15,-depth-.045,.045,stone,21)
  const slope=.21
  const invLength=1/Math.hypot(1,slope)
  const faceNormal:[number,number,number]=[jongam39Normal[0]*invLength,slope*invLength,jongam39Normal[2]*invLength]
  const tilted=(u:number,y:number,lift:number)=>at(left+u,near+y*slope-lift,y)
  const face=(l:number,r:number,low:number,high:number,lift:number,tint:Color,kind:number,style=0)=>
    batch.quad(tilted(l,low,lift),tilted(r,low,lift),tilted(r,high,lift),tilted(l,high,lift),
      tint,faceNormal,kind,style,kind===15?1:r-l,kind===15?1:high-low)
  marker.fixture(.03,width-.03,.14,.93,-depth,-.202,stone,21)
  for(const [l,r,h] of [[0,.13,1.05],[.13,width-.13,.98],[width-.13,width,1.05]])
    face(l,r,.13,h,.015,stone,21)
  const rim=new Color('#6a6a60'),paper=new Color('#c6c4b5')
  face(.183,width-.183,.234,.866,.020,rim,21)
  face(.208,width-.208,.257,.846,.024,paper,6)
  const hills=new Color('#9ca59a'),fields=new Color('#a8a992'),soil=new Color('#aaa28d')
  const pictogram=(points:readonly [number,number][],tint:Color)=>{
    const [a,b,c,d]=points.map(([u,y])=>tilted(u,y,.029))
    batch.quad(a,b,c,d,tint,faceNormal,6)
  }
  pictogram([[.216,.598],[.695,.598],[.695,.754],[.216,.731]],fields)
  pictogram([[.216,.728],[.695,.738],[.583,.825],[.467,.764]],hills)
  pictogram([[.224,.620],[.515,.603],[.663,.653],[.354,.673]],soil)
  face(.216,.695,.275,.578,.032,new Color('#ffffff'),15,anamSign('jongam39Marker',count))
}

export function drawJongam39Street(batch:GeometryBatch,geo:Geography,count:number,pave:Paint) {
  const [,tallScreen]=jongam39Screens
  const {near,far}=tallScreen
  const slab=(l:number,r:number,n:number,f:number,pigment:Color,kind:number,lift=.132)=>
    pave([jongam39Point(l,n),jongam39Point(r,n),jongam39Point(r,f),jongam39Point(l,f)],lift,pigment,kind)
  slab(.09,jongam39Width-.08,far+.042,-.08,paving,kuSidewalkPavers)
  for(const screen of jongam39Screens) {
    const {left,right,height}=screen
    const panel=screen===tallScreen?cream:zinc
    slab(left,right,near-.075,far+.046,boot,21,.093)
    for(let u=left;u<right-.07;u+=2.46) {
      const end=Math.min(u+2.46,right)
      const [x,z]=jongam39Point(u,near),[lastX,lastZ]=jongam39Point(end,near)
      const y=geo.meshHeight(x,z)+.07,slope=geo.meshHeight(lastX,lastZ)+.07
      const bay=new Wall(batch,[x,y,z],[lastX,y,lastZ],jongam39Normal,height)
      bay.fixture(0,bay.width,.10,height,near-far,-.012,panel,21)
      bay.fixture(0,bay.width,.03,.14,near-far,.034,boot,6)
      if(screen===tallScreen) {
        bay.surface(0,bay.width,.036,.208,safetyYellow,.038,6)
        for(let stripe=.10;stripe<bay.width-.33;stripe+=.52)
          bay.face([[stripe,.037],[stripe+.20,.037],[stripe+.32,.207],[stripe+.12,.207]],.041,boot)
      }
      bay.fixture(0,bay.width,height-.029,height+.013,near-far-.026,.013,panel,21)
      for(let slat=.29;slat<bay.width-.09;slat+=.31)
        bay.fixture(slat,slat+.016,.137,height-.034,-.011,.008,screen===tallScreen?panel:zincEdge,6)
      tube(batch,[lastX,slope+.06,lastZ],[lastX,slope+height+.035,lastZ],.038,rail)
    }
  }
  for(const u of [6.65,17.36,28.08]) {
    const [x,z]=jongam39Point(u-2.48,near),[rightX,rightZ]=jongam39Point(u+2.48,near)
    const y=geo.meshHeight(x,z)+.07
    const board=new Wall(batch,[x,y,z],[rightX,y,rightZ],jongam39Normal,2.04)
    sign(board,count,'jongam39Site',4.90,.49,2.48,1.42,.039)
  }
  drawMarker(batch,geo,count)
}
