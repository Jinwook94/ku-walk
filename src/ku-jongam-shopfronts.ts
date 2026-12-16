import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import { hairAndGunWindows, pacemEntry, pacemFacadeWidth, pacemFloor, pacemStreetLevel, pacemWindows } from './ku-dolchae-ii-layout'
import { tube } from './traffic-fixtures'
import type { GeometryBatch, Vertex } from './meshes'
import {
  dolchae, dolchaeCoolers, dolchaeNormal, dolchaePoint, dolchaeShelves, dolchaeWidth, jongamShopWall, jongamShopWallLength, jongamShopWallNormal, jongamShopWallPoint, type JongamShopBuilding,
} from './ku-jongam-shopfronts-layout'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,tint:Color,kind:number)=>void

const granite = new Color('#9f9789')
const stone = new Color('#b8b0a0')
const glazing = new Color('#477071')
const dark = new Color('#353b38')
const frame = new Color('#4c5852')
const aluminum = new Color('#94978d')
const cream = new Color('#d3d0bd')
const aqua = new Color('#4a9daf')
const fascia = new Color('#514d48')
const brick = new Color('#a17056')
const panels = ['#826e5f','#8b7361','#967c69','#816c60','#927967','#8a7363'].map(tint=>new Color(tint))
const sidewalk = new Color('#a3a094')
const curb = new Color('#8d8e84')
const blueWall = new Color('#596775')
const upperRail = new Color('#615a50')
const parkingBlue = new Color('#3c8296')
const yellow = new Color('#c9a339')
const darkGreen = new Color('#394c43')
const labels = ['#8d4940','#ad9a62','#507482','#76865f','#d4c7a2'].map(tint=>new Color(tint))

function frames(wall:Wall,left:number,right:number,low:number,high:number,sections=2,depth=.049) {
  wall.fixture(left-.047,right+.047,low-.064,high+.056,depth-.073,depth,dark)
  wall.glass(left,right,low,high,glazing,sections,depth+.008,.66)
  wall.fixture(left-.10,right+.10,low-.075,low-.035,depth-.052,depth+.083,aluminum)
}

