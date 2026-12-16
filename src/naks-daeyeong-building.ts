import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { banaCafe as cafe } from './naks-shop-layout'

const color=(value:string)=>new Color(value)
const limestone=color('#aaa092'), bevel=color('#766e62'), joint=color('#5f594f'), gray=color('#898278')
const granite=color('#bbb6aa'), black=color('#3b3730'), white=color('#e5dfd4'), oak=color('#967044')
const teal=color('#4b7b7d'), warmGlass=color('#a8a498'), light=color('#ffe3b1'), brass=color('#a79264')
const pink=color('#c03973'), pinkBright=color('#df609a'), tile=color('#c5b6a1')
const lounge=color('#d1c0a8'), leather=color('#65554b'), cane=color('#8f724f')
const down:Normal=[0,-1,0]
const inside=42

export function daeyeongBuilding(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.78 && w>7
  wall.surface(0,w,front?3.91:0,h,limestone,0,21,.66)
  if(!front) {
    const bays=Math.max(2,Math.floor(w/3.4))
    for(let row=0;row<4;row++) {
      const y=4.33+row*3.05
      for(let i=0;i<bays;i++) {
        const u=w*(i+.5)/bays,half=w/bays*.35
        wall.glass(u-half,u+half,y,y+1.48,teal,1,.046,.58)
      }
    }
    return
  }
  for(let row=0;row<4;row++) {
    const y=4.14+row*3.04
    for(const [l,r] of [[.034,.386],[.401,.708],[.721,.968]]) {
      wall.panel(w*l-.038,w*r+.034,y-.065,y+1.677,black,.068)
      wall.glass(w*l,w*r,y+.005,y+1.611,teal,1,.082,.69)
      wall.surface(w*l,w*r,y+.34,y+.388,black,.107,6)
      wall.surface(w*l-.038,w*r+.034,y-.065,y-.015,granite,.118,6)
    }
  }
  wall.naksSign('naksDaeyeongInternal',offset,w*.515,6.24,.163)
  wall.naksSign('naksDaeyeongClinicWindow',offset,w*.376,4.99,.105)
  wall.naksSign('naksDaeyeongSkin',offset,w*.244,9.27,.138)
  wall.naksSign('naksHerbal1942',offset,w*.703,9.27,.138)
  wall.naksSign('naksDaeyeongDental',offset,w*.433,12.30,.133)
  wall.naksSign('naksDaeyeongMind',offset,w*.351,15.41,.132)
  const clock=w*.676
  wall.panel(clock-.24,clock+.24,12.14,12.63,gray,.147)
  wall.naksSign('naksDaeyeongClock',offset,clock,12.38,.154)

  const l=w*cafe.left,r=w*cafe.right
  const common=cafe.commonDoor
  wall.surface(0,l,0,3.94,limestone,0,21,.66)
  wall.surface(r,w*common.left,0,3.94,limestone,0,21,.66)
  wall.surface(w*common.right,w,0,3.94,limestone,0,21,.66)
  wall.surface(w*common.left,w*common.right,2.42,3.94,limestone,0,21,.66)
  wall.shopfront(.14,l-.07,.16,2.58,w*.177,1.34,gray,warmGlass,.103)
  wall.panel(.11,l-.05,2.57,3.93,white,.184)
  wall.naksSign('naksDaeyeongTelecom',offset,w*.176,3.24,.196)
  arcade(wall,offset)
  if(glazing) banaFront(wall,glazing,offset)
}

function arcade(wall:Wall,offset:number) {
  const w=wall.width,{left,right,floor,depth}=cafe.commonDoor
  const l=w*left,r=w*right,center=(l+r)*.5
  const width=(r-l)*.5
  wall.entrance(l,r,floor,2.42,depth,black,granite)
  wall.shopfront(l+.089,r-.084,floor,2.38,center,1.50,gray,warmGlass,-depth+.019)
  const rim=(angle:number,spread:number)=>[center+Math.cos(angle)*spread,2.49+Math.sin(angle)*spread*.77] as [number,number]
  for(let i=0;i<18;i++) {
    const a=i*Math.PI/18,b=(i+1)*Math.PI/18
    wall.face([[center,2.485],rim(a,width-.067),rim(b,width-.067),[center,2.495]],.048,limestone,21)
    for(const [inner,outer,d,tint] of [[width-.07,width+.02,.137,bevel],
         [width+.020,width+.089,.165,gray],[width+.089,width+.176,.148,limestone]] as const) {
      wall.face([rim(a,inner),rim(a,outer),rim(b,outer),rim(b,inner)],d,tint,21)
    }
  }
  wall.panel(l-.16,r+.16,2.411,2.486,limestone,.155,21)
  wall.face([[center-.16,2.94],[center,2.78],[center+.16,2.94],[center,3.10]],.157,black)
  wall.naksSign('naksDaeyeongAddress',offset,l-.13,2.14,.166)
  for(let i=0;i<3;i++) wall.fixture(l,r,i*.10,(i+1)*.10,.022,.65-i*.185,granite)
}

