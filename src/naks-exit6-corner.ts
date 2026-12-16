import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { siloEntrance,siloLowerRoom } from './naks-silo'
import { siloEntry } from './naks-shop-layout'
import { ttaranInterior } from './naks-ttaran'
import { dongdongDining, exitSixCornerRoofRise } from './naks-shop-layout'

const brick=new Color('#bd742e'), copper=new Color('#a85e25'), darkBrick=new Color('#9b5b31')
const coal=new Color('#2f3131'), frame=new Color('#333539'), black=new Color('#202322')
const stone=new Color('#65615a'), aluminum=new Color('#adb0ab'), white=new Color('#dedfda')
const plaster=new Color('#d1cbc1'), darkPlaster=new Color('#666963'), darkGlass=new Color('#476070')
const wood=new Color('#8c664c'), lighterWood=new Color('#a78163'), paleWood=new Color('#c2a686')
const cream=new Color('#e6d9c4'), roof=new Color('#746863'), lamp=new Color('#eeebdd')
const jade=new Color('#737e67'), down:Normal=[0,-1,0]

const windowRuns=[[.052,.107],[.146,.200],[.244,.320],[.374,.452],[.505,.581],[.631,.710],[.762,.843],[.890,.969]] as const

function facingBrick(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,brick,0,23,1.32)
}

function masonryWindow(wall:Wall,left:number,right:number,y:number,high:number,blind:boolean) {
  wall.fixture(left-.041,right+.040,y-.031,high+.040,-.042,.045,frame)
  wall.glass(left,right,y,high,darkGlass,1,.058,.73)
  const split=y+(high-y)*.27
  wall.panel(left,right,split-.017,split+.017,black,.081)
  wall.panel((left+right)*.5-.017,(left+right)*.5+.017,y,split,black,.082)
  if (blind) wall.panel(left+.023,right-.022,split+.044,high-.025,darkPlaster,.071)
  wall.fixture(left-.045,right+.046,y-.073,y-.027,-.061,.092,coal)
}

function streetUpper(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {width:w,height:h}=wall
  facingBrick(wall,0,w,6.07,h)
  for(const [floor,bottom] of [6.42,9.09].entries()){
    for(const [i,[a,b]] of windowRuns.entries()){
      const l=w*a,r=w*b,top=bottom+(i<2?.99:1.10)
      masonryWindow(wall,l,r,bottom,top,(floor+i)%5!==1)
      if (floor===0 && i>1 && i<7) {
        wall.fixture(r-.296,r-.091,bottom+.013,bottom+.128,.066,.112,white)
      }
    }
  }
  wall.panel(0,w,h-.056,h+.034,copper,.061)
  const rooftopWidth=w*.235
  wall.fixture(.27,rooftopWidth,h-.052,h+exitSixCornerRoofRise-.07,-1.73,.046,brick,23,1.32)
  wall.fixture(.22,rooftopWidth+.065,h+exitSixCornerRoofRise-.108,h+exitSixCornerRoofRise,-1.79,.111,roof)
  wall.surface(rooftopWidth-.006,rooftopWidth+.012,h+.104,h+exitSixCornerRoofRise-.14,black,.052,6)

  facingBrick(wall,0,w*.222,3.00,6.07)
  masonryWindow(wall,w*.038,w*.115,3.58,4.57,false)
  masonryWindow(wall,w*.143,w*.205,3.58,4.57,true)
  wall.fixture(w*.020,w*.223,4.86,5.68,.015,.164,new Color('#dcb44e'))
  wall.naksSign('naksSixRealty',offset,w*.118,5.27,.187)

  const l=w*.229,r=w*.995,sill=3.63,head=5.20
  wall.fixture(l,r,3.14,sill+.031,-.015,.138,white,21,.24)
  wall.fixture(l,r,head-.061,6.08,-.012,.168,white,21,.24)
  wall.naksSign('naksTtaran',offset,w*.618,5.65,.191)
  const bays=[.233,.355,.495,.635,.796,.996]
  for (const [i,u] of bays.slice(0,-1).entries()){
    const a=w*u,b=w*bays[i+1]
    wall.fixture(a-.021,a+.029,sill,head,.015,.135,white)
    wall.translucentPane(glazing,a+.034,b-.033,sill+.028,head-.039,darkGlass,.068)
  }
  wall.fixture(r-.07,r+.04,sill,head,-.032,.137,white)
  ttaranInterior(wall,glazing,l,r)
}

