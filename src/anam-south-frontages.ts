import { Color } from 'three'
import { anamSign } from './anam-signs'
import { anamBurgerAddress } from './anam-shop-layout'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

export const anamSoup = '안암로 73-3'
export const anamChicken = '안암로 71'

const brick = new Color('#a97054')
const ochre = new Color('#bf853f')
const aluminum = new Color('#d3cabc')
const grey = new Color('#a7a69c')
const red = new Color('#aa302c')
const redBrick = new Color('#713b37')
const navy = new Color('#274178')
const charcoal = new Color('#363734')
const window = new Color('#475053')
const glazed = new Color('#605d52')
const warm = new Color('#a8875b')
const amber = new Color('#dfbd83')
const white = new Color('#eee6d9')
const pavers = new Color('#a9a69b')
const tactile = new Color('#c7ac53')
const roofConcrete = new Color('#83827b')

export function isAnamSouthFrontage(name:string) {
  return name===anamBurgerAddress || name===anamSoup || name===anamChicken
}

function framedWindow(wall:Wall,left:number,right:number,low:number,high:number,panes:number,glass:Color) {
  wall.surface(left-.055,right+.055,low-.056,high+.055,charcoal,.032,6)
  wall.surface(left,right,low,high,glass,.044,17)
  for (let i=1;i<panes;i++) {
    const x=left+(right-left)*i/panes
    wall.surface(x-.022,x+.022,low,high,aluminum,.058,6)
  }
}

function burgerWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,front:ShopFront|undefined) {
  const {width:w,height:h,normal} = wall
  const pavingSide=normal[0]>.25 && normal[2]>.16
  const fascia = 3.12
  wall.surface(0,w,fascia,h-.85,brick,0,21,8)
  wall.surface(0,w,h-.85,h,aluminum,.047,21,.66)
  wall.panel(0,w,h-1.05,h-.85,red,.075)
  wall.surface(0,w,h-.33,h-.27,charcoal,.057,6)
  if (!pavingSide) {
    wall.surface(0,w,below,fascia,brick,0,21,8)
    if (w>5) framedWindow(wall,w*.30,w*.64,1.35,2.46,3,window)
    return
  }

  wall.panel(0,w,2.70,3.45,red,.16)
  wall.signFace(anamSign('anamBurgerWord',offset),Math.min(w*.65,5.4),.53,w*.54,3.06,.18)
  wall.surface(0,w,below,.36,redBrick,.04,21,8)
  if (w>6) {
    wall.panel(w*.72,w*.96,h-3.85,h+.05,navy,.25)
    wall.signFace(anamSign('anamBurgerBadge',offset),w*.205,w*.205,w*.84,h-1.51,.28)
  }
  const plan=front?.plan
  const floor=plan?.floor ?? .23
  const doorLeft=w*(plan?.doorLeft ?? .43),doorRight=w*(plan?.doorRight ?? .60)
  const shellLeft=w*.055,shellRight=w*.95
  const windows=plan ? [[shellLeft,doorLeft],[doorRight,shellRight]] : [[shellLeft,shellRight]]
  for (const [a,b] of windows) {
    const backdrop=plan ? glazing ?? wall : wall
    backdrop.surface(a,b,floor+.09,2.67,glazed,.024,plan ? 13 : 17)
    const panes=Math.ceil((b-a)/1.27)
    for(let i=0;i<=panes;i++) {
      const u=a+(b-a)*i/panes
      wall.panel(u-.026,u+.026,floor,2.70,charcoal,.065)
    }
    wall.surface(a,b,1.06,1.12,charcoal,.059,6)
  }
  wall.panel(0,shellLeft,floor,fascia,redBrick,.07,21)
  wall.panel(shellRight,w,floor,fascia,redBrick,.07,21)
  if (!plan) return

  const left=w*plan.left,right=w*plan.right,depth=plan.depth
  wall.deck(left,right,floor,-depth,.18,warm,8)
  wall.deck(left,right,plan.soffit,-depth,0,charcoal,6,[0,-1,0])
  wall.surface(left,right,floor,plan.soffit,warm,-depth,21,.65)
  wall.segment([left,0],[left,-depth]).surface(0,depth,floor,plan.soffit,redBrick,0,21,8)
  wall.segment([right,-depth],[right,0]).surface(0,depth,floor,plan.soffit,warm,0,21,.65)
  for (const u of [doorLeft,doorRight]) wall.panel(u-.04,u+.04,floor,2.67,charcoal,.082)
  wall.surface(doorLeft,doorRight,2.54,2.66,charcoal,.065,6)
  const end=[doorRight-.14,-(doorRight-doorLeft)*.83] as const
  const door=wall.segment([doorRight,0],end)
  const pane=glazing?.segment([doorRight,0],end) ?? door
  pane.surface(.05,door.width-.05,floor+.06,2.49,glazed,0,13)
  for (const u of [.024,door.width-.053]) door.panel(u,u+.04,floor,2.53,charcoal,.048)
  door.panel(0,door.width,2.47,2.53,charcoal,.048)
  door.panel(.16,.19,1.14,1.42,aluminum,.065)
  for (const bay of plan.obstacles) {
    const [a,b]=[bay.left*w,bay.right*w]
    wall.surface(a,b,floor,floor+.98,redBrick,-bay.near,21,.15)
    wall.deck(a,b,floor+.985,-bay.far,-bay.near,warm,20)
  }
  for (const u of [w*.24,w*.57,w*.78]) {
    wall.round(u,-2.1,2.58,2.64,.135,.135,amber,amber,14)
  }
}

