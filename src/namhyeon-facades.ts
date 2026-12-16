import { dosirakInterior, kikoInterior } from './namhyeon-shop-interiors'
import type { GeometryBatch } from './meshes'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { naksLabels } from './neighborhood-labels'

const cream=new Color('#b9b6ac')
const limestone=new Color('#c8c3b7')
const granite=new Color('#9e9b94')
const ash=new Color('#777671')
const white=new Color('#d5d8d0')
const coal=new Color('#333738')
const brown=new Color('#69574c')
const pinkTile=new Color('#a27878')
const beigeTile=new Color('#a89a8a')
const teal=new Color('#518382')
const paleBlue=new Color('#6799ae')
const blue=new Color('#386483')
const glass=new Color('#354b50')
const silver=new Color('#a8acaa')
const amber=new Color('#b87440')
const green=new Color('#316047')
const red=new Color('#7b282a')
const ochre=new Color('#d4a916')

function pane(wall:Wall,l:number,r:number,low:number,high:number,frame:Color=coal,tint:Color=glass,panes=2,depth=.092) {
  wall.panel(l-.039,r+.039,low-.046,high+.042,frame,depth-.014)
  wall.glass(l,r,low,high,tint,1,depth,.74)
  for(let i=1;i<panes;i++){
    const x=l+(r-l)*i/panes
    wall.panel(x-.021,x+.023,low,high,frame,depth+.021)
  }
}

function curtain(wall:Wall,l:number,r:number,base:number,top:number,rows:number,bays:number,tint:Color,frame:Color,depth=.105) {
  if(r-l<.25 || top<=base)return
  const dy=(top-base)/rows
  for(let i=0;i<rows;i++){
    const lower=base+dy*i
    const tone=i%3===1 ? tint.clone().lerp(teal,.12) : tint
    pane(wall,l,r,lower+.049,lower+dy-.037,frame,tone,bays,depth)
  }
}

function door(wall:Wall,l:number,r:number,floor:number,top:number,frame:Color=coal) {
  wall.shopfront(l,r,floor,top,(l+r)*.5,Math.min(1.32,r-l-.17),frame,glass,.125)
}

function plaque(wall:Wall,key:keyof typeof naksLabels,offset:number,x:number,y:number,depth=.157) {
  wall.naksSign(key,offset,x,y,depth)
}

function sideWindows(wall:Wall,first:number,step:number,bays:number,tint:Color){
  const {width:w,height:h}=wall
  if(w<4.5)return
  for(let y=first;y<h-1.3;y+=step){
    for(let i=0;i<bays;i++){
      const center=w*(i+1)/(bays+1)
      const half=Math.min(.61,w/(bays+1)*.34)
      pane(wall,center-half,center+half,y,y+1.25,coal,tint)
    }
  }
}

function taeyang(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,granite,0,21,2.3)
  if(!front){sideWindows(wall,2.02,3.14,2,glass);return}
  for(let i=0;i<4;i++){
    const low=3.91+i*(h-3.97)/4
    const columns=i===0?[.10,.26,.70,.873]:[.11,.294,.466,.656,.872]
    for(const u of columns){
      const x=w*u
      wall.fixture(x-.54,x+.54,low-.16,low+1.58,.006,.159,limestone,21)
      pane(wall,x-.38,x+.38,low+.06,low+1.37,coal,glass,2,.179)
    }
    wall.fixture(.02,w-.04,low+1.83,low+1.94,.011,.21,cream,21)
  }
  door(wall,.44,w*.422,.22,2.73)
  door(wall,w*.502,w*.698,.27,2.48)
  wall.fixture(w*.472,w*.739,2.46,3.07,-.018,.207,coal)
  plaque(wall,'namhyeonTaeyang',offset,w*.61,2.77,.223)
  wall.fixture(w*.759,w*.977,.17,2.65,.021,.114,silver)
  for(let y=.20;y<2.61;y+=.079)wall.panel(w*.771,w*.965,y,y+.012,ash,.128)
  wall.fixture(0,w,.014,.232,-.039,.72,granite,21)
}

