import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import {
  jongamAlleyFenceLength, jongamAlleyFencePoint, jongamAlleyUtility, jongamAlleyWall, jongamAlleyWallNormal, jongamAlleyWallPoint, type JongamAlleyHome,
} from './ku-jongam-alley-layout'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,pigment:Color,kind:number)=>void

const warmBrick = new Color('#af8366')
const redBrick = new Color('#774638')
const slate = new Color('#5f6464')
const foundation = new Color('#4b6060')
const white = new Color('#ceccc1')
const stone = new Color('#827c6f')
const frame = new Color('#59625e')
const dark = new Color('#343d3a')
const glass = new Color('#4f6867')
const cap = new Color('#aaa99d')
const paving = new Color('#858178')
const paint = new Color('#c7c4b2')
const wire = new Color('#30332f')
const fenceGreen = new Color('#568061')
const yellowSleeve = new Color('#ba9135')

const materials = {
  'orange-brick':warmBrick,
  'red-brick':redBrick,
  'dark-stone':slate,
}

export function jongamAlleyRoof(home:JongamAlleyHome) {
  return home==='red-brick'?foundation:home==='orange-brick'?stone:slate
}

function window(wall:Wall,left:number,right:number,low:number,high:number,trim:Color,grille=false) {
  wall.fixture(left-.046,right+.046,low-.047,high+.044,-.06,.033,trim)
  wall.glass(left,right,low,high,glass,2,.037,.52)
  wall.fixture((left+right)*.5-.014,(left+right)*.5+.014,low,high,.025,.063,trim)
  wall.fixture(left-.087,right+.087,low-.071,low-.022,.012,.102,cap)
  if (grille) {
    for(let x=left+.09;x<right-.041;x+=.17) wall.surface(x,x+.019,low+.05,high-.03,foundation,.068,6)
    for(let y=low+.12;y<high-.04;y+=.18) wall.surface(left,right,y,y+.021,foundation,.071,6)
  }
}

export function jongamAlleyHomeWall(wall:Wall,home:JongamAlleyHome,foot:number,centerX:number) {
  const {width:w,height:h,normal}=wall
  const floor=Math.max(0,foot)
  const stoneClad=home==='dark-stone'
  const red=home==='red-brick'
  const material=materials[home]
  wall.surface(0,w,0,h,material,0,stoneClad?21:23,stoneClad?2:1.32)
  wall.fixture(0,w,h-.19,h+.071,-.05,red?.23:.12,stoneClad?slate:white,6)
  wall.surface(0,w,0,floor+(red?.43:.26),red?foundation:stone,.014,21,1)
  if (w<2.75) return

  if (red) {
    wall.fixture(0,w,floor+2.31,floor+2.99,-.015,.083,white,6)
    const bays=Math.max(1,Math.round(w/3.45))
    for(let i=0;i<bays;i++) {
      const center=(i+.52)*w/bays
      const half=Math.min(1.06,w/bays*.31)
      window(wall,center-half,center+half,floor+.81,floor+2.00,dark,true)
      window(wall,center-half,center+half,floor+3.71,floor+5.09,frame)
    }
    if(normal[0]<-.6 && w>10) {
      const pipe=w*.67
      wall.fixture(pipe-.034,pipe+.035,floor+.22,h-.13,.028,.108,cap)
    }
    if(normal[2]<-.52 && w>3.6) wall.shopfront(w*.56,w*.86,floor+.03,floor+2.17,w*.71,.84,dark,glass,.051)
    return
  }

  if (!stoneClad && normal[2]>.7 && w<9.4) {
    if (centerX>-208.4) {
      for (const rise of [2.30,5.05,7.88]) window(wall,w*.47,w*.59,floor+rise,floor+rise+.49,white,true)
      wall.fixture(w*.72,w*.98,floor+.62,floor+.70,-.02,.12,dark)
      for (let meter=.75;meter<.96;meter+=.052) {
        wall.fixture(w*meter,w*(meter+.046),floor+.70,floor+.96,.003,.137,stone,6)
      }
    }
    return
  }
  const inset=stoneClad?.85:1.28
  const bays=Math.max(1,Math.round((w-inset)/3.1))
  const span=w/bays
  for(let level=0;level<3;level++) {
    const y=floor+.95+level*2.83
    if(y+1.35>h-.25) break
    for(let i=0;i<bays;i++) {
      const center=(i+.51)*span
      const half=Math.min(stoneClad?.78:1.05,span*.30)
      window(wall,center-half,center+half,y,y+1.33,stoneClad?dark:white)
      if(!stoneClad && normal[0]<-.65 && level>0 && i%2===0) {
        wall.fixture(center-half-.13,center+half+.13,y-.42,y-.22,-.09,.49,stone,21,1)
        wall.fixture(center-half-.13,center+half+.13,y+.40,y+.45,.44,.49,slate)
        for(let bar=center-half-.09;bar<center+half+.1;bar+=.17) wall.fixture(bar,bar+.022,y-.22,y+.43,.447,.487,slate)
      }
    }
  }
}

