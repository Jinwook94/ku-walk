import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  bukaksan2914Depth, bukaksan2914Floor, bukaksan2914Foyer, bukaksan2914Height, bukaksan2914Normal,
  bukaksan2914Planter, bukaksan2914Point, bukaksan2914Recess, bukaksan2914StairBay, bukaksan2914Width,
} from './ku-bukaksan-29-14-layout'
import { drawStripedShutter } from './ku-mihak'
import { mihakPoint, mihakPoles } from './ku-mihak-layout'
import { cable } from './naks-bongcheon-244'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const granite=new Color('#b2acaa')
const seams=new Color('#a69991')
const band=new Color('#a39791')
const limestone=new Color('#c4b8a8')
const dark=new Color('#373936')
const gray=new Color('#7d817d')
const glass=new Color('#5e8285')
const green=new Color('#5e7973')
const foliage=new Color('#566a43')
const silver=new Color('#adaca3')
const apron=new Color('#96958d')
const drain=new Color('#555650')
const paint=new Color('#e1dfd4')
const lamp=new Color('#eee7d5')

function stone(wall:Wall,a:number,b:number,low:number,high:number) {
  wall.surface(a,b,low,high,granite,0,21)
  for(let u=a+1.24;u<b;u+=1.24) wall.surface(u-.006,u+.006,low,high,seams,.008,6)
  for(let y=low+.70;y<high;y+=.70) wall.surface(a,b,y-.007,y+.007,seams,.009,6)
}

function window(wall:Wall,a:number,b:number,y:number,h:number,tint=glass) {
  wall.fixture(a-.084,b+.084,y-.091,y+h+.079,-.03,.125,band)
  wall.glass(a,b,y,y+h,tint,1,.141,.62)
  for(const u of [a,(a+b)*.5,b]) wall.fixture(u-.025,u+.025,y,y+h,.138,.158,silver)
  wall.fixture(a-.091,b+.097,y-.077,y-.020,-.031,.211,limestone)
  wall.fixture(a-.091,b+.097,y+h+.016,y+h+.064,-.02,.171,limestone)
}

