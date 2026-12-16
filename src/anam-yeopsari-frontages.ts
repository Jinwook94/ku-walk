import { anamRoadText } from './anam-streets'
import { kuSidewalkPavers,kuTactileDots } from './ku-street-materials'
import { jjokkiCornerFacade } from './anam-jjokki-corner'
import { isNorthYeopsariFrontage, northYeopsariFrontage } from './anam-yeopsari-north'
import { Color } from 'three'
import { anamSign } from './anam-signs'
import { chunjaFacade } from './anam-chunja'
import { chunjaAddress, jjokkiCornerAddress, yeopsariAeilAddress, yeopsariChickenAddress, yeopsariKumaAddress, yeopsariMeokgeoriAddress, yeopsariPhotoismAddress, yeopsariRamenAddress, yeopsariSquidAddress } from './anam-shop-layout'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

export function isYeopsariFrontage(name:string) {
  return name===chunjaAddress || name===jjokkiCornerAddress || name===yeopsariSquidAddress || name===yeopsariChickenAddress || name===yeopsariKumaAddress || name===yeopsariRamenAddress ||
    name===yeopsariPhotoismAddress || name===yeopsariAeilAddress || name===yeopsariMeokgeoriAddress || name===pancakeAddress || isNorthYeopsariFrontage(name)
}

const pancakeAddress = '고려대로26길 8'

const granite = new Color('#a8a299')
const cream = new Color('#c3bbae')
const aluminum = new Color('#c7c9c1')
const shadow = new Color('#384542')
const greenGlass = new Color('#567b75')
const blueGlass = new Color('#48656d')
const dark = new Color('#272d2b')
const blueAwning = new Color('#293e75')
const slate = new Color('#525857')
const redBrick = new Color('#76554e')
const amber = new Color('#d8af70')
const yellow = new Color('#dbc14f')
const timber = new Color('#87705a')
const darkWood = new Color('#594c3d')
const paleTile = new Color('#a7a49d')
const charcoal = new Color('#292b27')
const turf = new Color('#597249')
const wood = new Color('#a3845c')

function windows(wall:Wall,from:number,to:number,low:number,high:number,bays:number,nightGlass:Color,frame=aluminum) {
  if(to<=from || high<=low) return
  const step=(to-from)/bays
  for(let i=0;i<bays;i++) {
    const left=from+i*step,right=left+step-.12
    wall.surface(left,right,low-.044,high+.044,frame,.038,6)
    wall.surface(left+.045,right-.045,low,high,nightGlass,.057,17)
    const mid=(left+right)*.5
    wall.surface(mid-.021,mid+.021,low,high,frame,.076,6)
  }
}

function diningRoom(wall:Wall,glazing:Wall|undefined,front:ShopFront|undefined,frame:Color,finish:Color,tile:Color,terrace?:Color,closeEnds=true) {
  const w=wall.width, plan=front?.plan
  const left=w*(plan?.left ?? .065),right=w*(plan?.right ?? .94)
  const floor=plan?.floor ?? .19
  const [entrance,farDoor]=[w*(plan?.doorLeft ?? .5),w*(plan?.doorRight ?? .5)]
  const top=2.66
  const glass=plan ? glazing ?? wall : wall
  for(const [a,b] of plan ? [[left,entrance],[farDoor,right]] : [[left,right]]) {
    if(b-a<.12) continue
    glass.surface(a,b,floor+.12,top,greenGlass,.012,plan ? 13 : 17)
    wall.surface(a,b,floor+.79,floor+.85,frame,.062,6)
    const count=Math.max(1,Math.ceil((b-a)/1.44))
    for(let i=0;i<=count;i++) {
      const u=a+(b-a)*i/count
      wall.panel(u-.025,u+.025,floor,top+.065,frame,.079)
    }
  }
  if(closeEnds) {
    wall.panel(0,left,0,top,frame,.081)
    wall.panel(right,w,0,top,frame,.081)
  }
  if(!plan) return
  wall.deck(left,right,floor,-plan.depth,0,tile,8)
  wall.deck(left,right,plan.soffit,-plan.depth,0,charcoal,6,[0,-1,0])
  wall.surface(left,right,floor,plan.soffit,finish,-plan.depth,21,.57)
  wall.segment([left,0],[left,-plan.depth]).surface(0,plan.depth,floor,plan.soffit,finish,0,21,.49)
  wall.segment([right,-plan.depth],[right,0]).surface(0,plan.depth,floor,plan.soffit,finish,0,21,.59)
  wall.panel(entrance-.037,entrance+.037,floor,top,frame,.095)
  wall.panel(farDoor-.037,farDoor+.037,floor,top,frame,.095)
  wall.panel(entrance,farDoor,top-.07,top,frame,.08)
  const doorEnd=[farDoor-.18,-(farDoor-entrance)*.91] as const
  const leaf=wall.segment([farDoor,0],doorEnd)
  const pane=glazing?.segment([farDoor,0],doorEnd) ?? leaf
  pane.surface(.05,leaf.width-.045,floor+.066,top-.08,greenGlass,.009,13)
  for(const a of [.025,leaf.width-.053]) leaf.panel(a,a+.041,floor,top-.04,frame,.052)
  leaf.panel(.13,.175,1.18,1.46,aluminum,.08)
  leaf.panel(0,leaf.width,top-.076,top-.034,frame,.042)
  if(plan.landing && 'run' in plan.landing) {
    const {depth,run,rise}=plan.landing
    wall.deck(left,right,floor,0,depth,terrace ?? tile,20)
    wall.surface(left,entrance-.07,0,floor,finish,depth,6)
    wall.surface(farDoor+.07,right,0,floor,finish,depth,6)
    wall.ramp(entrance-.10,farDoor+.10,depth,depth+run,floor,floor-rise,terrace ?? tile)
  } else wall.deck(entrance,farDoor,floor,0,.18,tile,20)
  for(const [i,bay] of plan.obstacles.entries()) {
    const a=bay.left*w,b=bay.right*w
    const height=i===plan.obstacles.length-1 ? 1.02 : .73
    wall.surface(a,b,floor,floor+height,darkWood,-bay.near,6)
    wall.surface(a,b,floor,floor+height,darkWood,-bay.far,6)
    wall.deck(a,b,floor+height,-bay.far,-bay.near,wood,20)
    if(i<2) {
      wall.round(a+.19,-bay.near+.24,floor,floor+.42,.16,.16,dark,dark)
      wall.round(b-.19,-bay.far-.24,floor,floor+.42,.16,.16,dark,dark)
    }
  }
  for(const u of [w*.23,w*.49,w*.75]) wall.round(u,-2.18,2.66,2.70,.095,.095,amber,amber,14)
}

function squidWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,front?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const west=normal[0]<-.73,north=normal[2]<-.5
  wall.surface(0,w,2.91,h,granite,0,21,.76)
  const bays=Math.max(1,Math.round(w/(west?3.48:2.51)))
  for(const [i,low] of [4.06,6.82,10.13,13.07].entries()) {
    const high=Math.min(h-.5,low+(i===0?1.61:i===3?1.05:1.48))
    windows(wall,w*.052,w*.958,low,high,bays,i>1?blueGlass:greenGlass)
    if (i!==0) wall.surface(.07,w-.07,low-.19,low-.10,slate,.047,6)
  }
  if(west && w>6) {
    wall.signFace(anamSign('yeopsariBakery',offset),Math.min(w*.37,4.62),.46,w*.70,5.99,.088)
    for(let band=0;band<3;band++) {
      const from=w*(.83+band*.040),to=from+w*.034
      wall.surface(from,to,3.40,h-.22,greenGlass,.086+band*.025,17)
      wall.surface(from-.017,from+.017,3.40,h-.22,aluminum,.104+band*.025,6)
    }
    for(const y of [3.49,6.30,9.59,12.75]) wall.surface(w*.828,w*.955,y,y+.075,aluminum,.166,6)

    wall.panel(0,w,2.81,3.65,granite,.15)
    wall.signFace(anamSign('yeopsariSquid',offset),Math.min(w*.66,8.1),.79,w*.45,3.23,.18)
    wall.signFace(anamSign('yeopsariSquidNote',offset),Math.min(w*.22,2),.51,w*.86,3.23,.18)
    wall.ramp(.20,w-.14,.12,1.18,2.94,2.59,blueAwning)
    wall.ramp(.20,w-.14,.12,1.18,2.91,2.56,blueAwning,-1)
    wall.surface(.20,w-.14,2.46,2.59,blueAwning,1.18,6)
    wall.surface(0,w,below,.27,slate,.035,21,.61)
    diningRoom(wall,glazing,front,dark,cream,paleTile)
    for(const [a,b] of [[w*.085,w*.22],[w*.24,w*.34]]) {
      wall.fixture(a,b,.07,.77,.036,.57,slate,6)
      wall.fixture(a,b,.76,1.44,.036,.57,shadow,6)
      wall.surface(a+.06,b-.06,.86,1.33,blueGlass,.579,17)
      wall.surface(a+.06,b-.06,.89,.93,aluminum,.598,6)
    }

    wall.signFace(anamSign('yeopsariSquidBadge',offset),.72,.72,.57,3.33,.30)
    return
  }
  wall.surface(0,w,below,2.94,granite,0,21,.70)
  if(north && w>3) {
    wall.surface(.13,w-.09,.63,2.39,shadow,.026,17)
    wall.signFace(anamSign('yeopsariSquid',offset),w-.21,.64,w*.50,3.22,.072)
    const cabinet=Math.min(w*.32,1.44)
    for(const y of [.06,.49,.94]) {
      wall.panel(.16,.16+cabinet,y,y+.39,aluminum,.48)
      wall.surface(.22,.16+cabinet-.07,y+.058,y+.33,slate,.494,21,.65)
      for(const u of [.35,.76]) wall.surface(.16+cabinet*u-.09,.16+cabinet*u+.09,y+.119,y+.264,shadow,.51,6)
    }
  }
}

function chickenWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,front?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,3.26,h,redBrick,0,21,8)
  const bays=Math.max(1,Math.round(w/2.45))
  for(const y of [4.10,6.82,9.57]) {
    const high=Math.min(h-.40,y+1.64)
    windows(wall,.32,w-.31,y,high,bays,blueGlass,dark)
    if(normal[0]>.63) {
      for(let i=0;i<bays;i++) {
        const a=(i+.19)*w/bays,b=(i+.81)*w/bays
        wall.surface(a,b,high-.10,high+.10,redBrick,.083,21,8)
      }
    }
  }
  if(normal[0]<.66) {
    wall.surface(0,w,below,3.26,redBrick,0,21,8)
    return
  }
  wall.surface(0,w,below,.35,slate,.04,21,.8)
  wall.panel(0,w,2.77,3.87,aluminum,.22)
  wall.panel(.09,w-.09,3.04,3.32,dark,.259)
  wall.surface(.13,w-.13,3.04,3.085,yellow,.27,6)
  wall.signFace(anamSign('yeopsariNorang',offset),w*.67,.66,w*.618,3.39,.288)
  wall.signFace(anamSign('yeopsariNorangNote',offset),w*.24,.28,w*.170,3.21,.281)
  wall.ramp(.05,w-.05,.22,.83,2.83,2.59,slate)
  diningRoom(wall,glazing,front,dark,amber,timber,timber)
  if(front) {
    for(const [a,b] of [[.06,w*.39],[w*.70,w-.07]]) {
      wall.surface(a,b,.40,.45,dark,.94,6)
      wall.surface(a,b,.97,1.02,dark,.94,6)
      for(const x of [a,b]) wall.surface(x-.027,x+.027,.34,1.05,dark,.945,6)
    }
  }
}

function kumaWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,front?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,2.83,h,cream,0,21,.88)
  for(const [i,y] of [3.91,6.46,9.15,12.01].entries()) {
    const a=w*(i===3?.06:.15),b=w*(i===3?.94:.84),high=Math.min(h-.32,y+1.40)
    windows(wall,a,b,y,high,Math.max(1,Math.round(w/(i===3?2.48:3.2))),i>1?greenGlass:blueGlass,shadow)
  }
  if(normal[0]<-.92 && w>10) {
    wall.surface(0,w,below,.11,shadow,0,20)
    lavidaKumaStreet(wall,offset)
  } else if(normal[2]>.53 || normal[0]<-.65) {
    wall.panel(0,w,2.61,3.43,charcoal,.28)
    wall.signFace(anamSign('yeopsariKuma',offset),w*.67,.72,w*.49,3.06,.30)
    wall.surface(0,w,below,.16,shadow,.08,6)
    wall.deck(.14,w-.12,.17,0,1.07,turf,0)
    diningRoom(wall,glazing,front,dark,cream,timber)
  } else wall.surface(0,w,below,2.85,cream,0,21,.77)
}

function tallWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,front?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const street=normal[0]>.54 || normal[2]<-.51
  const podium=street?8.20:6.5
  const plan=front?.plan
  if(plan) {
    const l=w*plan.left,r=w*plan.right
    wall.surface(0,l,below,podium,slate,0,21,.78)
    wall.surface(r,w,below,podium,slate,0,21,.78)
    wall.surface(l,r,3.44,podium,slate,0,21,.78)
    wall.surface(l,r,below,plan.floor,slate,.022,21,.7)
  } else wall.surface(0,w,below,podium,slate,0,21,.78)
  wall.surface(0,w,podium,h,aluminum,0,21,6.9)
  for(let y=9.32;y<h-.98;y+=2.56) {
    windows(wall,w*.095,w*.90,y,Math.min(h-.48,y+1.46),Math.max(1,Math.round(w/3.7)),blueGlass,shadow)
  }
  if(!street || w<3.4) return
  wall.panel(0,w,3.51,3.80,shadow,.18)
  windows(wall,.09,w-.08,4.12,6.55,Math.max(2,Math.round(w/2.43)),greenGlass,dark)
  wall.signFace(anamSign('yeopsariToad',offset),Math.min(w*.70,5.1),.59,w*.54,6.94,.084)
  if(normal[0]>.54) wall.signFace(anamSign('yeopsariMakgeolli',offset),1.28,.57,w*.14,3.18,.093)
  const end=plan ? w*plan.left-.22 : w-.21
  const entrance=end*.31
  wall.surface(.20,entrance,0,2.80,dark,.025,17)
  wall.surface(entrance+.27,end,.41,2.80,greenGlass,.054,17)
  for(let u=entrance+1.55;u<end-.09;u+=1.65) wall.panel(u-.03,u+.03,.39,2.83,cream,.08)
  if(plan) {
    const l=w*plan.left,r=w*plan.right
    wall.panel(l,r,2.66,3.30,cream,.115)
    wall.signFace(anamSign('yeopsariRamen',offset),(r-l)*.91,.53,(l+r)*.5,2.97,.129)
    wall.surface(l+.06,r-.06,3.33,3.56,greenGlass,.080,17)
    diningRoom(wall,glazing,front,cream,amber,paleTile,paleTile,false)
    for(const u of [w*.625,w*.707,w*.88]) {
      wall.round(u,-1.54,2.47,2.62,.105,.084,amber,amber,14)
    }
  }
}

