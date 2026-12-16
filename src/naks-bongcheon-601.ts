import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { gukminUdon as shop, type ShopFront } from './naks-shop-layout'

const cladding = new Color('#b9b4ab')
const marbleBand = new Color('#8b7f74')
const grout = new Color('#9d978f')
const darkFrame = new Color('#363936')
const frame = new Color('#c7c7bd')
const stairGlass = new Color('#43847a')
const stairRail = new Color('#90b7af')
const homeGlass = new Color('#6b8b8c')
const clearGlass = new Color('#727e79')
const shopWhite = new Color('#ece8dd')
const warmWhite = new Color('#e9e2d7')
const rose = new Color('#c8657d')
const pinkEdge = new Color('#ae4e68')
const canopyWhite = new Color('#e8d4d3')
const darkStone = new Color('#53413a')
const oak = new Color('#b79265')
const chair = new Color('#252622')
const stainless = new Color('#989f9a')
const asphalt = new Color('#565652')
const laneWhite = new Color('#e3dccc')
const sidewalk = new Color('#b5aca0')
const stageLight = new Color('#fff1c3')
const television = new Color('#354b73')
const newsHeadline = new Color('#9db4dc')

export function gukminRoundedStair(
  batch:GeometryBatch,[from,to]:[Vertex,Vertex],normal:Normal,top:number,offset:number,glazing?:GeometryBatch,
) {
  const [x,base,z]=from
  const aw=Math.hypot(to[0]-x,to[2]-z)
  const ax=(to[0]-x)/aw,az=(to[2]-z)/aw
  const broadWall=new Wall(batch,from,to,normal,top-base)
  const [nx,,nz]=normal
  const sections=14, radius=aw*.5
  const curve=(i:number):Vertex=>{
    const angle=Math.PI*i/sections
    const u=radius*(1-Math.cos(angle)), bow=radius*.64*Math.sin(angle)
    return [x+ax*u+nx*bow,base,z+az*u+nz*bow]
  }
  broadWall.surface(0,aw,3.30,broadWall.height,cladding,-.026,21)
  broadWall.surface(0,.31,-.38,3.35,cladding,0,21)
  broadWall.surface(aw-.25,aw,-.38,3.35,cladding,0,21)
  broadWall.surface(.31,aw-.25,-.31,.18,darkStone,.013,21)
  broadWall.surface(.31,aw-.25,2.91,3.31,cladding,.01,21)
  facadeGlass(broadWall,.31,aw-.25,.18,2.91,glazing)
  broadWall.naksSign('naksGukminHours',offset,.29,1.32,.131)

  const h=broadWall.height
  for(let i=0;i<sections;i++){
    const a=curve(i),b=curve(i+1)
    const dx=b[0]-a[0],dz=b[2]-a[2], length=Math.hypot(dx,dz)
    const localNormal:Normal=[-dz/length,0,dx/length]
    const pane = new Wall(batch,a,b,localNormal,h)
    pane.surface(0,pane.width,3.04,h-.22,stairGlass,.02,22,.83)
    pane.surface(0,pane.width,2.89,3.31,cladding,.038,21)
    pane.surface(0,pane.width,h-.35,h-.07,cladding,.05,21)
    for(const y of [3.25,4.62,6.10,7.51,8.96,10.43,11.87,13.32,h-.21]){
      pane.surface(0,pane.width,y-.023,y+.028,grout,.037,6)
    }
    for(const y of [3.57,6.43,9.27,12.12]){
      pane.surface(0,pane.width,y-.028,y+.019,stairRail,.034,6)
      pane.surface(pane.width*.45,pane.width*.54,y-.51,y+.02,stairRail,.035,6)
    }
    if(i%2===0) pane.surface(0,.025,3.34,h-.35,grout,.041,6)
  }
}

export function gukminUdonFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const street = nz>.84 && w>4.15 && w<5.2
  const side = Math.abs(nx)>.85 && w>6
  wall.surface(0,w,street?3.36:-.45,h,cladding,0,21)
  for(let y=3.58;y<h-.12;y+=.64) wall.surface(0,w,y-.008,y+.007,grout,.012,6)
  for(let x=.43;x<w-.1;x+=1.26) wall.surface(x-.008,x+.008,3.53,h-.13,grout,.014,6)
  const panels=street?[[.225,.666]]:side?[[.154,.354],[.505,.695],[.822,.928]]:[ [.19,.42],[.62,.84] ]
  if(w>2.1){
    for(const [floor,y] of [4.47,7.18,9.77,12.30].entries()){
      const top=Math.min(h-.21,y+1.05)
      for(const [a,b] of panels) {
        windowSash(wall,a*w,b*w,y,top,floor)
      }
      wall.surface(0,w,y+1.11,y+1.29,marbleBand,.02,21,.68)
    }
  }
  wall.fixture(0,w,h-.23,h+.034,-.03,.10,marbleBand,21)
  if(street){
    shopface(wall,offset,glazing)
    kitchenAndTables(wall,offset)
  }else if(side){
    wall.surface(0,w,-.39,.88,darkFrame,.012,21)
    for(const u of [w*.20,w*.65,w*.87]){
      wall.fixture(u-.31,u+.31,2.17,2.61,.04,.33,frame)
      wall.surface(u-.249,u+.245,2.224,2.553,marbleBand,.339,6)
      for(let x=u-.234;x<u+.25;x+=.042) wall.surface(x,x+.012,2.25,2.51,frame,.342,6)
    }
  }
}