function soupWall(wall:Wall,below:number,offset:number,mainBay:boolean) {
  const {width:w,height:h,normal} = wall
  wall.surface(0,w,below,h,grey,0,21,.66)
  for (let y=.83;y<h;y+=1.13) wall.surface(0,w,y,y+.02,charcoal,.018,6)
  if (normal[0]<.24 || normal[2]<.15) {
    if (w>4) framedWindow(wall,w*.32,w*.68,h*.62,h*.74,2,window)
    return
  }
  wall.panel(0,w,3.02,3.52,aluminum,.13)
  if (mainBay) {
    wall.signFace(anamSign('soupShop',offset),Math.min(w*.58,5.5),.52,w*.67,3.29,.146)
    wall.signFace(anamSign('riceShop',offset),w*.31,.46,w*.21,3.29,.146)
    wall.panel(.13,w-.13,h-1.09,h-.17,white,.16)
    wall.signFace(anamSign('soupShop',offset),w-.45,.77,w*.50,h-.65,.18)
  }
  for (let i=0;i<3;i++) {
    const a=(i+.08)/3*w,b=(i+.91)/3*w
    const low=3.94, high=Math.min(h-1.28,5.93)
    framedWindow(wall,a,b,low,high,2,window)
    wall.surface(a,b,low-.063,low+.015,red,.069,6)
    wall.surface(a,b,high-.025,high+.048,red,.069,6)
  }
  if (!mainBay) {
    wall.panel(.04,w-.04,2.92,3.72,navy,.17)
    wall.signFace(anamSign('optician',offset),w*.76,.53,w*.50,3.33,.196)
  }
  wall.surface(w*.43,w-.17,.13,2.99,glazed,.051,17)
  wall.surface(.15,w*.38,.16,2.99,charcoal,.055,16)
  if (mainBay) {
    wall.ramp(.12,w*.46,.16,.89,2.92,2.73,red)
    wall.ramp(.12,w*.46,.16,.89,2.89,2.7,red,-1)
    wall.surface(.12,w*.46,2.62,2.73,red,.89,6)
  }
  for (const u of [.05,.17,.34,.44,.59,.69,.82,.95]) wall.panel(w*u-.032,w*u+.032,.16,3.01,aluminum,.084)
}