const boothMetal = new Color('#373a3b')
const boothInset = new Color('#202326')
const posterPaper = new Color('#dedbd0')
const boothFloor = new Color('#aeaaa1')
const cafeTile = new Color('#7c838a')
const cafeGrout = new Color('#5b6469')
const cafeFascia = new Color('#714f49')
const cafeYellow = new Color('#ddb54d')
const cafePink = new Color('#c8889a')
const vapeGreen = new Color('#92b83e')
const flowerGreen = new Color('#4c6c43')
const flowerRed = new Color('#c83c63')

function photoismWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const street=normal[0]<-.9 && w>5.5
  wall.surface(0,w,below,0,shadow,0,20)
  if (!street) {
    wall.surface(0,w,0,h,redBrick,0,7)
    wall.panel(0,w,h-.13,h+.04,boothMetal,.08)
    return
  }

  wall.panel(0,w,2.39,h+.24,boothMetal,.156)
  for(let u=.12;u<w;u+=.44) wall.panel(u,u+.028,2.42,h+.24,shadow,.182)
  wall.panel(w*.047,w*.55,2.84,3.06,boothInset,.23)
  wall.signFace(anamSign('photoismBox',offset),w*.43,.50,w*.29,2.98,.244)
  for(const [id,y] of [['photoismColored',3.16],['photoismColoredAccent',2.87]] as const) {
    wall.panel(w*.59,w-.06,y-.10,y+.105,boothInset,.226)
    wall.signFace(anamSign(id,offset),w*.34,.21,w*.79,y,.237)
  }
  wall.panel(0,w*.092,0,2.42,boothInset,.11)
  wall.panel(w*.561,w*.608,0,2.42,boothInset,.12)
  wall.panel(w*.604,w,.02,2.41,boothInset,.025)
  for(let i=0;i<4;i++) {
    const u=w*(.625+i*.087)
    wall.surface(u,u+w*.065,.17,2.29,posterPaper,.036,6,.72+i*.06)
  }
  if (!shop) {
    wall.surface(w*.093,w*.56,0,2.4,blueGlass,.047,17)
    return
  }
  const {plan}=shop
  const l=w*plan.left,r=w*plan.right,doorL=w*plan.doorLeft,doorR=w*plan.doorRight
  wall.deck(l,r,plan.floor,-plan.depth,.23,boothFloor,20)
  wall.ramp(doorL-.05,doorR+.05,.23,.57,plan.floor,plan.floor-.14,boothFloor)
  wall.deck(l,r,plan.soffit,-plan.depth,0,posterPaper,6,[0,-1,0])
  wall.surface(l,r,plan.floor,plan.soffit,posterPaper,-plan.depth,6)
  for(const [u,sign] of [[l,1],[r,-1]] as const) {
    const side=wall.segment([u,sign>0?0:-plan.depth],[u,sign>0?-plan.depth:0])
    side.surface(0,plan.depth,plan.floor,plan.soffit,posterPaper,0,6)
  }
  const glass=glazing ?? wall
  glass.surface(l,doorL,plan.floor+.04,2.34,greenGlass,.015,13)
  glass.surface(doorR,r,plan.floor+.04,2.34,greenGlass,.015,13)
  for(const u of [l,(l+doorL)*.5,doorL,doorR,r]) wall.panel(u-.027,u+.027,plan.floor,2.42,boothInset,.068)
  wall.panel(l,doorL,plan.floor+.70,plan.floor+.80,posterPaper,.066)
  wall.panel(l,doorL,2.33,2.42,boothInset,.09)
  const booth=plan.obstacles[0], back=plan.obstacles[1]
  wall.surface(w*booth.left,w*booth.right,plan.floor,2.22,boothInset,-booth.near,6)
  wall.surface(w*back.left,w*back.right,plan.floor,2.21,boothInset,-back.near,6)
  wall.surface(w*back.left+.13,w*back.right-.12,.81,1.64,shadow,-back.near+.014,6)
  wall.segment([w*booth.right,-booth.far],[w*booth.right,-booth.near])
    .surface(0,booth.far-booth.near,plan.floor,2.22,boothMetal,0,6)
  for(const d of [-.71,-2.03]) {
    wall.deck(l+.13,r-.11,plan.soffit-.014,d-.025,d+.025,posterPaper,14,[0,-1,0])
  }
}

function aeilWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const east=normal[0]>.85 && w>6
  wall.surface(0,w,below,0,shadow,0,20)
  wall.surface(0,w,3.21,h,cafeTile,0,6)
  for(let y=3.37;y<h-.035;y+=.176) wall.surface(0,w,y,y+.012,cafeGrout,.004,6)
  for(let u=.09;u<w;u+=.18) wall.surface(u,u+.011,3.21,h,cafeGrout,.004,6)

  if(w>2) {
    const bays=shop||east ? 3 : Math.max(1,Math.round(w/2.8))
    for(const [i,y] of [4.13,7.12,9.95].entries()) {
      windows(wall,w*.07,w*.965,y,y+(i===0?1.55:1.24),bays,i===0?greenGlass:blueGlass,aluminum)
    }
    for(const y of [6.75,9.51,h-.22]) wall.surface(0,w,y,y+.055,cafeGrout,.025,6)
  }
  wall.panel(0,w,2.65,3.23,cafeFascia,.068)
  if (shop) {
    const {plan}=shop
    diningRoom(wall,glazing,shop,cafeYellow,cream,paleTile)
    const doorR=w*plan.doorRight
    wall.ramp(doorR+.02,w*.94,.06,.53,2.76,2.62,cafeYellow)
    wall.panel(doorR,w*.94,2.55,2.65,cafeYellow,.53)
    wall.signFace(anamSign('aeilCafe',offset),1.60,.44,w*.25,2.95,.093)
    wall.signFace(anamSign('aeilMacaron',offset),.62,.26,w*.43,1.42,.15)
    const from=doorR+.23,to=w*.96
    wall.panel(from,to,.04,.33,cafePink,.362)
    wall.deck(from,to,.34,0,.38,cafePink,6)
    for(let u=from+.17;u<to-.12;u+=.33) {
      const i=Math.round(u/.33)
      wall.round(u,.252,.32,.47,.089,.123,shadow)
      wall.round(u,.256,.44,.64+(i%3)*.053,.095,.137,flowerGreen)
      if(i%3!==1) wall.round(u+.05,.27,.62,.67+(i%3)*.053,.036,.036,flowerRed)
    }
  } else if(east) {
    wall.panel(0,w*.68,.03,2.62,aluminum,.09)
    wall.panel(0,w*.28,.18,2.23,vapeGreen,.135)
    for(const u of [w*.32,w*.50]) {
      wall.panel(u,u+w*.135,.71,2.17,vapeGreen,.13)
      wall.surface(u+.05,u+w*.135-.06,.80,2.07,blueGlass,.147,17)
    }
    wall.signFace(anamSign('yeopsariVape',offset),w*.32,.39,w*.435,2.43,.16)
    wall.surface(w*.68,w,.14,2.61,greenGlass,.042,17)
    wall.panel(w*.69,w*.72,.12,2.65,cafeYellow,.081)
    wall.panel(w*.96,w,.12,2.65,cafeYellow,.081)
    wall.signFace(anamSign('aeilCafe',offset),w*.28,.39,w*.83,2.95,.09)
  } else {
    wall.surface(0,w,0,2.65,w<1?greenGlass:cafeTile,0,w<1?17:6)
  }
}

const shopBlue = new Color('#6490a2')
const shopBlueDark = new Color('#456b72')
const yardCement = new Color('#a7b2b1')
const oldCream = new Color('#cebd9f')
const shopWood = new Color('#806244')
const boothBlack = new Color('#272a27')
const paperWall = new Color('#e8e5d9')

function meokgeoriWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,front?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,shadow,0,20)
  const courtyard = normal[0]<-.54 || normal[2]>.53
  if (!front) {
    wall.surface(0,w,0,h,courtyard?shopBlue:shopBlueDark,0,21,.78)
    wall.panel(0,w,h-.17,h+.06,shopBlueDark,.14)
    if(courtyard && w>2.5) {
      windows(wall,w*.19,w*.86,1.79,2.27,2,blueGlass,aluminum)
      if(normal[0]<-.4 && normal[2]>.65) {
        wall.signFace(anamSign('meokgeoriYard',offset),w*.68,.52,w*.50,h-.21,.155)
      }
    }
    return
  }
  const {plan}=front
  const l=w*plan.left,r=w*plan.right,doorL=w*plan.doorLeft,doorR=w*plan.doorRight
  const sill=plan.floor
  wall.panel(0,w,2.38,h+.02,shopBlueDark,.18)
  wall.panel(0,doorL,sill,2.38,boothBlack,.08)
  wall.panel(r,w,sill,2.38,shopBlueDark,.10)
  wall.surface(doorR,r,sill,1.10,boothBlack,.021,6)
  const glass=glazing ?? wall
  glass.surface(doorR,r,1.10,2.36,greenGlass,.011,13)
  for(const u of [doorL,doorR,r]) wall.panel(u-.026,u+.026,sill,2.42,boothBlack,.072)
  wall.panel(doorR,r,1.50,1.55,boothBlack,.045)
  wall.signFace(anamSign('meokgeoriEntry',offset),.79,.25,(doorR+r)*.5,.72,.065)
  wall.signFace(anamSign('meokgeoriHours',offset),.56,.25,doorL+.17,2.26,.10)
  wall.panel(.075,.62,2.59,4.12,new Color('#d0ac35'),.23)
  wall.signFace(anamSign('meokgeoriVertical',offset),.545,1.53,.3475,3.355,.251)

  wall.deck(l,r,sill,-plan.depth,.19,paleTile,20)
  wall.ramp(doorL-.025,doorR+.025,.19,.62,sill,sill-.17,paleTile)
  wall.deck(l,r,plan.soffit,-plan.depth,0,shopWood,7,[0,-1,0])
  wall.surface(l,r,sill,plan.soffit,paperWall,-plan.depth,6)
  wall.signFace(anamSign('meokgeoriNotes',offset),r-l-.13,1.08,(l+r)*.5,1.46,-plan.depth+.018)
  wall.panel(l,r,1.89,1.98,shopWood,-plan.depth+.035)
  wall.signFace(anamSign('meokgeoriMenu',offset),1.30,.36,(l+r)*.5,2.21,-plan.depth+.022)
  for(const [u,forward] of [[l,false],[r,true]] as const) {
    const side=wall.segment([u,forward?0:-plan.depth],[u,forward?-plan.depth:0])
    side.surface(0,plan.depth,sill,plan.soffit,paperWall,0,6)
    for(let a=.17;a<plan.depth-1.15;a+=1.16) {
      side.signFace(anamSign('meokgeoriNotes',offset),1.08,1.24,a+.56,1.26,.016)
      side.panel(a-.028,a+.029,.23,plan.soffit,shopWood,.043)
      if(a>=1) side.signFace(anamSign('meokgeoriMenu',offset),.99,.39,a+.59,2.16,.016)
    }
    side.panel(0,plan.depth,.29,.38,shopWood,.055)
    side.panel(0,plan.depth,1.90,2.01,shopWood,.06)
  }
  for(const bay of plan.obstacles.slice(0,-1)) {
    const a=bay.left*w,b=bay.right*w
    wall.deck(a,b,sill+.76,-bay.far,-bay.near,wood,7)
    for (const d of [bay.near+.14,bay.far-.14]) {
      wall.round(a+.15,-d,sill,sill+.74,.027,.027,boothBlack)
      wall.round(a+.24,-d,sill,sill+.44,.125,.156,boothBlack)
    }
  }
  wall.surface(l,r,sill,1.03,shopWood,-5.63,7)
  wall.deck(l,r,1.03,-6.18,-5.63,wood,7)
  for(const depth of [-.86,-2.58,-4.21]) wall.deck(l+.30,r-.28,plan.soffit-.025,depth-.06,depth+.06,paperWall,14,[0,-1,0])
}

