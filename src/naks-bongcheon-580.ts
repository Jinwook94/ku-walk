import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { daemyeongParking, tapeoRoom as room, tapeoStairs as stair, tapeoStairTop, tapeoStepHeight, type ShopFront } from './naks-shop-layout'

const brick=new Color('#79534b')
const brickPier=new Color('#6d4c47')
const slate=new Color('#605953')
const concrete=new Color('#a19a88')
const white=new Color('#ddd9cb')
const cream=new Color('#e2cda7')
const gold=new Color('#b4793d')
const wood=new Color('#77513c')
const timber=new Color('#a17851')
const tread=new Color('#563e37')
const black=new Color('#252427')
const red=new Color('#773430')
const steel=new Color('#85857c')
const windowGlass=new Color('#46606a')
const lightGlass=new Color('#63878d')
const cyan=new Color('#83b8c5')
const orange=new Color('#dc8457')
const driveway=new Color('#817a6c')
const tactile=new Color('#c9a95c')
const blue=new Color('#43558a')
const lamp=new Color('#ffe0a2')
const shade=new Color('#3f3b37')
const terracotta=new Color('#906249')
const leaves=new Color('#5f6947')

export function bongcheon580Facade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const front=nz<-.86 && w>12.5
  const garage=nx>.86 && nz>.25 && w>9.3
  if(front){
    wall.surface(0,w,3.32,4.29,brick,0,23)
    wall.surface(0,w,5.69,h,brick,0,23)
    wall.surface(w*.744,w,4.29,5.69,brick,0,23)
  } else wall.surface(0,w,3.32,h,brick,0,23)
  wall.fixture(0,w,h-.16,h+.015,-.04,.16,concrete,21)
  if(!front && !garage) {
    wall.surface(0,w,-.42,3.32,brick,0,23)
    for(const elevation of [4.32,7.60,10.92]){
      windows(wall,w*.15,w*.87,elevation,elevation+1.32,Math.max(1,Math.floor(w/2)),false)
    }
    return
  }
  upperStories(wall,offset,front,glazing)
  if(front) {
    shops(wall,offset,glazing)
    stairs(wall,offset)
    restaurant(wall,offset)
  } else parking(wall,offset,glazing)
}

function windows(wall:Wall,left:number,right:number,low:number,high:number,count:number,tapeo:boolean,glazing?:GeometryBatch) {
  const sill=low+(high-low)*.71
  const bay=(right-left)/count
  for(let i=0;i<count;i++){
    const a=left+bay*i,b=a+bay
    const glass=i%3===1 ? lightGlass : windowGlass
    if(tapeo && glazing) wall.translucentPane(glazing,a+.025,b-.025,low+.019,high-.02,glass,.098,.59)
    else wall.surface(a+.015,b-.015,low+.021,high-.023,glass,.042,22,.68)
    if(tapeo){
      wall.surface(a+.026,b-.028,low+.034,low+.31,cream,.073,6)
      for(let pleat=a+.054;pleat<b-.045;pleat+=.081) wall.surface(pleat,pleat+.014,low+.034,low+.30,concrete,.076,6)
    }
    wall.fixture(a-.022,a+.024,low,high,.039,.147,tapeo?red:slate)
    wall.fixture(a,b,sill-.019,sill+.024,.045,.143,tapeo?red:slate)
  }
  wall.fixture(right-.02,right+.023,low,high,.035,.152,tapeo?red:slate)
  wall.fixture(left-.03,right+.03,low-.044,low+.025,.034,.169,concrete,21)
  wall.fixture(left-.03,right+.03,high-.015,high+.034,.035,.152,tapeo?red:slate)
}

function upperStories(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch) {
  const w=wall.width
  const span=front?w*.761:w
  const bays=front?[[.033,.389,3],[.537,.744,2]] as const : [[.31,.537,2],[.65,.936,3]] as const
  wall.fixture(0,span,3.36,4.29,.021,.197,white,21)
  wall.fixture(0,span,5.69,6.22,.023,.201,white,21)
  let previous=0
  for(const [left,right,count] of bays){
    wall.fixture(w*previous,w*left,4.29,5.69,.020,.193,white,21)
    windows(wall,w*left,w*right,4.29,5.69,count,true,front?glazing:undefined)
    previous=right
  }
  wall.fixture(w*previous,span,4.29,5.69,.023,.197,white,21)
  wall.naksSign(front?'naksTapeoFront':'naksTapeoMenu',offset,w*(front ? .462 : .153),5.13,.232)
  if(!front) wall.naksSign('naksTapeoCorner',offset,w*.812,5.972,.217)
  const higher=front?[[.15,.333],[.528,.742]]:[[.098,.343],[.584,.883]]
  for(const [a,b] of higher){
    windows(wall,w*a,w*b,7.02,8.31,2,false)
    windows(wall,w*(a+.018),w*(b-.013),10.06,11.37,2,false)
  }
  wall.fixture(w*.035,span-.043,8.57,9.54,.022,.19,slate,21)
  wall.naksSign(front?'naksWBar':'naksWBarSide',offset,span*.522,9.057,.202)
  if(!front) wall.naksSign('naksWBarCorner',offset,w*.75,7.72,.175)
  if(front){
    wall.fixture(w*.153,w*.615,11.56,12.22,.017,.137,white,21)
    wall.naksSign('naksBongcheonSteel',offset,w*.384,11.878,.156)
    tower(wall)
  }
}

