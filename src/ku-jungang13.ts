import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  achimBasement, achimDoor, achimDoorPoint, achimDoorWidth, achimEntryFloor, achimLowerRear, achimLowerTables,
  achimLowerY, achimRoom, achimService, achimStair, achimStairEnd, achimTables,
  jungang13Cut, jungang13Depth, jungang13Height, jungang13Point, jungang13Width,
  muaEntryFloor, muaRoom, muaService, muaTables,
} from './ku-jungang13-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const granite=new Color('#b6ada5')
const graniteJoint=new Color('#939087')
const roofMetal=new Color('#74777a')
const coping=new Color('#8f8b80')
const jade=new Color('#536c69')
const jadeGlass=new Color('#668889')
const stairGlass=new Color('#4c7175')
const black=new Color('#393b37')
const white=new Color('#d8d0bd')
const purple=new Color('#766681')
const orange=new Color('#a5503c')
const awningFaded=new Color('#a29071')
const greenFaded=new Color('#8b8b6f')
const oak=new Color('#8e6037')
const walnut=new Color('#5e402c')
const redShade=new Color('#b94b3a')
const cream=new Color('#e4d4b0')
const griddle=new Color('#414443')
const aluminum=new Color('#a29e92')
const banquette=new Color('#784f50')
const basementChair=new Color('#847458')
const creamWall=new Color('#bab19c')
const paleBrick=new Color('#c4b9a2')
const woodFloor=['#9e7951','#a38059','#8d6a4a','#7b5f44'].map(tint=>new Color(tint))

function stone(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,granite,0,21)
  for(let u=left+.91;u<right;u+=.91) wall.surface(u-.006,u+.006,low,high,graniteJoint,.007,6)
  for(let y=low+.62;y<high;y+=.62) wall.surface(left,right,y-.005,y+.005,graniteJoint,.008,6)
}

function frame(wall:Wall,left:number,right:number,y:number,height:number,unit=false) {
  wall.fixture(left-.055,right+.055,y-.067,y+height+.06,-.035,.034,jade)
  wall.surface(left,right,y,y+height,jadeGlass,.043,22,.66)
  for(const r of [.14,.72]) {
    const u=left+(right-left)*r
    wall.surface(u-.019,u+.019,y,y+height,jade,.055,6)
  }
  wall.fixture(left,right,y-.045,y-.008,.029,.090,coping)
  if(unit) {
    const u=right-.28
    wall.fixture(u-.34,u+.34,y-.48,y-.095,.034,.284,white)
    wall.disc(u-.07,y-.285,.297,.142,aluminum)
    for(let i=0;i<6;i++) wall.surface(u-.164+i*.034,u-.155+i*.034,y-.382,y-.19,white,.305,6)
  }
}

type Ground=[number,number]
type Table={left:number;right:number;near:number;far:number}
function tessellate(points:Ground[],draw:(face:Ground[])=>void) {
  for(const face of ShapeUtils.triangulateShape(points.map(([u,d])=>new Vector2(u,d)),[]))
    draw(face.map(i=>points[i]))
}

