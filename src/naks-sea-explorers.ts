import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { duesungParking, seaExplorers as plan, seaExplorersUpperFloor as upper } from './naks-shop-layout'

const dark=new Color('#292f35'), granite=new Color('#786e70'), pale=new Color('#c0bab0')
const glass=new Color('#4e7f9a'), shopGlass=new Color('#788b84'), black=new Color('#293339')
const gold=new Color('#eca624'), powder=new Color('#88b3bc'), yellow=new Color('#c3bd58')
const gray=new Color('#878986'), white=new Color('#e5e2d9'), frosted=new Color('#c8d5cd')
const stone=new Color('#c4bcb2'), oak=new Color('#9d7650'), upholstery=new Color('#989189')
const pink=new Color('#ac7a7a'), paper=new Color('#ebddd7')
const down:Normal=[0,-1,0]
const indoor=42

export function seaExplorersHall(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  if(normal[2]<.8) {
    sideFacade(wall,offset)
    return
  }
  const spine=w*.777, blade=w*.858
  const skirt=3.56
  wall.surface(0,w,skirt,h,dark,0,21,.70)
  wall.glass(.028,spine-.045,skirt+.08,h-.10,glass,22,.082,.90)
  // The blue facade terminates in a recessed black strip and a tapering outer return.
  wall.panel(spine,blade,skirt,h,dark,.174,21)
  for(let row=2;row<=7;row++) {
    const y=skirt+3.15*(row-1)
    wall.glass(spine+.065,blade-.053,y,y+.40,glass,1,.186,.80)
  }
  const curve=[[skirt,.943],[7.62,.953],[11.42,.979],[15.98,.997],[20.02,.989],[h,.965]]
  for(let i=1;i<curve.length;i++) {
    const [bottom,b]=curve[i-1],[top,t]=curve[i]
    wall.face([[blade+.07,bottom],[w*b,bottom],[w*t,top],[blade+.07,top]],.129,glass,22)
    wall.face([[w*b,bottom],[w,bottom],[w,top],[w*t,top]],.213,granite,21)
    wall.surface(blade+.059,w*Math.min(b,t),bottom+.024,bottom+.049,dark,.144,6)
  }
  wall.surface(blade-.033,blade+.033,skirt,h,gray,.190,6)
  for(let y=skirt+.83;y<h-.29;y+=.795) wall.surface(.032,spine-.044,y,y+.026,dark,.091,6)
  wall.panel(w*.063,w*.192,17.40,18.01,dark,.20,21)
  for(let y=17.47;y<17.96;y+=.113) wall.panel(w*.059,w*.195,y,y+.037,granite,.24)
  wall.naksSign('naksSeaCrest',offset,w*.915,h-1.44,.239)
  clinicBand(wall,offset,0,spine)
  groundFront(wall,offset)
  if (glazing) lobbyAndClinic(wall,offset,glazing)
}

function sideFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const west=normal[0]<-.82 && w>10
  wall.surface(0,w,0,h,granite,0,21,.70)
  for(let y=.67;y<h;y+=.71) wall.surface(.024,w-.024,y,y+.018,dark,.008,6)
  for(let y=5.15;y<h-1;y+=3.15) {
    wall.glass(w*.157,w*(west ? .527 : .737),y,y+.96,glass,4,.041,.66)
    wall.panel(w*.15,w*(west ? .533 : .743),y-.049,y-.006,gray,.073)
  }
  if(!west)return
  wall.glass(w*.652,w-.015,3.56,h-.07,glass,5,.085,.79)
  clinicBand(wall,offset,w*.654,w-.012,true)
  wall.panel(w*.528,w-.014,2.82,3.58,pale,.048,20)
}

function clinicBand(wall:Wall,offset:number,left:number,right:number,side=false) {
  const width=right-left,center=(left+right)*.5
  wall.panel(left,right,5.06,5.16,gold,.227)
  wall.panel(left,left+.075,3.59,5.06,gold,.227)
  wall.panel(right-.075,right,3.59,5.06,gold,.227)
  wall.naksSign(side?'naksSeaDentalSide':'naksSeaDental',offset,center+(side?0:width*.042),4.53,.238)
  if(side) {
    wall.naksSign('naksSeaNightCare',offset,center,3.91,.246)
  } else {
    wall.naksSign('naksSeaPhone',offset,right-.97,4.52,.247)
    wall.naksSign('naksSeaTooth',offset,left+width*.289,4.52,.250)
    wall.naksSign('naksSeaDentalServices',offset,center,3.89,.242)
  }
}