function windowSash(wall:Wall,a:number,b:number,low:number,high:number,floor:number) {
  wall.surface(a,b,low,high,frame,.028,6)
  wall.surface(a+.052,(a+b)*.5-.024,low+.048,high-.052,floor%3===1?darkFrame:homeGlass,.035,22,.74)
  wall.surface((a+b)*.5+.024,b-.047,low+.048,high-.052,homeGlass,.035,22,.80)
  wall.fixture(a-.04,b+.03,low-.049,low+.013,.01,.095,marbleBand,21)
}

function facadeGlass(wall:Wall,left:number,right:number,floor:number,head:number,glazing?:GeometryBatch) {
  if(glazing) wall.translucentPane(glazing,left+.028,right-.032,floor+.035,head-.03,clearGlass,.073,.26)
  else wall.surface(left+.028,right-.032,floor+.035,head-.03,clearGlass,.073,22,.66)
  for(const u of [left,(left+right)*.5,right]) wall.fixture(u-.023,u+.022,floor,head,.013,.11,darkFrame)
  wall.fixture(left,right,head-.057,head,.018,.102,darkFrame)
}

function shopface(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w}=wall
  const {left,right,doorLeft,doorRight,floor,landing}=shop
  const a=w*left,b=w*right,l=w*doorLeft,r=w*doorRight
  wall.surface(0,w,-.42,floor,darkStone,0,21)
  wall.surface(0,a,floor,3.34,cladding,0,21)
  wall.surface(b,w,floor,3.34,cladding,0,21)
  wall.surface(a,b,2.73,3.61,cladding,0,21)
  wall.fixture(.03,w-.03,3.23,4.12,.015,.213,shopWhite,21)
  wall.naksSign('naksGukminUdon',offset,w*.501,3.67,.221)
  wall.shopAwning(.01,w-.025,3.218,2.933,.91,rose,pinkEdge)
  wall.fixture(.016,w-.035,3.14,3.19,.68,.91,canopyWhite)
  facadeGlass(wall,r,b,floor,2.74,glazing)
  wall.fixture(l-.029,l+.027,floor,2.74,.016,.105,darkFrame)
  wall.fixture(l,r,2.696,2.77,.019,.124,darkFrame)
  wall.side(r-.047,floor+.047,2.681,-.65,.02,-1,clearGlass,22,.55)
  wall.fixture(r-.069,r-.028,floor+.90,floor+1.31,-.60,-.54,stainless)
  wall.naksSign('naksGukminOpen',offset,w*.434,2.32,.119)

  wall.deck(a,b,floor,-.012,landing.depth,darkStone,20)
  for(let step=1;step<=landing.steps;step++){
    const back=landing.depth+(step-1)*landing.tread
    const y=floor-step*landing.riser
    wall.deck(l-.05,r+.05,y,back,back+landing.tread,darkStone,20)
    wall.fixture(l-.05,r+.05,y-.085,y,back+landing.tread-.033,back+landing.tread,cladding,21)
  }
  const menuLeft=w*.390,menuRight=w*.972
  wall.fixture(menuLeft,menuRight,-.105,.39,.399,.818,darkStone,20)
  wall.fixture(menuLeft,menuRight,.39,1.42,.772,.819,shopWhite)
  wall.naksSign('naksGukminBoard',offset,(menuLeft+menuRight)*.5,.903,.828)
  wall.fixture(menuRight-.019,menuRight+.012,.39,1.42,.143,.813,shopWhite)
  wall.sideSign('naksGukminSideMenu',offset,menuRight+.015,.474,.870,1)
}

