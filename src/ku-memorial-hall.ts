import { Color, ShapeUtils, Vector2 } from 'three'
import { kuMemorialSignIndex } from './anam-signs'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'
import { Wall } from './gwanak-facades'
import { kuCampusBlockPavers, kuTactileGuide, kuTactileDots } from './ku-street-materials'
import { kuMemorialRail, kuMemorialApron, kuMemorialSideLift, kuMemorialPavingLift, kuMemorialHandrails, kuMemorialSideTrees, kuMemorialPots, kuMemorialDirectory, kuMemorialPoster, kuMemorialBay, kuMemorialCurbRail, kuMemorialFloor, kuMemorialFront, kuMemorialFrontNormal, kuMemorialLabels,
  kuMemorialPlanting, kuMemorialPoint, kuMemorialPorchBack, kuMemorialRamp, kuMemorialRampFoot, kuMemorialShelters, kuMemorialStairs } from './ku-memorial-hall-layout'
import type { Geography, Ring } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const stone = new Color('#b6b6ae')
const memorialStoneStyle=3.3
const shadedStone = new Color('#99978c')
const tread = new Color('#a8a69d')
const courtyard = new Color('#aaa89e')
const dirt = new Color('#585344')
const charcoal = new Color('#454c4e')
const placard = new Color('#77352e')
const cap = new Color('#646767')
const frame = new Color('#72807b')
const foyerGlass = new Color('#273e3c')
const brushedSteel = new Color('#979e9c')
const bronze = new Color('#534e43')
const rubber = new Color('#212326')
const enamel = new Color('#d1d0c6')
const light = new Color('#fff8dd')
const greenPane = new Color('#385c58')
const topPane = new Color('#52666f')
const standingSeam = new Color('#43474a')
const fascia = new Color('#41464a')
const leafTrim = new Color('#b2b3aa')
const shelterRed = new Color('#92394a')
const shelterShade = new Color('#783441')
const shelterFabric = new Color('#d4d3cd')
const shelterFold = new Color('#c3c1bb')
const paper = new Color('#eeeef4')
const navy = new Color('#344464')
const trafficYellow = new Color('#cfb158')
const up: Normal = [0,1,0]
const down: Normal = [0,-1,0]

export function kuMemorialHallMesh(batch:GeometryBatch,geo:Geography,footprint:Ring,height:number) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=kuMemorialFloor(ground)
  const podium=height-2.83
  const [frontStart,frontEnd]=kuMemorialFront
  const front=new Wall(batch,[frontStart[0],floor,frontStart[1]],[frontEnd[0],floor,frontEnd[1]],
    kuMemorialFrontNormal,podium)
  const outer: Vector2[] = []
  for(let i=0;i<footprint.length;i+=2) {
    const x=footprint[i],z=footprint[i+1]
    if(Math.abs(x+243.6)<.04 && Math.abs(z-293.5)<.04) continue // collinear joint in the mapped frontage
    outer.push(new Vector2(x,z))
  }
  const roofPoint=({x,y}:Vector2):Vertex=>[x,floor+podium,y]
  for(const [a,b,c] of ShapeUtils.triangulateShape(outer,[])) {
    batch.tri(roofPoint(outer[a]),roofPoint(outer[b]),roofPoint(outer[c]),cap,up,21)
  }
  const orientation = Math.sign(ShapeUtils.area(outer))
  for(const [i,a] of outer.entries()) {
    const b=outer[(i+1)%outer.length]
    const width=a.distanceTo(b)
    const normal:Normal=[(b.y-a.y)/width*orientation,0,(a.x-b.x)/width*orientation]
    const foundation=Math.min(floor-.22,ground(a.x,a.y)-.19,ground(b.x,b.y)-.19)
    batch.quad([a.x,foundation,a.y],[b.x,foundation,b.y],[b.x,floor,b.y],[a.x,floor,a.y],
      shadedStone,normal,21,1,width,floor-foundation)
    if(normal[0]<-.74 && normal[2]<-.59 && width>30) continue
    const wall=new Wall(batch,[a.x,floor,a.y],[b.x,floor,b.y],normal,podium)
    memorialReturn(wall)
  }

  memorialFront(front)
  memorialThirdFloor(front,podium,height)
  memorialEntrance(batch,front,ground,floor,kuMemorialSignIndex(geo.data.storefronts?.length ?? 0))
  memorialCurb(batch,ground)
  memorialShelters(batch,ground)
}