function tower(wall:Wall) {
  const w=wall.width
  wall.fixture(w*.761,w*.962,3.03,wall.height-.11,.01,.235,slate,21)
  wall.fixture(w*.786,w*.934,3.1,wall.height-.11,.20,.423,concrete,21)
  wall.fixture(w*.809,w*.910,3.23,wall.height-.11,.395,.577,slate,21)
  for(const y of [3.98,6.98,10.03]){
    wall.fixture(w*.827,w*.881,y,y+1.93,.551,.587,black)
    for(let h=y+.2;h<y+1.9;h+=.31) wall.surface(w*.831,w*.877,h,h+.023,steel,.594,6)
  }
  wall.fixture(w*.754,w*.978,3.24,3.36,.013,.608,slate,21)
}

function shops(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{floor}=stair
  const left=w*stair.left,right=w*stair.right
  wall.surface(0,w,-.43,floor,slate,0,21)
  wall.surface(0,left,floor,3.35,brick,0,23)
  wall.surface(right,w,floor,3.35,brick,0,23)
  wall.surface(left,right,2.70,3.35,slate,0,21)
  wall.fixture(0,w*.287,2.62,3.30,.028,.245,white,21)
  for(let x=.035;x<w*.287;x+=.066) wall.surface(x,x+.012,2.65,3.28,concrete,.25,6)
  wall.naksSign('naksPhoneLoveFront',offset,w*.145,2.99,.260)
  wall.naksSign('naksDaemyeong',offset,w*.458,2.973,.220)
  wall.naksSign('naksGoldKaraoke',offset,w*.697,2.959,.232)
  wall.naksSign('naksTapeoEntrance',offset,w*.848,2.708,.250)
  for(const [first,last,film] of [[.008,.285,cyan],[.304,.613,cream],[.630,.755,red]] as const){
    const a=w*first,b=w*last
    wall.surface(a,b,floor+.055,2.61,black,.045,6)
    for(let i=0;i<4;i++){
      const l=a+(b-a)*i/4,r=l+(b-a)/4
      if(glazing) wall.translucentPane(glazing,l+.025,r-.024,floor+.37,2.54,lightGlass,.091,.39)
      wall.surface(l+.025,r-.024,floor+.063,floor+.44,film,.109,6)
      wall.fixture(l-.021,l+.018,floor,2.63,.052,.136,slate)
    }
    wall.fixture(b-.022,b+.018,floor,2.63,.046,.138,slate)
    wall.fixture(a,b,2.571,2.625,.047,.139,slate)
  }
  wall.naksSign('naksPhoneSale',offset,w*.142,.92,.16)
}

function stairs(wall:Wall,offset:number) {
  const w=wall.width,l=w*stair.left,r=w*stair.right,far=stair.landingEnd
  const openLeft=w*stair.doorLeft,openRight=w*stair.doorRight
  wall.fixture(l,openLeft,stair.floor,2.70,-.18,.075,steel)
  wall.fixture(openRight,r,stair.floor,2.70,-.19,.082,steel)
  wall.fixture(openLeft,openRight,2.559,2.65,-.09,.081,black)
  wall.side(openRight-.034,stair.floor+.044,2.54,-.70,-.014,-1,windowGlass,22,.44)
  wall.fixture(openRight-.070,openRight-.035,1.01,1.31,-.57,-.49,steel)
  wall.ramp(l,r,0,.54,stair.floor,0,concrete)
  wall.deck(l,r,stair.floor,-stair.near,.016,tread,20)
  for(let i=0;i<stair.steps;i++){
    const near=stair.near+i*stair.tread
    const height=tapeoStepHeight(near+.01)
    wall.deck(l,r,height,-near-stair.tread,-near,tread,20)
    wall.surface(l,r,height-(stair.upper-stair.floor)/stair.steps,height,wood,-near,20)
    wall.deck(l,r,height+.004,-near-.039,-near+.006,timber,20)
    const previous=tapeoStepHeight(near-.01)
    wall.side(l+.008,previous-.16,height+.61,-near-stair.tread,-near,1,gold,42)
    wall.side(r-.008,previous-.16,height+.61,-near-stair.tread,-near,-1,gold,42)
    if(i%4===1){
      wall.fixture(r-.126,r-.109,height+.21,height+.99,-near-.11,-near-.08,steel)
      wall.side(l+.017,height+1.19,height+1.47,-near-.11,-near+.085,1,wood)
      wall.side(l+.022,height+1.217,height+1.438,-near-.085,-near+.055,1,cream,6)
    }
  }
  wall.stairRail(r-.118,-stair.near-.03,-tapeoStairTop,stair.floor+.84,stair.upper+.91,steel)
  wall.side(l,stair.floor,room.ceiling,-tapeoStairTop,.011,1,cream,42)
  wall.side(r,stair.floor,room.ceiling,-far,.011,-1,cream,42)
  wall.deck(l,r,stair.upper,-far,-tapeoStairTop,timber,20)
  wall.surface(l,r,stair.upper,room.ceiling,cream,-far,42)
  wall.naksSign('naksTapeoTile',offset,(l+r)*.5,stair.upper+2.08,-far+.021)
  wall.deck(l,r,room.ceiling,-far,.01,black,42,[0,-1,0])
  for(const [y,z] of [[3.30,1.02],[4.59,3.11],[5.88,5.76]]){
    wall.fixture(l+.54,r-.42,y-.045,y,-z-.07,-z+.047,lamp,34)
  }
}

