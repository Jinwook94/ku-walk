import { Color } from 'three'

import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  fromzeroRoom, fromzeroStairs, fromzeroTread, goryeodae103Base, goryeodae103Depth, goryeodae103Out,
  goryeodae103Point, goryeodae103Roof, goryeodae103Width, ultraRacks, ultraRoom,
} from './ku-goryeodae-103-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Sign = (key:Parameters<typeof anamSign>[0])=>number
type At = (u:number,d:number,y:number)=>Vertex

const ink=(color:string)=>new Color(color)
const ochre=ink('#c5934b'), ochreShade=ink('#9b723d'), limestone=ink('#bbb8ac'), seams=ink('#8c8a7d')
const green=ink('#52786a'), forest=ink('#3b655a'), glass=ink('#688784'), steel=ink('#5c625d')
const black=ink('#262a2a'), wood=ink('#613b2b'), woodEdge=ink('#90644a'), brick=ink('#765746')
const ash=ink('#aaa6a2'), white=ink('#dde0d9'), studio=ink('#99aeb1'), charcoal=ink('#435057')
const mirror=ink('#8ba9af'), ice=ink('#a2e1fa'), blue=ink('#415e8d'), warm=ink('#ece7d9')
const down:[0,-1,0]=[0,-1,0]

function upperFacade(batch:GeometryBatch,wall:Wall,at:At,sign:Sign) {
  const w=goryeodae103Width, d=goryeodae103Depth
  const tower=3.78, eaves=10.24
  wall.surface(0,tower,3.28,goryeodae103Roof,ochre,-.075,45)
  wall.fixture(0,tower,goryeodae103Roof-.07,goryeodae103Roof+.055,-.11,.09,limestone,6)
  for(const y of [5.02,8.68]) wall.fixture(0,tower,y,y+.21,-.08,.01,ochreShade,21)
  for(const y of [3.92,7.04]) {
    wall.fixture(.69,2.90,y-.04,y+1.47,-.077,.023,steel,6)
    wall.glass(.73,2.87,y,y+1.42,glass,2,.027,.37)
    for(const edge of [.76,1.41,2.22,2.83]) wall.fixture(edge-.025,edge+.025,y,y+1.42,.025,.048,steel,6)
    wall.fixture(.77,1.41,y+.06,y+.38,.03,.061,green,6)
    wall.fixture(2.22,2.82,y+.06,y+.38,.03,.061,green,6)
    wall.surface(1.46,2.18,y+.075,y+1.38,ash,.050,20)
    for(let row=0;row<8;row++) for(let col=0;col<4;col++) {
      const u=1.49+col*.171, h=y+.103+row*.159
      wall.fixture(u,u+.135,h,h+.128,.05,.089,glass,20)
    }
  }
  const diamond=(radius:number):[[number,number],[number,number],[number,number],[number,number]]=>[
    [1.78-radius,10.46],[1.78,10.46-radius],[1.78+radius,10.46],[1.78,10.46+radius],
  ]
  wall.face(diamond(.86),.015,steel)
  wall.face(diamond(.70),.025,glass,20)
  const xBars=[[[1.34,10.75],[1.42,10.83],[2.22,10.17],[2.14,10.09]],[[1.34,10.17],[2.14,10.83],[2.22,10.75],[1.42,10.09]]] as const
  for(const bar of xBars) wall.face(bar.map(([u,y])=>[u,y]) as ReturnType<typeof diamond>,.030,ash)
  wall.glass(3.02,3.63,10.63,11.26,steel,2,-.066,.51)

  const facade=wall.segment([tower,-.1],[w,-.10])
  facade.surface(0,facade.width,3.22,eaves,limestone,0,21,1)
  for(let y=3.57;y<eaves-.07;y+=.62) facade.surface(.03,facade.width-.04,y,y+.022,seams,.004,20)
  for(let u=.35;u<facade.width;u+=.97) facade.surface(u,u+.018,3.28,eaves,seams,.004,20)
  facade.fixture(0,facade.width,eaves-.04,eaves+.033,.0,.09,stoneTrim,21)
  for(const side of [.23,facade.width-1.41]) for(const y of [7.24,7.8,8.36]) {
    facade.surface(side,side+1.14,y,y+.078,seams,.013,20)
    facade.surface(side+1.01,side+1.22,y-.074,y+.16,steel,.023,20)
  }
  for(const [l,r] of [[1.35,3.32],[6.54,8.48]]) {
    facade.fixture(l-.045,r+.049,7.18,8.61,-.02,.05,steel,6)
    facade.glass(l,r,7.23,8.56,glass,2,.055,.402)
    facade.fixture(l+.51,l+.55,7.23,8.56,.057,.076,ash,6)
  }
  for(const [l,r] of [[1.62,3.46],[3.52,5.66],[5.72,7.78],[7.86,9.55]]) {
    facade.fixture(l,r,3.47,5.43,-.04,.052,steel,6)
    facade.glass(l+.061,r-.066,3.54,5.39,glass,2,.057,.48)
  }
  facade.fixture(1.40,facade.width-.49,5.65,6.10,-.045,.153,green,20)
  facade.signFace(sign('kuBubble'),3.05,.45,3.44,5.875,.168)
  facade.signFace(sign('kuBubbleMenu'),3.52,.33,7.78,5.875,.169)
  facade.fixture(.55,1.56,3.57,5.91,-.004,.21,forest,20)
  facade.signFace(sign('kuBubbleBoard'),.90,2.24,1.055,4.74,.218)
  const awningLeft=tower+1.52,awningRight=w-.64
  const stripe=(awningRight-awningLeft)/38
  for(let i=0;i<38;i++) {
    const l=awningLeft+i*stripe,r=l+stripe,y=5.54, outer=4.9
    batch.quad(at(l,-.11,y),at(r,-.11,y),at(r,-.91,outer),at(l,-.91,outer),i%2 ? forest : warm,[...goryeodae103Out],20)
    wall.surface(l,r,outer-.12,outer,i%2 ? forest : warm,.911,20)
  }
  for(const u of [3.95,7.60,12.1]) {
    tube(batch,at(u,.07,6.28),at(u,-.34,6.57),.021,steel)
    tube(batch,at(u,-.34,6.53),at(u,-.42,6.49),.057,white,.031)
  }

  const sides=[
    {face:wall.segment([0,0],[0,-d]),height:goryeodae103Roof,color:ochreShade},
    {face:wall.segment([w,-d],[w,0]),height:eaves,color:limestone},
    {face:wall.segment([w,-d],[0,-d]),height:eaves,color:ash},
  ]
  for(const {face,height,color} of sides) face.surface(0,face.width,-.37,height,color,0,45)
  wall.deck(0,tower,goryeodae103Roof,-d,0,ash,20)
  wall.deck(tower,w,eaves,-d,0,ash,20)
}