function memorialFront(wall:Wall) {
  const {width,height}=wall
  const head=height-1.84
  wall.surface(0,width,head,height,stone,0,21,memorialStoneStyle)
  wall.fixture(-.04,width+.04,height-.074,height,-.06,.094,stone,20)
  for(let i=0;i<=9;i++) {
    const center=kuMemorialBay*i
    const left=Math.max(0,center-.31),right=Math.min(width,center+.31)
    wall.fixture(left,right,-.24,head,-.21,.088,stone,21,memorialStoneStyle)
    if(i>=3 && i<6) wall.side(right,-.1,head,kuMemorialPorchBack,-.21,1,shadedStone,21,memorialStoneStyle)
    if(i>3 && i<=6) wall.side(left,-.1,head,kuMemorialPorchBack,-.21,-1,shadedStone,21,memorialStoneStyle)
    wall.deck(left,right,head,-.21,.088,shadedStone,20,down)
  }
  for(let i=0;i<9;i++) {
    const left=kuMemorialBay*i+.31,right=kuMemorialBay*(i+1)-.31
    const center=(left+right)/2
    if(i<3 || i>5) {
      wall.surface(left,right,0,.52,shadedStone,0,21,memorialStoneStyle)
      wall.deck(left,right,.52,-.20,.013,stone,20)
      wall.deck(left,right,head,-.20,0,shadedStone,20,down)
      wall.surface(left,right,.52,head,greenPane,-.18,22,.95)
      for(const y of [.52,1.02,2.64,4.48,head-.08]) wall.fixture(left,right,y,y+.073,-.174,-.092,charcoal)
      for(const u of [left+.04,center,right-.04]) wall.fixture(u-.038,u+.038,.53,head,-.17,-.08,charcoal)
      for(const u of [center-.7,center+.7]) wall.surface(u-.023,u+.023,.52,1.04,charcoal,-.08,6)
      // Perforated screens over the upper lights, in two framed leaves.
      for(const x of [center-.687,center+.687]) {
        for(let j=-3;j<=3;j++) {
          const u=x+j*.177
          wall.surface(u-.012,u+.012,4.56,head,charcoal,-.085,6)
          for(let k=0;k<6;k++) {
            const y=4.66+k*.20
            wall.face([[u-.084,y],[u,y+.098],[u+.084,y],[u,y-.098]],-.075,charcoal)
            wall.face([[u-.055,y],[u,y+.066],[u+.055,y],[u,y-.066]],-.067,greenPane,22,.91)
          }
        }
      }
      continue
    }
    const recess=kuMemorialPorchBack
    wall.deck(left,right,.018,recess,0,tread,21)
    wall.deck(left,right,head,recess,0,shadedStone,21,down)
    if(i===3) {
      // Right-hand alcove has a small inset window rather than another door.
      wall.surface(left,right,0,head,shadedStone,recess,21,memorialStoneStyle)
      wall.surface(center-.74,center+.74,.79,2.54,charcoal,recess+.012,6)
      wall.surface(center-.67,center+.67,.86,2.47,greenPane,recess+.024,22,.5)
      wall.surface(center-.025,center+.025,.81,2.50,frame,recess+.043,6)
      wall.fixture(center-.83,center+.83,.73,.81,recess,recess+.19,stone,20)
      continue
    }
    // The left bay has a deep silver transom. The other pair is dark-framed
    // with long handles. Both are closed in the September street view.
    const silver=i===5
    const metal=silver ? brushedSteel : bronze
    const lintel=silver ? 2.27 : 2.09
    wall.surface(left,right,.021,head,foyerGlass,recess,22,.36)
    for(const y of [2.78,4.42,head-.23]) wall.fixture(left,right,y,y+.049,recess+.01,recess+.078,frame)
    for(let k=0;k<=4;k++) {
      const u=left+.04+(right-left-.08)*k/4
      wall.fixture(u-.018,u+.018,lintel,head,recess+.02,recess+.087,frame)
    }
    wall.fixture(left,right,2.015,lintel,recess+.016,recess+.13,metal)
    wall.fixture(left,right,.022,.057,recess+.014,recess+.153,brushedSteel)
    const span=silver ? .88 : 1.04
    for(const side of [-1,1]) {
      const jamb=center+span*side
      wall.fixture(jamb-.047,jamb+.047,.045,2.02,recess+.025,recess+.113,metal)
      const seam=center+side*.021
      wall.fixture(seam-.018,seam+.018,.05,2.02,recess+.02,recess+.094,metal)
      const leaf=center+side*span*.5
      wall.fixture(leaf-span*.5+.012,leaf+span*.5-.012,.055,.135,recess+.04,recess+.097,metal)
      const u=center+.145*side
      const low=silver ? .84 : .57,high=silver?1.27:1.48
      wall.round(u,recess+.18,low,high,.019,.019,leafTrim)
      for(const y of [low+.033,high-.064]) wall.fixture(u-.017,u+.017,y,y+.033,recess+.04,recess+.18,leafTrim)
      wall.surface(leaf-.115,leaf+.115,1.35,1.45,leafTrim,recess+.109,6)
      for(const z of [-.99,-.39]) wall.ceilingRing(center+side*.65,z,head-.012,.069,.066,light,14)
    }
    if(silver) {
      wall.fixture(center-.12,center+.12,2.057,2.12,recess+.13,recess+.165,rubber)
      wall.fixture(center-.03,center+.03,2.073,2.1,recess+.164,recess+.169,foyerGlass)
    }
  }
}