function banaFront(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {floor,soffit,doorLeft,doorRight,landing}=cafe
  const l=w*cafe.left,r=w*cafe.right,a=w*doorLeft,b=w*doorRight
  const order=l+.78,pickupEnd=a-.065,ceiling=2.54
  wall.surface(l,r,soffit,3.96,limestone,.024,21)
  wall.panel(l,r,2.92,3.96,joint,.173)
  wall.surface(l+.031,r-.031,2.961,3.92,granite,.180,21)
  const panelWidth=(r-l)/5
  for(let i=0;i<5;i++) {
    const from=l+i*panelWidth,to=from+panelWidth
    for(let j=-8;j<=8;j++) {
      const y=3.412+j*.114,lo=Math.max(2.958,y-.43),hi=Math.min(3.916,y+.43)
      if(hi<=lo) continue
      const u=(height:number)=>from+.033+(panelWidth-.066)*(i%2===0 ? (height-y+.43)/.86 : (y-height+.43)/.86)
      wall.face([[u(lo)-.018,lo],[u(lo)+.012,lo],[u(hi)+.012,hi],[u(hi)-.018,hi]],.189,bevel)
    }
    wall.surface(from-.018,from+.021,2.96,3.92,gray,.199,6)
  }
  wall.naksSign('naksBana1942',offset,(l+r)*.5,3.475,.216)
  wall.surface(l,r,0,floor,gray,.012,21)
  wall.deck(l,r,floor,0,landing.depth,granite,21)
  wall.ramp(a-.15,b+.17,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,gray)
  for(let i=1;i<6;i++) {
    const t=i/6
    const z=landing.depth+landing.run*t
    const y=floor-landing.rise*t+.008
    wall.deck(a-.14,b+.16,y,z-.01,z+.01,black,6)
  }
  wall.fixture(l,order,ceiling,2.928,-.076,.087,black)
  wall.fixture(l,order,floor,1.12,-.07,.099,gray)
  wall.fixture(order,pickupEnd,floor,1.409,-.066,.121,tile,21)
  wall.fixture(order-.042,pickupEnd+.042,1.380,1.435,-.10,.302,white)
  wall.translucentPane(glazing,order+.022,pickupEnd-.019,1.444,2.803,warmGlass,.094)
  wall.fixture(order,pickupEnd,2.10,2.149,-.044,.139,gray)
  for(const u of [order,pickupEnd,a,b,r]) wall.fixture(u-.021,u+.022,floor,2.911,-.045,.127,bevel)
  wall.fixture(order,r,ceiling,ceiling+.057,-.068,.151,bevel)
  wall.translucentPane(glazing,a+.025,r-.024,ceiling+.059,2.89,warmGlass,.089)
  wall.translucentPane(glazing,b+.033,r-.024,floor+.059,ceiling,warmGlass,.095)
  wall.naksSign('naksBanaPink',offset,(b+r)*.5,1.475,.113)
  wall.naksSign('naksBanaPickup',offset,order+.45,2.21,.151)
  wall.naksSign('naksBanaOrder',offset,l+.414,2.716,.157)
  kiosk(wall,offset,l+.36,.045)
  // The arched metal leaf stays open against the vestibule jamb.
  openedLeaf(wall,a+.019,floor,ceiling-.014,.098,-.879)
  banaInterior(wall,glazing,offset)
}

function openedLeaf(wall:Wall,u:number,floor:number,top:number,near:number,far:number) {
  wall.side(u,floor+.052,top-.031,far,near,1,warmGlass,22,.37)
  for(const y of [floor+.024,top-.039]) wall.fixture(u-.025,u+.025,y,y+.035,far,near,brass)
  for(const d of [near-.012,far+.014]) wall.fixture(u-.023,u+.023,floor,top,d-.021,d+.023,brass)
  wall.fixture(u-.053,u+.041,floor+.71,floor+1.23,far+.026,far+.057,brass)
}