function kitchenAndTables(wall:Wall,offset:number) {
  const w=wall.width,l=w*shop.left,r=w*shop.right
  const {floor,soffit,depth,tables,kitchen,kiosk,selfBar}=shop
  wall.deck(l,r,floor,-depth,.003,asphalt,20)
  wall.deck(l,r,soffit,-depth,.013,shopWhite,42,[0,-1,0])
  wall.surface(l,r,floor,soffit,warmWhite,-depth,42)
  for(const [u,facing] of [[l,1],[r,-1]] as const){
    wall.side(u,floor,soffit,-depth,.014,facing,warmWhite,42)
    wall.side(u+facing*.011,floor+.13,floor+.95,-depth,.014,facing,shopWhite,21)
    for(let y=floor+.20;y<floor+.97;y+=.14){
      wall.fixture(u-.007,u+.014,y,y+.012,-depth,.011,grout,6)
    }
  }
  wall.sideSign('naksGukminInteriorBoard',offset,l+.024,-4.97,floor+1.73,1)
  wall.sideSign('naksGukminSelf',offset,l+.024,-6.72,floor+1.72,1)
  wall.fixture(l+.017,l+.076,floor+1.59,floor+2.19,-7.90,-7.09,chair)
  wall.side(l+.079,floor+1.635,floor+2.138,-7.86,-7.136,1,television,6)
  wall.side(l+.081,floor+1.66,floor+1.724,-7.837,-7.16,1,newsHeadline,34)


  for(const box of tables){
    const a=w*box.left,b=w*box.right, middle=(a+b)*.5
    const d=-(box.near+box.far)*.5
    wall.fixture(a+.052,b-.052,floor+.69,floor+.75,d-.405,d+.405,oak,20)
    for(const x of [a+.134,b-.134]) wall.fixture(x-.021,x+.021,floor,floor+.695,d-.268,d+.267,chair)
    for(const z of [d-.53,d+.53]) {
      wall.round(middle,z,floor,floor+.46,.224,.213,chair,chair,20)
      wall.fixture(middle-.196,middle+.196,floor+.46,floor+.707,z+.129,z+.173,chair,20)
    }
    wall.round(b-.16,d+.10,floor+.75,floor+.90,.053,.05,stainless)
    wall.fixture(b-.30,b-.15,floor+.75,floor+.837,d-.17,d-.05,shopWhite,20)
  }

  wall.fixture(w*selfBar.left,w*selfBar.right,floor,floor+.94,-selfBar.far,-selfBar.near,stainless,42)
  wall.fixture(w*selfBar.left,w*selfBar.right,floor+.94,floor+.982,-selfBar.far,-selfBar.near,shopWhite,42)
  for(const z of [selfBar.near+.238,selfBar.near+.59,selfBar.far-.14]){
    wall.round(w*(selfBar.left+selfBar.right)*.5,-z,floor+.98,floor+1.284,.115,.112,stainless)
  }
  wall.fixture(w*kiosk.left,w*kiosk.right,floor,floor+1.71,-kiosk.far,-kiosk.near,chair,42)
  wall.surface(w*kiosk.left+.032,w*kiosk.right-.032,floor+1.11,floor+1.62,homeGlass,-kiosk.near+.012,22,.82)
  wall.fixture(w*kitchen.left,w*kitchen.right,floor,floor+1.03,-kitchen.far,-kitchen.near,stainless,42)
  wall.fixture(w*kitchen.left,w*kitchen.right,floor+1.91,floor+2.22,-kitchen.far,-kitchen.near,stainless,42)
  wall.naksSign('naksGukminKitchen',offset,w*(kitchen.left+kitchen.right)*.5,floor+2.014,-kitchen.near+.011)
  for(const z of [1.38,3.03,4.9,6.71,8.26]){
    wall.fixture(w*.486,w*.51,soffit-.11,soffit,-z-.023,-z+.021,darkFrame)
    wall.round(w*.498,-z,soffit-.167,soffit-.087,.070,.070,stageLight,stageLight,34)
  }
}

export function gukminUdonForecourt(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const point=(u:number,d:number):[number,number]=>[x+ax*u-az*d,z+az*u+ax*d]
  const strip=(left:number,right:number,near:number,far:number,lift:number,color:Color,kind:number)=>{
    pave([point(left,near),point(right,near),point(right,far),point(left,far)],lift,color,kind)
  }
  strip(-3.26,width+3.27,.70,3.25,.063,sidewalk,21)
  strip(width+.13,width+2.92,-8.13,.71,.074,asphalt,7)
  strip(width+.10,width+3.07,-9.39,-8.13,.074,asphalt,7)
  strip(width+2.91,width+3.13,-8.12,.71,.082,sidewalk,21)

  for(const x of [width+.28,width+2.68]) strip(x,x+.09,-8.03,.53,.099,laneWhite,6)
  strip(width+.29,width+2.77,.53,.62,.099,laneWhite,6)
}