function groundFront(wall:Wall,offset:number) {
  const w=wall.width,{floor,left,right,doorLeft,doorRight,soffit,parking}=plan
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.surface(0,w,0,parking.floor,pale,0,21)
  wall.surface(0,w,soffit,3.74,pale,.068,21)
  wall.surface(0,w*parking.left,0,soffit,pale,0,21)
  wall.surface(w*parking.right,l,0,soffit,pale,0,21)
  wall.surface(r,w,0,soffit,pale,0,21)
  wall.entrance(w*parking.left,w*parking.right,parking.floor,parking.height,parking.depth,stone,gray)
  wall.surface(w*.014,w*.233,2.82,3.32,powder,.120,21)
  wall.naksSign('naksSeaTotoCompany',offset,w*.122,3.075,.141)
  wall.naksSign('naksSeaParking',offset,w*.017,1.64,.128)
  wall.shopfront(w*.239,w*.493,.28,2.83,w*.417,.90,gray,shopGlass,.086)
  for(const [lo,hi] of [[.326,.413],[.432,.488]]) {
    wall.surface(w*lo,w*hi,.34,.95,yellow,.122,20)
    wall.naksSign('naksSeaListingSheets',offset,w*(lo+hi)*.5,1.215,.123)
  }
  wall.naksSign('naksSeaToto',offset,w*.368,3.092,.142)
  wall.shopfront(w*.506,w*.700,.26,2.84,w*.611,.94,black,shopGlass,.078)
  wall.panel(w*.506,w*.700,2.83,3.38,paper,.098,21)
  wall.shopAwning(w*.510,w*.697,2.826,2.38,.59,pink,paper)
  for(let x=w*.521;x<w*.689;x+=.118) {
    wall.ramp(x,x+.046,.09,.681,2.831,2.386,paper)
    wall.surface(x,x+.046,2.287,2.388,pink,.686,6)
  }
  wall.surface(l,r,0,floor,gray,0,21)
  wall.surface(l,r,2.56,soffit,black,.126,21)
  wall.naksSign('naksSeaHall',offset,(l+r)*.5,3.074,.147)
  wall.shopfront(l,r,floor,2.57,(a+b)*.5,b-a,black,shopGlass,.035,true)
}