function donghae(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch) {
  const {width:w,height:h}=wall
  wall.surface(0,w,front?2.68:0,h,beigeTile,0,23,1.8)
  if(!front){sideWindows(wall,3.57,3.16,2,glass);return}
  for(const [l,r] of [[0,.263],[.636,1]])wall.surface(w*l,w*r,0,2.68,beigeTile,0,23,1.8)
  wall.fixture(.32,w*.183,3.02,h-.29,-.039,.174,ash,21)
  curtain(wall,.45,w*.163,3.29,h-.52,10,1,paleBlue,coal,.193)
  for(let i=0;i<4;i++){
    const low=4.25+i*(h-4.29)/4
    pane(wall,w*.226,w*.535,low,low+1.37,coal,i===3?teal:glass,3)
    pane(wall,w*.569,w*.932,low,low+1.37,coal,i===3?teal:glass,3)
  }
  plaque(wall,'namhyeonAngang',offset,w*.588,10.14,.126)
  door(wall,w*.043,w*.225,.22,2.79)
  if(glazing)dosirakInterior(wall,offset,glazing)
  else door(wall,w*.263,w*.636,.16,2.63,brown)
  wall.fixture(w*.247,w*.655,2.60,2.74,-.014,.76,amber,21)
  wall.fixture(w*.261,w*.647,2.76,3.73,.052,.176,white)
  plaque(wall,'namhyeonDosirak',offset,w*.461,3.21,.195)
  pane(wall,w*.668,w*.951,.24,2.54,brown,paleBlue,2,.104)
  wall.panel(w*.665,w*.959,2.29,2.75,red,.123)
  wall.panel(w*.672,w*.942,.31,1.90,silver,.135)
}

function noroo(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,pinkTile,0,23,1.84)
  if(!front){sideWindows(wall,2.41,3.19,2,glass);return}
  for(let i=0;i<4;i++){
    const y=3.93+i*(h-4.11)/4
    for(const u of [.198,.492,.798]){
      const half=w*(i%2?.087:.10)
      pane(wall,w*u-half,w*u+half,y,y+1.33,brown,glass,i%2+2)
    }
  }
  door(wall,w*.051,w*.928,.13,2.71,brown)
  wall.fixture(w*.032,w*.966,2.73,3.60,-.025,.37,green,21)
  plaque(wall,'namhyeonNoroo',offset,w*.494,3.19,.388)
  const shades=[white,paleBlue,green,amber,ash]
  for(const [i,u] of [.104,.148,.194,.242,.288,.351,.401,.441,.769,.82,.866].entries()){
    const x=w*u
    for(let row=0;row<3;row++){
      const y=.17+row*.34
      wall.round(x,.30+(i%2)*.13,y,y+.23,.101,.108,shades[(i+row)%shades.length])
    }
  }
}

function loujan(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,granite,0,21,2.0)
  if(!front){sideWindows(wall,3.88,3.58,Math.max(2,Math.round(w/6)),teal);return}
  wall.surface(w*.114,w*.896,.33,h-.29,coal,.032,20)
  curtain(wall,w*.132,w*.871,4.50,h-.51,15,8,teal,coal,.126)
  for(const y of [3.47,7.53,11.55,15.59,19.64]){
    wall.fixture(w*.128,w*.886,y,y+.53,.049,.225,coal,21)
  }
  door(wall,w*.149,w*.663,.31,3.28,silver)
  door(wall,w*.689,w*.873,.30,3.24,silver)
  wall.shopAwning(w*.687,w*.876,3.18,2.78,.87,green,green)
  wall.fixture(w*.114,w*.894,.034,.306,-.065,.58,brown,20)
  plaque(wall,'namhyeonLoujan',offset,w*.498,3.75,.245)
  plaque(wall,'namhyeonLoujan',offset,w*.497,11.86,.242)
}

function kiko(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch) {
  const {width:w,height:h}=wall
  wall.surface(0,w,front?2.74:0,h,limestone,0,21,2.0)
  if(!front){sideWindows(wall,1.31,2.86,2,glass);return}
  for(const [l,r] of [[0,.219],[.716,1]])wall.surface(w*l,w*r,0,2.74,limestone,0,21,2.0)
  for(let i=0;i<3;i++){
    const low=3.57+i*(h-3.44)/3
    pane(wall,w*.191,w*.679,low,low+1.27,brown,i===2?teal:glass,7)
    pane(wall,w*.802,w*.932,low+.092,low+1.34,brown,glass,2)
  }
  door(wall,w*.027,w*.207,.25,2.70)
  if(glazing)kikoInterior(wall,glazing)
  else door(wall,w*.219,w*.716,.29,2.72)
  door(wall,w*.742,w*.953,.21,2.70)
  const l=w*.277,r=w*.479
  wall.fixture(l,r,2.58,3.48,-.027,.453,amber,21)
  for(const [a,b] of [[l,l+.71],[r-.68,r]]) {
    wall.fixture(a,b,.173,2.60,-.017,.440,amber,21)
    wall.panel(a+.094,b-.08,.312,2.26,brown,.448)
    wall.panel(a+.108,b-.094,.326,2.245,amber,.462)
  }
  if(!glazing)pane(wall,l+.72,r-.69,.28,2.56,coal,glass,2,.202)
  plaque(wall,'namhyeonKiko',offset,(l+r)*.5,3.102,.472)
}