function restaurant(wall:Wall,offset:number) {
  const w=wall.width,l=room.left*w,r=room.right*w,y=stair.upper
  const split=stair.left*w
  wall.deck(l,split,y,-room.far,-room.near,timber,20)
  wall.deck(split,r,y,-room.far,-tapeoStairTop,timber,20)
  wall.deck(l,r,room.ceiling,-room.far,-room.near,black,42,[0,-1,0])
  wall.surface(l,r,y,room.ceiling,cream,-room.far,23)
  wall.side(l,y,room.ceiling,-room.far,-room.near,1,cream,23)
  wall.side(r,y,room.ceiling,-room.far,-room.near,-1,cream,23)
  wall.side(split,y,room.ceiling,-tapeoStairTop,-room.near,-1,cream,42)
  wall.surface(l,split,y,4.28,cream,-.197,42)
  wall.surface(l,split,5.69,room.ceiling,cream,-.197,42)
  wall.surface(w*.389,w*.537,4.29,5.69,cream,-.197,42)
  wall.surface(w*.744,split,4.29,5.69,cream,-.197,42)
  const bar=room.bar
  const a=w*bar.left,b=w*bar.right
  wall.fixture(a,b,y,y+1.04,-bar.far,-bar.near,white,23)
  wall.fixture(a-.05,b+.06,y+1.04,y+1.11,-bar.far-.07,-bar.near+.05,wood,20)
  wall.fixture(a-.067,b+.111,room.ceiling-.61,room.ceiling-.37,-bar.far,-bar.near,gold)
  wall.naksSign('naksTapeoBar',offset,(a+b)*.5,room.ceiling-.47,-bar.near+.011)
  for(const table of room.tables){
    const left=w*table.left+.22,right=w*table.right-.22
    const near=table.near+.22,far=table.far-.21
    const middle=(left+right)*.5
    wall.fixture(left,right,y+.727,y+.774,-far,-near,timber,20)
    for(const x of [left+.071,right-.071]){
      wall.fixture(x-.028,x+.028,y,y+.734,-far+.025,-far+.087,wood)
      wall.fixture(x-.028,x+.028,y,y+.734,-near-.090,-near-.025,wood)
    }
    for(const z of [near-.08,far+.10]){
      wall.fixture(middle-.23,middle+.23,y+.42,y+.48,-z-.18,-z+.18,gold,20)
      wall.fixture(middle-.22,middle+.22,y+.44,y+.86,-z-.21,-z-.184,wood)
      for(const x of [middle-.18,middle+.18]) wall.fixture(x-.027,x+.027,y,y+.45,-z-.14,-z+.14,wood)
    }
    for(const x of [left+.15,right-.15]){
      wall.round(x,-(near+far)*.5,y+.774,y+.789,.081,.121,blue)
      wall.round(x,-(near+far)*.5,y+.789,y+.797,.085,.088,white)
    }
    wall.fixture(middle-.009,middle+.009,room.ceiling-.34,room.ceiling,-near-.035,-near-.015,black)
    wall.round(middle,-near-.025,room.ceiling-.49,room.ceiling-.33,.068,.086,lamp,lamp,34)
  }
  for(const [u,depth] of [[l+.32,1.12],[r-.32,5.8]]){
    wall.round(u,-depth,y,y+.39,.139,.194,terracotta)
    wall.fixture(u-.014,u+.017,y+.35,y+.95,-depth-.012,-depth+.013,wood)
    wall.leaves(u,-depth,y+.71,.66,.27)
    wall.leaves(u-.04,-depth,y+.55,.47,.22)
  }
  for(const depth of [2.03,5.57]){
    wall.fixture(l+.39,r-.35,room.ceiling-.216,room.ceiling-.204,-depth-.008,-depth+.008,black)
    for(let u=l+.44;u<r-.33;u+=.35){
      wall.round(u,-depth,room.ceiling-.254,room.ceiling-.221,.021,.019,lamp,lamp,34)
    }
  }
  for(const [a,b] of [[l+.53,l+1.29],[l+1.51,l+2.72],[r-1.95,r-.71]]){
    wall.fixture(a,b,y+1.45,y+2.36,-room.far,-room.far+.043,timber)
    wall.surface(a+.04,b-.04,y+1.49,y+2.32,blue,-room.far+.049,6)
    for(let x=a+.14;x<b-.07;x+=.17) for(let dy=1.60;dy<2.31;dy+=.17){
      wall.surface(x-.029,x+.029,y+dy-.04,y+dy+.04,cream,-room.far+.053,6)
    }
  }
}