function dolchaeExterior(wall:Wall,streetFace:boolean,bottom:number,storefrontCount:number) {
  const {width:w,height:h,normal}=wall
  const floor=dolchae.floor-bottom
  const soffit=floor+2.71
  wall.surface(0,w,soffit,h,stone,0,23,4)
  wall.fixture(0,w,h-.42,h+.10,-.065,.42,granite,23,4)
  if (!streetFace) {
    wall.surface(0,w,0,soffit,granite,0,23,4)
    if(w>4) {
      for(let y=soffit+.60;y+1.47<h-.30;y+=2.88) {
        const corner=normal[0]>.55
        frames(wall,w*.16,w*(corner?.52:.31),y,y+1.39,corner?2:1,corner?.20:.045)
        if(!corner && w>6.8) frames(wall,w*.58,w*.80,y+.06,y+1.41,1)
      }
    }
    return
  }
  const right=dolchae.shopRight
  const split=7.01
  const entranceLeft=7.35,entranceRight=w-.51
  wall.surface(0,w,0,floor,granite,0,23,4)
  wall.fixture(0,dolchae.shopLeft,floor,soffit,-.16,.17,stone,23,4)
  wall.shopfront(dolchae.shopLeft,right,floor,floor+2.44,(dolchae.doorLeft+dolchae.doorRight)/2,
    dolchae.doorRight-dolchae.doorLeft,frame,glazing,0,true)
  for(const [a,b] of [[dolchae.doorLeft-.76,dolchae.doorLeft-.007],[dolchae.doorRight+.007,dolchae.doorRight+.76]]) {
    wall.glass(a,b,floor+.06,floor+2.41,glazing,1,.061,.46)
    wall.fixture(a,b,floor+.047,floor+.071,.041,.084,aluminum)
    wall.fixture(a,b,floor+2.394,floor+2.419,.039,.083,aluminum)
  }
  for(const u of [dolchae.doorLeft-.09,dolchae.doorRight+.17]) wall.fixture(u-.105,u+.105,floor,soffit,-.02,.106,aqua,6)
  wall.glass(dolchae.shopLeft+.11,right-.07,floor+2.45,soffit,glazing,4,.024,.48)
  wall.fixture(0,split,soffit-.035,soffit+.97,-.06,.315,fascia)
  wall.fixture(.16,split-.18,soffit+.22,soffit+.805,.317,.347,dark,26)
  for(const [left,end] of [[.16,2.44],[3.24,split-.18]]) {
    wall.fixture(left,end,soffit+.69,soffit+.788,.348,.39,aqua)
  }
  wall.fixture(split-.28,split-.18,soffit+.29,soffit+.788,.349,.392,aqua)
  wall.signFace(anamSign('dolchaeGsLogo',storefrontCount),1.15,.42,2.78,soffit+.48,.403)
  wall.signFace(anamSign('dolchaeGsBranch',storefrontCount),.84,.17,split-.91,soffit+.51,.369)
  wall.signFace(anamSign('dolchaeWine',storefrontCount),.91,.83,5.95,floor+1.27,.046)
  for(const [l,r] of [[split,entranceLeft],[entranceRight,w]]) {
    wall.fixture(l,r,floor-.07,soffit+.975,-.05,.306,granite,23,4)
  }
  wall.shopfront(entranceLeft,entranceRight,floor+.09,soffit-.14,(entranceLeft+entranceRight)/2,1.35,dark,glazing,-.12)
  wall.fixture(entranceLeft-.01,entranceRight+.01,floor+.025,floor+.12,-.19,.19,stone,23,4)
  wall.fixture(split,w,soffit-.06,soffit+.89,-.04,.255,stone,23,4)
  wall.signFace(anamSign('dolchaeBuildingName',storefrontCount),2.46,.41,(split+w)*.5,soffit+.385,.27)
  wall.signFace(anamSign('dolchaeStreetNumber',storefrontCount),.24,.19,w-.24,floor+1.54,.313)

  for(let y=soffit+1.15;y+1.23<h-.57;y+=2.82) {
    frames(wall,.32,6.28,y,y+1.30,2,.022)
    wall.fixture(.19,6.40,y-.21,y-.13,-.034,.16,stone,23,4)
    wall.fixture(5.65,6.15,y+.036,y+.56,.05,.22,cream)
    wall.surface(5.71,6.09,y+.135,y+.46,dark,.226,26)
  }
  wall.curvedGlass(w-1.47,1.04,soffit+.91,h-.57,glazing,3,.61)
}