function kiosk(wall:Wall,offset:number,u:number,depth:number) {
  const floor=cafe.floor
  wall.fixture(u-.25,u+.25,floor,floor+.057,depth-.17,depth+.14,pink)
  for(const x of [u-.132,u+.132]) wall.fixture(x-.046,x+.046,floor,floor+.74,depth-.096,depth+.094,pinkBright,inside)
  wall.fixture(u-.211,u+.211,floor+.67,floor+1.339,depth-.10,depth+.077,pinkBright,inside)
  wall.fixture(u-.206,u+.206,floor+1.295,floor+1.902,depth-.107,depth+.086,black,inside)
  wall.naksSign('naksBanaKiosk',offset,u,floor+1.61,depth+.093)
}

function banaInterior(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {left,right,floor,soffit,depth,pickup,terminals,partition,benches,tables}=cafe
  const l=left*w,r=right*w
  wall.deck(l,r,floor,-depth,0,tile,inside)
  wall.deck(l,r,soffit,-depth,0,lounge,inside,down)
  wall.surface(l,r,floor,soffit,lounge,-depth,inside)
  wall.surface(l+.42,r-.42,1.25,2.75,oak,-depth+.010,inside)
  for(const y of [1.45,1.73,2.00,2.27,2.54]) wall.surface(l+.42,r-.42,y,y+.013,cane,-depth+.022,inside)
  for(let d=-.55;d>-depth;d-=.55) wall.deck(l,r,floor+.003,d-.006,d+.006,gray,6)
  for(let u=l+.55;u<r;u+=.55) wall.deck(u-.006,u+.006,floor+.003,-depth,0,gray,6)
  for(const [u,side] of [[l+.01,1],[r-.01,-1]]) {
    wall.side(u,floor,soffit,-depth,0,side,lounge,inside)
    wall.side(u+side*.006,floor,floor+.16,-depth,0,side,gray,inside)
    wall.side(u+side*.007,1.54,1.57,-depth,-3.42,side,gray,inside)
  }
  for(const [i,section] of partition.entries()) {
    const a=section.left*w,b=section.right*w,d=-section.near
    wall.translucentPane(glazing,a+.022,b-.023,floor+.05,soffit-.19,warmGlass,d)
    wall.fixture(a,b,2.45,2.496,d-.061,d+.039,brass)
    wall.fixture(a,b,floor,floor+.055,d-.071,d+.049,brass)
    for(const u of [a,b]) wall.fixture(u-.026,u+.026,floor,soffit,d-.056,d+.042,brass)
    if(i===0) openedLeaf(wall,b+.014,floor,2.486,d-.04,d-1.00)
  }
  for(const terminal of terminals) kiosk(wall,offset,w*(terminal.left+terminal.right)*.5,-terminal.near-.19)
  const barL=w*pickup.left,barR=w*pickup.right
  wall.fixture(barL,barR,floor,1.415,-pickup.far,-.062,gray,inside)
  wall.fixture(barL-.017,barR+.015,1.413,1.464,-pickup.far-.04,-.061,granite,inside)
  for(const d of [-.71,-1.0,-1.20]) wall.round(barR-.24,d,1.464,1.65,.039,.043,pinkBright,pink,inside)
  wall.fixture(barL+.03,barR-.012,1.463,1.793,-2.281,-1.848,black,inside)
  wall.naksSign('naksBanaMenu',offset,barL+.84,2.35,-2.44)
  for(const y of [2.18,2.56]) wall.surface(barL+.09,barR-.059,y,y+.024,brass,-2.983,inside)
  for(const d of [-.8,-2.3,-4.8,-7.2,-9.6,-11.4]) for(const u of [l+.58,r-.58]) {
    wall.round(u,d,soffit-.1,soffit-.016,.07,.059,light,brass,34)
  }
  for(const [index,bench] of benches.entries()) {
    const a=w*bench.left,b=w*bench.right,near=-bench.near,far=-bench.far
    wall.fixture(a,b,floor,floor+.413,far,near,leather,inside)
    wall.fixture(a,b,floor+.411,floor+.508,far,near,cane,inside)
    if(index===0) wall.fixture(a,a+.15,floor+.496,1.31,far,near,cane,inside)
    else wall.fixture(a,b,floor+.50,1.31,far,far+.156,cane,inside)
  }
  for(const [index,table] of tables.entries()) {
    const u=w*(table.left+table.right)*.5,d=-(table.near+table.far)*.5
    wall.round(u,d,floor,floor+.699,.102,.045,brass,black,inside)
    wall.round(u,d,floor+.697,floor+.755,.276,.276,oak,cane,inside)
    for(const v of [d-.424,d+.424]) {
      wall.round(u,v,floor+.395,floor+.459,.20,.214,leather,cane,inside)
      const rear=v<d?v-.132:v+.132
      const upholstered=index===3 || index===4
      if(upholstered) {
        const arm=rear>v ? -.17 : .17
        wall.fixture(u-.205,u+.205,floor+.403,floor+.974,rear-.042,rear+.042,leather,inside)
        for(const x of [u-.202,u+.202]) {
          wall.fixture(x-.029,x+.029,floor+.412,floor+.715,Math.min(rear,rear+arm),Math.max(rear,rear+arm),leather,inside)
        }
      }
      for(const x of [u-.13,u+.13]) {
        wall.fixture(x-.018,x+.018,floor,floor+.452,v-.027,v+.026,oak,inside)
        if(!upholstered) wall.fixture(x-.016,x+.017,floor+.421,floor+.842,rear-.019,rear+.018,cane,inside)
      }
      if(!upholstered) wall.fixture(u-.151,u+.151,floor+.741,floor+.846,rear-.020,rear+.020,cane,inside)
    }
  }
  wall.fixture((l+r)*.5-1.31,(l+r)*.5+1.31,1.781,2.40,-depth+.015,-depth+.044,bevel,inside)
  wall.naksSign('naksBanaMenu',offset,(l+r)*.5,2.09,-depth+.053)
  wall.naksSign('naksBanaCoffeeWall',offset,l+1.12,1.569,-depth+.047)
}