function memorialReturn(wall:Wall) {
  const {width,height,normal}=wall
  wall.surface(0,width,0,height,stone,0,21,memorialStoneStyle)
  wall.panel(0,width,height-.15,height,stone,.13,21)
  const bays=Math.floor(width/2.78)
  const span=width/Math.max(1,bays)
  for(let i=0;i<bays;i++) {
    const center=(i+.5)*span
    // The street side has a high sill above the boundary wall and landscaping.
    const low=normal[2]>.13 ? 2.84 : .73
    wall.surface(center-.63,center+.63,low,height-1.69,greenPane,.031,22,.88)
    for(const y of [low,4.38,height-1.72]) wall.surface(center-.66,center+.66,y,y+.055,frame,.038,6)
    wall.panel(center-.025,center+.025,low,height-1.69,frame,.049)
  }
}

// From the g23Oo51nmbA32bV46v4NGg panorama at 164° and 177°.
function memorialPorchDetails(batch:GeometryBatch,wall:Wall,floor:number) {
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=kuMemorialPoint(u,d)
    return [x,floor+h,z]
  }
  const {start,end,sides,radius}=kuMemorialHandrails
  const rise=kuMemorialStairs.rise
  for(const u of sides) {
    const bend=[[start,-rise],[start,.73],[start+.025,.793],[start+.098,.826],
      [start+.24,.826],[end-.21,.826-rise],[end-.08,.826-rise],[end-.02,.797-rise],
      [end,.731-rise],[end,-rise*2]]
    for(let i=1;i<bend.length;i++) {
      const [d,y]=bend[i-1],[next,top]=bend[i]
      tube(batch,at(u,d,y),at(u,next,top),radius,brushedSteel,radius,9)
    }
    for(const [d,y] of [[start,-rise],[end,-2*rise]]) {
      wall.round(u,d,y,y+.029,.073,.068,brushedSteel)
    }
  }

  const pier=3*kuMemorialBay
  wall.fixture(pier-.217,pier+.217,1.23,1.53,.09,.126,bronze)
  wall.surface(pier-.206,pier+.206,1.242,1.518,trafficYellow,.13,6)
  for(const h of [1.32,1.42]) wall.surface(pier-.117,pier+.117,h,h+.018,bronze,.134,6)
  // Small projecting fixtures either side of the right window.
  for(const u of [pier-.48,pier-2.74]) {
    wall.fixture(u-.052,u+.052,2.69,2.81,-.16,.041,frame)
    wall.fixture(u-.093,u+.093,2.71,2.83,.04,.258,enamel)
    wall.surface(u-.053,u+.053,2.727,2.81,charcoal,.262,6)
  }

  // Condenser on the right stone bed, with feet, a recessed fan and wire guard.
  const x=8.81,d=3.42,y=.705
  for(const u of [x-.32,x+.32]) wall.fixture(u-.053,u+.053,.302,.392,d-.42,d-.02,cap)
  wall.fixture(x-.49,x+.49,.392,1.023,d-.397,d,enamel)
  const hub=x-.101
  const ring=(angle:number,r:number,z:number)=>at(hub+r*Math.cos(angle),d+z,y+r*Math.sin(angle))
  for(let j=0;j<24;j++) {
    const a=Math.PI*j/12,b=Math.PI*(j+1)/12
    batch.tri(at(hub,d+.005,y),ring(a,.268,.005),ring(b,.268,.005),rubber,kuMemorialFrontNormal,6)
    for(const r of [.084,.14,.204,.263]) tube(batch,ring(a,r,.028),ring(b,r,.028),.005,brushedSteel,.005,4)
    if(j%3===0) tube(batch,ring(a,.048,.03),ring(a,.268,.03),.006,frame,.006,4)
    if(j%6===0) batch.quad(ring(a,.028,.014),ring(a+.48,.217,.014),ring(a+.97,.23,.014),
      ring(a+.86,.043,.014),charcoal,kuMemorialFrontNormal,6)
  }
  wall.surface(hub-.046,hub+.046,y-.046,y+.046,frame,d+.035,6)
  wall.surface(x+.246,x+.439,.88,.937,placard,d+.005,6)
  for(let i=0;i<6;i++) wall.surface(x+.304,x+.42,.53+i*.035,.543+i*.035,cap,d+.005,6)
}