function gwangil(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,cream,0,21,2.2)
  if(!front){sideWindows(wall,1.58,3.20,2,glass);return}
  curtain(wall,w*.058,w*.873,3.89,h-.36,10,12,teal,ash,.111)
  for(const y of [4.10,7.71,11.48]){
    wall.fixture(w*.044,w*.885,y-.07,y+.06,.08,.155,silver,20)
  }
  plaque(wall,'namhyeonStudyCafe',offset,w*.380,7.89,.179)
  const shops=[
    [.048,.300,'namhyeonLeeds',green],
    [.328,.641,'namhyeonJung',red],
    [.660,.877,'namhyeonSolPharmacy',new Color('#3b92ae')],
  ] as const
  for(const [l,r,key,tint] of shops){
    door(wall,w*l,w*r,.24,2.88,tint)
    wall.fixture(w*l-.034,w*r+.039,2.85,3.48,.023,.201,tint,21)
    plaque(wall,key,offset,w*(l+r)*.5,3.19,.219)
  }
  door(wall,w*.891,w*.981,.26,2.72)
  wall.fixture(w*.043,w*.878,.045,.250,-.032,.45,granite,21)
}

function taerim(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,white,0,23,1.8)
  if(!front){
    if(w>6.7&&wall.normal[0]>.82){
      curtain(wall,.34,w*.53,3.81,h-.35,19,Math.max(4,Math.round(w/1.7)),blue,coal,.119)
    }else sideWindows(wall,4.61,3.62,2,blue)
    return
  }
  curtain(wall,w*.108,w*.802,3.72,h-.58,20,14,blue,coal,.144)
  for(const [i,y] of [7.42,11.43,15.45,19.33].entries()){
    wall.fixture(w*.105,w*.809,y+.88,y+.969,.078,.173,ash,21)
    if(i===0)plaque(wall,'namhyeonOrtho',offset,w*.411,y,.181)
    if(i===1)plaque(wall,'namhyeonEyes',offset,w*.411,y,.181)
  }
  for (const [i,key] of ['namhyeonAiBom','namhyeonOrtho','namhyeonEyes','namhyeonTaerim'].entries()){
    wall.fixture(w*.812,w*.973,5.11+i*.68,5.73+i*.68,.065,.161,coal)
    plaque(wall,key as keyof typeof naksLabels,offset,w*.891,5.418+i*.68,.172)
  }
  door(wall,w*.096,w*.568,.24,2.89)
  wall.fixture(w*.091,w*.578,2.94,3.57,-.04,.254,green,20)
  plaque(wall,'namhyeonNonghyup',offset,w*.339,3.27,.268)
  door(wall,w*.596,w*.764,.25,2.91,silver)
  door(wall,w*.79,w*.968,.20,2.76)
  wall.fixture(w*.772,w*.977,2.80,3.37,.03,.223,cream,21)
  plaque(wall,'namhyeonAiBom',offset,w*.869,3.09,.242)
}

function mega(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,cream,0,21,2.0)
  if(!front){sideWindows(wall,2.04,3.81,2,teal);return}
  for(const y of [4.44,8.07])pane(wall,.46,w-.58,y,y+1.55,coal,teal,4)
  door(wall,.38,w*.687,.21,2.73,coal)
  door(wall,w*.716,w*.976,.17,2.69,blue)
  wall.fixture(.31,w*.700,2.72,3.51,-.026,.227,ochre,20)
  plaque(wall,'namhyeonMega',offset,w*.391,3.12,.243)
  plaque(wall,'namhyeonPhone',offset,w*.822,3.06,.165)
}

const facades=new Map<string,(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch)=>void>([
  ['태양빌딩',taeyang],['동해빌딩',donghae],['남부순환로 2046',noroo],['로잔빌딩',loujan],
  ['남부순환로 2050',kiko],['광일빌딩',gwangil],['태림빌딩',taerim],['남부순환로 2060',mega],
])
export const hasNamhyeonFacade=(name:string)=>facades.has(name)
export function namhyeonFacade(wall:Wall,name:string,offset:number,glazing?:GeometryBatch) {
  facades.get(name)?.(wall,offset,wall.normal[2]<-.91&&wall.width>7.8,glazing)
}