function chickenWall(wall:Wall,below:number,offset:number) {
  const {width:w,height:h,normal} = wall
  const street=(normal[0]>.28 && normal[2]>.12) || (normal[0]>.64 && normal[2]<-.22)
  wall.surface(0,w,below,3.11,redBrick,0,21,8)
  wall.surface(0,w,3.11,h,ochre,0,21,8)
  for (let y=3.4;y<h;y+=.49) wall.surface(0,w,y,y+.019,warm,.017,6)
  if (!street) {
    if (w<3.5) return
    for (let i=1;i<=3;i++) framedWindow(wall,w*.37,w*.66,i*h/4+.37,(i+1)*h/4-.38,2,window)
    return
  }
  const levels=[3.73,6.31,8.94]
  for (const [i,y] of levels.entries()) {
    const top=Math.min(y+1.57,h-.40)
    framedWindow(wall,w*.085,w*.69,y,top,i===0 ? 4 : 3,window)
    framedWindow(wall,w*.76,w*.94,y,top,1,window)
  }
  wall.panel(.08,w-.08,7.96,8.69,new Color('#756684'),.085)
  wall.signFace(anamSign('loft',offset),w-.30,.62,w*.50,8.32,.100)
  wall.panel(.09,w*.74,3.05,3.77,new Color('#235747'),.11)
  wall.signFace(anamSign('pilates',offset),w*.62,.53,w*.41,3.39,.13)
  wall.panel(.045,w-.035,2.52,3.09,white,.13)
  wall.signFace(anamSign('chicken',offset),w-.12,.50,w*.50,2.81,.15)
  wall.surface(w*.12,w*.83,.41,2.51,glazed,.06,17)
  wall.surface(w*.15,w*.80,.88,1.72,new Color('#646b58'),.078,6)
  for (const u of [.12,.36,.48,.68,.83]) wall.panel(w*u-.028,w*u+.028,.36,2.53,charcoal,.082)
}

export function anamSouthFrontage(name:string,batch:GeometryBatch,glazing:GeometryBatch|undefined,
 start:Vertex,end:Vertex,normal:Normal,height:number,below:number,offset:number,front?:ShopFront) {
  const wall=new Wall(batch,start,end,normal,height)
  if (name===anamBurgerAddress) {
    const glass=glazing ? new Wall(glazing,start,end,normal,height) : undefined
    const entry=front && Math.hypot(front.x-start[0],front.z-start[2])<.07 ? front : undefined
    burgerWall(wall,glass,below,offset,entry)
  } else if (name===anamSoup) {
    soupWall(wall,below,offset,(start[2]+end[2])*.5>752)
  } else {
    chickenWall(wall,below,offset)
  }
}

type Point = [number,number]

export function anamSouthForecourt(surface:(outline:Point[],lift:number,tint:Color,kind:number)=>void) {
  const strips:Point[][] = [
    [[-559.5,738.5],[-554.5,740.0],[-561.8,749.2],[-567.9,743.9]],
    [[-567.9,743.9],[-561.8,749.2],[-572.1,761.8],[-579.6,756.9]],
    [[-579.6,756.9],[-572.1,761.8],[-579.1,767.8],[-586.7,762.5],[-583.8,755.2]],
  ]
  for (const strip of strips) surface(strip,.135,pavers,8)
  surface([[-583.8,758.4],[-581.1,760.0],[-581.2,760.24],[-584,758.67]],.153,tactile,9)
  surface([[-581.1,760],[-579.4,758.0],[-579.14,758.17],[-581.2,760.24]],.154,tactile,9)
}

export function anamSoupRoof(roof:number,box:(x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void) {
  box(-578.7,roof,749.2,3.3,1.34,3.2,roofConcrete)
  box(-578.7,roof+1.32,749.2,3.56,.14,3.43,white)
}
