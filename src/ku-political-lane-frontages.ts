import { cuColdCases, cuFascia, cuWindowDisplay } from './ku-cu-display'
import { cuVent, bankKerb, laneTreePits } from './ku-lane-kerbs'
import { bankPoster, seoksilAlley, seoksilStops } from './ku-seoksil-alley'
import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Building, Geography } from './geo'
import { Wall } from './gwanak-facades'
import { drawNaporiFront, drawNaporiReturn } from './ku-napori'
import { drawSalonRoom } from './ku-salon-a'
import { tube } from './traffic-fixtures'
import { kuForecourtAggregate, kuPoliticalGatePavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import {
  cuWindowShelf, politicalBankName, politicalBankSidewalk, politicalCuBase, politicalCuName,
  naporiPlan, politicalCuPlan, politicalBankBase, politicalBankFixtures, politicalBankPlan, politicalBankParkingOut,
  politicalBankParkingPoint, politicalBankParkingWidth, politicalBankPoint, politicalSalonCabinet, politicalSalonStairs, politicalSalonTread,
} from './ku-political-lane-layout'

const ink=(value:string)=>new Color(value)
const brick=ink('#834f45'), joint=ink('#9c8173'), brickTop=ink('#94675a')
const dark=ink('#2c3030'), sash=ink('#455154'), metal=ink('#a5aca9'), steel=ink('#7d8587')
const awning=ink('#985d71')
const orange=ink('#ce7239'), offWhite=ink('#e1ded0'), cream=ink('#c3bdb0')
const glass=ink('#47616a'), teal=ink('#40727f'), paleGlass=ink('#758c8a')
const blue=ink('#1777b0'), royal=ink('#214b88'), stone=ink('#a6a49c'), granite=ink('#858584')
const roof=ink('#70695e'), crate=ink('#2d6649'), plaster=ink('#d5d0bb')
const product=[ink('#b4b790'),ink('#a2433d'),ink('#44646a'),ink('#dfb372'),ink('#bdb7bc')]
const up=[0,1,0] as const

type Labels=(key:Parameters<typeof anamSign>[0])=>number

function panelWindow(wall:Wall,l:number,r:number,b:number,t:number,pane=glass,depth=.042) {
  wall.fixture(l-.068,r+.068,b-.055,t+.06,depth-.062,depth+.012,dark)
  wall.glass(l,r,b,t,pane,2,depth+.019,.82)
  wall.fixture(l-.052,r+.052,b-.063,b-.025,depth+.010,depth+.15,metal)
  const cadence=Math.max(2,Math.ceil((r-l)/1.26))
  for(let i=0;i<=cadence;i++) {
    const u=l+(r-l)*i/cadence
    wall.fixture(u-.023,u+.023,b,t,depth+.017,depth+.069,sash)
  }
}

function cuInterior(wall:Wall,glazing:GeometryBatch) {
  const {left,right,doorLeft,doorRight,depth,floor,soffit,obstacles}=politicalCuPlan
  const paint=ink('#c2c3b8')
  wall.surface(2.93,left,-.31,soffit,granite,.035,21)
  wall.surface(right,wall.width,-.23,soffit,granite,.035,21)
  wall.deck(left,right,floor,-depth,.083,paint,45)
  wall.deck(left,right,soffit,-depth,0,plaster,42,[0,-1,0])
  wall.side(left,floor,soffit,-depth,0,1,plaster,42)
  wall.side(right,floor,soffit,-depth,0,-1,plaster,42)
  wall.surface(left,right,floor,soffit,plaster,-depth,42)
  for(const [l,r] of [[left,doorLeft],[doorRight,right]]) {
    wall.translucentPane(glazing,l+.018,r-.018,floor+.07,2.32,paleGlass,.055)
    wall.fixture(l,r,floor,floor+.13,-.030,.124,sash)
  }
  for(const u of [left,4.68,6.05,7.43,8.32,doorLeft,doorRight,right]) {
    wall.fixture(u-.028,u+.028,floor,2.66,-.07,.124,metal)
  }
  wall.fixture(left,right,2.33,2.67,-.064,.117,sash)
  wall.fixture(doorLeft,doorRight,floor-.028,floor+.009,-.070,.38,metal)
  // The passage is open. The two door leaves sit along the jambs.
  for (const u of [doorLeft,doorRight]) {
    wall.side(u,floor+.09,2.32,-.68,.026,u===doorLeft ? 1 : -1,paleGlass,22,.4)
    wall.fixture(u-.023,u+.023,floor,2.35,-.73,-.68,sash)
    wall.fixture(u-.025,u+.025,1.00,1.24,-.67,-.61,metal)
  }
  for(const [i,{left:l,right:r,near,far}] of obstacles.entries()) {
    if(obstacles[i]===cuWindowShelf) continue
    const chilled=i===obstacles.length-1
    const height=chilled ? 2.24 : i===0 ? 1.24 : 1.55
    wall.fixture(l,r,floor,height,-far,-near,chilled ? sash : dark,42)
    if(chilled) wall.surface(l+.053,r-.054,.35,2.19,paleGlass,-near+.01,22,1.32)
    for(let n=0;n<4;n++) {
      const y=.48+n*(height-.50)/4
      wall.deck(l-.032,r+.022,y,-far,-near+.042,metal,42)
      for(let u=l+.06;u<r-.065;u+=.145) {
        const hue=product[(Math.floor(u*7)+i+n)%product.length]
        wall.fixture(u,u+.067,y+.019,y+.130,-near-.024,-near+.015,hue,42)
      }
      if(!chilled) for(let d=near+.075;d<far-.05;d+=.23) {
        wall.fixture(r-.025,r+.020,y+.014,y+.128,-d-.09,-d,product[(Math.floor(d*5)+i+n)%product.length],42)
      }
    }
  }
  for(const u of [4.40,6.93,8.89,10.77]) {
    wall.deck(u-.055,u+.055,soffit-.018,-depth+.12,-.78,offWhite,14,[0,-1,0])
  }
}

function cuFront(wall:Wall,glassBatch:GeometryBatch|undefined,sign:Labels) {
  const w=wall.width
  wall.surface(0,3.22,-.28,2.84,brick,0,21,8)
  wall.surface(0,w,2.81,10.36,brick,0,21,8)
  wall.surface(0,w,10.17,10.35,brickTop,.081,21)
  wall.fixture(.24,2.65,-.24,2.57,-.05,.135,granite,21)
  panelWindow(wall,.56,2.47,.33,2.20,teal)
  wall.fixture(.36,2.73,2.28,2.83,.045,.154,crate)
  wall.signFace(sign('politicalCuMenu'),2.35,5.75,1.56,6.25,.106)
  for(const [y,row] of [[4.29,0],[7.19,1]]) {
    for(const [bay,[l,r]] of [[3.17,8.03],[8.43,13.11]].entries()) {
      panelWindow(wall,l,r,y,y+1.42,row ? teal : glass,.057)
      wall.fixture(l-.09,r+.155,y+1.43,y+1.82,-.006,.81,orange)
      wall.signFace(sign('politicalPokePark'),r-l-.16,.27,(l+r)*.5,y+1.61,.827)
      if(row || bay===1) {
        const artwork = row ? (bay===0 ? 'politicalPokeWaveWest' : 'politicalPokeWaveEast') : 'politicalPokeIllustrations'
        wall.signFace(sign(artwork),r-l-.17,1.26,(l+r)*.5,y+.71,.118)
      }
    }
  }
  // The metal-framed rooftop screen stops short of the corner parapet.
  const screenStart=.53, screenEnd=w*.74
  wall.fixture(screenStart,screenEnd,10.30,11.10,-.73,-.62,sash)
  for (const y of [10.34,11.08]) wall.fixture(screenStart,screenEnd,y,y+.052,-.66,-.55,metal)
  for (let u=screenStart+.12;u<screenEnd;u+=.32)
    wall.fixture(u-.019,u+.019,10.36,11.12,-.65,-.55,steel)
  cuFascia(wall,8.48,10.54,sign,true)
  cuWindowDisplay(wall,sign)
  wall.signFace(sign('politicalCuShade'),.40,.15,9.87,2.28,1.08)
  wall.ramp(8.65,11.13,.32,1.07,2.56,2.32,awning)
  wall.fixture(8.65,11.13,2.234,2.329,1.015,1.072,awning)
  if (glassBatch) cuInterior(wall,glassBatch)
}

function cuSide(wall:Wall,sign:Labels,ground:(x:number,z:number)=>number,base:number) {
  const w=wall.width
  wall.surface(0,w,2.63,10.35,brick,0,21,8)
  wall.surface(0,w,-.8,2.65,granite,0,21,.6)
  wall.surface(.04,6.52,.16,2.615,dark,.04,6)
  for(const h of [4.10,7.23]){
    panelWindow(wall,1.15,7.14,h,h+2.02,glass)
    wall.signFace(sign(h<5 ? 'politicalCuBowls' : 'politicalPokeWaveEast'),5.89,1.91,4.145,h+1.01,.122)
  }
  cuFascia(wall,3.31,6.62,sign)
  cuColdCases(wall,sign,ground,base)
}

function bankGroundFloor(batch:GeometryBatch,bankBase:number,wall:Wall,glazing:GeometryBatch|undefined,sign:Labels) {
  const {left,right,doorLeft,doorRight,floor,soffit,depth}=politicalBankPlan
  const bankBlue=ink('#0586ba'), fascia=ink('#137fae'), trim=ink('#c6c6c2')
  const white=ink('#e2ded2'), tile=ink('#c9c8c2'), timber=ink('#bca57a')
  const darkBlue=ink('#23486e'), cyan=ink('#2787aa'), lime=ink('#a8ab42')
  const faceLeft=3.36,faceRight=7.55

  wall.surface(0,2.52,-.84,3.80,steel,0,21)
  bankPoster(wall,sign,1.28,1.92,.31)
  wall.surface(8.16,naporiPlan.left,-.84,3.80,steel,0,21)
  wall.fixture(2.52,faceLeft,-.24,3.66,-.035,.168,bankBlue,20)
  wall.fixture(faceRight,8.16,-.24,3.66,-.035,.168,bankBlue,20)
  wall.fixture(faceLeft,faceRight,-.28,floor-.025,-.21,.18,steel,21,1)
  wall.fixture(faceLeft,faceRight,2.72,3.66,-.035,.168,fascia,20)
  wall.signFace(sign('politicalBankMain'),4.77,.63,5.35,3.23,.174)
  wall.disc(3.75,3.28,.184,.182,white)
  wall.disc(3.75,3.31,.190,.121,bankBlue)
  wall.fixture(7.60,8.12,2.73,2.82,.16,.80,sash,6)
  const blade=wall.segment([7.89,.40],[7.89,1.10])
  blade.fixture(0,.70,2.53,3.12,-.048,.054,darkBlue,20)
  blade.signFace(sign('politicalBank365'),.69,.55,.35,2.825,.060)
  blade.signFace(sign('politicalBank365'),.69,.55,.35,2.825,-.055,false,true)

  for(const [l,r] of [[faceLeft,doorLeft],[doorRight,faceRight]]) {
    if(glazing) wall.translucentPane(glazing,l+.025,r-.025,floor+.07,2.69,paleGlass,.125)
    else wall.glass(l+.025,r-.025,floor+.07,2.69,paleGlass,2,.125,.76)
    wall.signFace(sign('politicalBankFrost'),.88,.116,(l+r)*.5,1.15,.160)
    const width=r-l
    const leafLeft=l+(l===faceLeft?.11:.06),leafRight=leafLeft+width-.18
    if(glazing) wall.translucentPane(glazing,leafLeft,leafRight,floor+.082,2.64,paleGlass,.082)
    for(const u of [leafLeft,leafRight]) wall.fixture(u-.017,u+.017,floor,2.68,.061,.104,metal,6)
  }
  for(const u of [faceLeft,4.31,doorLeft,doorRight,7.20,faceRight])
    wall.fixture(u-.023,u+.023,floor,2.736,.094,.167,trim,6)
  wall.fixture(faceLeft,faceRight,2.68,2.75,.058,.178,trim,6)
  wall.fixture(faceLeft,faceRight,floor-.043,floor+.038,.060,.176,trim,6)
  wall.deck(doorLeft,doorRight,floor,.041,.27,tile,21)
  wall.face([[doorLeft,floor],[doorRight,floor],[doorRight,floor-.14],[doorLeft,floor-.14]],.272,trim,6)
  for(const u of [doorLeft+.044,doorRight-.044]) wall.fixture(u-.02,u+.02,.96,1.32,.083,.135,trim,6)

  wall.deck(left,right,floor,-depth,.041,tile,45)
  wall.deck(3.28,5.91,floor+.009,-depth,-1.63,timber,kuForecourtAggregate)
  wall.deck(left,right,soffit,-depth,0,white,20,[0,-1,0])
  wall.side(left,floor,soffit,-depth,0,1,white,20)
  wall.side(right,floor,soffit,-depth,0,-1,white,20)
  wall.surface(left,right,floor,soffit,white,-depth,20)
  wall.surface(left,right,floor+.08,.46,darkBlue,-depth+.019,6)
  for(let u=.54;u<right-.12;u+=.145) wall.fixture(u,u+.039,.47,soffit-.19,-depth+.026,-depth+.083,darkBlue,6)
  for(const [l,r] of [[3.62,4.64],[7.08,7.92]]) {
    wall.panel(l,r,floor,2.49,darkBlue,-depth+.115,6)
    wall.fixture(r-.15,r-.104,1.00,1.17,-depth+.102,-depth+.160,trim,6)
  }
  for(const d of [1.08,2.57,4.13,5.65,7.12]) {
    for(const u of [1.67,4.12,6.56]) wall.deck(u-.27,u+.27,soffit-.016,-d-.058,-d+.058,white,19,[0,-1,0])
  }

  const {atmBank,mediaIsland,seatA,seatB,lowSeat,blueSeat,limeStool,blueStool,terminal,imaging}=politicalBankFixtures
  const atmRow=wall.segment([atmBank.left,-atmBank.far],[atmBank.left,-atmBank.near])
  atmRow.fixture(0,atmRow.width,floor,.59,0,.89,white,20)
  atmRow.surface(.018,atmRow.width-.016,2.26,2.61,cyan,.166,6)
  for(let u=.23;u<atmRow.width-.21;u+=.39) {
    atmRow.surface(u,u+.16,2.41,2.48,paleGlass,.171,6)
  }
  for(const u of [.83,2.52]) {
    atmRow.fixture(u-.42,u+.42,floor,1.34,.06,.84,white,20)
    atmRow.fixture(u-.31,u+.31,.94,1.34,.82,.88,darkBlue,20)
    atmRow.fixture(u-.27,u+.27,1.31,1.89,.24,.62,trim,20)
    atmRow.panel(u-.223,u+.223,1.39,1.82,darkBlue,.634,6)
    atmRow.panel(u-.187,u+.187,1.443,1.756,cyan,.638,6)
    atmRow.panel(u-.142,u+.142,1.015,1.051,dark,.887,6)
    atmRow.panel(u-.163,u+.163,.39,.49,bankBlue,.845,6)
  }

  const islandTop=1.13
  for(const [l,r] of [[mediaIsland.left,mediaIsland.left+.14],[mediaIsland.right-.14,mediaIsland.right]]) {
    wall.fixture(l,r,floor,islandTop,-mediaIsland.far,-mediaIsland.near,white,20)
    wall.surface(l+.040,r-.038,.39,.97,ink('#7f609a'),-mediaIsland.near+.008,6)
  }
  wall.fixture(mediaIsland.left,mediaIsland.right,islandTop-.11,islandTop+.05,-mediaIsland.far,-mediaIsland.near,white,20)
  wall.deck(mediaIsland.left+.11,mediaIsland.right-.11,islandTop+.055,-mediaIsland.far+.11,-mediaIsland.near-.11,dark,6)
  for(const u of [3.79,4.11,4.42,4.74]) wall.deck(u,u+.22,islandTop+.059,-5.73,-5.13,cyan,6)
  for(const [seat,pigment] of [[seatA,teal],[seatB,lime]] as const) {
    const u=(seat.left+seat.right)*.5,d=(seat.near+seat.far)*.5
    wall.fixture(u-.035,u+.035,floor,.81,-d-.034,-d+.034,metal,6)
    wall.fixture(seat.left,seat.right,.81,.897,-seat.far,-seat.near,pigment,20)
    wall.fixture(seat.left+.013,seat.right-.013,.89,1.12,-seat.near-.062,-seat.near,pigment,20)
  }
  for(const [seat,color] of [[lowSeat,darkBlue],[blueSeat,cyan],[limeStool,lime],[blueStool,teal]] as const) {
    const u=(seat.left+seat.right)*.5,d=(seat.near+seat.far)*.5
    const [x,z]=politicalBankPoint(u,d)
    const p=(y:number):Vertex=>[x,bankBase+y,z]
    const radius=(seat.right-seat.left)*.48
    tube(batch,p(floor+.05),p(.60),radius,color,radius,20)
    tube(batch,p(.60),p(.679),radius,seat===lowSeat||seat===blueSeat ? white : color,radius*.90,20)
  }

  for(const [fixture,label] of [[terminal,teal],[imaging,royal]] as const) {
    const u=(fixture.left+fixture.right)*.5,face=-fixture.near
    wall.fixture(fixture.left,fixture.right,floor,1.34,-fixture.far,face,white,20)
    wall.fixture(u-.28,u+.28,1.22,2.05,-fixture.far+.064,face-.16,trim,20)
    wall.panel(u-.232,u+.232,1.39,1.97,label,face-.145,6)
    for(let row=0;row<2;row++) for(let column=0;column<3;column++) {
      const a=u-.18+column*.126,b=1.53+row*.165
      wall.panel(a,a+.093,b,b+.077,white,face-.137,6)
    }
    wall.panel(u-.132,u+.132,1.163,1.21,dark,face+.014,6)
  }
}

function drawSeoksilUpperFront(wall:Wall,sign:Labels) {
  const w=wall.width,l=2.36,r=w-.36
  const frames=ink('#7c827c'), glazing=ink('#385457')
  const reflected=ink('#607077'), goldDisplay=ink('#9f8260')
  wall.surface(l,r,3.82,6.39,dark,-.12,6)
  const bays=15
  const bayWidth=(r-l)/bays
  const bands=[3.83,4.37,5.04,5.70,6.39]
  for(let i=0;i<bays;i++) {
    const a=l+i*bayWidth,b=a+bayWidth
    for(const [row,y] of bands.slice(1).entries()) {
      const low=bands[row]
      const pane=(i===5 || i===6) && row<3 ? goldDisplay : row===3 || (i+row)%5===0 ? reflected : glazing
      wall.glass(a+.026,b-.032,low+.027,y-.027,pane,2,-.021,.51)
    }
    wall.fixture(a-.021,a+.030,bands[0],bands[4],-.032,.060,frames,6)
    if(i>0 && i!==5 && i!==6) {
      wall.signFace(sign('politicalBankSalon'),.54,.133,(a+b)*.5,5.41,.052)
    }
    if(i===5 || i===6) {
      for(const y of [4.04,4.64,5.24,5.87]) {
        for(const off of [.21,.52,.83]) wall.fixture(a+off,a+off+.095,y,y+.130,-.015,.022,cream,20)
      }
    }
  }
  for(const y of bands) wall.fixture(l,r,y-.029,y+.029,-.028,.087,frames,6)
  wall.fixture(r-.023,r+.036,3.79,6.40,-.026,.088,frames,6)
  wall.fixture(r+.034,w,3.63,6.40,-.072,.135,stone,21,1)
  wall.panel(4.24,19.91,6.34,6.66,dark,.169)
  wall.signFace(sign('politicalBankSalonLeft'),5.28,.168,7.07,6.501,.182)
  wall.signFace(sign('politicalBankSalon'),2.58,.56,12.34,6.615,.189)
  wall.signFace(sign('politicalBankSalonRight'),4.91,.170,17.12,6.500,.185)

  const apertures=[[8.71,9.51],[11.20,12.00]]
  const rows=[7.16,8.78,10.36,11.89]
  let previous=6.43
  for(const y of rows) {
    wall.surface(l,w,previous,y,stone,0,21,1)
    for(const [a,b] of [[l,apertures[0][0]],[apertures[0][1],apertures[1][0]],[apertures[1][1],w]]) {
      wall.surface(a,b,y,y+.65,stone,0,21,1)
    }
    for(const [a,b] of apertures) {
      wall.side(a,y,y+.65,-.17,0,1,granite,21)
      wall.side(b,y,y+.65,-.17,0,-1,granite,21)
      wall.deck(a,b,y,-.18,.041,stone,20)
      wall.deck(a,b,y+.65,-.18,.010,granite,20,[0,-1,0])
      panelWindow(wall,a+.059,b-.045,y+.051,y+.606,teal,-.157)
    }
    previous=y+.65
  }
  wall.surface(l,w,previous,13.55,stone,0,21,1)
  for(let y=6.46;y<13.54;y+=.645) {
    const opening=rows.some(row=>y>row && y<row+.65)
    const spans=opening ? [[l,apertures[0][0]],[apertures[0][1],apertures[1][0]],[apertures[1][1],w]] : [[l,w]]
    for(const [a,b] of spans) wall.surface(a,b,y,y+.015,granite,.010,6)
  }
  for(let u=l+.32;u<w;u+=1.21) {
    let low=6.43
    if(apertures.some(([a,b])=>u>a && u<b)) {
      for(const y of rows) {
        wall.surface(u,u+.014,low,y,granite,.010,6)
        low=y+.65
      }
    }
    wall.surface(u,u+.014,low,13.54,granite,.010,6)
  }
  wall.fixture(5.01,17.62,12.75,13.12,-.04,.155,sash,20)
  wall.signFace(sign('politicalBankDental'),12.7,1.03,11.31,12.93,.172)
}

function bankFront(batch:GeometryBatch,base:number,wall:Wall,glazing:GeometryBatch|undefined,sign:Labels) {
  const w=wall.width
  bankGroundFloor(batch,base,wall,glazing,sign)
  wall.surface(0,2.36,3.64,13.56,stone,-.062,21,1)
  panelWindow(wall,.30,1.99,3.83,13.15,teal,.061)
  for(let y=4.17;y<13.06;y+=.489) wall.fixture(.29,2.01,y,y+.037,.052,.122,steel)
  wall.surface(2.36,w,3.60,3.83,stone,0,21,1)
  drawSeoksilUpperFront(wall,sign)
  drawNaporiFront(wall,glazing,sign)
}

function bankAlleyUpper(wall:Wall) {
  const w=wall.width
  for(const [i,level] of [3.52,6.64,9.76].entries()) {
    wall.fixture(0,w,level-.12,level+.16,-1.41,.14,stone,21)
    wall.surface(.15,w-.16,level+.15,level+2.82,dark,-1.34,6)
    for (const u of [.34,w*.35,w*.63,w-.35]) {
      wall.fixture(u-.25,u+.25,level+.13,level+2.86,-1.39,.055,stone,21)
    }
    for(const y of [level+.61,level+.96]) {
      wall.fixture(.25,w-.20,y,y+.039,-.21,-.095,metal)
    }
    for(let u=.48;u<w-.24;u+=2.22) {
      wall.fixture(u-.025,u+.025,level+.13,level+.977,-.189,-.147,metal)
    }
    if(i<2) panelWindow(wall,w*.61,w-.76,level+.3,level+2.45,glass,-1.215)
  }
  wall.fixture(0,w,12.62,13.56,-.94,.16,stone,21)
}

function bankParkingSide(batch:GeometryBatch,glazing:GeometryBatch|undefined,base:number,height:number,sign:Labels) {
  const w=politicalBankParkingWidth
  const s=politicalSalonStairs
  const at=(u:number,out:number,y:number):Vertex=>{
    const [x,z]=politicalBankParkingPoint(u,out)
    return [x,base+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),[...politicalBankParkingOut],height)
  const tile=ink('#aaa69b'), seam=ink('#706e65'), fascia=ink('#49494a')
  const soffit=ink('#62584c'), stairStone=ink('#b3aba0'), shadedStep=ink('#78756d'), doors=ink('#262d30')
  const lightOpening={start:.79,end:8.58,low:4.00,high:6.49}
  const upperSlots=[
    {start:.80,end:2.94,low:7.28,high:9.72},
    {start:.80,end:2.29,low:10.58,high:12.86},
  ]
  const cutouts=[lightOpening,...upperSlots]
  let last= -.60
  for(const {start,end,low,high} of cutouts) {
    wall.surface(0,w,last,low,tile,0,21,1)
    wall.surface(0,start,low,high,tile,0,21,1)
    wall.surface(end,w,low,high,tile,0,21,1)
    if(low===lightOpening.low) {
      wall.surface(start,s.entryStart,low,high,dark,-1.16,6)
      wall.surface(s.entryEnd,end,low,high,dark,-1.16,6)
      wall.surface(s.entryStart,s.entryEnd,s.upper+2.15,high,dark,-1.16,6)
    } else wall.surface(start,end,low,high,dark,-1.16,6)
    wall.side(start,low,high,-1.16,.015,1,tile,21,1)
    wall.side(end,low,high,-1.16,.015,-1,tile,21,1)
    wall.deck(start,end,high,-1.16,.015,soffit,20,[0,-1,0])
    last=high
  }
  wall.surface(0,w,last,height,tile,0,21,1)
  for(let y=.32;y<height;y+=.556) {
    const hole=cutouts.find(open=>y>open.low && y<open.high)
    const spans=hole ? [[0,hole.start],[hole.end,w]] : [[0,w]]
    for(const [a,b] of spans) wall.surface(a,b,y,y+.016,seam,.006,6)
  }
  for(let u=.64;u<w;u+=1.13) {
    let h=-.35
    for(const hole of cutouts.filter(open=>u>open.start && u<open.end)) {
      wall.surface(u,u+.013,h,hole.low,seam,.007,6)
      h=hole.high
    }
    wall.surface(u,u+.013,h,height,seam,.007,6)
  }
  for(const [start,end] of [[lightOpening.start-.05,s.entryStart],[s.entryEnd,lightOpening.end+.05]]) {
    wall.fixture(start,end,3.52,4.01,-1.20,.08,tile,21,1)
  }
  for(let u=1.10;u<8.48;u+=1.11) {
    if(u<s.entryStart || u>s.entryEnd) wall.surface(u,u+.016,3.55,4.01,seam,.086,6)
    wall.deck(u-.057,u+.057,6.482,-.54,-.43,offWhite,6,[0,-1,0])
  }
  for(const y of [4.40,4.70]) {
    wall.fixture(s.entryEnd+.015,8.41,y,y+.032,-.35,-.306,metal,6)
  }
  for(let u=s.entryEnd+.08;u<8.46;u+=.43) wall.fixture(u-.014,u+.014,4.01,4.72,-.344,-.305,sash,6)
  panelWindow(wall,4.69,s.entryStart-.07,4.15,6.15,teal,-1.145)
  for(const {start,end,low,high} of upperSlots) panelWindow(wall,start+.16,end-.13,low+.32,high-.24,teal,-1.14)

  const portal=new Wall(batch,at(s.portal,1.79,0),at(s.portal,-.04,0),
    [politicalBankParkingOut[2],0,-politicalBankParkingOut[0]],3.08)
  portal.fixture(.035,.315,-.11,2.76,-.19,.18,fascia,21,1)
  portal.fixture(1.54,1.80,-.11,2.74,-.18,.18,fascia,21,1)
  portal.fixture(0,1.83,2.55,3.035,-.22,.26,fascia,21,1)
  portal.signFace(sign('politicalSalonPortal'),1.78,.445,.92,2.798,.272)
  portal.signFace(sign('politicalSalonPoster'),.247,1.18,.166,1.12,.189)
  portal.fixture(1.38,1.68,3.08,3.22,-.14,.05,sash,6)
  portal.fixture(1.19,1.45,3.16,3.25,.04,.21,metal,6)

  const along:[number,0,number]=[-politicalBankParkingOut[2],0,politicalBankParkingOut[0]]
  const steps=new Wall(batch,at(0,s.outside,0),at(0,s.inside,0),[-along[0],0,-along[2]],s.upper)
  const flightWidth=s.outside-s.inside
  const flightEnd=s.start+s.run*s.count
  steps.deck(0,flightWidth,.13,-s.start,-s.portal,stairStone,21)
  for(let i=0;i<s.count;i++) {
    const u=s.start+i*s.run, top=politicalSalonTread(i), bottom=i===0?.12:politicalSalonTread(i-1)
    const tread=i<4 ? stairStone : shadedStep
    steps.deck(0,flightWidth,top,-u-s.run,-u,tread,kuForecourtAggregate)
    steps.surface(0,flightWidth,bottom,top,tread,-u,6)
    steps.surface(.037,flightWidth-.03,top-.045,top-.015,seam,-u+.004,6)
  }
  steps.fixture(0,flightWidth,s.upper-.14,s.upper,-s.landingEnd,-flightEnd,stairStone,21,1)
  const rail=ink('#545753')
  for(const out of [s.inside,s.outside]) {
    for(let i=0;i<s.count;i+=3) {
      const front=s.start+i*s.run, y=politicalSalonTread(i)
      tube(batch,at(front,out,y),at(front,out,y+.85),.021,rail)
    }
    tube(batch,at(s.start,out,s.first+.86),at(flightEnd,out,s.upper+.89),.031,metal)
    tube(batch,at(s.start,out,s.first+.40),at(flightEnd,out,s.upper+.43),.018,rail)
    if(out===s.outside) tube(batch,at(flightEnd,out,s.upper+.89),at(s.landingEnd,out,s.upper+.89),.031,metal)
    tube(batch,at(s.landingEnd,out,s.upper),at(s.landingEnd,out,s.upper+.89),.024,rail)
  }
  for(const h of [.38,.89]) tube(batch,at(s.landingEnd,s.inside,s.upper+h),at(s.landingEnd,s.outside,s.upper+h),.024,rail)
  drawSalonRoom(batch,glazing,base,sign)
  for(const out of [.26,1.39]) {
    const beam=(u:number,y:number)=>at(u,out,y-.19)
    tube(batch,beam(s.start,s.first),beam(flightEnd,s.upper),.068,rail)
  }

  const box=politicalSalonCabinet
  wall.fixture(box.start,box.end,-.21,box.height,box.inside,box.outside,doors,20)
  for(let u=box.start+.22;u<box.end;u+=.32) wall.surface(u,u+.019,.11,box.height-.05,sash,box.outside+.009,6)
  wall.fixture(box.start+.20,box.start+.54,box.height+.06,box.height+.58,.19,.60,plaster,20)
  wall.disc(box.start+.37,box.height+.32,.607,.125,sash)
  const vent=8.36
  wall.fixture(vent,vent+.91,.55,2.12,.032,.62,steel,20)
  for(let y=.64;y<2.07;y+=.10) wall.fixture(vent+.05,vent+.858,y,y+.037,.605,.645,sash)
  for(const [u,y] of [[9.90,1.14],[11.8,1.11],[9.45,4.48],[10.77,4.58],[12.5,7.06],[13.85,7.08],[12.75,10.19]]) {
    panelWindow(wall,u,u+.43,y,y+.41,glass,.011)
  }
  const cable=[[.14,-.029,13.6],[.87,.054,8.65],[5.70,.073,5.02],[7.12,.104,3.08],[8.18,.145,.85],[9.21,.10,.70]] as const
  for(let i=1;i<cable.length;i++) {
    const [u0,out0,y0]=cable[i-1],[u1,out1,y1]=cable[i]
    tube(batch,at(u0,out0,y0),at(u1,out1,y1),.018,doors)
  }
}

function drawBankUpperRoof(batch:GeometryBatch,perimeter:Vector2[],base:number,height:number) {
  const corner=perimeter[0]
  const side=perimeter[3].clone().sub(corner)
  const front=perimeter[1].clone().sub(corner)
  const spec=[[.04,.24],[.63,.24],[.63,.88],[.04,.88]]
  const ring=spec.map(([u,d])=>corner.clone().addScaledVector(front,u).addScaledVector(side,d))
  const position=(p:Vector2,y:number):Vertex=>[p.x,base+y,p.y]
  batch.quad(...ring.map(p=>position(p,height)) as [Vertex,Vertex,Vertex,Vertex],roof,[...up],21)
  for (const [i,a] of ring.entries()) {
    const b=ring[(i+1)%ring.length]
    const width=a.distanceTo(b)
    const wall=new Wall(batch,position(a,0),position(b,0),[(a.y-b.y)/width,0,(b.x-a.x)/width],height)
    wall.surface(0,width,13.53,height,stone,0,21,1)
    wall.fixture(-.07,width+.07,height-.35,height,-.025,.24,stone,21)
    for (let u=.56;u<width-.70;u+=1.86) panelWindow(wall,u,u+.93,14.58,16.07,teal,.042)
  }
}

export function politicalLaneFrontage(batch:GeometryBatch,glassBatch:GeometryBatch|undefined,geo:Geography,building:Building) {
  const [height,,,,name,[ring]]=building
  if(name!==politicalCuName && name!==politicalBankName) return false
  const cu=name===politicalCuName
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=cu ? politicalCuBase(ground) : politicalBankBase(ground)
  const sign:Labels=key=>anamSign(key,geo.data.storefronts?.length ?? 0)
  const perimeter=ring.filter((_,i)=>i%2===0).map((x,i)=>new Vector2(x,ring[i*2+1]))
  const mainRoof = cu ? height : 13.55
  for(const [a,b,c] of ShapeUtils.triangulateShape(perimeter,[])) {
    const vertex=(index:number):Vertex=>[perimeter[index].x,base+mainRoof,perimeter[index].y]
    batch.tri(vertex(a),vertex(b),vertex(c),roof,[...up],21)
  }
  if (cu && glassBatch) cuVent(batch,glassBatch,ground)
  if (!cu) {
    bankKerb(batch,ground)
    seoksilStops(batch,ground,sign)
    drawBankUpperRoof(batch,perimeter,base,height)
  }
  for(let i=0;i<perimeter.length;i++) {
    const a=perimeter[i],b=perimeter[(i+1)%perimeter.length]
    const normal:[number,0,number]=[(b.y-a.y)/a.distanceTo(b)*-1,0,(b.x-a.x)/a.distanceTo(b)]
    const start:Vertex=[a.x,base,a.y],end:Vertex=[b.x,base,b.y]
    const wall=new Wall(batch,start,end,normal,mainRoof)
    if(cu && i===0) cuFront(wall,glassBatch,sign)
    else if(cu && i===1) cuSide(wall,sign,ground,base)
    else if(!cu && i===0) bankFront(batch,base,wall,glassBatch,sign)
    else if(!cu && i===3) {
      seoksilAlley(batch,wall,sign,ground,base)
      bankAlleyUpper(wall)
    }
    else if(!cu && i===2) bankParkingSide(batch,glassBatch,base,mainRoof,sign)
    else {
      wall.surface(0,wall.width,-.85,mainRoof,cu ? brick : stone,0,21,cu ? 8 : 1)
      for(let y=3.94;y<mainRoof-1.45;y+=2.96) {
        for(let u=1.34;u<wall.width-1.18;u+=3.04) panelWindow(wall,u,u+.78,y,y+1.14)
      }
      if(!cu && i===1) drawNaporiReturn(wall,sign)
    }
  }
  return true
}

export function paintPoliticalLaneSidewalk(pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  laneTreePits(pave)
  const [north,corner]=politicalBankSidewalk
  const parking=politicalBankParkingPoint
  pave([parking(-1.06,.015),parking(-.11,.015),parking(-.11,1.80),parking(-1.06,1.80)],
    .190,ink('#a7987d'),kuForecourtAggregate)
  // The continuous Exit 2 pavement covers both street fronts. Only the alley returns here.
  const dx=corner[0]-north[0],dz=corner[1]-north[1],scale=1.65/Math.hypot(dx,dz)
  const outer=([x,z]:readonly [number,number]):[number,number]=>[x-dz*scale,z+dx*scale]
  pave([[...north],[...corner],outer(corner),outer(north)],.190,ink('#a6a19a'),kuPoliticalGatePavers)
}