function lobbyAndClinic(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit,depth,stair,landing,upperRoom,upperDoor,reception,lounge,loungeTable}=plan
  const l=w*left,r=w*right
  const a=w*stair.left,b=w*stair.right
  wall.deck(l,r,floor,-depth,.12,gray,indoor)
  wall.deck(l,r,soffit,-1.98,.012,pale,indoor,down)
  wall.side(l,floor,soffit,-depth,.013,1,pale,indoor)
  wall.side(r,floor,soffit,-depth,.013,-1,pale,indoor)
  wall.surface(l,a,floor,soffit,pale,-depth,indoor)
  wall.surface(b,r,floor,soffit,pale,-depth,indoor)
  wall.surface(l,r,2.61,soffit,dark,-.124,indoor)
  // Open exterior leaves and the granite-clad stair to the upper clinic door.
  for(const u of [w*doorLeft+.02,w*doorRight-.02]) {
    wall.side(u,floor+.037,2.19,-.80,.045,u<w*.875?1:-1,shopGlass,22,.33)
    for(const y of [floor+.02,2.18]) wall.fixture(u-.022,u+.022,y,y+.034,-.80,.045,black)
    wall.fixture(u-.023,u+.023,floor,2.21,-.828,-.786,black)
  }
  const end=stair.near+stair.steps*stair.tread
  for(let i=0;i<stair.steps;i++) {
    const tread=stair.near+i*stair.tread,y=floor+i*stair.rise
    wall.surface(a,b,y,y+stair.rise,gray,-tread,indoor)
    wall.deck(a,b,y+stair.rise,-tread-stair.tread,-tread,stone,indoor)
    wall.deck(a,b,y+stair.rise+.002,-tread-.035,-tread-.012,dark,20)
  }
  for(const [x,side] of [[a,1],[b,-1]]) {
    wall.side(x,floor,upper+2.85,-end+.02,-stair.near,side,pale,indoor)
    wall.stairRail(x+.065*side,-stair.near,-end,floor+.91,upper+.91,gray)
  }
  wall.deck(w*landing.left,w*landing.right,upper,-landing.far,-landing.near,stone,indoor)
  wall.side(w*landing.left,upper,upper+2.85,-landing.far,-landing.near,1,pale,indoor)
  wall.side(w*landing.right,upper,upper+2.85,-landing.far,-landing.near,-1,pale,indoor)
  wall.deck(w*landing.left,w*landing.right,upper+2.85,-landing.far,-landing.near,pale,indoor,down)

  const wl=w*upperRoom.left,wr=w*upperRoom.right
  const da=w*upperDoor.left,db=w*upperDoor.right
  const threshold=-upperRoom.near
  wall.surface(w*landing.left,da,upper,upper+2.15,dark,threshold+.018,indoor)
  wall.surface(db,w*landing.right,upper,upper+2.15,dark,threshold+.018,indoor)
  wall.surface(w*landing.left,w*landing.right,upper+2.15,upper+2.83,dark,threshold+.018,indoor)
  wall.naksSign('naksSeaClinicDoor',offset,(da+db)*.5,upper+2.38,threshold+.027)
  for(const [from,to] of [[da-.51,da],[db,db+.51]]) {
    wall.translucentPane(glazing,from,to,upper+.054,upper+2.136,frosted,threshold+.06)
    wall.surface(from,to,upper+.172,upper+1.538,frosted,threshold+.064,22,.68)
    wall.fixture(from-.012,from+.012,upper,upper+2.16,threshold+.045,threshold+.083,gray)
    wall.fixture(to-.012,to+.012,upper,upper+2.16,threshold+.045,threshold+.083,gray)
  }
  wall.deck(wl,wr,upper,-upperRoom.far,threshold,white,indoor)
  wall.deck(wl,wr,upper+2.85,-upperRoom.far,threshold,white,indoor,down)
  wall.surface(wl,w*landing.left,upper,upper+2.85,white,threshold-.008,indoor)
  wall.surface(w*landing.right,wr,upper,upper+2.85,white,threshold-.008,indoor)
  wall.surface(wl,wr,upper,upper+2.85,stone,-upperRoom.far,indoor)
  wall.side(wl,upper,upper+2.85,-upperRoom.far,threshold,1,white,indoor)
  wall.side(wr,upper,upper+2.85,-upperRoom.far,threshold,-1,white,indoor)
  for(let x=wl+.58;x<wr;x+=.58) wall.deck(x-.005,x+.005,upper+.003,-upperRoom.far,threshold,pale,6)
  for(let d=upperRoom.near+.58;d<upperRoom.far;d+=.58) wall.deck(wl,wr,upper+.003,-d-.005,-d+.005,pale,6)
  for(const x of [.239,.430,.625,.822]) for(const d of [-9.63,-11.10]) {
    wall.deck(w*x-.085,w*x+.085,upper+2.841,d-.079,d+.079,white,34,down)
  }
  const front=-reception.near
  wall.fixture(w*reception.left,w*reception.right,upper,upper+.98,-reception.far,front,stone,indoor)
  wall.fixture(w*reception.left-.024,w*reception.right+.019,upper+.977,upper+1.03,-reception.far-.014,front+.04,white,indoor)
  wall.naksSign('naksSeaReception',offset,w*.59,upper+.796,front+.006)
  wall.naksSign('naksSeaInteriorLogo',offset,w*.595,upper+1.92,-upperRoom.far+.018)
  for(const x of [.50,.62]) wall.fixture(w*x-.231,w*x+.221,upper+1.02,upper+1.32,front-.43,front-.362,dark)
  wall.fixture(w*lounge.left,w*lounge.right,upper+.25,upper+.49,-lounge.far,-lounge.near,upholstery,indoor)
  wall.fixture(w*lounge.left,w*lounge.right,upper+.46,upper+.91,-lounge.far,-lounge.far+.115,upholstery,indoor)
  for(const x of [w*lounge.left,w*lounge.right-.062]) {
    wall.fixture(x,x+.062,upper,upper+.61,-lounge.far,-lounge.near,oak,indoor)
  }
  wall.fixture(w*loungeTable.left,w*loungeTable.right,upper+.481,upper+.53,-loungeTable.far,-loungeTable.near,oak,indoor)
  for(const x of [w*loungeTable.left+.05,w*loungeTable.right-.05]) for(const d of [-loungeTable.far+.06,-loungeTable.near-.06]) {
    wall.fixture(x-.027,x+.027,upper,upper+.49,d-.027,d+.027,oak)
  }
  wall.fixture(w*.159,w*.379,upper+1.66,upper+1.715,-11.96,-11.82,oak)
  wall.fixture(w*.159,w*.379,upper+2.105,upper+2.162,-11.96,-11.82,oak)
  for(const x of [.177,.223,.269,.315,.361]) {
    wall.fixture(w*x-.215,w*x+.215,upper+1.716,upper+1.985,-11.959,-11.855,dark)
    wall.surface(w*x-.193,w*x+.193,upper+1.736,upper+1.964,white,-11.846,indoor)
  }
}