function pacemStreetEntrance(wall:Wall,bottom:number,brickTop:number,storefrontCount:number) {
  const {width:w}=wall
  const {left,right}=pacemEntry
  const street=pacemStreetLevel-bottom
  const floor=pacemFloor-bottom
  const sill=floor+1.082,sashTop=floor+2.035
  const facadeBase=Math.min(0,floor-.12)
  const [firstSalon,secondSalon]=hairAndGunWindows
  const [firstFlower,secondFlower]=pacemWindows
  for (const [a,b] of [
    [0,firstSalon.left],[firstSalon.right,secondSalon.left],[secondSalon.right,left],
    [right,firstFlower.left],[firstFlower.right,secondFlower.left],[secondFlower.right,w],
  ]) {
    wall.surface(a,b,facadeBase,brickTop,brick,0,23,1.32)
  }
  for(const {left:a,right:b} of [...hairAndGunWindows,...pacemWindows]) {
    wall.surface(a,b,facadeBase,sill,brick,0,23,1.32)
    wall.surface(a,b,sashTop,brickTop,brick,0,23,1.32)
    if(a<left || a===firstFlower.left) wall.glass(a,b,sill,sashTop,glazing,a<left?2:1,.029,.39)
    for(const u of [a,b]) wall.fixture(u-.034,u+.034,sill-.017,sashTop+.017,-.027,.063,dark)
    wall.fixture(a-.026,b+.049,sill-.052,sill+.020,-.047,.079,frame)
    wall.fixture(a-.027,b+.030,sashTop-.027,sashTop+.036,-.045,.066,frame)
    if(a>right) frames(wall,a,b,sashTop+.17,brickTop-.20,1)
  }
  for (const [a,b] of [[.74,3.11],[3.79,6.54]]) {
    frames(wall,a,b,street+.54,brickTop-.19,1)
    wall.fixture(a-.053,b+.06,street+1.06,street+1.11,.08,.125,dark)
    for(let u=a+.08;u<b-.045;u+=.175) {
      wall.fixture(u-.009,u+.01,street+1.04,street+1.52,.088,.122,dark)
    }
  }
  wall.surface(left,right,facadeBase,street,granite,0,23,4)
  wall.shopfront(left,right,street,street+2.35,(left+right)*.5,right-left-.12,dark,glazing,-.037,true)
  wall.fixture(left-.23,left+.014,street-.035,brickTop+.59,-.035,.155,panels[2])
  wall.fixture(right-.018,right+.23,street-.035,brickTop+.59,-.035,.155,panels[2])
  wall.fixture(left-.29,right+.29,street+2.32,brickTop+.53,-.099,.283,dark)
  wall.fixture(left-.721,left-.219,street+.62,street+1.39,.037,.116,dark)
  wall.signFace(anamSign('hairAndGunEntrance',storefrontCount),.45,.72,left-.47,street+1.00,.119)
  wall.signFace(anamSign('pacemBuildingDoor',storefrontCount),1.58,.34,(left+right)*.5,brickTop+.21,.291)
  wall.signFace(anamSign('pacemFlowerBlade',storefrontCount),.36,.43,w-.43,brickTop-.82,.188)
  wall.signFace(anamSign('pacemStreetArrow',storefrontCount),.41,.18,12.98,sill+.30,.041)
  for(const [a,b] of [[left-.59,left-.16],[right+.18,right+.98],[w-.44,w-.11]]) {
    wall.fixture(a,b,street-.27,street-.08,0,.41,stone,23,4)
    wall.fixture(a+.028,b-.030,street-.079,street-.044,.015,.38,brick,23,5)
  }
}

