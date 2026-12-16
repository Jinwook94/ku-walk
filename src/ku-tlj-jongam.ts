import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  nakwonCorner, nakwonCornerRadius, nakwonDepth, nakwonFrontWidth, nakwonHeight,
  nakwonNormal, nakwonPlanter, nakwonPoint, nakwonWidth, tljCases,
  tljCounter, tljDeck, tljFloor, tljIsland, tljRoom, tljWallRack,
} from './ku-tlj-jongam-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { kuSidewalkPavers } from './ku-street-materials'
import { tube } from './traffic-fixtures'

const granite=new Color('#c2bdb3')
const mortar=new Color('#a8a398')
const ledge=new Color('#a5a197')
const dark=new Color('#343837')
const steel=new Color('#aca9a0')
const glass=new Color('#73989a')
const shopGlass=new Color('#628071')
const stairGlass=new Color('#739193')
const canvas=new Color('#b4a082')
const awningEdge=new Color('#945d47')
const terraceWood=new Color('#76564a')
const terracePlanks=['#77574c','#6f5249','#815e4f'].map(tint=>new Color(tint))
const cream=new Color('#d4c5a5')
const floorTile=new Color('#b4a48f')
const tileJoint=new Color('#93816e')
const oak=new Color('#9a734b')
const woodDark=new Color('#6b4d32')
const tray=new Color('#534537')
const light=new Color('#ffebbc')
const paintedMetal=new Color('#9ba8a4')
const condenser=new Color('#c2b9a5')
const grille=new Color('#76766c')
const sidewalk=new Color('#b2aa99')
const greenPavers=new Color('#788676')
const bread=['#bf893e','#a76729','#d6a362','#d5a259','#95612f'].map(tint=>new Color(tint))
const shutterStripe=['#b6b7b1','#a6afaf','#b9a9a0','#c6a847','#a4afb4'].map(tint=>new Color(tint))

function stone(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,granite,0,21)
  for(let u=left+.89;u<right;u+=.89) wall.surface(u-.006,u+.006,low,high,mortar,.006,6)
  for(let y=low+.54;y<high;y+=.54) wall.surface(left,right,y-.004,y+.004,mortar,.008,6)
}

function window(wall:Wall,left:number,right:number,y:number,height:number,unit=false) {
  wall.fixture(left-.048,right+.052,y-.053,y+height+.068,-.032,.044,dark)
  wall.glass(left,right,y,y+height,glass,1,.054,.65)
  wall.fixture(left-.035,right+.033,y-.051,y-.008,.039,.132,ledge)
  wall.fixture(left,right,y+.17,y+.207,.052,.081,dark)
  wall.fixture(right-.64,right-.603,y+.18,y+height,.051,.079,dark)
  if(!unit) return
  const u=right-.59
  wall.fixture(u-.42,u+.41,y-.55,y-.075,.088,.393,condenser)
  wall.fixture(u-.45,u+.45,y-.576,y-.533,.044,.459,grille)
  wall.disc(u-.115,y-.316,.402,.174,grille)
  for(let i=0;i<8;i++) {
    const v=(i-3.5)*.039,span=Math.sqrt(.169*.169-v*v)
    wall.surface(u-.115-span,u-.115+span,y-.320+v,y-.313+v,steel,.408,6)
  }
  for(const x of [u-.32,u+.34]) wall.fixture(x-.015,x+.015,y-.766,y-.553,.074,.14,grille)
}