function table(wall:Wall,area:typeof dongdongDining.tables[number],y:number) {
  const l=wall.width*area.left,r=wall.width*area.right
  const long=(area.near+area.far)*.5
  wall.fixture(l,r,y+.68,y+.727,-area.far,-area.near,lighterWood,21,.2)
  for(const u of [l+.13,r-.13]){
    wall.fixture(u-.027,u+.027,y,y+.687,-area.far+.096,-area.far+.153,coal)
    wall.fixture(u-.027,u+.027,y,y+.687,-area.near-.153,-area.near-.096,coal)
  }
  for(const d of [-area.near+.183,-area.far-.181]){
    const x=(l+r)*.5
    wall.round(x,d,y,y+.404,.126,.147,coal)
    wall.fixture(x-.19,x+.19,y+.402,y+.463,d-.208,d+.208,wood)
    const bar=d+(d<-long?-.16:.16)
    wall.fixture(x-.184,x+.181,y+.46,y+.75,bar-.038,bar+.038,wood)
  }
  wall.fixture(r-.21,r-.076,y+.726,y+.818,-long-.078,-long+.076,black,6)
}

function dining(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor,soffit,depth,counter,tables}=dongdongDining
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const support=new Color('#50423a'), glassTint=new Color('#678284')
  wall.deck(l,r,floor,-depth,.016,stone,8)
  wall.deck(l,r,soffit,-depth,.016,cream,6,down)
  wall.surface(l,r,floor,soffit,plaster,-depth,21,.24)
  wall.side(l,floor,soffit,-depth,0,1,plaster)
  wall.side(r,floor,soffit,-depth,0,-1,plaster)
  wall.ramp(a-.081,b+.079,-.024,.51,floor,floor-.08,aluminum)
  wall.fixture(l-.082,r+.045,soffit-.032,3.53,-.10,.233,support,21,.24)
  wall.naksSign('naksDongdong',offset,(l+r)*.5,3.18,.253)
  wall.shopAwning(l-.064,r+.052,soffit-.01,soffit-.259,1.02,support,new Color('#9c856f'))
  for(const [lo,hi] of [[l,a],[b,r]]) {
    wall.translucentPane(glazing,lo+.046,hi-.037,floor+.072,2.48,glassTint,.102)
    wall.panel(lo,hi,floor+.013,floor+.086,aluminum,.134)
    wall.panel(lo,hi,2.48,2.526,aluminum,.134)
    for(const span of [lo,(lo+hi)*.5,hi]) {
      wall.fixture(span-.018,span+.018,floor,2.51,.021,.125,frame)
    }
  }
  wall.panel(a,b,2.46,2.55,frame,.098)
  const open=wall.segment([a+.052,.069],[a+.07,-1.05])
  open.translucentPane(glazing,.051,.985,floor+.081,2.422,glassTint,.033)
  for(const u of [.035,.994])open.fixture(u-.025,u+.021,floor,2.46,.016,.055,frame)
  for(const y of [floor+.049,2.437])open.fixture(.032,1.021,y-.026,y+.026,.016,.055,frame)
  open.fixture(.938,.970,floor+.86,floor+1.15,.064,.094,aluminum)

  wall.panel(l+.082,r-.079,floor+.75,floor+.812,wood,-depth+.038)
  wall.panel(l+.082,r-.079,floor+.792,floor+1.34,paleWood,-depth+.04)
  for(const t of tables) table(wall,t,floor)
  wall.fixture(counter.left*w,counter.right*w,floor+.04,floor+.94,-counter.far,-counter.near,wood)
  wall.fixture(counter.left*w-.034,counter.right*w+.027,floor+.911,floor+.972,-counter.far,-counter.near+.078,stone,21)
  wall.naksSign('naksDongdongMenu',offset,r-1.96,2.11,-depth+.065)
  for(const x of [l+.95,l+2.41,r-2.61,r-1.1]){
    const d=-2.54
    wall.round(x,d,soffit-.471,soffit-.414,.144,.102,cream)
    wall.round(x,d,soffit-.418,soffit-.368,.138,.037,coal)
    wall.round(x,d,soffit-.375,soffit-.017,.012,.012,coal)
  }
}