export const sunwooName = '선우빌딩'
export const sunwooRoofRise = 1.9

export function sunwooBuilding(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const arterial=normal[2]<-.78 && w>13
  const alley=normal[0]<-.74
  const brick=color('#c6c6bf'), glazing=color('#738d9b'), grayFrame=color('#626563')
  const red=color('#a33947'), darkRed=color('#782d3a')
  wall.surface(0,w,0,h,brick,0,23,.63)
  wall.panel(0,w,h-.115,h+.063,grayFrame,.085)
  const bays=arterial ? [.076,.212,.349,.489,.629,.769,.909] :
    alley ? [.46,.81] : [.18,.48,.78]
  const spans=arterial ? .051 : alley ? .062 : .09
  const rows=arterial ? [[4.33,5.64],[7.12,8.50],[9.92,11.24]] :
    [[4.40,5.54],[7.21,8.38],[9.91,11.20]]
  for(const [low,high] of rows) {
    for(const center of bays) {
      const l=w*(center-spans), r=w*(center+spans)
      wall.panel(l-.055,r+.055,low-.044,high+.066,grayFrame,.024)
      wall.surface(l,r,low,high,glazing,.042,22,3.87)
      const join=l+(r-l)*.77
      wall.surface(join-.020,join+.020,low,high,grayFrame,.069,6)
      wall.surface(l-.063,r+.067,low-.081,low-.029,granite,.082,6)
    }
  }
  if(arterial) sunwooRoof(wall,h)

  if(!arterial && !alley) return
  const l=arterial?w*.761:.09,r=arterial?w-.062:w*.55
  wall.panel(l,r,2.758,3.773,white,.129,21)
  for(let u=l+.035;u<r-.022;u+=.075) wall.surface(u-.011,u+.010,2.778,3.749,granite,.136,6)
  wall.shopAwning(l-.029,r+.04,2.767,2.658,.81,red,darkRed)
  if(arterial) {
    sunwooShops(wall,offset,glazing)
    wall.naksSign('naksSunwooPharmacy',offset,(l+r)*.5,3.259,.157)
    wall.naksSign('naksSunwooHerbal',offset,w*.858,6.26,.066)
    wall.naksSign('naksSunwooDental',offset,w*.556,6.26,.066)
    wall.naksSign('naksSunwooInternalMedicine',offset,w*.195,6.26,.066)
    wall.shopfront(l+.096,r-.084,.251,2.593,w*.910,1.41,red,glazing,.109)
    wall.panel(w*.823,w*.849,.08,2.741,white,.151,21)
    wall.naksSign('naksSunwooWindow',offset,w*.796,1.193,.147)
    wall.fixture(l,r,.025,.230,.04,.48,gray,20)
  } else {
    wall.naksSign('naksSunwooSide',offset,(l+r)*.5,3.27,.158)
    wall.naksSign('naksSunwooDental',offset,w*.466,6.37,.085)
    wall.naksSign('naksSunwooHerbal',offset,w*.416,9.10,.086)
    wall.panel(l+.06,r-.081,.388,2.611,white,.106,21)
    wall.shopfront(w*.18,r-.18,.39,2.59,w*.36,1.16,red,glazing,.136)
    wall.naksSign('naksSunwooWindow',offset,w*.12,1.62,.154)
    wall.fixture(l+.89,r,.03,.36,.04,1.07,gray,20)
    // The steps are at the mouth of 246-gil, with a narrow raised landing behind them.
    for(let i=0;i<3;i++) {
      wall.fixture(l-.21+i*.37,l+.18+i*.37,.03,.12*(i+1),.04,1.07,granite,20)
    }
  }
}