export function drawNakwonBuilding(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,storefrontCount:number) {
  const {left,right,doorLeft,doorRight,depth,soffit}=tljRoom
  const w=nakwonWidth,back=nakwonDepth,roof=nakwonHeight-.37
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=nakwonPoint(u,d)
    return [x,tljFloor+y,z]
  }
  const front=new Wall(batch,at(0,0,0),at(w,0,0),nakwonNormal,roof)
  const box=(l:number,r:number,a:number,b:number,low:number,high:number,tint:Color,kind=6)=>
    front.fixture(l,r,low,high,-b,-a,tint,kind)
  const deck=(l:number,r:number,a:number,b:number,y:number,tint:Color,kind=6)=>
    front.deck(l,r,y,-b,-a,tint,kind)
  const label=(name:Parameters<typeof anamSign>[0])=>anamSign(name,storefrontCount)

  const straight=nakwonFrontWidth
  stone(front,0,straight,2.63,roof)
  front.fixture(0,straight,-.57,.016,-.15,.04,ledge,21)
  for(let i=0;i<4;i++) {
    const y=4.18+i*2.57
    for(const [l,r] of [[3.12,5.42],[6.57,8.69],[9.90,11.25]]) window(front,l,r,y,1.10,i<3)
  }
  front.round(1.19,.016,3.20,3.64,.56,.56,granite,ledge,21)
  front.curvedGlass(1.19,.527,3.62,roof+.12,stairGlass,7,.46)
  front.fixture(.39,2.02,roof+.02,roof+.17,-.063,.72,ledge,21)
  front.fixture(0,straight,roof-.17,roof-.01,-.049,.18,ledge,21)
  deck(0,straight,0,back,roof,grille,20)
  deck(straight,w,nakwonCornerRadius,back,roof,grille,20)
  box(2.30,w-.17,nakwonCornerRadius+.08,back-.14,roof,roof+.33,granite,21)
  box(2.30,straight,.24,nakwonCornerRadius+.08,roof,roof+.33,granite,21)

  for(let i=1;i<nakwonCorner.length;i++) {
    const [u,d]=nakwonCorner[i-1],[nextU,nextD]=nakwonCorner[i]
    const curve=front.segment([u,-d],[nextU,-nextD])
    stone(curve,0,curve.width,-.47,roof)
    if(i>1 && i<7) for(const y of [4.27,6.84,9.41,11.98]) {
      curve.surface(0,curve.width,y-.056,y+1.01,dark,.016,6)
      curve.surface(.008,curve.width-.008,y,y+.95,glass,.024,22,.47)
    }
    curve.fixture(0,curve.width,roof-.169,roof,-.009,.12,ledge,21)
    batch.tri(at(straight,nakwonCornerRadius,roof),at(u,d,roof),at(nextU,nextD,roof),grille,[0,1,0],20)
  }
  box(.26,2.27,.22,2.56,roof,roof+.38,granite,21)

  for(const [l,r] of [[0,.20],[2.40,2.68],[5.13,5.47],[right,straight]])
    front.fixture(l,r,-.28,2.75,-.22,.084,granite,21)
  front.shopfront(.24,2.39,0,2.42,1.29,1.59,dark,shopGlass,-.082)
  front.fixture(.10,2.56,2.43,3.13,-.05,.25,granite,21)
  front.fixture(.016,2.65,3.09,3.226,-.04,.39,ledge,21)
  for(const [l,r] of [[.34,1.00],[1.43,2.19]]) front.surface(l,r,.80,1.01,cream,-.023,6)
  front.signFace(label('nakwonNumber'),.19,.22,2.543,1.77,.099)

  front.fixture(2.69,5.11,.02,2.46,-.138,.011,steel)
  for(let i=0;i<42;i++) {
    const y=.043+i*.056
    const tint=i%11===2?shutterStripe[3]:i%11===6?shutterStripe[2]:shutterStripe[i%3===0?4:0]
    front.surface(2.715,5.087,y,y+.042,tint,.017,6)
    front.surface(2.715,5.087,y+.043,y+.050,shutterStripe[1],.019,6)
  }
  for(const [l,r] of [[left,doorLeft],[doorRight,right]]) {
    front.translucentPane(glazing,l,r,.16,2.17,shopGlass,-.019,.20)
    front.fixture(l,r,.012,.165,-.045,.022,woodDark)
  }
  front.translucentPane(glazing,left,right,2.17,2.57,shopGlass,-.019,.24)
  for(const u of [left,7.28,8.92,doorLeft,doorRight,right])
    front.fixture(u-.035,u+.034,.012,2.58,-.046,.026,woodDark)
  for(const y of [2.17,2.57]) front.fixture(left,right,y-.027,y+.027,-.047,.028,woodDark)
  const leaf=front.segment([doorRight-.04,-.026],[doorRight-.10,-.78])
  leaf.translucentPane(glazing,.035,.684,.116,2.13,shopGlass,.019,.22)
  for(const u of [.036,.69]) leaf.fixture(u-.025,u+.025,.026,2.16,-.023,.033,woodDark)
  leaf.fixture(.017,.716,.962,1.006,.028,.067,steel)
  for(const [l,r] of [[5.49,9.18],[9.69,11.54]]) {
    front.ramp(l,r,.042,1.13,2.61,2.28,canvas)
    front.ramp(l,r,.039,1.127,2.59,2.26,canvas,-1)
    front.fixture(l,r,2.17,2.28,1.099,1.147,awningEdge)
  }
  front.fixture(6.48,11.84,3.063,3.114,-.022,.090,ledge)
  front.signFace(label('tljLetters'),4.91,.49,8.58,3.182,.189)
  front.signFace(label('tljCafe'),.54,.31,11.10,3.09,.166)
  const blade=front.segment([w-.26,-.47],[w+.29,-.12])
  blade.fixture(.12,.59,3.90,6.78,-.036,.036,dark)
  for(const back of [false,true])
    blade.signFace(label('tljBlade'),2.41,.28,.35,5.32,back?-.041:.041,true,back)
  front.signFace(label('tljBakeryPoster'),.46,.64,8.47,1.49,.031)
  front.signFace(label('tljBakeryPoster'),.34,.64,11.20,1.52,.033)
  front.signFace(label('tljCakePoster'),.38,1.07,9.085,.961,.045)

  const {left:l,right:r,near:a,far:b}=tljDeck
  box(l,r,a,b,-.122,.143,terraceWood,21)
  for(let i=0,d=a;d<b;d+=.142,i++) deck(l,r,d,Math.min(d+.134,b),.148,terracePlanks[i%3])
  for(const d of [a+.025,b-.065]) box(l,r,d,d+.054,.676,.744,terraceWood)
  for(const u of [l+.025,l+1.21,l+2.47,r-.075]) {
    box(u,u+.054,a,a+.078,.14,.745,terraceWood)
    if(u<r-.1) {
      tube(batch,at(u+.04,a+.043,.18),at(u+1.16,a+.043,.679),.023,terraceWood,.023,4)
      tube(batch,at(u+1.16,a+.043,.18),at(u+.04,a+.043,.679),.023,terraceWood,.023,4)
    }
  }
  for(const u of [l+.021,r-.079]) {
    box(u,u+.057,a,b,.680,.735,terraceWood)
    box(u,u+.059,b-.058,b,.14,.737,terraceWood)
  }
  for(const u of [6.16,7.80]) {
    front.round(u,.71,.151,.824,.027,.044,paintedMetal)
    front.round(u,.71,.805,.854,.318,.315,cream)
    for(const v of [u-.51,u+.51]) {
      front.round(v,.7,.557,.595,.193,.19,cream)
      for(const x of [v-.105,v+.105]) {
        tube(batch,at(x,-.83,.15),at(x,-.62,.566),.013,paintedMetal,.014,5)
        tube(batch,at(x,-.52,.147),at(x,-.80,.562),.013,paintedMetal,.014,5)
      }
      box(v-.17,v+.17,-.59,-.555,.634,.795,cream)
    }
  }
  box(doorLeft-.21,doorRight+.14,-.37,.01,-.24,.002,ledge)
  box(doorLeft-.21,doorRight+.14,-.66,-.37,-.27,-.10,ledge)

  const west=front.segment([0,0],[0,-back])
  const east=front.segment([w,-back],[w,-nakwonCornerRadius])
  const rear=front.segment([w,-back],[0,-back])
  for(const side of [west,east,rear]) {
    stone(side,0,side.width,-.53,roof)
    side.fixture(0,side.width,roof-.17,roof,-.04,.128,ledge,21)
  }
  for(let i=0;i<4;i++) {
    const y=4.16+i*2.57
    window(west,2.79,3.28,y+.21,.68)
    window(east,1.12,2.58,y+.03,1.10,i<3)
    window(east,4.11,5.63,y-.12,1.13)
    for(const [x,q] of [[1.24,2.85],[5.16,6.59],[9.52,10.90]]) window(rear,x,q,y,1.04)
  }

  east.fixture(.14,1.46,.08,2.26,-.08,.017,steel)
  for(let i=0;i<34;i++) {
    const y=.10+i*.063
    east.surface(.16,1.44,y,y+.047,shutterStripe[i%6===0?3:i%3],.023,6)
  }
  const planter=nakwonPlanter
  const planterGround=geo.meshHeight(...nakwonPoint((planter.left+planter.right)*.5,(planter.near+planter.far)*.5))-tljFloor
  box(planter.left,planter.right,planter.near,planter.far,planterGround-.16,planterGround+.49,terraceWood,21)
  box(planter.left-.05,planter.right+.05,planter.near-.02,planter.far+.027,planterGround+.49,planterGround+.55,woodDark)
  box(planter.left+.028,planter.right-.025,planter.near+.042,planter.far-.043,planterGround+.542,planterGround+.557,tray)
  for(let d=planter.near+.12;d<planter.far;d+=.139)
    box(planter.right-.013,planter.right+.004,d-.012,d+.004,planterGround-.14,planterGround+.485,woodDark)

  box(left,right,0,depth,-.087,-.005,tileJoint)
  for(let u=left;u<right;u+=.56) {
    for(let d=0;d<depth;d+=.56) deck(u,Math.min(u+.551,right),d,Math.min(d+.551,depth),.003,floorTile,21)
  }
  front.deck(left,right,soffit,-depth,0,cream,6,[0,-1,0])
  for(const u of [left,right-.051]) box(u,u+.056,.01,depth,0,soffit,cream)
  box(left,right,depth-.060,depth,0,soffit,cream)
  for(const d of [.91,2.86,4.90,6.88])
    for(const u of [6.36,8.51,10.66]) front.round(u,-d,soffit-.045,soffit+.003,.079,.083,light,light,9)

  const display=(obstacle:typeof tljIsland|typeof tljCases|typeof tljWallRack,levels:number) => {
    const {left:l,right:r,near:a,far:b}=obstacle
    box(l,r,a,b,.025,.715,oak)
    box(l,r,a,b,.044,.119,woodDark)
    for(let level=0;level<levels;level++) {
      const y=.70+level*.285
      box(l,r,a,b,y,y+.052,woodDark)
      for(let u=l+.172;u<r-.12;u+=.25) for(let d=a+.21;d<b-.13;d+=.31) {
        const variation=Math.round(u*11+d*7+level*13)
        box(u-.083,u+.086,d-.113,d+.115,y+.053,y+.061,tray)
        front.round(u,-d,y+.064,y+.155+(variation%3)*.014,.083+(variation%2)*.013,.059,bread[variation%5])
        front.round(u+.012,-d-.013,y+.147,y+.164+(variation%3)*.014,.051,.037,bread[(variation+1)%5])
      }
    }
    for(const u of [l,r-.05]) for(const d of [a,b-.053])
      box(u,u+.05,d,d+.054,.717,.711+levels*.285,woodDark)
  }
  display(tljIsland,2)
  display(tljCases,3)
  display(tljWallRack,4)

  const counter=tljCounter
  box(counter.left,counter.right,counter.near,counter.far,.033,.943,oak)
  box(counter.left-.024,counter.right+.033,counter.near-.032,counter.far+.032,.935,1.002,woodDark)
  box(10.64,11.085,5.19,5.548,1.002,1.365,dark)
  box(10.63,10.655,5.212,5.518,1.095,1.343,paintedMetal)
  for(const d of [6.49,6.76,7.03]) box(10.74,11.23,d,d+.17,1.004,1.165,cream)
}

export function drawNakwonPaving(
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  const strip=(left:number,right:number,near:number,far:number,lift:number,tint:Color,kind:number)=>
    pave([nakwonPoint(left,near),nakwonPoint(right,near),nakwonPoint(right,far),nakwonPoint(left,far)],lift,tint,kind)
  strip(-.28,nakwonFrontWidth,-1.66,.02,.120,sidewalk,25)
  strip(-.28,nakwonFrontWidth,-2.63,-1.66,.113,greenPavers,kuSidewalkPavers)
  strip(-.28,nakwonFrontWidth,-2.74,-2.63,.105,ledge,21)
  strip(-.70,0,.02,nakwonDepth,.079,sidewalk,25)
}