function parking(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{bays,depth,floor}=daemyeongParking
  wall.surface(0,w,-.41,floor,slate,0,21)
  const [first,second]=bays
  for(const [l,r] of [[0,first.left],[first.right,second.left],[second.right,1]]){
    wall.surface(w*l,w*r,floor,3.33,brick,0,23)
  }
  wall.fixture(w*first.left,w*second.right,2.72,3.29,.022,.225,orange)
  wall.naksSign('naksDaemyeongParking',offset,w*.337,3.01,.236)
  const pier=(first.right+second.left)*w*.5
  wall.naksSign('naksDaemyeongWarning',offset,pier,1.22,.045)
  for(const bay of bays){
    const l=w*bay.left,r=w*bay.right
    wall.deck(l,r,floor,-depth,.068,driveway,20)
    wall.ramp(l,r,.068,.97,floor,.62,concrete)
    wall.deck(l,r,bay.height,-depth,.024,shade,42,[0,-1,0])
    wall.surface(l,r,floor,bay.height,shade,-depth,21)
    wall.side(l,floor,bay.height,-depth,.024,1,brickPier,23)
    wall.side(r,floor,bay.height,-depth,.024,-1,brickPier,23)
    wall.fixture(l,r,bay.height-.088,2.73,-.13,.085,steel)
    for(let y=bay.height;y<2.71;y+=.068) wall.surface(l,r,y,y+.018,shade,.089,6)
    for(const x of [l,r]) wall.fixture(x-.027,x+.031,floor,bay.height,-.107,.070,steel)
    wall.fixture(l+.4,r-.40,bay.height-.053,bay.height-.015,-2.47,-2.40,cream,34)
  }
  wall.fixture(w*.684,w,2.59,3.33,.019,.223,white,21)
  for(let x=w*.686;x<w;x+=.065) wall.surface(x,x+.011,2.62,3.30,concrete,.228,6)
  wall.fixture(w*.688,w,3.265,3.335,.035,.242,blue)
  wall.naksSign('naksPhoneLove',offset,w*.844,2.971,.239)
  wall.fixture(w*.726,w*.963,.36,2.58,.022,.098,slate)
  if(glazing) wall.translucentPane(glazing,w*.738,w*.952,.51,2.532,lightGlass,.117,.6)
  wall.surface(w*.738,w*.951,.50,1.04,cyan,.126,6)
}

type GroundPoint=[number,number]
export function bongcheon580Paving(front:ShopFront,pave:(polygon:GroundPoint[],lift:number,color:Color,kind:number)=>void) {
  const [x,z]=daemyeongParking.start,[endX,endZ]=daemyeongParking.end
  const width=Math.hypot(endX-x,endZ-z)
  const ax=(endX-x)/width,az=(endZ-z)/width
  const at=(u:number,d:number):GroundPoint=>[x+ax*u-az*d,z+az*u+ax*d]
  const strip=(from:number,to:number,near:number,far:number,lift:number,color:Color,kind:number)=>
    pave([at(from,near),at(to,near),at(to,far),at(from,far)],lift,color,kind)
  strip(.06,width-.19,.055,1.74,.061,concrete,8)
  strip(.07,width-.30,1.32,1.59,.077,tactile,39)
  strip(.13,width-.31,1.69,1.84,.081,slate,21)
  const frontage=(u:number,d:number):GroundPoint=>[front.x+front.ax*u+front.az*d,front.z+front.az*u-front.ax*d]
  const {width:span}=front
  pave([frontage(.20,.04),frontage(span-.12,.04),frontage(span-.12,1.62),frontage(.26,1.56)],.067,concrete,8)
}