export function exitSixCorner(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  if (normal[2]>.75&&w>12&&glazing) {
    streetUpper(wall,offset,glazing)
    facingBrick(wall,0,wall.width*(siloEntry.left-.012),0,3.15)
    facingBrick(wall,wall.width*(siloEntry.right+.019),wall.width*.224,0,3.15)
    facingBrick(wall,wall.width*(siloEntry.left-.012),wall.width*(siloEntry.right+.019),2.25,3.15)
    siloEntrance(wall,offset,glazing)
    siloLowerRoom(wall,offset)
    wall.panel(w*.207,w*.227,.02,3.12,stone,.128)
    wall.panel(w*.985,w,0,3.24,stone,.132)
    dining(wall,offset,glazing)
    return
  }

  facingBrick(wall,0,w,0,h)
  wall.panel(.014,w-.01,h-.059,h+.027,copper,.049)
  if (normal[0]>.78&&glazing) {
    wall.fixture(0,w*.385,3.14,6.08,-.013,.147,white,21,.24)
    wall.naksSign('naksTtaranSide',offset,w*.177,5.77,.164)
    wall.naksSign('naksTtaranEnglish',offset,w*.186,4.39,.169)
    wall.panel(w-.231,w-.041,3.19,h-.09,copper,.056,21)
    wall.fixture(.019,w*.651,2.61,3.37,.018,.207,cream,21,.24)
    wall.naksSign('naksDongdongSide',offset,w*.329,3.006,.232)
    for (const [a,b] of [[.033,.303],[.324,.60]]){
      wall.fixture(w*a,w*b,.111,2.61,.006,.114,coal)
      wall.glass(w*a+.031,w*b-.03,.238,2.53,darkGlass,1,.141,.77)
      wall.panel((a+b)*w*.5-.021,(a+b)*w*.5+.021,.23,2.54,aluminum,.176)
    }
    wall.fixture(w*.416,w*.587,.237,.98,.175,.443,aluminum,21,.44)
    for (let y=.34;y<.91;y+=.085) wall.panel(w*.43,w*.574,y,y+.018,coal,.458)
    wall.fixture(w*.665,w*.944,2.61,3.35,.017,.131,cream)
    wall.naksSign('naksSiloSide',offset,w*.804,3.01,.151)
    wall.fixture(w*.649,w*.945,.17,.29,.016,.44,stone)
    const entryLeft=w*.683, entryRight=w*.926, center=(entryLeft+entryRight)*.5
    wall.fixture(entryLeft-.046,entryRight+.046,.28,2.62,.004,.11,stone,21,.45)
    wall.glass(entryLeft+.031,entryRight-.031,.42,2.532,darkGlass,1,.126,.78)
    for(const x of [entryLeft,center,entryRight]) {
      wall.fixture(x-.018,x+.021,.29,2.58,.104,.153,frame)
    }
    for(const y of [.388,1.02,2.539]) {
      wall.fixture(entryLeft,entryRight,y-.018,y+.018,.109,.154,frame)
    }
    for(const x of [center-.061,center+.061]){
      wall.fixture(x-.011,x+.011,1.08,1.35,.153,.189,aluminum)
    }
    wall.fixture(w*.546,w*.558,.141,.271,.108,.460,aluminum)
    wall.fixture(w*.545,w*.648,.127,.153,.096,.127,aluminum)
  } else if (normal[0]<-.78) {
    for (const y of [3.74,6.67,9.36]) masonryWindow(wall,w*.44,w*.603,y,y+1.03,true)
    wall.panel(.04,w-.05,.11,.83,darkBrick,.022,23)
  } else {
    for (const y of [4.16,6.59,9.27]){
      masonryWindow(wall,w*.139,w*.264,y,y+.86,true)
      masonryWindow(wall,w*.741,w*.853,y,y+.86,false)
    }
  }
}