export function drawBukaksan2914(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=bukaksan2914Point(u,d)
    return [x,bukaksan2914Floor+y,z]
  }
  const {left,right,doorLeft,doorRight,depth,soffit}=bukaksan2914Foyer
  const w=bukaksan2914Width,back=bukaksan2914Depth,recess=bukaksan2914Recess,wing=bukaksan2914StairBay
  const top=bukaksan2914Height,lowRoof=10.29,stepRoof=12.25
  const outer=new Wall(batch,at(0,0,0),at(w,0,0),bukaksan2914Normal,top)
  const front=new Wall(batch,at(0,recess,0),at(wing,recess,0),bukaksan2914Normal,top)
  const box=(a:number,b:number,near:number,far:number,y:number,high:number,tint:Color,kind=6)=>
    outer.fixture(a,b,y,high,-far,-near,tint,kind)

  // Main front plane is recessed behind the tall narrow stair bay.
  stone(front,0,wing,2.47,lowRoof)
  front.surface(0,wing,3.08,3.39,band,.009,21)
  front.surface(0,wing,6.18,6.51,band,.013,21)
  for(const y of [4.29,7.11]) {
    window(front,1.42,2.84,y,1.04)
    window(front,4.06,5.52,y-.02,1.05)
  }
  front.entrance(.81,3.46,9.02,10.18,.97,band,gray)
  const balcony=front.segment([3.43,-.99],[.84,-.99])
  balcony.glass(.06,balcony.width-.05,0,1.10,glass,1,.018,.62)
  for(let u=.82;u<3.51;u+=.17) front.fixture(u-.013,u+.013,9.14,9.79,.10,.14,silver)
  front.fixture(.74,3.54,9.76,9.824,.092,.154,silver)
  front.fixture(.69,3.59,10.112,10.286,-.097,.32,gray)
  window(front,4.26,5.60,9.13,1.05)
  outer.deck(0,wing,lowRoof,-back,-recess,gray,20)
  box(2.44,wing+.05,recess+.53,back-.42,lowRoof,stepRoof,granite,21)
  box(2.36,wing+.10,recess+.46,back-.34,stepRoof-.139,stepRoof+.043,gray)
  const setBack=new Wall(batch,at(2.44,recess+.51,0),at(wing,recess+.51,0),bukaksan2914Normal,top)
  window(setBack,.35,1.81,10.90,.94,green)
  window(setBack,2.37,3.57,10.95,.82)
  for(let u=.29;u<1.96;u+=.17) front.fixture(u-.012,u+.012,lowRoof,lowRoof+.57,.035,.074,silver)
  front.fixture(.21,2.04,lowRoof+.56,lowRoof+.613,.023,.082,silver)

  stone(outer,wing,w,-.32,top-.17)
  const stairLeft=8.06,stairRight=w-.44
  outer.fixture(stairLeft-.108,stairRight+.108,2.03,top-.31,-.018,.13,band)
  for(const [i,y] of [2.16,4.77,7.43,10.10].entries()) {
    outer.glass(stairLeft,stairRight,y,y+2.45,green,1,.142,.59)
    outer.fixture(stairLeft,stairRight,y+.33,y+.381,.144,.177,silver)
    outer.fixture(stairLeft,stairRight,y+2.39,y+2.45,.139,.188,silver)
    outer.fixture(stairLeft+1.17,stairLeft+1.207,y,y+.376,.144,.18,silver)
    if(i%2===0) outer.surface(stairLeft+.036,stairLeft+1.152,y+.031,y+.313,dark,.185,6)
  }
  outer.fixture(wing-.08,w+.07,top-.205,top-.021,-.057,.26,gray)
  outer.deck(wing,w,top-.027,-back,.018,gray,20)

  const cheeks=[
    {wall:outer.segment([wing,0],[wing,-recess]),high:top-.05,detail:false},
    {wall:outer.segment([0,-recess],[0,-back]),high:lowRoof,detail:true},
    {wall:outer.segment([w,-back],[w,0]),high:top-.05,detail:true},
    {wall:outer.segment([0,-back],[w,-back]),high:lowRoof,detail:true},
  ]
  for(const {wall:skin,high,detail} of cheeks) {
    stone(skin,0,skin.width,-.35,high)
    skin.fixture(0,skin.width,high-.13,high+.036,-.033,.146,gray)
    if(detail) for(const y of [3.87,6.52,9.09]) for(let u=1.31;u<skin.width-1.66;u+=3.55) {
      window(skin,u,u+1.28,y,.95)
    }
  }

  front.fixture(0,.36,-.21,2.49,-.138,.086,granite,21)
  front.fixture(4.21,left,-.21,2.49,-.138,.086,granite,21)
  front.fixture(right,wing,-.21,2.49,-.138,.086,granite,21)
  drawStripedShutter(front,.40,4.19,.061)
  front.fixture(.36,4.234,2.26,2.48,-.049,.197,band)
  front.disc(3.53,2.72,.038,.137,limestone)
  front.disc(3.53,2.72,.052,.105,lamp)
  front.signFace(anamSign('bukaksan2914Number',storefrontCount),.259,.207,.181,1.88,.097)
  front.shopfront(left,right,0,2.39,(doorLeft+doorRight)*.5,doorRight-doorLeft,dark,green,-.093,true)
  const leaf=front.segment([doorRight-.027,.016],[doorRight-.10,-1.15])
  leaf.glass(.043,1.123,.12,2.16,glass,1,.021,.53)
  for(const u of [.038,1.123]) leaf.fixture(u-.019,u+.021,.05,2.255,-.013,.046,silver)
  for(const y of [.71,1.38]) leaf.fixture(.047,1.109,y-.019,y+.019,-.016,.037,silver)
  box(left,right,recess-.30,recess+.023,-.22,0,apron,21)
  front.deck(left,right,0,-depth,0,green,45)
  front.deck(left,right,soffit,-depth,0,limestone,6,[0,-1,0])
  box(left-.063,left+.01,recess,recess+depth,0,soffit,granite,21)
  box(right-.01,right+.067,recess,recess+depth,0,soffit,granite,21)
  box(left,right,recess+depth-.05,recess+depth,0,soffit,limestone,21)
  const inner=front.segment([right-.05,-depth+.083],[left+.05,-depth+.083])
  inner.shopfront(.27,2.24,.06,2.25,1.22,1.37,dark,glass,.025)
  box(4.94,6.20,recess+.95,recess+1.08,soffit-.052,soffit-.011,lamp,14)

  const mail=outer.segment([wing,-.20],[wing,-2.31])
  mail.fixture(.25,1.99,1.19,1.79,-.014,.042,dark)
  for(let column=0;column<6;column++) for(let row=0;row<3;row++) {
    const u=.287+column*.277,y=1.225+row*.181
    mail.fixture(u,u+.250,y,y+.151,.046,.071,gray)
    mail.fixture(u+.061,u+.177,y+.077,y+.102,.072,.081,dark)
  }

  const p=bukaksan2914Planter
  box(p.left,p.right,p.near,p.far,-.24,.41,band,21)
  box(p.left-.021,p.right+.03,p.near-.035,p.far+.022,.399,.45,limestone,21)
  box(p.left+.05,p.right-.05,p.near+.05,p.far-.035,.452,.465,apron)
  for(let u=p.left+.16,i=0;u<p.right-.08;u+=.35,i++) {
    outer.leaves(u,.38,.445,.75+.23*Math.sin(i*1.44),.45)
    if(i%3===0) tube(batch,at(u,-.37,.49),at(u+.114,-.47,1.21),.015,foliage,.014,6)
  }
}

export function drawBukaksan2914Street(
  batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number,ink:Color,kind:number)=>void,
) {
  const polygon=(outline:[number,number][],lift:number,ink:Color,kind:number)=>
    pave(outline.map(([u,d])=>bukaksan2914Point(u,d)),lift,ink,kind)
  const strip=(a:number,b:number,c:number,d:number,lift:number,ink:Color,kind:number)=>
    polygon([[a,c],[b,c],[b,d],[a,d]],lift,ink,kind)
  polygon([[-.59,-1.87],[7.18,-1.52],[7.19,2.63],[-.59,2.65]],.077,apron,21)
  strip(.42,1.69,1.44,1.94,.085,drain,6)
  for(let u=.48;u<1.65;u+=.16) strip(u,u+.027,1.49,1.898,.089,dark,6)
  strip(7.14,bukaksan2914Width+.22,-1.52,.11,.073,apron,21)
  const firstPole=mihakPoles[0]
  const [px,pz]=mihakPoint(firstPole.u,firstPole.d)
  const poleY=geo.meshHeight(px,pz)
  for(const [index,u] of [7.25,7.62,7.90].entries()) {
    const [x,z]=bukaksan2914Point(u,.065)
    cable(batch,[px+.12,poleY+6.88+index*.13,pz],[x,bukaksan2914Floor+6.51+index*.12,z],.24+index*.055,.014)
  }

  // Angled curb bays immediately north of the raised driveway.
  polygon([[-7.80,-2.26],[-.64,-2.24],[-.64,1.07],[-7.88,.45]],.080,apron,21)
  for(const u of [-7.63,-5.18,-2.66]) {
    polygon([[u-.047,-2.21],[u+.043,-2.21],[u+.81,.39],[u+.73,.421]],.093,paint,7)
  }
}
