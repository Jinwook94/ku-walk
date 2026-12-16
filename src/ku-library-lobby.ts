import { libraryGlassLift, libraryStair } from './ku-library-second-layout'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { libraryEntryArchHalfWidth,libraryEntryFloor,libraryEntryNormal,libraryEntryPoint,libraryLobby,
  libraryLobbyBookcase,libraryLobbyBooth,libraryLobbyColumns,libraryLobbyComputer,libraryLobbyComputerStations,libraryLobbyDesk,libraryLobbyDisplay,
  libraryLobbyGate,libraryLobbyLabels,libraryLobbyOffice,libraryLobbyTables,libraryLobbyThreshold } from './ku-library-entry-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const ivory = new Color('#d9d9ce')
const porcelain = new Color('#d7d2c6')
const pale = new Color('#f5f4e9')
const joints = new Color('#adafa7')
const gray = new Color('#a8b3b1')
const light = new Color('#fffbee')
const glass = new Color('#a6b9b8')
const walnut = new Color('#775946')
const oak = new Color('#b49169')
const blue = new Color('#0956a8')
const sky = new Color('#3989b7')
const burgundy = new Color('#5f272b')
const ebony = new Color('#272829')
const slate = new Color('#365761')
const led = new Color('#4abf80')
const chairColors = ['#c99222','#a43c3e','#668146','#456080'].map(value=>new Color(value))
const bookColors = ['#655874','#254365','#74534a','#b58742','#b2af99','#638367'].map(value=>new Color(value))
const glazedPorcelain=56
const interiorLighting=57
const up:Normal=[0,1,0],down:Normal=[0,-1,0]