function memorialThirdFloor(front:Wall,podium:number,height:number) {
  const left=.52,right=front.width-.51,near=-1.18,far=-22.38
  front.deck(left,right,height,far,near,cap,21)
  const outline=[[left,near],[right,near],[right,far],[left,far],[left,near]] as const
  for(let i=0;i<4;i++) {
    const wall=front.segment(outline[i],outline[i+1])
    const count=i%2===0 ? 10 : 7
    const span=wall.width/count
    wall.surface(0,wall.width,podium,height,standingSeam,0,6)
    wall.panel(0,wall.width,height-.41,height-.025,fascia,.181,6)
    for(let bay=0;bay<count;bay++) {
      const u=span*bay,center=u+span*.5
      for(let x=u+.2;x<u+span-.09;x+=.126) {
        wall.surface(x,x+.017,podium+.05,height-.42,charcoal,.014,6)
      }
      const gap=span*.15
      const shutterBottom=podium+.13
      const shutterTop=height-1.07
      wall.surface(u+gap,u+span-gap,shutterBottom,shutterTop,charcoal,.037,6)
      wall.surface(u+gap+.028,u+span-gap-.028,shutterBottom+.032,shutterTop-.035,topPane,.053,22,.86)
      wall.surface(center-.019,center+.019,shutterBottom+.027,shutterTop,frame,.067,6)
      wall.fixture(u-.065,u+.077,podium,height-.42,0,.143,leafTrim)
      if(i===0 && bay<3) {
        const y=shutterTop-.34
        wall.surface(center-.55,center-.17,y,y+.034,leafTrim,.082,14)
      }
      wall.surface(u-.010,u+.01,height-.39,height-.039,charcoal,.188,6)
    }
  }
}