function pacemExterior(wall:Wall,bottom:number,ground:number,storefrontCount:number) {
  const {width:w,height:h,normal}=wall
  const foot=ground-bottom
  const brickTop=foot+3.71
  const shortStreet=normal[0]>.83 && normal[2]<-.25 && w>7
  const longStreet=normal[2]>.73 && Math.abs(w-pacemFacadeWidth)<.09
  if(longStreet) pacemStreetEntrance(wall,bottom,brickTop,storefrontCount)
  else {
    wall.surface(0,w,0,brickTop,brick,0,23,1.32)
    wall.fixture(0,w,Math.max(0,foot-.18),foot-.045,-.014,.073,granite,23,4)
  }
  if(shortStreet) {
    for (const [a,b] of [[.29,.48],[.57,.78]]) {
      frames(wall,w*a,w*b,foot+.075,foot+1.03,3)
      frames(wall,w*a,w*b,foot+1.53,brickTop-.21,3)
      wall.fixture(w*a,w*b,foot+1.03,foot+1.53,-.037,.060,darkGreen)
      wall.fixture(w*a,w*b,foot+1.63,foot+1.68,.099,.143,dark)
      for(let u=w*a+.06;u<w*b;u+=.17) wall.fixture(u-.01,u+.01,foot+1.64,foot+2.18,.096,.123,dark)
    }
  }
  if(shortStreet) {
    wall.fixture(.16,w*.268,brickTop-2.03,brickTop-.027,-.047,.181,dark)
    for (const [key,y,width] of [['pacemPhoto',brickTop-.31,2.21],['pacemFlower',brickTop-.92,1.91],['pacemHair',brickTop-1.52,1.81]] as const) {
      wall.signFace(anamSign(key,storefrontCount),width,.34,w*.151,y,.186)
    }
    wall.fixture(w-.212,w-.163,foot+.20,brickTop-.038,.029,.095,aluminum)
  }
  const openingLow=h-2.29
  const paneStart=w*.51,paneEnd=w*.85
  if(shortStreet) {
    wall.surface(0,w,brickTop,openingLow,panels[0],.105,6)
    wall.surface(0,paneStart,openingLow,h,panels[0],.105,6)
    wall.surface(paneEnd,w,openingLow,h,panels[0],.105,6)
    wall.surface(paneStart,paneEnd,h-.21,h,panels[0],.105,6)
  } else wall.surface(0,w,brickTop,h,panels[0],.105,6)
  const bandCount=Math.max(1,Math.round(w/.78))
  for(let col=0;col<bandCount;col++) {
    const a=col*w/bandCount,b=(col+1)*w/bandCount
    for(let y=brickTop,row=0;y<h-.03;y+=1.23,row++) {
      const top=Math.min(h,y+1.23)
      const tint=panels[(col*3+row*5)%panels.length]
      if(shortStreet && top>openingLow && b>paneStart && a<paneEnd) {
        wall.surface(a+.009,b-.009,y,Math.min(openingLow,top),tint,.13,6)
        wall.surface(a+.009,b-.009,Math.max(h-.21,y),top,tint,.13,6)
      } else wall.surface(a+.009,b-.009,y,top-.012,tint,.13,6)
    }
  }
  if(shortStreet) {
    for (const y of [brickTop+2.41,brickTop+5.13]) {
      frames(wall,w*.57,w*.66,y,y+.72,2,.147)
      frames(wall,w*.36,w*.401,y+.09,y+.41,1,.145)
    }
    const limit=h-.21
    wall.fixture(paneStart-.065,paneEnd+.065,openingLow-.062,openingLow+.039,-.23,.155,dark)
    wall.fixture(paneStart-.064,paneEnd+.064,limit-.056,limit+.049,-.23,.155,dark)
    for (const edge of [paneStart,paneEnd]) wall.fixture(edge-.041,edge+.041,openingLow,limit,-.23,.155,dark)
  }
  if(longStreet) {
    for (const [a,b] of [[w*.20,pacemEntry.left-.15],[pacemEntry.right+.16,w-.33]]) {
      wall.fixture(a,b,brickTop+.003,h-.39,-.02,.16,cream,23,4)
      for(let y=brickTop+1.20;y+1.07<h-.43;y+=2.62) frames(wall,a+.23,b-.19,y,y+1.09,Math.max(1,Math.round((b-a)/2.5)),.179)
    }
    wall.fixture(pacemEntry.left,pacemEntry.right,brickTop-.18,h-.41,-.020,.186,dark)
    const center=(pacemEntry.left+pacemEntry.right)*.5
    for(let y=brickTop+.94;y<h-1.41;y+=2.43) frames(wall,center-.54,center+.59,y,y+1.35,1,.211)
  }
  wall.fixture(0,w,h-.085,h+.065,-.03,.186,panels[1])
}

export function jongamShopExterior(wall:Wall,building:JongamShopBuilding,bottom:number,ground:number,signCount:number) {
  if (building==='dolchae') dolchaeExterior(wall,wall.normal[2]>.85 && Math.abs(wall.width-dolchaeWidth)<.085,bottom,signCount)
  else pacemExterior(wall,bottom,ground,signCount)
}