function sunwooRoof(wall:Wall,base:number) {
  const {width:w}=wall
  const dark=color('#414a51'), seam=color('#292e33'), cap=color('#374148')
  const cream=color('#b2aea0'), glass=color('#586974')
  const left=w*.075, end=w*.68, front=-2.05, rear=-6.6
  wall.fixture(left,end,base,base+1.67,rear,front,dark,21)
  wall.fixture(left-.16,end+.15,base+1.67,base+sunwooRoofRise,rear-.1,front+.23,cap)
  for(let x=left+.11;x<end-.03;x+=.24) {
    wall.surface(x,x+.023,base+.08,base+1.64,cap,front+.012,6)
  }
  const gableLeft=w*.57, gableRight=w*.82
  const gableFront=-1.47, gableRear=-5.33
  wall.fixture(gableLeft,gableRight,base,base+1.25,gableRear,gableFront,cream,21)
  wall.gableRoof(gableLeft,gableRight,gableRear,gableFront,base+1.25,base+1.83,cap)
  wall.face([[gableLeft,base+1.25],[gableRight,base+1.25],[(gableLeft+gableRight)*.5,base+1.83],
    [(gableLeft+gableRight)*.5-.02,base+1.83]],gableFront+.001,cream)
  for(const ratio of [.17,.30,.43,.56]) {
    const u=w*ratio
    wall.panel(u-.52,u+.52,base+.25,base+1.09,gray,front+.025)
    wall.surface(u-.454,u+.454,base+.31,base+1.03,glass,front+.04,22,.77)
    wall.surface(u-.012,u+.012,base+.31,base+1.03,seam,front+.05,6)
  }
}

function sunwooShops(wall:Wall,offset:number,glazing:Color) {
  const w=wall.width
  const yellow=color('#c9a527'), burgundy=color('#9d2634'), blue=color('#396571')
  const shops=[
    {left:.012,right:.333,door:.247,head:3.66,sill:2.88,tint:white,label:'naksSunwooWak'},
    {left:.338,right:.497,door:.462,head:3.31,sill:2.69,tint:blue,label:'naksSunwooRealtor'},
    {left:.502,right:.639,door:.570,head:3.49,sill:2.59,tint:bevel,label:'naksSunwooCommon'},
    {left:.642,right:.759,door:.709,head:3.78,sill:2.63,tint:yellow,label:'naksSunwooCoffee'},
  ] as const
  for(const {left,right,door,sill,head,tint,label} of shops) {
    const l=w*left,r=w*right
    wall.shopfront(l+.09,r-.09,.25,sill,w*door,1.09,tint,glazing,.091)
    wall.panel(l,r,sill,head,tint,.189,21)
    wall.naksSign(label,offset,(l+r)*.5,(head+sill)*.5,.205)
  }
  wall.naksSign('naksSunwooGym',offset,w*.567,3.899,.204)
  wall.shopAwning(w*.010,w*.334,2.895,2.581,.92,white,white)
  wall.fixture(w*.021,w*.323,.004,.16,.07,1.11,gray)
  for(const u of [w*.079,w*.257]) {
    wall.fixture(u-.823,u+.819,.154,.856,.925,.992,burgundy)
    wall.naksSign('naksSunwooWakRail',offset,u,.509,1.001)
  }
  const step=w*.568
  for(let i=0;i<3;i++) wall.fixture(step-.914,step+.913,i*.083,(i+1)*.083,.020,.62-i*.172,granite)
}