function memorialEntrance(batch:GeometryBatch,front:Wall,ground:(x:number,z:number)=>number,floor:number,labels:number) {
  const banner=kuMemorialLabels[0]
  const u=kuMemorialBay*6.48
  const bannerTop=front.height+.025
  front.fixture(u-banner.width*.5,u+banner.width*.5,bannerTop-.018,bannerTop+.018,.13,.18,frame)
  const bannerBottom=bannerTop-banner.height
  front.fixture(u-banner.width*.5,u+banner.width*.5,bannerBottom-.015,bannerBottom+.019,.13,.18,frame)
  front.signFace(labels,banner.height,banner.width,u,(bannerTop+bannerBottom)*.5,.183,true)
  const stair=kuMemorialStairs
  const ramp=kuMemorialRamp
  front.deck(stair.left,ramp.right,.012,0,stair.porchFront,tread,21)
  front.deck(stair.left,stair.right,-stair.rise,stair.porchFront,stair.firstNose,tread,21)
  front.deck(stair.left,stair.right,-2*stair.rise,stair.firstNose,stair.bottom,tread,21)
  for(const [distance,high] of [[stair.porchFront,0],[stair.firstNose,-stair.rise],[stair.bottom,-2*stair.rise]]) {
    const base=distance===stair.bottom ? -.4 : high-stair.rise
    front.surface(stair.left,stair.right,base,high,shadedStone,distance,21,1)
    front.fixture(stair.left,stair.right,high-.024,high,distance-.008,distance+.021,tread,20)
  }
  front.side(stair.left,-.4,.012,0,stair.porchFront,-1,shadedStone,21)
  front.side(ramp.right,-.4,.012,0,stair.porchFront,1,shadedStone,21)
  front.surface(stair.right,ramp.left,-.4,.012,shadedStone,stair.porchFront,21)
  for(const [near,far,y] of [[stair.porchFront,stair.firstNose,-stair.rise],[stair.firstNose,stair.bottom,-2*stair.rise]]) {
    front.side(stair.left,-.4,y,near,far,-1,shadedStone,21)
    front.side(stair.right,-.4,y,near,far,1,shadedStone,21)
  }
  memorialPorchDetails(batch,front,floor)
  const rampFloor = kuMemorialRampFoot(ground)-floor
  front.ramp(ramp.left,ramp.right,ramp.top,ramp.bottom,.008,rampFloor,tread)
  for(const u of [ramp.left,ramp.right]) {
    const at=(d:number)=>rampFloor*(d-ramp.top)/(ramp.bottom-ramp.top)
    const ends=[[u,ramp.top],[u,ramp.bottom]] as const
    const edge=u===ramp.left ? front.segment(ends[0],ends[1]) : front.segment(ends[1],ends[0])
    const [high,low]=u===ramp.left ? [0,rampFloor] : [rampFloor,0]
    edge.face([[0,rampFloor-.28],[edge.width,rampFloor-.28],[edge.width,low],[0,high]],0,shadedStone,21)
    front.stairRail(u,2.03,ramp.bottom,at(2.03)+.91,rampFloor+.91,frame)
    for(let d=2.03;d<=ramp.bottom;d+=.54) {
      const post=front.segment([u-.02,d],[u+.02,d])
      post.panel(0,.04,at(d),at(d)+.91,frame,.045)
    }
  }
  for (const {left,right,near,far} of kuMemorialPlanting) {
    const top=.3
    front.deck(left,right,top,near,far,dirt,20)
    front.surface(left,right,-.35,top,shadedStone,far,21,1)
    const curb=front.segment([left-.06,far-.16],[right+.06,far-.16])
    curb.panel(0,curb.width,top-.08,top+.009,stone,.215,21)
    front.side(left,-.35,top,near,far,-1,shadedStone,21)
    front.side(right,-.35,top,near,far,1,shadedStone,21)
    const center=(u:number,v:number,y:number):Vertex=>{
      const [x,z]=kuMemorialPoint(u,v)
      return [x,floor+y,z]
    }
    for(let u=left+.65;u<right-.39;u+=1.09) {
      for(const v of [near+.84,far-.72]) {
        if(u>7.65 && u<10 && v>2) continue // Keep the condenser grille clear.
        const variant=Math.sin(2.71*u+v)
        const h=top+.48+.135*variant
        const seed=Math.round(19*u+v)
        tube(batch,center(u,v,top),center(u,v,h),.056,dirt,.032,6)
        drawClippedCrown(batch,center(u,v,h+.085),.743,.439,seed,true)
      }
    }
  }
  const directory=kuMemorialDirectory
  const plaque=front.raisedBy(ground(...kuMemorialPoint(directory.u,directory.d))+.097-floor)
  const l=directory.u-directory.half,r=directory.u+directory.half
  const frontEdge=directory.d+directory.depth
  plaque.fixture(l,r,0,.33,directory.d-directory.depth,frontEdge,stone,20)
  plaque.fixture(l,r,.33,1.19,directory.d-directory.depth,frontEdge,placard)
  const hallSign=kuMemorialLabels[1]
  plaque.signFace(labels+1,hallSign.width,hallSign.height,directory.u,.91,frontEdge+.009)
  for(let i=0;i<3;i++) plaque.surface(l+.13,r-.17-i*.09,.47+.072*i,.484+.072*i,leafTrim,frontEdge+.012,6)

  memorialNotice(front,labels)
  front.deck(15.28,15.58,.023,.27,1.53,trafficYellow,kuTactileGuide)
  front.deck(15.28,15.58,-stair.rise+.011,stair.porchFront+.03,stair.firstNose-.03,trafficYellow,kuTactileGuide)
  front.deck(15.28,15.58,-stair.rise*2+.011,stair.firstNose+.03,stair.bottom-.03,trafficYellow,kuTactileGuide)
}