export function seaRearOfficetel(wall:Wall,floors:number,worldOffice:boolean) {
  const {width:w,height:h,normal}=wall
  const shell=new Color(worldOffice?'#adaba1':'#b3afa9')
  const ledge=new Color(worldOffice?'#85857b':'#99958e')
  const pane=new Color(worldOffice?'#68817c':'#637d7c')
  const ac=new Color('#adaaa0')
  const front=normal[2]>.8
  const recessed=front && !worldOffice && w>20
  wall.surface(0,w,recessed?2.48:0,h,shell,0,21,.68)
  const low=worldOffice?2.9:2.64
  const ledges=(h-low-.46)/(floors-1)
  const columns=Math.max(2,Math.round(w/(worldOffice?3.25:3.69)))
  const spacing=w/columns
  for(let storey=1;storey<floors;storey++) {
    const y=low+ledges*(storey-1)
    wall.panel(.04,w-.04,y,y+.12,ledge,.088,21)
    for(let col=0;col<columns;col++) {
      const center=(col+.5)*spacing
      const inset=front && storey===floors-1 ? .28 : 0
      const half=Math.min(1.12,spacing*.31)-inset
      wall.glass(center-half,center+half,y+.92,y+2.03,pane,2,.041,.68)
      wall.panel(center-half-.034,center+half+.034,y+.862,y+.927,pale,.091,21)
      if (!front || (storey===floors-1 && col===0)) continue
      const x=center+half-.06
      wall.fixture(x-.339,x+.319,y+.427,y+.768,.111,.426,ac,20)
      wall.disc(x-.068,y+.592,.433,.103,gray)
      for(const v of [.51,.588,.666]) wall.surface(x+.059,x+.251,y+v,y+v+.016,ledge,.434,6)
      wall.fixture(x-.352,x+.343,y+.392,y+.45,.045,.466,ledge)
    }
  }
  if(recessed) {
    const slab=new Color('#79766f')
    const lining=new Color('#4e4d48')
    let pier=0
    for (const {left,right,floor,height,depth} of duesungParking) {
      const l=w*left,r=w*right
      wall.surface(pier,l,0,height,shell,0,21,.68)
      wall.entrance(l,r,floor,height,depth,lining,slab)
      wall.surface(l,r,0,floor,slab,0,21,.68)
      pier=r
    }
    wall.surface(pier,w,0,2.48,shell,0,21,.68)
  } else if(front) {
    for(let bay=0;bay<columns;bay++) {
      const l=bay*spacing+.09,r=(bay+1)*spacing-.11
      wall.surface(l,r,.25,2.49,ledge,.013,21)
      if ((bay+1)%3!==0) {
        wall.glass(l+.13,r-.14,.68,2.23,pane,2,.031,.71)
        wall.surface(l+.10,r-.10,.25,.66,gray,.049,21)
      }
    }
  }
  wall.panel(0,w,h-.29,h-.025,ledge,.082,21)
}