function pancakeWall(wall:Wall,below:number,offset:number) {
  const {width:w,height:h,normal}=wall
  const street=normal[0]>.90 && w>6
  wall.surface(0,w,below,0,shadow,0,20)
  wall.surface(0,w,3.16,h,oldCream,0,21,.74)
  if(w>=2) {
    for(const [i,y] of [4.08,7.12,10.11].entries()) {
      windows(wall,w*.092,w*.91,y,Math.min(h-.38,y+1.47),Math.max(1,Math.round(w/3.9)),greenGlass,aluminum)
      if(i>0) wall.surface(0,w,y-.42,y-.33,paleTile,.028,6)
    }
  }
  if(!street) {
    wall.surface(0,w,0,3.17,granite,0,21,.55)
    return
  }
  const divider=w*.67,bar=w-divider
  wall.panel(0,w,0,.31,oldCream,.45)
  wall.deck(divider,w,.29,0,.48,yardCement,20)
  wall.deck(0,divider,.43,0,.86,shopWood,7)
  wall.panel(divider,w,2.46,3.87,boothBlack,.18)
  wall.signFace(anamSign('yeopsariGotham',offset),bar*.94,1.09,divider+bar*.50,3.20,.205)
  wall.panel(0,divider,2.52,3.49,shopWood,.17,7)
  wall.panel(0,divider,2.44,2.56,shadow,.38)
  wall.signFace(anamSign('yeopsariSul',offset),divider*.75,.45,divider*.50,3.08,.20)
  wall.surface(divider,w,.31,2.46,blueGlass,.024,17)
  wall.surface(0,divider,.43,2.42,greenGlass,.023,17)
  for(const u of [.05,divider*.28,divider*.58,divider-.10,divider,divider+bar*.27,divider+bar*.67,w-.04]) {
    wall.panel(u-.034,u+.034,.29,2.48,boothBlack,.09)
  }
  for(const y of [1.02,1.49,2.22]) wall.panel(divider+.035,w-.04,y,y+.048,shadow,.058)
  wall.ramp(.07,divider-.10,.17,.86,.53,.35,shopWood)
  wall.surface(.07,divider-.14,.51,.92,shadow,.87,6)
  for(const u of [divider*.23,divider*.5,divider*.77]) {
    wall.panel(u-.024,u+.024,2.91,3.37,shadow,.315)
    wall.round(u,.31,2.91,2.96,.075,.075,aluminum)
  }
}

function lavidaKumaStreet(wall:Wall,offset:number) {
  const w=wall.width,bar=w*.40
  wall.panel(0,bar,2.05,3.16,posterPaper,.27)
  wall.signFace(anamSign('lavidaSign',offset),bar*.96,.93,bar*.50,2.63,.299)
  wall.panel(0,bar,0,2.03,boothInset,.03)
  wall.panel(.16,bar-.11,.09,2.06,shadow,.06)
  wall.panel(.24,bar-.19,.23,1.96,boothBlack,.083)
  wall.signFace(anamSign('lavidaDoor',offset),bar*.63,.62,bar*.47,1.33,.092)
  wall.panel(bar,w,2.56,3.46,boothInset,.21)
  wall.signFace(anamSign('yeopsariKuma',offset),(w-bar)*.61,.62,w*.76,3.02,.246)
  wall.surface(bar,w,.11,2.56,greenGlass,.031,17)
  for(let u=bar;u<w;u+=.62) {
    wall.panel(u,u+.04,2.60,3.36,shadow,.242)
    wall.panel(u,u+.055,.12,2.58,boothBlack,.072)
  }
  wall.deck(bar,w,.17,0,.67,turf,0)
}

export function yeopsariFrontage(batch:GeometryBatch,glazing:GeometryBatch|undefined,name:string,start:Vertex,end:Vertex,normal:Normal,height:number,below:number,offset:number,shop?:ShopFront) {
  const wall=new Wall(batch,start,end,normal,height)
  const glass=glazing ? new Wall(glazing,start,end,normal,height) : undefined
  const front=shop && Math.hypot(shop.x-start[0],shop.z-start[2])<.06 ? shop : undefined
  if(name===chunjaAddress) chunjaFacade(wall,glass,below,offset,front)
  else if(name===jjokkiCornerAddress) jjokkiCornerFacade(wall,glass,below,offset,front)
  else if(name===yeopsariSquidAddress) squidWall(wall,glass,below,offset,front)
  else if(name===yeopsariChickenAddress) chickenWall(wall,glass,below,offset,front)
  else if(name===yeopsariKumaAddress) kumaWall(wall,glass,below,offset,front)
  else if(name===yeopsariMeokgeoriAddress) meokgeoriWall(wall,glass,below,offset,front)
  else if(name===pancakeAddress) pancakeWall(wall,below,offset)
  else if(name===yeopsariPhotoismAddress) photoismWall(wall,glass,below,offset,front)
  else if(name===yeopsariAeilAddress) aeilWall(wall,glass,below,offset,front)
  else if(isNorthYeopsariFrontage(name)) northYeopsariFrontage(name,wall,glass,below,offset,front)
  else tallWall(wall,glass,below,offset,front)
}

type Ground = [number,number]
const roadTinge = new Color('#a4a6a4')
const roadWhite = new Color('#f2eee0')
const roadAmber = new Color('#f4cd43')
export const yeopsariJunction = [-495.1,447.4] as const