export function drawDolchaeStore(batch:GeometryBatch) {
  const vertex=(u:number,y:number,d:number):Vertex=>{
    const [x,z]=dolchaePoint(u,d)
    return [x,dolchae.floor+y,z]
  }
  const w=dolchaeWidth
  const wall=new Wall(batch,vertex(0,0,0),vertex(w,0,0),dolchaeNormal,2.87)
  const box=(l:number,r:number,near:number,far:number,y:number,top:number,tint:Color,kind=6)=>
    wall.fixture(l,r,y,top,-far,-near,tint,kind)
  wall.deck(dolchae.shopLeft,dolchae.shopRight,0,-dolchae.depth,.17,sidewalk,45)
  wall.deck(dolchae.shopLeft,dolchae.shopRight,2.62,-dolchae.depth,0,cream,6,[0,-1,0])
  wall.ramp(dolchae.doorLeft,dolchae.doorRight,.16,.75,0,-.19,sidewalk)
  box(dolchae.shopLeft-.12,dolchae.shopLeft,0,dolchae.depth,0,2.62,cream)
  box(dolchae.shopRight,dolchae.shopRight+.13,0,dolchae.depth,0,2.62,cream)
  box(dolchae.shopLeft,dolchae.shopRight,dolchae.depth-.10,dolchae.depth,0,2.61,cream)
  for (const [index,{left,right,near,far}] of dolchaeShelves.entries()) {
    box(left,right,near,far,0,.09,dark)
    box(left,left+.065,near,far,.09,1.62,frame)
    box(right-.065,right,near,far,.09,1.62,frame)
    for(const [row,y] of [.28,.65,1.00,1.37].entries()) {
      box(left,right,near,far,y,y+.044,cream)
      for(let d=near+.055,j=0;d<far-.11;d+=.21,j++) {
        box(left+.095,Math.min(left+.31,right-.07),d,d+.091,y+.044,y+.188,labels[(index+j+row)%labels.length])
        if(right-left>.74) box(right-.31,right-.083,d,d+.112,y+.044,y+.208,labels[(index+j+row+2)%labels.length])
      }
    }
  }
  for(const {left,right,near,far} of dolchaeCoolers) {
    box(left,right,near,far,.035,.84,fascia)
    wall.ramp(left+.047,right-.047,-far,-near,.97,.76,glazing)
    box(left+.04,right-.04,near+.02,near+.055,.735,.77,aluminum)
    box(left+.09,right-.08,near-.014,near-.008,.34,.635,cream)
    for(let u=left+.13,index=0;u<right-.14;u+=.16,index++) {
      box(u,u+.108,near-.017,near-.013,.375,.48,labels[index%labels.length])
    }
  }
  for(let depth=1.28;depth<6.73;depth+=1.78) box(1.17,5.81,depth,depth+.084,2.54,2.61,cream,14)
}

export function drawJongamShopPaving(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const street=(a:number,b:number,d:number,f:number,lift:number,tint:Color,kind:number)=>{
    pave([dolchaePoint(a,f),dolchaePoint(b,f),dolchaePoint(b,d),dolchaePoint(a,d)],lift,tint,kind)
  }
  street(-.24,dolchaeWidth+.37,-1.66,0,.206,sidewalk,25)
  street(-.24,dolchaeWidth+.37,-1.72,-1.63,.234,curb,6)
  for(const [a,b] of [[.26,3.39],[5.0,7.24],[8.15,10.1]]) street(a,b,-1.96,-1.86,.204,yellow,5)
  pave([[-76.85,-274.90],[-81.82,-286.03],[-80.81,-286.49],[-75.80,-275.30]],.212,sidewalk,25)

  const point=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=jongamShopWallPoint(s,d)
    const floor=geo.meshHeight(...jongamShopWallPoint(s))
    return [x,floor+y,z]
  }
  const bays=Math.ceil(jongamShopWallLength/1.9)
  const h=jongamShopWall.height
  const normal=jongamShopWallNormal
  for(let i=0;i<bays;i++) {
    const a=i*jongamShopWallLength/bays,b=(i+1)*jongamShopWallLength/bays
    batch.quad(point(a,0,-.20),point(b,0,-.20),point(b,0,h),point(a,0,h),blueWall,normal,21,2.9,b-a,h)
    batch.quad(point(a,-.037,h),point(b,-.037,h),point(b,.43,h),point(a,.43,h),curb,[0,1,0],23,4)
    tube(batch,point(a,.09,h),point(a,.09,h+.98),.045,upperRail,.043,6)
    for(const lift of [.24,.61,.91]) tube(batch,point(a,.09,h+lift),point(b,.09,h+lift),.032,upperRail,.032,6)
  }
  for(let a=3;a<jongamShopWallLength-4;a+=6) {
    const p=(u:number,d:number)=>jongamShopWallPoint(u,d)
    pave([p(a+.76,-.13),p(a+5.75,-.13),p(a+5.75,-.22),p(a+.76,-.22)],.207,parkingBlue,5)
  }

}