function memorialNotice(wall:Wall,labels:number) {
  const {u,d,half,depth}=kuMemorialPoster
  const edge=d+depth
  wall.fixture(u-half,u+half,.02,.093,d-depth,edge,cap)
  wall.round(u,d,.09,1.718,.015,.015,frame)
  wall.fixture(u-.281,u+.281,.094,1.73,edge-.064,edge-.054,paper)
  for(const h of [.094,1.721]) wall.fixture(u-.3,u+.3,h,h+.024,edge-.082,edge-.039,brushedSteel)
  for(const [index,y] of [[2,1.516],[3,1.14],[4,.743]] as const) {
    const label=kuMemorialLabels[index]
    wall.signFace(labels+index,label.width,label.height,u,y,edge-.049)
  }
  for(const h of [.542,.937,1.312]) wall.surface(u-.244,u+.244,h,h+.006,navy,edge-.048,6)
  wall.surface(u-.281,u+.281,.123,.177,navy,edge-.048,6)
  // Small plan of the three recessed bays, with the route to the two doors.
  for(const x of [u-.166,u,u+.166]) {
    wall.surface(x-.073,x+.073,.299,.451,x>u?cap:navy,edge-.048,6)
    wall.surface(x-.058,x+.058,.3,.437,paper,edge-.042,6)
  }
  wall.surface(u-.012,u+.012,.224,.365,placard,edge-.036,6)
  wall.face([[u-.042,.354],[u,.394],[u+.042,.354],[u,.348]],edge-.035,placard)
}