export function yeopsariStreet(batch:GeometryBatch,geo:Geography,surface:(shape:Ground[],lift:number,tint:Color,kind:number)=>void,offset:number) {
  // Use the same ground tessellation as the entrance. The road ribbons
  // sit at +.176 and the edge paint at +.201 above the height field.
  const entrance=(u:number,z:number):Ground=>[-497.8+.021*(z-386.4)+u,z]
  const northPaint=(ring:Ground[],tint=roadWhite,kind=5)=>surface(ring,kind===kuTactileDots ? .234 : .222,tint,kind)
  for(let i=-2;i<=2;i++){
    const u=i*.97
    northPaint([entrance(u-.26,385.7),entrance(u+.26,385.7),entrance(u+.26,388.15),entrance(u-.26,388.15)])
  }
  for(const side of [-1,1]){
    const x=side<0?-3.93:2.71
    northPaint([entrance(x,385.8),entrance(x+1.22,385.8),entrance(x+1.22,388.14),entrance(x,388.14)],granite,kuSidewalkPavers)
    northPaint([entrance(x+.18,386.23),entrance(x+1,386.23),entrance(x+1,387.79),entrance(x+.18,387.79)],roadAmber,kuTactileDots)
    const a=side*2.38
    for(let i=0;i<8;i++){
      const z=389.1+i*.116
      northPaint([entrance(a-.17,z),entrance(a+.17,z),entrance(a+.17,z+.067),entrance(a-.17,z+.067)],dark,6)
    }
  }
  const decal=(name:Parameters<typeof anamSign>[0],point:(u:number,v:number)=>Ground)=>
    anamRoadText(batch,geo,anamSign(name,offset),point)
  decal('yeopsariSpeed',(u,v)=>entrance(.96-1.92*u,391.36+3.16*v))
  for(const s of [-1,1]){
    northPaint([entrance(-.62*s-.11,397.11),entrance(-.62*s+.11,397.11),
      entrance(.62*s+.11,398.67),entrance(.62*s-.11,398.67)])
  }
  northPaint([entrance(-.11,398.96),entrance(.11,398.96),entrance(.11,401.28),entrance(-.11,401.28)])
  northPaint([entrance(.11,401.28),entrance(-.11,400.87),entrance(-.93,400.87),entrance(-.93,401.28)])
  northPaint([entrance(-.81,400.48),entrance(-.81,401.69),entrance(-1.43,401.08)])
  // Looking west from 화인통신 into the link towards 참살이길.
  decal('yeopsariNoEntry',(u,v)=>[-501.15-2.73*v,406.25+.2*v-3.12*(u-.5)])
  const bottom=geo.meshHeight(-500.53,404.47)
  const sign=new Wall(batch,[-500.86,bottom,404.32],[-500.20,bottom,404.32],[0,0,-1],3.3)
  sign.signFace(anamSign('yeopsariNoRight',offset),.66,.66,.33,2.96,.009)
  sign.signFace(anamSign('yeopsariDirection',offset),.59,.205,.33,2.50,.012)
  const [x,z]=yeopsariJunction
  const paving:Ground[] = [[x+2.65,z-2.43],[x+24,z-1.67],[x+24,z+3.8],[x+2.65,z+3.4]]
  surface(paving,.189,roadTinge,25)
  // Concrete apron between the blue restaurant and the basement bar entrance.
  surface([[-493.65,420.30],[-492.65,420.52],[-491.12,420.84],[-490.15,423.32],
    [-491.1,425.72],[-486.25,428.5],[-492.76,428.72],[-493.28,429.17]],.161,yardCement,20)
  surface([[-493.48,421.14],[-493.08,421.20],[-492.92,428.33],[-493.39,428.26]],.169,oldCream,20)

  const frame = (u:number,d:number):Ground=>[x+.999*u+.034*d,z-.034*u+.999*d]
  for(const d of [-40.8,-4.85,8.6]) {
    decal('yeopsariOneWay',(u,v)=>frame(1.38-u*2.76,d-1.09+v*2.18))
    const arrow = d===-40.8 ? d+6.95 : d+2.21
    surface([frame(-.108,arrow-.66),frame(.108,arrow-.66),frame(.108,arrow+.58),frame(-.108,arrow+.58)],.216,roadWhite,5)
    surface([frame(-.42,arrow+.48),frame(.42,arrow+.48),frame(0,arrow+1.11)],.217,roadWhite,5)
  }
  const bumpZ=-36.8
  surface([frame(-2.53,bumpZ-.78),frame(2.50,bumpZ-.78),frame(2.50,bumpZ+.82),frame(-2.53,bumpZ+.82)],.207,roadAmber,5)
  for(let u=-2.38;u<2.20;u+=.87) {
    surface([frame(u,bumpZ+.74),frame(u+.29,bumpZ+.74),frame(u+.78,bumpZ-.72),frame(u+.49,bumpZ-.72)],.215,roadWhite,5)
  }
}