const stoneTrim=ink('#beb7a7')

function groundFacade(batch:GeometryBatch,wall:Wall,at:At,glazing:GeometryBatch|undefined,sign:Sign) {
  const s=ultraRoom,w=goryeodae103Width
  wall.fixture(.02,.58,-.39,3.30,-.04,.10,brick,20)
  wall.fixture(2.70,3.46,-.39,3.31,-.04,.10,brick,20)
  for(const u of [.21,2.96]) for(let y=.16;y<2.45;y+=.14)
    wall.surface(u-.15,u+.16,y,y+.022,ash,.105,20)
  wall.signFace(sign('ku103Address'),.38,.26,.30,1.44,.118)
  wall.fixture(.37,3.32,2.54,3.36,-.03,.187,steel,6)
  wall.surface(.41,3.30,2.59,3.31,glass,.192,20)
  for(const u of [.85,1.74,2.64]) {
    tube(batch,at(u,-.15,3.26),at(u,-.41,3.33),.012,black)
    wall.fixture(u-.063,u+.063,3.04,3.14,.37,.42,black,6)
  }
  wall.disc(.34,3.02,.31,.248,white)
  wall.signFace(sign('kuFromzero'),.47,.165,.34,3.02,.318)
  for(const u of [.69,2.59]) wall.fixture(u-.06,u+.06,.09,2.47,-.012,.077,steel,6)
  wall.fixture(.638,2.63,2.42,2.52,-.02,.081,steel,6)
  wall.fixture(.67,.72,.95,1.72,-.88,-.73,ochre,6)

  wall.fixture(3.33,w,2.42,3.54,-.03,.23,wood,20)
  for(const [l,r] of [[3.33,4.01],[8.63,9.43],[12.74,13.33],[13.86,w]]) {
    wall.fixture(l,r,-.32,2.45,-.02,.20,wood,20)
    for(let u=l+.013;u<r-.01;u+=.067) wall.fixture(u,u+.029,-.26,2.45,.197,.244,woodEdge,45)
  }
  for(let u=3.348;u<w-.02;u+=.068) wall.fixture(u,u+.031,2.46,3.52,.226,.267,woodEdge,45)
  const panels=[[4.01,5.40],[5.43,s.doorLeft],[9.43,11.03],[11.05,12.72],[13.28,13.91]]
  for(const [l,r] of panels) {
    if(glazing) wall.translucentPane(glazing,l+.036,r-.035,s.floor+.047,2.397,glass,.015,.29)
    else wall.glass(l+.037,r-.035,s.floor+.044,2.394,glass,2,.017,.44)
    wall.fixture(l,l+.032,s.floor,2.43,-.014,.03,steel,6)
    wall.fixture(r-.032,r,s.floor,2.43,-.014,.03,steel,6)
  }
  wall.fixture(s.left,w,2.39,2.47,-.02,.066,black,6)
  wall.fixture(13.34,13.82,.19,2.38,-.049,.023,steel,6)
  wall.fixture(13.41,13.76,.59,1.69,.022,.034,ash,6)
  for(const u of [6.86,8.40]) {
    wall.fixture(u-.026,u+.026,.196,2.40,-.103,-.036,steel,6)
    wall.fixture(u-.034,u+.033,.91,1.31,-.037,.037,steel,6)
  }
  wall.deck(s.left,s.right,s.floor,-s.far,.14,ash,45)
  wall.deck(s.left,s.right,s.floor,-goryeodae103Depth,-s.far,ash,45)
  wall.deck(0,s.left,s.floor,-goryeodae103Depth,-fromzeroStairs.end,ash,45)
  wall.deck(s.right,w,s.floor,-goryeodae103Depth,0,ash,45)
  wall.deck(s.left,s.right,2.72,-s.far,.07,charcoal,20,down)
  for(const [u,facing] of [[s.left,1],[s.right,-1]] as const) wall.side(u,s.floor,2.72,-s.far,0,facing,charcoal,20)
  wall.surface(s.left,s.right,s.floor,2.72,charcoal,-s.far,20)
  wall.signFace(sign('kuUltra'),.63,.168,7.61,1.51,-.07)
  for(const u of [4.84,10.41]) wall.signFace(sign('kuUltra'),.58,.167,u,1.28,-.19)
  for(const [i,rack] of ultraRacks.entries()) {
    const mid=(rack.left+rack.right)*.5
    tube(batch,at(mid,rack.near,1.78),at(mid,rack.far,1.78),.029,steel)
    for(const d of [rack.near+.055,rack.far-.055]) tube(batch,at(mid,d,s.floor),at(mid,d,1.78),.025,steel)
    const fabrics=['#596d62','#848986','#9a8d79','#485855','#67616a','#353e42']
    for(let d=rack.near+.11,j=0;d<rack.far-.08;d+=.144,j++) {
      const tint=ink(fabrics[(i+j)%fabrics.length])
      const lower=.88+(j%4)*.105
      wall.fixture(mid-.21,mid+.23,lower,1.62,-d-.051,-d+.048,tint,45)
      wall.fixture(mid-.147,mid+.156,1.57,1.70,-d-.049,-d+.044,tint,45)
    }
  }
  for(const u of [5.22,7.22,10.66,12.3]) wall.deck(u-.12,u+.12,2.691,-5.95,-1.44,warm,19,down)
}