export function kuMemorialApproach(paint:(polygon:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const patch=(left:number,right:number,near:number,far:number)=>[kuMemorialPoint(left,near),kuMemorialPoint(right,near),
    kuMemorialPoint(right,far),kuMemorialPoint(left,far)]
  // Follow the angled curb at the court and stop short of the Student Union wall.
  const stair=kuMemorialStairs,ramp=kuMemorialRamp
  paint(patch(kuMemorialPlanting[0].right,stair.left,0,stair.bottom),kuMemorialSideLift,courtyard,kuCampusBlockPavers)
  for(const [l,r,near,far] of [
    [.33,kuMemorialPlanting[0].right,0,stair.bottom],[stair.right,ramp.left,stair.porchFront,stair.bottom],
    [ramp.right,30.2,0,stair.bottom],[.33,ramp.left,stair.bottom,7.54],
    [ramp.right,30.2,stair.bottom,7.54],[ramp.left,ramp.right,ramp.bottom,7.54],
  ]) paint(patch(l,r,near,far),kuMemorialPavingLift,courtyard,kuCampusBlockPavers)
  // fitToTerrain triangulates each clipped polygon as a fan. Split the
  // concave paved area at curb bends to keep each piece convex.
  for(let i=1;i<kuMemorialApron.length;i++) {
    const a=kuMemorialApron[i-1],b=kuMemorialApron[i]
    paint([kuMemorialPoint(a.left,a.d),kuMemorialPoint(a.right,a.d),kuMemorialPoint(b.right,b.d),
      kuMemorialPoint(b.left,b.d)],kuMemorialPavingLift,courtyard,kuCampusBlockPavers)
  }
  paint(patch(15.28,15.58,3.99,16.48),.121,trafficYellow,kuTactileGuide)
  paint(patch(14.98,15.88,3.39,3.99),.121,trafficYellow,kuTactileDots)
  paint(patch(14.98,15.88,16.48,17.08),.121,trafficYellow,kuTactileDots)
}


function memorialCurb(batch:GeometryBatch,ground:(x:number,z:number)=>number) {
  // Low stainless rail with yellow reflective tape at the west end of the pavement.
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=kuMemorialPoint(u,d)
    return [x,ground(x,z)+y,z]
  }
  const {u:edge,from,to}=kuMemorialRail
  for(const d of [from,(from+to)*.5,to]) {
    tube(batch,point(edge,d,.094),point(edge,d,.97),.026,frame,.026,8)
    tube(batch,point(edge,d,.103),point(edge,d,.137),.066,frame,.066,8)
  }
  for(const h of [.52,.97]) tube(batch,point(edge,from,h),point(edge,to,h),.027,frame,.027,8)
  const stake=new Color('#604c37')
  for(const {u,depth} of kuMemorialSideTrees) {
    const ring=new Wall(batch,point(u,depth,.109),point(u+1,depth,.109),kuMemorialFrontNormal,2)
    ring.round(0,0,0,.035,.59,.59,dirt)
    for(let j=0;j<3;j++) {
      const angle=j*2*Math.PI/3
      const on=(r:number,y:number)=>point(u+r*Math.cos(angle),depth+r*Math.sin(angle),y)
      tube(batch,on(.51,.08),on(.08,1.71),.033,stake,.033,6)
    }
    ring.round(0,0,1.41,1.56,.154,.154,charcoal)
  }
  const bowl=new Color('#53504a')
  const crown=[new Color('#34492a'),new Color('#4f6331'),new Color('#536c39')]
  for(const [u,v] of kuMemorialPots) {
    const frame=new Wall(batch,point(u,v,.10),point(u+1,v,.10),kuMemorialFrontNormal,2)
    frame.round(0,0,0,.11,.28,.28,bowl)
    frame.round(0,0,.11,.46,.28,.52,bowl)
    frame.round(0,0,.46,.52,.54,.54,cap)
    for(let i=0;i<9;i++) {
      const a=i*Math.PI/4
      const spread=i===8?0:.32
      const x=Math.cos(a)*spread,z=Math.sin(a)*spread
      const h=i===8?1.63:1.23+.15*Math.sin(5*a)
      frame.round(x,z,.50,.84,.17,.27,crown[i%3],crown[(i+1)%3])
      frame.round(x,z,.84,h,.27,.065,crown[(i+1)%3],crown[i%3])
      frame.leaves(x,z,h-.21,.22,.39)
    }
  }
  const {left,right,depth:d}=kuMemorialCurbRail
  const span=[left,left+.07,left+.24,right-.25,right-.08,right] as const
  const lifts=[.07,.55,.69,.69,.55,.07] as const
  for(let i=1;i<span.length;i++) {
    tube(batch,point(span[i-1],d,lifts[i-1]),point(span[i],d,lifts[i]),.036,leafTrim,.036,8)
  }
  for(const u of [left+.04,right-.04]) {
    tube(batch,point(u,d,.30),point(u,d,.46),.038,trafficYellow,.038,8)
  }
}