export function drawJongamAlley(batch:GeometryBatch,geo:Geography,pave:Pave) {
  pave([[-212.25,-214.76],[-211.3,-219.90],[-203.2,-222.39],[-198.95,-214.23],[-200.5,-209.12]],.192,paving,4)
  for (const [x,z] of [[-202.0,-214.1],[-203.12,-216.29],[-204.30,-218.46]]) {
    pave([[x,z],[x+.045,z+.077],[x-3.06,z+1.19],[x-3.11,z+1.11]],.224,paint,5)
  }

  const ground=(s:number)=>geo.meshHeight(...jongamAlleyWallPoint(s))+.12
  const vertex=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=jongamAlleyWallPoint(s,d)
    return [x,y,z]
  }
  const {cap:wallCap}=jongamAlleyWall
  const s=1.76,signY=ground(s)
  const wall=new Wall(batch,vertex(s-.97,-.09,signY),vertex(s+.97,-.09,signY),jongamAlleyWallNormal,wallCap)
  wall.fixture(0,1.94,1.12,1.59,-.01,.022,white,6)
  wall.signFace(anamSign('jongamAlleyLanguageSign',geo.data.storefronts?.length ?? 0),1.85,.40,.97,1.355,.031)

  const {station,depth}=jongamAlleyUtility
  const poleBase=geo.meshHeight(...jongamAlleyWallPoint(station,depth))+.18
  const poleTop=poleBase+8.6
  for (const [bottom,top,radius,tint] of [[0,.88,.131,yellowSleeve],[.88,8.6,.123,cap]] as const) {
    tube(batch,vertex(station,depth,poleBase+bottom),vertex(station,depth,poleBase+top),radius,tint,radius*.72,10)
  }
  for (const y of [.24,.53,.80]) {
    tube(batch,vertex(station,depth-.128,poleBase+y-.22),vertex(station+.10,depth-.095,poleBase+y-.02),.048,wire,.031,6)
  }
  for (const offset of [-.23,.31]) {
    const connection=(t:number)=>vertex(station+19*t,depth-9*t+offset,poleTop+.12*t-.97*t*(1-t)+offset)
    for(let i=0;i<10;i++) tube(batch,connection(i/10),connection((i+1)/10),.012,wire,.012,5)
  }

  const fencePoint=(u:number,lift:number):Vertex=>{
    const [x,z]=jongamAlleyFencePoint(u)
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  for (let u=0;u<=jongamAlleyFenceLength;u+=.27) {
    const post=Math.round(u/.27)%6===0
    tube(batch,fencePoint(u,.40),fencePoint(u,1.70),post?.036:.012,fenceGreen,post?.031:.012,5)
  }
  for (const lift of [.43,.77,1.1,1.43,1.69]) {
    for(let u=0;u<jongamAlleyFenceLength;u+=1) tube(batch,fencePoint(u,lift),fencePoint(u+1,lift),.017,fenceGreen,.017,5)
  }
  const plinth=new Wall(batch,fencePoint(0,0),fencePoint(jongamAlleyFenceLength,0),[.997,0,-.080],.44)
  plinth.fixture(0,plinth.width,-.04,.42,-.16,.12,cap,21,1)

}