export function drawLibraryLobby(batch:GeometryBatch,terrain:(x:number,z:number)=>number,sign:number) {
  const y=libraryEntryFloor(terrain)
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=libraryEntryPoint(u,d)
    return [x,y+h,z]
  }
  const {left,right,near,far,height}=libraryLobby
  const wall=new Wall(batch,at(0,0,0),at(1,0,0),[...libraryEntryNormal],height)
  const block=(a:number,b:number,n:number,f:number,lo:number,hi:number,tint:Color,kind=6,style=0)=>
    wall.fixture(a,b,lo,hi,f,n,tint,kind,style)
  const slab=(a:number,b:number,n:number,f:number,h:number,tint:Color,normal:Normal=up,kind=6)=>
    wall.deck(a,b,h,f,n,tint,kind,normal)
  const label=(index:number,u:number,h:number,d:number)=>{
    const {width,height}=libraryLobbyLabels[index]
    wall.signFace(sign+index,width,height,u,h,d)
  }

  slab(left,right,near,far,0,porcelain,up,glazedPorcelain)
  const lift=libraryGlassLift
  slab(left,right,near,lift.near,height,ivory,down)
  slab(left,right,lift.far,far,height,ivory,down)
  slab(left,lift.left,lift.near,lift.far,height,ivory,down)
  slab(lift.right,right,lift.near,lift.far,height,ivory,down)
  block(left,libraryStair.left,far,far-.10,0,height,gray)
  block(libraryStair.lowerRight,right,far,far-.10,0,height,gray)
  block(libraryStair.left,libraryStair.lowerRight,far,far-.10,2.61,height,gray)
  block(left,-libraryEntryArchHalfWidth,near+.06,near,0,height,ivory)
  block(libraryEntryArchHalfWidth,right,near+.06,near,0,height,ivory)
  block(-libraryEntryArchHalfWidth,libraryEntryArchHalfWidth,near+.06,near,2.49,height,ivory)
  for(const [a,b] of [[left,-3.70],[-3.25,2.55],[3.56,right]]) {
    for(let d=near-.88;d>far+2.42;d-=3.10) {
      if(a<lift.right && b>lift.left && d>lift.far && d-2.41<lift.near) continue
      slab(a+.12,b-.12,d,d-2.41,height-.011,gray,down)
      slab(a+.21,b-.21,d-.10,d-.145,height-.030,light,down,interiorLighting)
      slab(a+.21,b-.21,d-2.27,d-2.315,height-.030,light,down,interiorLighting)
      slab(a+.21,a+.258,d-.145,d-2.27,height-.030,light,down,interiorLighting)
      slab(b-.258,b-.21,d-.145,d-2.27,height-.030,light,down,interiorLighting)
    }
  }
  for(const [i,[u,d]] of libraryLobbyColumns.entries()) {
    const tint=i===4 ? sky : i===5 ? burgundy : gray
    block(u-.34,u+.34,d+.34,d-.34,0,height,tint)
    block(u-.35,u+.35,d+.35,d-.35,0,.08,ebony)
    for(let h=.66;h<height;h+=.72) {
      wall.surface(u-.34,u+.34,h,h+.014,joints,d+.343,6)
    }
    if(i<4) {
      tube(batch,at(u,d+.350,2.39),at(u,d+.381,2.39),.177,light,.178,interiorLighting)
      tube(batch,at(u,d+.381,2.39),at(u,d+.392,2.39),.119,tint,.119,20)
    }
  }

  const {u:gates,near:gateNear,far:gateFar,width}=libraryLobbyGate
  for(const u of gates) {
    block(u-width*.5,u+width*.5,gateNear,gateFar,.021,1.02,pale)
    block(u-.17,u+.17,gateNear-.025,gateFar+.025,1.01,1.065,pale)
    for(const side of [-1,1]) {
      const face=u+side*width*.5
      block(face-.005,face+.005,gateNear-.088,gateFar+.081,.17,.84,ebony)
      block(face-.009,face+.009,gateNear-.25,gateFar+.25,.41,.64,gray)
    }
    slab(u-.118,u+.118,gateNear-.123,gateNear-.38,1.071,ebony)
    slab(u-.037,u+.037,gateNear-.20,gateNear-.25,1.077,led,up,interiorLighting)
    wall.surface(u-.112,u+.112,.31,.48,ebony,gateNear+.006,6)
    wall.surface(u-.055,u+.055,.391,.421,led,gateNear+.012,interiorLighting)
    block(u-.019,u+.019,gateFar+.12,gateFar-.54,.62,.85,slate,13)
  }
  const booth=libraryLobbyBooth
  block(booth.left,booth.right,booth.near,booth.far,0,.94,walnut)
  block(booth.left,booth.right,booth.near+.015,booth.near-.105,.94,2.72,oak)
  block(booth.left,booth.right,booth.near,booth.far,2.64,height,walnut)
  for(let d=booth.near-.18;d>booth.far+.03;d-=.62)
    block(booth.left-.023,booth.left+.036,d+.031,d-.031,.94,2.64,walnut)
  const boothGlass=wall.segment([booth.left+.016,booth.far],[booth.left+.016,booth.near])
  boothGlass.glass(.068,boothGlass.width-.08,.99,2.53,glass,3,.02,.24)
  block(booth.left-.04,booth.left+.042,booth.near,booth.far,.935,1.04,oak)

  const display=libraryLobbyDisplay
  for(let i=0;i<8;i++) {
    const a=display.left+(display.right-display.left)*i/8,b=display.left+(display.right-display.left)*(i+1)/8
    const n=display.near-.47*Math.pow(2*(i+.5)/8-1,2),f=n-.40
    block(a,b,n,f,.025,.071,ivory)
    block(a,b,n,f,.47,.51,ivory)
    block(a,b,n,f,.90,.955,pale)
    block(a,a+.033,n,f,.05,.92,ivory)
    block(a+.093,a+.291,n-.047,f+.053,i%2 ? .52 : .075,i%2 ? .66 : .184,bookColors[i%bookColors.length])
  }

  const bookcase=libraryLobbyBookcase
  const shelfSpan=(bookcase.near-bookcase.far)/15
  block(bookcase.left,bookcase.right,bookcase.near,bookcase.far,0,.35,pale)
  block(bookcase.right-.039,bookcase.right,bookcase.near,bookcase.far,.35,3.13,pale)
  for(let i=0;i<15;i++) {
    const d=bookcase.near-i*shelfSpan
    const accent=i===4 ? burgundy : i===10 ? blue : pale
    block(bookcase.left,bookcase.right,d,d-.033,.35,3.13,accent)
    for(let row=0;row<5;row++) {
      const h=.38+row*.54
      block(bookcase.left,bookcase.right,d-.02,d-shelfSpan,.018+h,.063+h,accent)
      if((row+i*2)%3===0) continue
      for(let k=0;k<2+(i+row)%3;k++) {
        const offset=d-.14-k*.061
        block(bookcase.left+.08,bookcase.left+.29,offset,offset-.049,h+.071,h+.26+((k+i)%4)*.031,bookColors[(i+row+k)%bookColors.length])
      }
    }
  }

  for(const [i,[u,d]] of libraryLobbyTables.entries()) {
    tube(batch,at(u,d,.08),at(u,d,.72),.058,gray,.041,10)
    tube(batch,at(u,d,.72),at(u,d,.766),.494,pale,.504,24)
    for(const [k,offset] of [-.63,.63].entries()) {
      const c=u+offset, tint=chairColors[(i+k)%chairColors.length]
      tube(batch,at(c,d,.413),at(c,d,.484),.235,tint,.251,16)
      for(const dz of [-.136,.136]) for(const du of [-.125,.125])
        tube(batch,at(c+du*1.25,d+dz*1.25,.005),at(c+du,d+dz,.421),.019,oak,.021,6)
      block(c+Math.sign(offset)*.21-.030,c+Math.sign(offset)*.21+.027,d+.205,d-.205,.47,.86,tint)
    }
  }

  const computer=libraryLobbyComputer
  slab(computer.left,computer.right,computer.near,computer.far,.012,slate)
  block(computer.left,computer.right,computer.near,computer.near-.15,2.65,height,blue)
  block(computer.right-.27,computer.right,computer.near,computer.near-.20,0,2.65,blue)
  label(2,(computer.left+computer.right)*.5,2.97,computer.near+.004)
  block(computer.left,computer.left+.64,computer.near-.36,computer.far+.22,.715,.773,pale)
  for(const d of libraryLobbyComputerStations) {
    block(computer.left+.15,computer.left+.24,d+.24,d-.24,.84,1.17,ebony)
    block(computer.left+.241,computer.left+.249,d+.21,d-.21,.87,1.135,slate,14)
    block(computer.left+1.02,computer.left+1.45,d+.19,d-.19,.410,.49,ebony)
    block(computer.left+1.39,computer.left+1.46,d+.19,d-.19,.47,.83,ebony)
  }

  // The information counter uses the black finish and maroon sign wall visible in the KLC guide.
  const desk=libraryLobbyDesk,office=libraryLobbyOffice
  block(office.left,office.right,office.far,office.far-.08,0,2.54,burgundy)
  block(office.left,office.right,office.far+.025,office.far-.13,2.55,2.95,ivory)
  for(let u=office.left+.047;u<office.right;u+=.148)
    block(u,u+.045,office.far+.026,office.far-.045,2.95,height,walnut)
  label(0,(office.left+office.right)*.5,2.76,office.far+.035)
  label(1,(office.left+office.right)*.5,1.82,office.far+.040)
  block(desk.left,desk.right,desk.near,desk.far,0,1.02,ebony)
  wall.surface(desk.left,desk.right,.07,.095,oak,desk.near+.004,6)
  for(const h of [.39,.74]) wall.surface(desk.left,desk.right,h,h+.010,slate,desk.near+.004,6)
  block(desk.left-.052,desk.right+.050,desk.near+.057,desk.far-.06,1.02,1.09,new Color('#424341'))
  for(const u of office.bays) {
    block(u-.25,u+.25,desk.far+.24,desk.far+.11,1.13,1.54,ebony)
    block(u-.095,u+.095,desk.far+.27,desk.far+.04,1.091,1.14,gray)
    slab(u-.24,u+.17,desk.near-.26,desk.near-.49,1.098,pale)
    wall.ramp(u+.114,u+.286,desk.near-.29,desk.near-.19,1.38,1.10,ivory)
    for(let h=1.16;h<1.35;h+=.04) {
      const depth=desk.near-.19-(h-1.10)*.10/.28+.002
      wall.surface(u+.136,u+.261,h,h+.007,gray,depth,6)
    }
  }
  for(let i=0;i<6;i++) {
    const u=1.71+i*.40
    block(u,u+.8,far+.045,far-.014,0,2.41,oak)
    wall.surface(u+.04,u+.047,0,2.41,walnut,far+.05,6)
  }
}