function studioInterior(batch:GeometryBatch,wall:Wall,at:At,glazing:GeometryBatch|undefined,sign:Sign) {
  const s=fromzeroStairs,r=fromzeroRoom,level=fromzeroTread(s.count),ceiling=-.113
  wall.deck(s.left,s.right,fromzeroTread(0),-s.start,.178,ash,45)
  for(let i=1;i<=s.count;i++) {
    const depth=s.start+(i-1)*s.run, tread=fromzeroTread(i)
    wall.deck(s.left,s.right,tread,-depth-s.run,-depth,ash,45)
    wall.surface(s.left,s.right,tread,fromzeroTread(i-1),ash,-depth,45)
  }
  wall.deck(s.left,s.right,level,-s.end,-s.start-s.count*s.run,ash,45)
  for(const [u,facing] of [[s.left,1],[s.right,-1]] as const) wall.side(u,level,2.43,-r.near,.027,facing,brick,20)
  tube(batch,at(s.right-.115,.58,-.01),at(s.right-.115,4.35,-1.44),.032,ochreShade)
  for(const d of [.65,2.44,4.28]) {
    const y=.23-d*.38
    tube(batch,at(s.right-.108,d,y),at(s.right,d,y-.11),.014,black)
  }

  wall.deck(r.left,r.right,level,-r.far,-r.near,studio,20)
  wall.deck(s.right,r.right,ceiling,-r.far,-r.near,charcoal,20,down)
  wall.deck(r.left,s.right,ceiling,-r.far,-s.end,charcoal,20,down)
  wall.surface(r.left,r.right,level,ceiling,studio,-r.far,20)
  wall.surface(s.right,r.right,level,ceiling,studio,-r.near,20)
  wall.side(r.left,level,ceiling,-r.far,-r.near,1,studio,20)
  wall.side(r.right,level,ceiling,-r.far,-r.near,-1,charcoal,20)
  const partition=6.11
  const glassPanels=[[s.right,r.openingLeft],[r.openingRight,8.2]] as const
  for(const [l,h] of glassPanels) {
    if(glazing) wall.translucentPane(glazing,l+.045,h-.045,level+.036,ceiling-.065,glass,-partition,.23)
    else wall.glass(l+.045,h-.045,level+.036,ceiling-.065,glass,2,-partition,.35)
    for(const u of [l,h]) wall.fixture(u-.03,u+.04,level,ceiling,-partition-.043,-partition+.039,black,6)
  }
  wall.fixture(s.right,8.20,ceiling-.074,ceiling,-partition-.04,-partition+.043,black,6)
  wall.surface(8.2,r.right,level,ceiling,studio,-partition,20)
  const office=wall.segment([8.20,-partition],[r.right,-partition])
  office.disc(1.27,level+1.28,.63,.013,white)
  office.disc(1.27,level+1.28,.52,.021,mirror)
  wall.fixture(8.56,10.33,level+.43,level+.50,-5.79,-5.23,blue,20)
  wall.fixture(8.56,10.33,level+.49,level+.92,-5.79,-5.65,blue,20)

  const mirroredSide=wall.segment([r.left+.021,-r.far],[r.left+.021,-6.48])
  for(let u=0;u<mirroredSide.width-.12;u+=.89)
    mirroredSide.glass(u+.018,Math.min(u+.88,mirroredSide.width-.03),level+.22,ceiling-.11,mirror,2,.042,.53)
  wall.fixture(12.46,13.22,level,level+.34,-9.57,-9.10,black,6)
  wall.fixture(13.32,13.75,level,level+.73,-9.70,-9.12,white,20)
  wall.fixture(13.36,13.73,level+.74,level+1.12,-9.66,-9.18,charcoal,20)
  for(const u of [3.92,6.05,8.21,10.35,12.57]) {
    wall.deck(u-.032,u+.032,ceiling-.087,-9.73,-6.39,ice,19,down)
    wall.fixture(u-.16,u+.17,ceiling-.073,ceiling,-9.93,-6.18,studio,20)
    for(const d of [6.70,8.89]) {
      tube(batch,at(u+.31,d,ceiling-.01),at(u+.32,d,ceiling-.19),.050,black,.078)
      tube(batch,at(u+.32,d,ceiling-.19),at(u+.32,d,ceiling-.202),.064,ice)
    }
  }
  wall.signFace(sign('kuFromzero'),.72,.21,3.57,level+1.93,-partition+.07)
  wall.deck(2.70,5.70,ceiling-.038,-5.50,-5.21,ice,19,down)
}

export function drawGoryeodae103(batch:GeometryBatch,glazing:GeometryBatch|undefined,geo:Geography) {
  const base=goryeodae103Base((x,z)=>geo.meshHeight(x,z))
  const at:At=(u,d,y)=>{
    const [x,z]=goryeodae103Point(u,d)
    return [x,base+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(goryeodae103Width,0,0),[...goryeodae103Out],goryeodae103Roof)
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length ?? 0)
  upperFacade(batch,wall,at,sign)
  groundFacade(batch,wall,at,glazing,sign)
  studioInterior(batch,wall,at,glazing,sign)
}