function memorialShelters(batch:GeometryBatch,ground:(x:number,z:number)=>number) {
  for(const [index,{u,depth,half}] of kuMemorialShelters.entries()) {
    const eaves=2.17
    const base=ground(...kuMemorialPoint(u,depth))+.12
    const point=(x:number,d:number,h:number):Vertex=>{
      const [px,pz]=kuMemorialPoint(u+x,depth+d)
      return [px,base+h,pz]
    }
    const corners=[[-half,-half],[half,-half],[half,half],[-half,half]] as const
    const peak=point(0,0,3.88)
    for(const [i,[x,d]] of corners.entries()) {
      const [ex,ed]=corners[(i+1)%corners.length]
      const a=point(x,d,2.44),b=point(ex,ed,2.44)
      const edgeX=b[0]-a[0],edgeZ=b[2]-a[2]
      const length=Math.hypot(edgeX,edgeZ)
      const n:Normal=[-edgeZ/length,0,edgeX/length]
      // A shallow skirt meets a steeper centre peak.
      const slope=(rise:number,run:number):Normal=>{
        const k=Math.hypot(rise,run)
        return [n[0]*rise/k,run/k,n[2]*rise/k]
      }
      const c=point(x*.47,d*.47,2.92),e=point(ex*.47,ed*.47,2.92)
      batch.quad(a,b,e,c,shelterRed,slope(.48,half*.53),20)
      batch.tri(c,e,peak,i%2?shelterRed:shelterShade,slope(.96,half*.47),20)
      batch.quad(point(x,d,eaves),point(ex,ed,eaves),b,a,shelterRed,n,20)
      tube(batch,a,c,.014,shelterShade,.014,5)
      tube(batch,c,peak,.014,shelterShade,.014,5)
      // Keep the shared openings clear down the length of the aisle.
      const exterior=i%2===1 || (i===2 ? index===0 : index===kuMemorialShelters.length-1)
      if(exterior) {
        // White outline and star on the sloping canvas. The small lettering is illegible.
        const ink=(along:number,rise:number):Vertex=>{
          const scale=.47*(1-rise/.96)
          return point((x+ex)*.5*scale+(ex-x)*along/length+(x+ex)*.008,
            (d+ed)*.5*scale+(ed-d)*along/length+(d+ed)*.008,2.92+rise)
        }
        const stroke=(l:number,h:number,r:number,k:number)=>
          tube(batch,ink(l,h),ink(r,k),.012,shelterFabric,.012,5)
        stroke(-.219,.07,.105,.07)
        stroke(.105,.07,.105,.455)
        stroke(.105,.455,-.219,.07)
        stroke(.137,.373,.256,.373)
        stroke(.197,.322,.197,.424)
        stroke(-.023,.154,.012,.18)
      }
      if(exterior) for(const side of [-1,1]) {
        const fold=(j:number,bottom:boolean):Vertex=>{
          const f=.5+side*(.5-j/8*(bottom ? .045 : .36))
          const v=point(x+(ex-x)*f,d+(ed-d)*f,bottom ? .44 : eaves)
          const offset=(j%2 ? .043 : -.018)*(bottom ? .42 : 1)
          return [v[0]+n[0]*offset,v[1],v[2]+n[2]*offset]
        }
        for(let j=0;j<8;j++) batch.quad(fold(j,true),fold(j+1,true),fold(j+1,false),fold(j,false),
          j%2?shelterFabric:shelterFold,n,20)
      }
      tube(batch,point(x,d,ground(...kuMemorialPoint(u+x,depth+d))-base),a,.024,frame,.022,6)
    }
  }
}