export function drawJungang13(batch:GeometryBatch,glassBatch:GeometryBatch,geo:Geography,count:number) {
  const w=jungang13Width,d=jungang13Depth,h=jungang13Height
  const k=w-jungang13Cut.u,b=jungang13Cut.d
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=achimEntryFloor(terrain),muaY=muaEntryFloor(terrain)-floor
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=jungang13Point(u,d)
    return [x,floor+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),[-.2786,0,-.9604],h)
  const west=wall.segment([w,-d],[w,-b])
  const east=wall.segment([0,0],[0,-d])
  const rear=wall.segment([0,-d],[w,-d])
  const cornerA=at(k,0,0),cornerB=at(w,b,0)
  const dx=cornerB[0]-cornerA[0],dz=cornerB[2]-cornerA[2]
  const chamfer=new Wall(batch,cornerA,cornerB,[-dz/achimDoorWidth,0,dx/achimDoorWidth],h)
  const box=(l:number,r:number,n:number,f:number,low:number,high:number,tint:Color,kind=6)=>
    wall.fixture(l,r,low,high,-f,-n,tint,kind)
  const deck=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind=6,bottom=false)=>
    wall.deck(l,r,y,-f,-n,tint,kind,bottom?[0,-1,0]:undefined)
  const artwork=(panel:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,depth:number,vertical=false,back=false)=>
    panel.signFace(anamSign(key,count),width,height,u,y,depth,vertical,back)

  stone(wall,0,k,2.94,h)
  for(const side of [west,east,rear]) {
    stone(side,0,side.width,-.52,h)
    side.fixture(0,side.width,h-.17,h+.024,-.038,.148,coping,21)
  }
  for(let i=0;i<4;i++) {
    const y=4.14+i*2.714
    for(const [a,b] of [[2.94,4.66],[5.61,7.55],[8.55,10.56]]) frame(wall,a,b,y,1.08,i<3 && a>4)
    for(const [a,b] of [[1.00,2.94],[4.33,6.35],[7.46,8.57]]) frame(west,a,b,y-.08,1.04,i<2)
    for(const side of [east,rear]) for(const [a,b] of [[1.14,3.08],[5.44,7.67],[9.68,11.43]]) {
      frame(side,a,b,y-.13,1.025)
    }
  }
  wall.fixture(.47,1.93,2.94,h+.71,-.047,.145,jade,21)
  wall.surface(.57,1.84,3.16,h+.52,stairGlass,.154,22,.48)
  for(let y=3.45;y<h+.45;y+=.54) wall.fixture(.54,1.85,y,y+.028,.148,.179,jade)
  for(const s of [.55,1.18,1.86]) wall.fixture(s-.019,s+.019,3.04,h+.65,.153,.181,jade)
  wall.fixture(.22,2.19,h+.53,h+.72,-.26,.51,coping,21)
  wall.ramp(.25,2.17,-.06,1.04,h+1.04,h+.74,roofMetal)
  wall.fixture(0,k,h-.12,h+.025,-.06,.14,coping,21)

  const corner:Ground[]=Array.from({length:8},(_,i)=>{
    const a=i*Math.PI/14
    return [k+jungang13Cut.u*Math.sin(a),b*(1-Math.cos(a))]
  })
  for(let i=1;i<corner.length;i++) {
    const [u,d]=corner[i-1],[v,e]=corner[i]
    const skin=wall.segment([u,-d],[v,-e])
    const curve=new Wall(batch,at(u,d,0),at(v,e,0),[-skin.normal[0],0,-skin.normal[2]],h)
    stone(curve,0,curve.width,3.03,h)
    for(let row=0;row<4;row++) if(i>=2 && i<=6) {
      const y=4.21+row*2.71
      curve.surface(0,curve.width,y-.038,y+1.107,jade,.014,6)
      curve.surface(.009,curve.width-.009,y,y+1.067,jadeGlass,.026,22,.60)
    }
    curve.fixture(0,curve.width,h-.145,h+.022,-.045,.13,coping,21)
    batch.tri(at(k,b,h),at(u,d,h),at(v,e,h),roofMetal,[0,1,0],20)
  }
  deck(0,k,0,d,h,roofMetal,20)
  deck(k,w,b,d,h,roofMetal,20)
  box(.38,w-.35,3.02,d-.38,h,h+.25,coping,21)
  box(2.12,4.23,4.93,7.71,h,h+.91,granite,21)

  for(const [a,b] of [[0,.41],[2.42,muaRoom.left],[muaRoom.right,7.42],[11.65,k]]) {
    wall.fixture(a,b,-.34,3.05,-.14,.062,granite,21)
  }
  wall.shopfront(.41,2.42,-.09,2.63,1.37,1.47,black,jadeGlass,.003)
  wall.fixture(.29,2.65,2.56,2.95,-.10,.17,granite,21)
  artwork(wall,'jungang13Number',.22,.17,2.69,1.70,.081)
  const openFront=(panel:Wall,left:number,right:number,low:number,high:number,doorLeft:number,doorRight:number,tint:Color)=>{
    for(const [a,b] of [[left,doorLeft],[doorRight,right]]) {
      panel.translucentPane(glassBatch,a,b,low+.38,high-.38,jadeGlass,-.014,.26)
      panel.fixture(a,b,low,low+.39,-.051,.027,tint)
      panel.fixture(a,b,low+1.26,low+1.305,-.031,.037,tint)
    }
    panel.translucentPane(glassBatch,left,right,high-.38,high,jadeGlass,-.013,.24)
    for(const u of [left,doorLeft,doorRight,right]) panel.fixture(u-.031,u+.031,low,high,-.036,.039,tint)
    panel.fixture(left,right,high-.418,high-.348,-.032,.047,tint)
    panel.fixture(left,right,high-.022,high+.038,-.037,.048,tint)
  }
  const leaf=(panel:Wall,doorRight:number,base:number,tint:Color)=>{
    const frame=panel.segment([doorRight-.032,-.05],[doorRight-.09,-.77])
    frame.translucentPane(glassBatch,.035,.678,base+.39,base+2.20,jadeGlass,.025,.25)
    for(const u of [.033,.687]) frame.fixture(u-.022,u+.021,base,base+2.25,-.018,.044,tint)
    frame.fixture(.015,.711,base+.026,base+.40,-.023,.042,tint)
    frame.fixture(.012,.713,base+.96,base+1.017,.036,.061,aluminum)
    frame.fixture(.014,.712,base+2.19,base+2.24,-.012,.036,tint)
  }
  openFront(wall,muaRoom.left+.02,muaRoom.right-.02,muaY,2.60,muaRoom.doorLeft,muaRoom.doorRight,oak)
  leaf(wall,muaRoom.doorRight,muaY,oak)
  wall.fixture(2.79,7.28,2.55,3.09,-.03,.129,greenFaded)
  for(let u=2.90;u<7.24;u+=.086) wall.surface(u,u+.032,2.65,3.08,awningFaded,.138,21)
  wall.ramp(2.79,7.28,.10,.81,2.88,2.53,greenFaded)
  wall.fixture(2.79,7.28,2.504,2.57,.76,.836,greenFaded)
  wall.fixture(3.04,7.01,2.84,3.12,.133,.185,white)
  artwork(wall,'muaFront',3.76,.25,5.00,2.99,.196)
  artwork(wall,'muaMenuStrip',1.06,.23,3.69,2.395,.881)
  const muaBlade=wall.segment([10.48,.04],[10.48,.74])
  muaBlade.fixture(.06,.53,8.24,10.47,-.032,.033,white)
  for(const back of [false,true]) artwork(muaBlade,'muaBlade',1.97,.35,.29,9.36,back?-.046:.046,true,back)

  wall.fixture(7.28,k,2.55,3.23,-.038,.183,awningFaded)
  artwork(wall,'achimFaded',3.74,.47,9.51,2.87,.201)
  wall.translucentPane(glassBatch,7.44,11.61,.17,2.52,jadeGlass,-.017,.36)
  wall.fixture(7.42,11.66,.01,.18,-.025,.032,aluminum)
  for(const u of [7.45,8.61,9.66,10.76,11.64]) wall.fixture(u-.022,u+.022,.01,2.53,-.041,.039,aluminum)
  wall.fixture(7.42,11.66,1.26,1.39,.017,.045,orange)
  for(const [l,r] of [[0,achimDoor.left],[achimDoor.right,achimDoorWidth]]) {
    chamfer.fixture(l,r,-.34,2.74,-.11,.037,granite,21)
  }
  chamfer.shopfront(.31,achimDoorWidth-.28,0,2.66,(achimDoor.left+achimDoor.right)*.5,
    achimDoor.right-achimDoor.left,purple,jadeGlass,-.023,true)
  leaf(chamfer,achimDoor.right,0,aluminum)
  for(const u of [achimDoor.left-.092,achimDoor.right+.091])
    chamfer.fixture(u-.075,u+.075,.01,2.64,-.025,.038,purple,21)
  chamfer.fixture(-.012,achimDoorWidth,2.54,3.21,-.02,.178,orange)
  artwork(chamfer,'achimFront',achimDoorWidth-.12,.60,achimDoorWidth*.50,2.88,.193)
  chamfer.fixture(achimDoor.left-.12,achimDoor.right+.12,-.27,.006,-.03,.16,granite,21)
  chamfer.fixture(achimDoor.left-.16,achimDoor.right+.16,-.29,-.116,.16,.41,granite,21)
  chamfer.fixture(achimDoor.left+.12,achimDoor.right-.09,-.112,-.09,.10,.37,orange)
  wall.fixture(3.01,7.22,muaY-.28,muaY,-.025,.242,coping,21)
  wall.fixture(4.42,5.89,muaY-.28,muaY-.109,.23,.47,coping,21)
  west.fixture(west.width-4.83,west.width-.04,2.60,3.18,-.089,.102,awningFaded)
  for(const [a,b] of [[west.width-4.83,west.width-3.16],[west.width-3.03,west.width-1.55],[west.width-1.42,west.width-.052]]) {
    west.fixture(a,b,.12,2.48,-.028,.035,aluminum)
    west.glass(a+.038,b-.038,.32,2.406,jadeGlass,1,.043,.36)
    west.fixture(a,b,1.03,1.21,.039,.061,purple)
  }

  // The rooms share the frontage but each door, floor and furniture layout uses its own plan.
  const woodBoards=(l:number,r:number,n:number,f:number,y:number)=>{
    deck(l,r,n,f,y-.01,walnut)
    for(let i=0,u=l;u<r;i++,u+=.149)
      for(let j=0,v=n;v<f;j++,v+=1.31)
        deck(u,Math.min(u+.143,r),v,Math.min(v+1.305,f),y,woodFloor[(i+j*3)%woodFloor.length])
  }
  const table=({left:l,right:r,near:n,far:f}:Table,y:number,style:'mua'|'achim'|'lower')=>{
    const wood=style==='mua',chair=wood?walnut:style==='lower'?basementChair:banquette
    box(l+.23,r-.23,n+.12,f-.12,y+.708,y+.772,wood?oak:cream)
    for(const u of [l+.29,r-.29]) for(const v of [n+.25,f-.25])
      tube(batch,at(u,v,y+.015),at(u,v,y+.752),.040,wood?walnut:black,.044,6)
    for(const [u,side] of [[l+.145,-1],[r-.145,1]]) {
      box(u-.14,u+.14,n+.069,f-.069,y+.415,y+.46,chair)
      box(u+side*.13-.020,u+side*.13+.025,n+.08,f-.08,y+.44,y+(wood?.63:.86),chair)
      for(const v of [n+.13,f-.13]) for(const e of [u-.1,u+.1])
        tube(batch,at(e,v,y+.015),at(e,v,y+.438),.021,black,.022,6)
    }
    const u=(l+r)*.5,d=(n+f)*.5
    if(wood) {
      box(u-.18,u+.19,d+.085,d+.25,y+.77,y+.817,black)
      box(u-.15,u+.16,d+.20,d+.246,y+.817,y+1.032,black)
      box(u-.126,u+.137,d+.194,d+.204,y+.848,y+1.01,stairGlass)
    } else wall.round(u,-d,y+.769,y+.810,.167,.145,griddle,griddle,6)
    box(u+.10,u+.24,d-.207,d-.097,y+.772,y+.86,walnut)
  }

  const pendant=(u:number,d:number,y:number,mua:boolean)=>{
    tube(batch,at(u,d,y+.235),at(u,d,y+.54),.013,black,.013,6)
    if(mua) {
      box(u-.143,u+.143,d-.139,d+.141,y+.016,y+.239,cream,9)
      for(const a of [u-.143,u+.14]) box(a-.006,a+.007,d-.142,d+.143,y+.008,y+.24,oak)
    } else wall.round(u,-d,y,y+.25,.197,.060,redShade,redShade)
    wall.round(u,-d,y-.02,y+.008,.085,.115,cream,cream,9)
  }
  const m=muaRoom
  woodBoards(m.left,m.right,0,m.depth,muaY)
  deck(m.left,m.right,0,m.depth,muaY+m.soffit,creamWall,6,true)
  for(const u of [m.left,m.right-.047])
    box(u,u+.048,0,m.depth,muaY,muaY+m.soffit,paleBrick,23)
  box(m.left,m.right,m.depth-.052,m.depth,muaY,muaY+m.soffit,creamWall)
  for(const u of [m.left+.047,m.right-.074]) box(u,u+.027,0,m.depth,muaY,muaY+.101,walnut)
  for(const r of muaTables) {
    table(r,muaY,'mua')
    pendant((r.left+r.right)*.5,(r.near+r.far)*.5,muaY+2.24,true)
  }
  const self=muaService
  box(self.left,self.right,self.near,self.far,muaY+.009,muaY+.86,oak)
  box(self.left-.03,self.right,self.near-.034,self.far,muaY+.84,muaY+.918,aluminum)
  for(const d of [9.23,9.79]) wall.round(6.62,-d,muaY+.918,muaY+1.26,.17,.154,white)
  box(6.27,7.14,10.37,10.87,muaY+.924,muaY+2.21,white)
  const muaLeft=wall.segment([m.left+.052,-9.04],[m.left+.052,-.84])
  const muaRight=wall.segment([m.right-.055,-.84],[m.right-.055,-9.04])
  artwork(muaLeft,'muaMenuBoard',2.00,.81,3.1,muaY+1.885,.013)
  artwork(muaRight,'muaMenuBoard',1.66,.71,5.86,muaY+1.892,.010)
  artwork(muaRight,'muaMenuStrip',.91,.32,2.65,muaY+1.924,.012)

  const a=achimRoom,s=achimStair
  const cornerInset=(d:number)=>k+(jungang13Cut.u/jungang13Cut.d)*d-.04
  const floorPatch=(poly:Ground[],y:number,tint:Color,down=false)=>
    tessellate(poly,face=>batch.tri(...(face.map(([u,d])=>at(u,d,y)) as [Vertex,Vertex,Vertex]),tint,down?[0,-1,0]:[0,1,0],21))
  const achimOutline:Ground[]=[
    [a.left,0],[k-.04,0],[cornerInset(b),b],[a.right,b],[a.right,a.depth],[a.left,a.depth],
  ]
  floorPatch(achimOutline,a.soffit,creamWall,true)
  floorPatch([[a.left,0],[k-.04,0],[cornerInset(b),b],[a.left,b]],.002,woodFloor[1])
  woodBoards(a.left,a.right,b,s.near,.002)
  woodBoards(a.left,s.left,s.near,achimStairEnd,.002)
  woodBoards(s.right,a.right,s.near,achimStairEnd,.002)
  woodBoards(a.left,a.right,achimStairEnd,a.depth,.002)
  box(a.left,a.left+.056,0,a.depth,0,a.soffit,creamWall)
  box(a.right-.064,a.right,b,a.depth,0,a.soffit,creamWall)
  box(a.left,a.right,a.depth-.059,a.depth,0,a.soffit,creamWall)
  for(const r of achimTables) {
    table(r,0,'achim')
    pendant((r.left+r.right)*.5,(r.near+r.far)*.5,2.17,false)
  }
  box(achimService.left,achimService.right,achimService.near,achimService.far,.028,.929,walnut)
  box(achimService.left,achimService.right,achimService.near-.033,achimService.far,.924,.99,aluminum)
  for(const [l,r] of [[10.27,10.89],[11.19,11.91],[12.23,12.91]]) box(l,r,11.05,11.79,.983,1.66,aluminum)
  box(11.11,12.72,11.66,11.83,1.69,2.39,griddle)
  const achimLeft=wall.segment([a.left+.06,-7.78],[a.left+.06,-.91])
  artwork(achimLeft,'achimMenuBoard',1.97,.70,2.0,1.9,.013)
  for(const u of [4.32,4.90,5.52]) artwork(achimLeft,'achimWallNotes',.48,.39,u,1.73,.014)

  const lower=achimBasement
  woodBoards(lower.left,lower.right,lower.near,lower.far,achimLowerY)
  const ceiling=lower.soffit
  deck(lower.left,lower.right,lower.near,s.near,ceiling,creamWall,6,true)
  deck(lower.left,s.left,s.near,achimStairEnd,ceiling,creamWall,6,true)
  deck(s.right,lower.right,s.near,achimStairEnd,ceiling,creamWall,6,true)
  deck(lower.left,lower.right,achimStairEnd,lower.far,ceiling,creamWall,6,true)
  for(const u of [lower.left,lower.right-.045]) box(u,u+.047,lower.near,lower.far,achimLowerY,ceiling,creamWall)
  for(const d of [lower.near,lower.far-.053]) box(lower.left,lower.right,d,d+.055,achimLowerY,ceiling,creamWall)
  for(const y of [achimLowerY+.11,-.94])
    for(const d of [lower.near+.056,lower.far-.061]) box(lower.left,lower.right,d,d+.026,y,y+.071,oak)
  for(const r of [...achimLowerTables,achimLowerRear]) table(r,achimLowerY,'lower')
  for(const u of [1.65,4.79,7.10,10.56,12.72])
    for(const d of [3.87,6.08,8.37,11.41]) wall.round(u,-d,ceiling-.052,ceiling,.093,.097,cream,cream,9)
  const lowerFront=wall.segment([lower.left+.44,-lower.near-.07],[lower.right-.42,-lower.near-.07])
  for(const u of [1.89,4.85,8.21,10.09]) artwork(lowerFront,'achimWallNotes',.68,.55,u,-1.14,.014)

  for(let i=0;i<s.steps;i++) {
    const near=s.near+i*s.tread,top=-(i+1)*s.riser
    box(s.left,s.right,near,near+s.tread,top-s.riser,top,creamWall,21)
    box(s.left,s.right,near,near+.035,top-.024,top+.005,coping,6)
  }
  for(const u of [s.left,s.right]) {
    tube(batch,at(u,s.near,.79),at(u,achimStairEnd,achimLowerY+.83),.032,aluminum,.033,8)
    for(let i=0;i<=s.steps;i+=4) {
      const d=s.near+i*s.tread,y=-i*s.riser
      tube(batch,at(u,d,y),at(u,d,y+.81),.025,aluminum,.025,8)
    }
  }
  box(s.left,s.right,s.near-.02,s.near+.07,-.154,.001,walnut)
  tube(batch,at(s.right,s.near,.78),at(s.right,achimStairEnd,.78),.035,aluminum,.034,8)
  tube(batch,at(s.right,achimStairEnd,.035),at(s.right,achimStairEnd,.802),.03,aluminum,.03,8)
}

export function drawJungang13Paving(pave:(outline:Ground[],lift:number,tint:Color,kind:number)=>void) {
  const w=jungang13Width,d=jungang13Depth
  const k=w-jungang13Cut.u,b=jungang13Cut.d
  const ground=(poly:Ground[],lift:number,tint:Color,kind:number)=>
    tessellate(poly,face=>pave(face.map(([u,d])=>jungang13Point(u,d)),lift,tint,kind))
  ground([[0,-1.29],[k+.23,-1.29],[w+.94,b-.10],[w+.90,d+.43],
    [w,d+.42],[w,b],[k,0],[0,0]],.174,granite,25)
  ground([[0,-1.29],[k+.23,-1.29],[w+.94,b-.10],[w+.90,d+.43],
    [w+.79,d+.44],[w+.78,b-.06],[k+.19,-1.15],[0,-1.15]],.199,coping,21)
}
