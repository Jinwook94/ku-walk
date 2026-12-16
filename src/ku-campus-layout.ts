// Campus grid. Positive v runs from the main gate towards Main Hall.
// Gate axis and stair endpoints are aligned to the campus OSM survey geometry.
type UV = readonly [u: number, v: number]
export type CampusRect = readonly [left: number, front: number, right: number, back: number]
type Rect = CampusRect
const origin: UV = [-124.1, 164.1]
const axisLength = Math.hypot(75, 66)
const east = 66 / axisLength
const south = 75 / axisLength

export const campusYaw = Math.atan2(south, east)
export const campusHeading = Math.atan2(-south, -east)
export const campusB1 = 20.35
export const campusCeiling = 3.35

export function campusWorld(u: number, v: number): [number, number] {
  return [origin[0] + east * u - south * v, origin[1] - south * u - east * v]
}

export function campusLocal(x: number, z: number): UV {
  const dx = x - origin[0], dz = z - origin[1]
  return [east * dx - south * dz, -south * dx - east * dz]
}

export const campusGatePiers = [-9.55, -5.2, 5.2, 9.55] as const
export const campusGateDepth = 2.1

export const campusGateLeaves=campusGatePiers.map(pier=>{
  const smaller=Math.abs(pier)>8
  return {u:pier-(smaller ? .75 : .80)*Math.sign(pier),near:.94,length:smaller ? 1.48 : 3.92,height:smaller ? 2.26 : 3.84}
})

const lastGatePost=Math.max(...campusGateLeaves.map(leaf=>leaf.near+leaf.length+.08))

export const plazaBoard={u:-3.2,v:13.6,width:2.5}

export function campusGateBlocks(u:number,v:number,radius:number) {
  if(Math.abs(u-plazaBoard.u)<=plazaBoard.width/2+radius && Math.abs(v-plazaBoard.v)<=.19+radius)return true
  if(Math.abs(u)>11+radius || v<-1.10-radius || v>lastGatePost+radius) return false
  const nearBox=(x:number,near:number,far:number,half:number)=>
    Math.hypot(Math.max(0,Math.abs(u-x)-half),Math.max(0,near-v,v-far))<=radius
  return campusGatePiers.some(pier=>nearBox(pier,-campusGateDepth/2-.025,campusGateDepth/2+.025,.94)) ||
    campusGateLeaves.some(leaf=>nearBox(leaf.u,leaf.near-.06,leaf.near+leaf.length+.06,.075))
}

export const campusGateSurveyView=[-123.6,184.55,-2.536] as const

// Room dimensions from the university's B1 drawing, in metres. The drawing
// axes follow the plaza. The origin is registered against the court edges and
// rear wall of the mapped underground footprint.
const planU = (x:number) => x-85
const planV = (y:number) => y+8.4
const planRect = (l:number,f:number,r:number,b:number): Rect =>
  [planU(l),planV(f),planU(r),planV(b)]

// The shopfronts occupy the outer half of each court. Distances on the
// entrance wall are measured from the plaza axis so the two sides mirror.
export const courtGlass={v:62.74,inner:40.62,outer:56.62,doors:[42.55,54.9],half:1.1,leaf:1.04,piers:[56.94,65.31]}
export const courtTables=[
  {u:-66.25,v:40.66},{u:-62.85,v:42.15},{u:-63.31,v:46.72},
  {u:62.55,v:40.04},{u:62.84,v:46.55},{u:66.15,v:44.1},
] as const
export const courtRecycling={u:47.62,v:39.03,w:3.42,d:1.68}

export function courtObstacle(u:number,v:number,r:number) {
  const x=Math.abs(u)
  const g=courtGlass
  if(x<40-r || x>69+r || v<37-r || v>g.v+g.leaf+r)return false
  if(Math.abs(v-g.v+.16)<r+.30 && g.piers.some(center=>Math.abs(x-center)<r+.32))return true
  if(v>=g.v && g.doors.some(center=>Math.abs(Math.abs(x-center)-g.half)<r+.05))return true
  if(Math.abs(v-g.v)<r+.056 && x>=g.inner-r && x<=g.outer+r)
    return !g.doors.some(center=>Math.abs(x-center)<g.half-r-.06)
  if(v>51)return false
  const bin=courtRecycling
  if(Math.abs(u-bin.u)<bin.w/2+r && Math.abs(v-bin.v)<bin.d/2+r)return true
  return courtTables.some(p=>(p.u-u)**2+(p.v-v)**2<(1.13+r)**2)
}

const plazaEntries = [
  {side:'west',upper:planRect(14.8,24.35,31.6,28.65),patio:planRect(16.1,28.62,40.0,41.82),
    flight:planRect(16.4,41.78,39.92,49.68),court:planRect(10.55,49.65,44.4,54.35),axis:24.8},
  {side:'east',upper:planRect(138.45,24.35,155.4,28.65),patio:planRect(129.84,28.62,153.62,41.82),
    flight:planRect(129.84,41.78,153.60,49.68),court:planRect(125.35,49.65,159.50,54.35),axis:140.5},
] as const

export const campusStairs = plazaEntries.map(({side,upper,patio,flight,court,axis})=>({
  side,upper,patio,flight,court,center:planU(axis),start:upper[1],end:flight[3],
  shapes:[upper,patio,flight,court] as readonly Rect[],
}))
export type CampusStair = (typeof campusStairs)[number]

export const campusOpenCeilings = () => campusStairs.flatMap(stair=>stair.shapes)

// AA-STXS in the university B1 DWG uses parallel translations of the
// same 8.43614 m arc. The 2.4 m break is the intermediate landing.
export const plazaCurveRuns = [0,.6,1.2,1.8,2.4,3,3.6,4.2,6.6,7.2,7.8,8.4,9,9.6,10.2,10.8] as const
export const plazaCurveLength = plazaCurveRuns[plazaCurveRuns.length-1]
const plazaCurveRadius = 8.43614
const plazaCurveMiddle = planV(34.35162)
const plazaCurveHalf = plazaCurveRadius*Math.sin(38.483*Math.PI/180)
const plazaCurveSegments = 24

export const plazaCurvedFlights = campusStairs.map(stair=>({
  stair,
  axis:planU(stair.side==='west'?47.36898:122.33102),
  direction:stair.side==='west'?1:-1,
  front:plazaCurveMiddle-plazaCurveHalf,
  back:plazaCurveMiddle+plazaCurveHalf,
  apron:stair.side==='west'?stair.patio[2]:stair.patio[0],
}))
export type PlazaCurvedFlight = (typeof plazaCurvedFlights)[number]
// AA-OTXX entities 25FB9 and 25FBB, the two concentric edges of the east court feature.
export const eastCourtRing = {
  u:planU(146.28889),v:planV(45.77849),outer:4.35,inner:3.75,
}

export function plazaCurveU(flight:PlazaCurvedFlight,v:number,run:number) {
  const across=Math.max(-plazaCurveHalf,Math.min(plazaCurveHalf,v-plazaCurveMiddle))
  return flight.axis+flight.direction*(run-Math.sqrt(plazaCurveRadius**2-across**2))
}

export function plazaCurveSamples(flight:PlazaCurvedFlight) {
  return Array.from({length:plazaCurveSegments+1},(_,index)=>
    flight.front+(flight.back-flight.front)*index/plazaCurveSegments)
}

export function plazaCurveApron(flight:PlazaCurvedFlight,v:number) {
  const foot=plazaCurveU(flight,v,0)
  return flight.direction===1 ? Math.min(foot-.035,flight.apron-.015) : Math.max(foot+.035,flight.apron+.015)
}

export function plazaCurveHeight(run:number,top:number) {
  // No riser at the outer edge of the landing. The next run starts at 6.6 m.
  const risers=plazaCurveRuns.slice(0,-1).filter(edge=>edge!==4.2 && edge<=run).length
  return campusPatioHeight(top)+Math.min(14,risers)*2.1/14
}

function campusPolygonOpening(polygon:readonly UV[]) {
  const corners=polygon.map(([u,v])=>campusWorld(u,v))
  const xs=corners.map(([x])=>x), zs=corners.map(([,z])=>z)
  const planes=corners.map(([ax,az],i):[number,number,number]=>{
    const [bx,bz]=corners[(i+1)%corners.length]
    const nx=bz-az,nz=ax-bx
    return [nx,nz,nx*ax+nz*az]
  })
  return {bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)] as [number,number,number,number],planes}
}

export function campusTerrainOpening([l,f,r,b]:Rect) {
  return campusPolygonOpening([[l,f],[r,f],[r,b],[l,b]])
}

// Approximate indoor connection to Business Main, independent of the outdoor garden grade.
export const lowerPassage={
  axis:64.6,front:63,back:66.2,turn:243,left:241.4,right:244.6,
  first:[208,215.6],second:[81,88.6],last:[97.7,105.38],
  shelf:26.85,basement:30.18,door:108.94,
  landing:[239,88.6,247,97.7],lobby:[234.7,105.38,253.6,113.32],
} as const

// LG-POSCO 2F is level with the Lyceum exit. The terrain grid otherwise
// crosses the corridor floor as it climbs towards Hyundai Motor Hall.
export const poscoSecondPlan={
  clcStair:[223.13,54.3,225.87,62.84] as const,
  classroom:[205,50.84,221,62.84] as const,
  landing:[182,42.6,193.7,46] as const,
  gallery:[193.7,28.42,197,66.24] as const,
  cross:[197,62.84,259.7,66.24] as const,
  stair:[182,46,185.2,60] as const,
}

export function campusTerrainOpenings() {
  const curvedCells=plazaCurvedFlights.flatMap(flight=>{
    const ts=plazaCurveSamples(flight)
    return ts.slice(1).map((v,i):UV[]=>{
      const row=(at:number):UV=>[plazaCurveApron(flight,at),plazaCurveU(flight,at,plazaCurveLength)]
      const a=row(ts[i]),b=row(v)
      return flight.direction===1 ? [[a[0],ts[i]],[a[1],ts[i]],[b[1],v],[b[0],v]] :
        [[a[1],ts[i]],[a[0],ts[i]],[b[0],v],[b[1],v]]
    })
  })
  return [...campusOpenCeilings().map(campusTerrainOpening),...curvedCells.map(campusPolygonOpening),
    ...Object.values(poscoSecondPlan).map(campusTerrainOpening),
    campusTerrainOpening([lowerPassage.left,80,lowerPassage.right,lowerPassage.last[1]]),
    campusTerrainOpening(lowerPassage.landing),campusTerrainOpening(lowerPassage.lobby)]
}

// Fitted to the western stair landing and the B1 footprint. The vendor's
// photos establish the order of storefront bays and interior furnishings.
export const bakeShop = {left:-50.95, right:-40.14, front:58.42, back:67.55}
export const bakeDoor = {center:-48.78, halfWidth:.66}
export const bakePier = {u:-46.67,v:58.25,w:.74,d:.73}
export const bakeDisplay = {u:-41.23,v:60.71,w:1.18,d:3.10}
export const bakeColdCase = {u:-41.22,v:64.58,w:1.19,d:1.14}
export const bakeRegister = {u:-41.25,v:65.78,w:1.28,d:1.78}
export const bakeDivider = {u:-44.75,v:61.48,w:.14,d:4.6}
export const bakeColumns = [
  {u:-45.9,v:60.7,w:.48,d:.59},
  {u:-45.9,v:64.82,w:.48,d:.59},
] as const
export const bakeTables = [
  {u:-47.35,v:59.75,w:1.35,d:.83},
  {u:-47.35,v:61.54,w:1.35,d:.83},
  {u:-47.35,v:63.33,w:1.35,d:.83},
  {u:-49.76,v:60.31,w:.58,d:.59},
  {u:-49.76,v:62.06,w:.58,d:.59},
] as const
export const bakeDesks = [-49.66,-46.64].flatMap(u=>[65.2,66.48].map(v=>({u,v,w:1.03,d:1.07})))

const bakeObstacles = [
  bakePier,bakeDisplay,bakeColdCase,bakeRegister,bakeDivider,...bakeColumns,...bakeDesks,
  ...bakeTables.map(table=>({...table,d:table.d+.88})),
]

export function inBake(u:number,v:number) {
  return inside(u,v,bakeRoom)
}

function bakeBlocks(u:number,v:number) {
  return bakeObstacles.some(item=>Math.abs(u-item.u)<item.w/2+.23 && Math.abs(v-item.v)<item.d/2+.23)
}

// Fit to the eastern stair landing. The 101 storefront opens to the court
// and has a separate glazed entrance from the underground concourse.
export const juiceShop = {left:39.35,right:50.375,front:58.66,back:67.72}
export const juiceOutsideDoor = {u:47.49,half:1.03}
export const juicePillar = {u:45.58,v:64.43,radius:.88}
export const juiceFittings = [
  {kind:'display',u:48.96,v:66.17,w:1.51,d:2.24},
  {kind:'counter',u:49.28,v:63.39,w:1.56,d:3.28},
  {kind:'kiosk',u:43.05,v:66.44,w:.47,d:.46},
  {kind:'kiosk',u:44.03,v:66.44,w:.47,d:.46},
] as const
export const juiceTables = [
  {u:42.74,v:59.76,w:3.88,d:.64},
  {u:41.88,v:62.61,w:2.62,d:.85},
  {u:41.01,v:64.63,w:.94,d:.75},
  {u:46.88,v:62.89,w:1.16,d:.74},
] as const
export const juiceCourtPiers = [juiceShop.left+.28,juiceShop.right-.32]
  .map(u=>({u,v:juiceShop.front-.32,w:.51,d:.62}))
const juiceObstacles = [...juiceFittings,...juiceTables.map(table=>({...table,d:table.d+.86}))]

export function inJuice(u:number,v:number) {
  return inside(u,v,juiceRoom)
}

function juiceBlocks(u:number,v:number) {
  if (juiceCourtPiers.some(pier=>Math.abs(u-pier.u)<pier.w/2+.23 && Math.abs(v-pier.v)<pier.d/2+.23)) return true
  if (Math.hypot(u-juicePillar.u,v-juicePillar.v)<juicePillar.radius+.23) return true
  return juiceObstacles.some(item=>Math.abs(u-item.u)<item.w/2+.23 && Math.abs(v-item.v)<item.d/2+.23)
}

export type PlazaTransform = readonly [a:number,b:number,c:number,d:number,u:number,v:number]

function placePlazaRoom(model:Rect,target:Rect,rotation:0|90|180|270):PlazaTransform {
  const [l,f,r,b]=model, [left,front,right,back]=target
  const w=(right-left)/(r-l), depth=(back-front)/(b-f)
  if (rotation===180) return [-w,0,0,-depth,right+w*l,back+depth*f]
  if (rotation===90 || rotation===270) {
    const across=(right-left)/(b-f), along=(back-front)/(r-l)
    return rotation===90 ? [0,across,-along,0,left-across*f,back+along*l] :
      [0,-across,along,0,right+across*f,front-along*l]
  }
  return [w,0,0,depth,left-w*l,front-depth*f]
}

export function plazaModelPoint(u:number,v:number,[a,b,c,d,x,z]:PlazaTransform): UV {
  const det=a*d-b*c
  return [(d*(u-x)-b*(v-z))/det,(-c*(u-x)+a*(v-z))/det]
}

export function plazaPoint(u:number,v:number,[a,b,c,d,x,z]:PlazaTransform): UV {
  return [a*u+b*v+x,c*u+d*v+z]
}

export const bakeRoom=planRect(10.55,54.20,28.04,66.48)
export const juiceRoom=planRect(141.63,54.20,159.34,66.49)
export const cclBounds = [-24,70.04,19,84] as const
export const cclRoom=planRect(88.95,50.48,125.24,75.29)
export const uniRoom=planRect(10.55,90.80,28.04,112.57)
export const bakePlacement=placePlazaRoom([bakeShop.left,bakeShop.front,bakeShop.right,bakeShop.back],bakeRoom,0)
export const juicePlacement=placePlazaRoom([juiceShop.left,juiceShop.front,juiceShop.right,juiceShop.back],juiceRoom,0)
export const cclPlacement=placePlazaRoom(cclBounds,cclRoom,180)
export const uniPlacement=placePlazaRoom([-40,51,-28,58.04],uniRoom,90)

export const centralConcourse=planRect(5.37,74.61,164.52,82.24)
export const plazaShafts=[
  planRect(32.83,60.18,39.62,66.19),
  planRect(130.35,60.18,137.82,66.19),
  planRect(31.97,91.46,39.82,98.27),
  planRect(130.14,91.46,138.43,98.27),
]
export const plazaGalleryFloors=[
  planRect(27.93,53.99,44.35,76.0),   // West plaza entrance
  planRect(125.14,53.99,141.77,76.0), // East plaza entrance
  planRect(27.93,81.97,44.35,106.7),  // Uni Store and northwestern facilities
  planRect(125.14,81.97,141.91,106.7), // Graduate reading room approach
  planRect(28.0,93.79,89.0,98.28),    // Northwest office corridor
]

const servicesFront=75.277
const servicesDivider=80.80
export const plazaServiceRooms=[
  {number:'B111',name:'원스탑서비스센터',english:['ONE-STOP','SERVICE','CENTER'],
    bounds:planRect(72.70,66.44,servicesDivider,75.35), opening:[planU(76.79),planU(78.735)] as const},
  {number:'B112',name:'건강센터',english:['HEALTH','CARE','CENTER'],
    bounds:planRect(servicesDivider,58.40,88.90,75.35), opening:[planU(82.86),planU(84.81)] as const},
] as const
export const plazaServicesLintel=planV(servicesFront)
export const plazaServiceWalls=[
  planRect(72.70,66.44,72.70,servicesFront),planRect(72.70,66.44,80.80,66.44),
  planRect(80.80,58.40,80.80,66.44),planRect(80.80,58.40,88.90,58.40),
  planRect(88.90,58.40,88.90,servicesFront),
  planRect(84.76,58.40,84.76,61.32),planRect(84.76,62.22,84.76,65.60),
  planRect(84.76,66.50,84.76,66.73),planRect(84.76,62.43,88.90,62.43),
  planRect(84.76,66.73,87.36,66.73),planRect(88.23,66.73,88.90,66.73),
]
// The renovation merged the waiting areas. Retain the pier and modeled glass
// divider while allowing an interior crossing between 111 and 112.
export const plazaServicesPartition=[
  planRect(servicesDivider,66.44,servicesDivider,70.70),
  planRect(servicesDivider,74.23,servicesDivider,servicesFront),
]
export const plazaClinicDoors=[
  {u:planU(84.76),v:planV(61.32),width:.90,axis:'u',room:'처치실 112B'},
  {u:planU(84.76),v:planV(65.60),width:.90,axis:'u',room:'진찰실 112A'},
  {u:planU(87.36),v:planV(66.73),width:.87,axis:'v',room:'진찰실 112A'},
] as const
export const plazaServiceFrontPiers=[72.70,80.80,88.90].map(x=>planRect(x-.30,74.31,x+.30,74.91))
export const plazaServiceKiosks=[74.54,75.30,76.05].map(x=>[planU(x),planV(75.62)] as const)
export const plazaServiceBoards=[
  {u:planU(81.63),v:planV(75.66),title:'One-Stop 서비스센터',english:'One-Stop Service Center'},
  {u:planU(87.85),v:planV(75.64),title:'건강센터',english:'Health Care Center'},
] as const
export const plazaServiceFixtures=[
  {type:'counter',u:planU(75.76),v:planV(71.25),w:.72,d:4.93},
  {type:'counter',u:planU(77.46),v:planV(69.09),w:3.12,d:.76},
  {type:'chairs',u:planU(79.20),v:planV(72.70),w:1.64,d:.61},
  {type:'cabinets',u:planU(76.97),v:planV(66.76),w:6.79,d:.53},
  {type:'counter',u:planU(87.20),v:planV(69.20),w:2.81,d:.75},
  {type:'chairs',u:planU(87.45),v:planV(73.23),w:2.55,d:.58},
  {type:'chairs',u:planU(85.37),v:planV(70.40),w:1.77,d:.58},
  {type:'bed',u:planU(88.03),v:planV(64.40),w:.67,d:1.95},
  {type:'bed',u:planU(87.94),v:planV(60.10),w:.67,d:1.95},
  {type:'desk',u:planU(86.55),v:planV(63.04),w:1.38,d:.59},
  {type:'desk',u:planU(86.50),v:planV(58.89),w:1.34,d:.57},
  {type:'cabinets',u:planU(88.55),v:planV(68.03),w:.57,d:1.37},
] as const

export function inPlazaServiceRoom(u:number,v:number) {
  return plazaServiceRooms.find(room=>inside(u,v,room.bounds))
}

// 107A occupies the narrow bay between CCL and the east gallery. The pivot
// and its two jambs are AA-DWXM entities 33FB4, 33EBC and 33EBE in the B1 plan.
export const crimsonRoom=planRect(125.225,57.902,129.933,75.102)
export const crimsonDoor={u:crimsonRoom[2],v:planV(67.594),start:planV(67.003),end:planV(68.185),leaf:.591}
export const crimsonPiers=[58.402,66.502,74.602].map(y=>planRect(128.90,y-.50,129.90,y+.50))
export const crimsonFittings=[
  {kind:'desk',u:planU(127.49),v:planV(59.96),w:1.33,d:.66},
  {kind:'cabinet',u:planU(127.52),v:planV(58.63),w:1.94,d:.48},
  {kind:'banner',u:planU(125.96),v:planV(59.38),w:.64,d:.57},
  {kind:'plant',u:planU(126.22),v:planV(58.64),w:.45,d:.45},
  {kind:'stand',u:planU(128.78),v:planV(60.15),w:.47,d:.44},
  {kind:'chair',u:planU(128.63),v:planV(61.00),w:.52,d:.56},
  {kind:'dining',u:planU(126.25),v:planV(63.42),w:1.32,d:2.12},
  {kind:'display',u:planU(125.49),v:planV(67.05),w:.47,d:2.51},
  {kind:'sofa',u:planU(125.82),v:planV(69.82),w:.82,d:1.54,facing:1},
  {kind:'sofa',u:planU(125.82),v:planV(71.37),w:.82,d:.77,facing:1},
  {kind:'sofa',u:planU(125.82),v:planV(72.25),w:.82,d:.77,facing:1},
  {kind:'sofa',u:planU(129.32),v:planV(71.45),w:.82,d:.77,facing:-1},
  {kind:'sofa',u:planU(129.32),v:planV(72.37),w:.82,d:.77,facing:-1},
  {kind:'table',u:planU(126.87),v:planV(70),w:.70,d:.98},
  {kind:'table',u:planU(126.87),v:planV(72.05),w:.70,d:1.19},
] as const

export function inCrimsonRoom(u:number,v:number) {
  return inside(u,v,crimsonRoom)
}

function crimsonRoomBlocks(u:number,v:number) {
  if(!inside(u,v,crimsonRoom,playerClearance+.09)) return false
  const [l,f,,b]=crimsonRoom
  if(Math.abs(u-l)<.29 || v<f+.30 || v>b-.30) return true
  const {u:edge,v:pivot,start,end,leaf}=crimsonDoor
  // Allow a sideways shoulder clearance through either half of the open pivot door.
  if(Math.abs(u-edge)<.27 && (v<start+.16 || v>end-.16)) return true
  if(Math.abs(u-edge)<leaf+.15 && Math.abs(v-pivot)<.16) return true
  return crimsonPiers.some(rect=>inside(u,v,rect,playerClearance)) ||
    crimsonFittings.some(fitting=>
      Math.abs(u-fitting.u)<fitting.w/2+playerClearance && Math.abs(v-fitting.v)<fitting.d/2+playerClearance)
}

const retailLayouts=[
  {name:'파운드커피',english:'POUND COFFEE',width:8,color:'#565045',kind:'cafe',
    room:planRect(10.55,82.23,28.02,90.68),rotation:90},
] as const
export const campusShops = retailLayouts.map(shop=>({...shop,
  placement:placePlazaRoom([-shop.width/2,51,shop.width/2,58.04],shop.room,shop.rotation),
}))

// B1 plan 109C. The shop widens in two steps behind the front bay.
export const gs25Floors=[
  planRect(54.49,66.77,64.60,75.35),
  planRect(52.35,62.90,64.60,66.77),
  planRect(51.63,60.43,64.60,62.90),
]
export const gs25Entry={v:planV(75.277),front:[planU(54.49),planU(64.60)] as const,
  opening:[planU(57.505),planU(58.49)] as const}
export const gs25Walls=[
  planRect(54.49,66.77,54.49,75.28),planRect(52.35,66.77,54.49,66.77),
  planRect(52.35,62.90,52.35,66.77),planRect(51.63,62.90,52.35,62.90),
  planRect(51.63,60.43,51.63,62.90),planRect(51.63,60.43,64.60,60.43),
  planRect(64.60,60.43,64.60,75.28),
]
export const gs25Fittings=[
  {kind:'checkout',x:63.25,y:72.44,w:1.45,d:3.53},
  {kind:'wallRack',x:55.12,y:70.88,w:.78,d:5.79},
  {kind:'island',x:56.75,y:67.98,w:1.05,d:5.05},
  {kind:'island',x:60.00,y:67.98,w:1.07,d:5.05},
  {kind:'island',x:62.95,y:66.63,w:1.11,d:4.25},
  {kind:'fridge',x:60.68,y:61.02,w:6.36,d:1.03},
  {kind:'meal',x:54.92,y:61.02,w:3.92,d:.93},
  {kind:'table',x:53.32,y:64.66,w:.71,d:1.54},
  {kind:'table',x:53.32,y:62.10,w:.71,d:1.11},
  {kind:'pier',x:64.59,y:74.59,w:.60,d:.60},
  {kind:'pier',x:64.59,y:66.50,w:.60,d:.60},
].map(({kind,x,y,w,d})=>({kind,u:planU(x),v:planV(y),w,d}))

export function inPlazaGs25(u:number,v:number) {
  return gs25Floors.some(floor=>inside(u,v,floor))
}

// 109A retains the three wall alignments shown for the cafe in the B1 plan.
const gongChaWest=44.475
export const gongChaFloors=[
  planRect(gongChaWest,60.43,51.63,62.90),
  planRect(gongChaWest,62.90,52.35,66.77),
  planRect(gongChaWest,66.77,54.49,68.58),
]
export const gongChaFront={u:planU(gongChaWest),extent:[planV(60.43),planV(68.58)] as const,
  opening:[planV(62.489),planV(64.439)] as const,leaf:.975}
export const gongChaWalls=[
  planRect(gongChaWest,60.43,51.63,60.43),planRect(51.63,60.43,51.63,62.90),
  planRect(51.63,62.90,52.35,62.90),planRect(52.35,62.90,52.35,66.77),
  planRect(52.35,66.77,54.49,66.77),planRect(54.49,66.77,54.49,68.58),
  planRect(gongChaWest,68.58,54.49,68.58),
]
export const gongChaFittings=[
  {kind:'counter',x:50.22,y:64.67,w:1.30,d:3.37},
  {kind:'prep',x:51.82,y:64.67,w:.69,d:3.33},
  {kind:'kiosk',x:46.07,y:60.98,w:.49,d:.58},
  {kind:'kiosk',x:47.46,y:60.98,w:.49,d:.58},
  {kind:'plant',x:46.79,y:60.93,w:.47,d:.44},
  {kind:'table',x:45.85,y:65.84,w:.63,d:.62},
  {kind:'table',x:45.86,y:67.44,w:.66,d:.70},
  {kind:'table',x:48.26,y:67.31,w:.66,d:.70},
  {kind:'bench',x:47.48,y:68.14,w:3.33,d:.63},
  {kind:'bin',x:50.17,y:61.11,w:.55,d:.53},
].map(({kind,x,y,w,d})=>({kind,u:planU(x),v:planV(y),w,d}))

export function inGongCha(u:number,v:number) {
  return gongChaFloors.some(floor=>inside(u,v,floor))
}

// B1 plan 125: the public double door opens into the gallery.
export const plazaRestaurantRoom=planRect(10.55,66.427,28.025,74.602)
export const plazaRestaurantEntry={
  u:plazaRestaurantRoom[2], opening:[planV(68.478),planV(70.601)] as const, leaf:1.065,
}
export const plazaRestaurantNorthDoor=[planU(16.9),planU(18.035)] as const
export const plazaRestaurantFittings=[
  {kind:'counter',x:12.94,y:71.95,w:1.09,d:4.26},
  {kind:'prep',x:11.15,y:71.15,w:.75,d:5.40},
  {kind:'shelf',x:13.40,y:74.17,w:2.01,d:.48},
  {kind:'slats',x:15.93,y:70.02,w:.31,d:2.38},
  {kind:'slats',x:15.93,y:73.24,w:.31,d:2.02},
  {kind:'sides',x:16.46,y:71.03,w:.71,d:1.17},
  {kind:'water',x:16.42,y:73.64,w:.59,d:.81},
  {kind:'kiosk',x:27.27,y:71.30,w:.49,d:.59},
  ...[19.40,21.76,24.06,26.35].flatMap(x=>[67.74,72.78].map(y=>
    ({kind:'table',x,y,w:1.46,d:.73} as const))),
  ...[[16,66.49],[24.1,66.49],[16,74.57],[24.1,74.57]].map(([x,y])=>
    ({kind:'pier',x,y,w:.60,d:.60} as const)),
].map(({kind,x,y,w,d})=>({kind,u:planU(x),v:planV(y),w,d}))

export function inPlazaRestaurant(u:number,v:number) {
  return inside(u,v,plazaRestaurantRoom)
}

// 117: the 2024 schedule records the shell and structural piers. The
// photographed shop fit-out places the public entrance left of its display column.
export const tigerOpticalRoom=planRect(44.475,82.027,52.525,94.477)
export const tigerOpticalEntry={
  opening:[planU(46.06),planU(47.21)] as const,
  display:[planU(47.91),planU(49.20)] as const,
  leaf:1.09,
}
export const tigerOpticalFittings=[
  {kind:'wallRack',x:44.91,y:87.14,w:.74,d:8.95},
  {kind:'wallRack',x:52.08,y:87.56,w:.74,d:9.69},
  {kind:'island',x:48.47,y:86.63,w:1.31,d:4.67},
  {kind:'case',x:50.68,y:83.69,w:1.64,d:1.79},
  {kind:'pier',x:48.40,y:82.702,w:.60,d:.60},
  {kind:'pier',x:48.40,y:90.802,w:.60,d:.60},
  {kind:'register',x:50.63,y:91.72,w:2.62,d:1.06},
  {kind:'backRack',x:50.97,y:94.04,w:2.74,d:.63},
  {kind:'bench',x:45.40,y:92.58,w:1.34,d:.66},
].map(({kind,x,y,w,d})=>({kind,u:planU(x),v:planV(y),w,d}))

export function inTigerOptical(u:number,v:number) {
  return inside(u,v,tigerOpticalRoom)
}

// Dimensions inferred from the photographed entrance. Coordinates are local to
// the shop center in u and use the campus-wide v axis.
export const uniEntrance = { front: 58.04, halfWidth: 1.19 }

export const uniFurniture = [
  { kind: 'counter', u: 2.95, v: 53.55, w: 2.05, d: 1.17 },
  { kind: 'display', u: -2.9, v: 55.14, w: 1.75, d: .92 },
  { kind: 'display', u: -.95, v: 52.42, w: 1.82, d: .9 },
  { kind: 'wall', u: -5.58, v: 54.55, w: .65, d: 4.84 },
  { kind: 'wall', u: 5.58, v: 54.33, w: .65, d: 4.68 },
  { kind: 'wall', u: 3.65, v: 51.42, w: 3.08, d: .52 },
  { kind: 'rack', u: -1.92, v: 58.48, w: .83, d: .68 },
  { kind: 'board', u: 1.81, v: 58.56, w: .66, d: .36 },
] as const

function uniStoreBlocks(u: number, v: number, center: number, width: number) {
  const x = u-center
  if (Math.abs(v-uniEntrance.front)<.24 &&
      Math.abs(x)<width/2 && Math.abs(x)>uniEntrance.halfWidth-.23) return true
  return uniFurniture.some(({ u, v: depth, w, d }) =>
    Math.abs(x-u)<w/2+.23 && Math.abs(v-depth)<d/2+.23)
}

type CclWall = readonly [along:'u'|'v',at:number,start:number,end:number]
type CclRoom = {
  name:string
  theme:'open'|'creator'|'timber'|'chroma'|'group'|'edit'|'dress'
  bounds:Rect
  door:number
  side:'left'|'right'|'front'
}

export const campusCclEntry = {v:cclBounds[1],opening:[-1.9,2.7] as const}

export const cclRooms:readonly CclRoom[] = [
  {name:'OPEN STUDIO',theme:'open',bounds:[-24,70.04,-14.1,74.05],side:'right',door:72.33},
  {name:'CREATOR STUDIO A',theme:'creator',bounds:[-24,74.05,-14.1,76.54],side:'right',door:75.2},
  {name:'CREATOR STUDIO B',theme:'creator',bounds:[-24,76.54,-14.1,79.34],side:'right',door:77.71},
  {name:'E STUDIO',theme:'timber',bounds:[-24,79.34,-14.1,84],side:'right',door:80.12},
  {name:'C STUDIO',theme:'chroma',bounds:[-14.1,80.95,-6.06,84],side:'front',door:-10.27},
  {name:'DRESSING ROOM',theme:'dress',bounds:[14.02,70.04,19,73.29],side:'left',door:71.65},
  {name:'EDITING ROOM',theme:'edit',bounds:[12.15,73.29,19,75.51],side:'left',door:74.48},
  {name:'GROUP ROOM A',theme:'group',bounds:[12.15,75.51,19,77.24],side:'left',door:76.38},
  {name:'GROUP ROOM B',theme:'group',bounds:[12.15,77.24,19,79],side:'left',door:78.12},
  {name:'GROUP ROOM C',theme:'group',bounds:[12.15,79,19,80.72],side:'left',door:79.87},
  {name:'GROUP ROOM D',theme:'group',bounds:[12.15,80.72,19,82.41],side:'left',door:81.57},
  {name:'MEDIA CLASSROOM',theme:'group',bounds:[2.38,81.14,10.70,84],side:'front',door:9.35},
]

export function cclDoor(room:CclRoom) {
  const [l,f,r,b]=room.bounds
  return room.side==='front'
    ? {along:'u' as const,at:f,start:l,end:r,half:.76}
    : {along:'v' as const,at:room.side==='left'?l:r,start:f,end:b,half:.49}
}

export function cclRoomWalls(room:CclRoom):CclWall[] {
  const [l,f,r,b]=room.bounds
  const {along,at,start,end,half}=cclDoor(room)
  return [
    [along,at,start,room.door-half],
    [along,at,room.door+half,end],
    ...(room.side==='front'?[['v',l,f,b],['v',r,f,b]] as const:
      [['u',f,l,r],['u',b,l,r]] as const),
  ]
}

export const cclWalls:readonly CclWall[]=[
  ...new Map(cclRooms.flatMap(cclRoomWalls)
    .filter(([along,at,start])=>along!=='u' ||
      (at!==cclBounds[1] && at!==cclBounds[3] && !(at===73.29 && start===14.02)))
    .map(wall=>[wall.join(','),wall])).values(),
  ['v',12.15,82.41,84],
]

type CclFixture = {kind:'desk'|'table'|'bench'|'stage'|'workstation'|'camera'|'vanity'|'column',u:number,v:number,w:number,d:number}
const openFurniture:readonly CclFixture[]=[
  {kind:'desk',u:9.22,v:72.64,w:3.66,d:1.06},
  {kind:'column',u:-11.79,v:77.47,w:1.31,d:1.15},
  {kind:'bench',u:-8.77,v:73.37,w:2.8,d:.83},
  {kind:'bench',u:-4.05,v:73.37,w:2.65,d:.83},
  {kind:'table',u:-5.62,v:76.92,w:2.07,d:.92},
  {kind:'table',u:1.89,v:76.92,w:2.07,d:.92},
  {kind:'table',u:-5.62,v:79.14,w:2.07,d:.92},
  {kind:'table',u:1.89,v:79.14,w:2.07,d:.92},
  {kind:'stage',u:-1.88,v:82.78,w:6.54,d:1.88},
]

export const cclFurniture:readonly CclFixture[]=[
  ...openFurniture,
  ...cclRooms.flatMap(({theme,bounds:[l,f,r,b]}):CclFixture[]=>{
    const u=(l+r)/2,v=(f+b)/2
    if(theme==='group') return [{kind:'table',u,v,w:2.54,d:.69}]
    if(theme==='dress') return [{kind:'vanity',u:r-.55,v,w:.70,d:1.72}]
    if(theme==='chroma' || theme==='timber') return [{kind:'camera',u:u-1,v:v-.63,w:.66,d:.51}]
    if(theme==='edit') return [{kind:'workstation',u:r-1.14,v:v-.1,w:1.65,d:.66}]
    const desk={kind:'workstation',u:u-1.4,v:v+.39,w:2.52,d:.73} as const
    const camera={kind:'camera',u:u-2.88,v:v-.44,w:.66,d:.51} as const
    return [desk,camera]
  }),
]

export function cclRoomAt(u:number,v:number) {
  return cclRooms.find(({bounds:[l,f,r,b]})=>u>l && u<r && v>f && v<b)
}

export function campusCclBlocks(u:number,v:number) {
  const [left,front,right,back]=cclBounds
  const [l,r]=campusCclEntry.opening
  if(v<front-.25 || v>back+.17 || u<left-.25 || u>right+.25) return false
  if(Math.abs(v-front)<.24 && (u<l+.29 || u>r-.29)) return true
  if(u<left+.30 || u>right-.30 || v>back-.18) return true
  // The model is scaled by the B1 shell. Keep clearance in both local axes.
  return cclWalls.some(([along,at,start,end])=>along==='u'
    ? Math.abs(v-at)<.19 && u>start-.28 && u<end+.28
    : Math.abs(u-at)<.34 && v>start-.14 && v<end+.14) ||
    cclFurniture.some(({u:x,v:z,w,d})=>Math.abs(u-x)<w/2+.28 && Math.abs(v-z)<d/2+.14)
}

// 104/105 on the overall B1 drawing. The concourse gates lead into two
// adjacent vestibules, each with a 1.65 m pair of swing doors on its outer side.
const studySheetFront = 82.027
const studySheetRear = 112.23
const studyDivider = 105.1
const studyGateWall = 85.10
export const studyDoorJambs = [planV(82.977),planV(84.627)] as const
export const plazaStudyRooms = [
  {number:105, name:'유선노트북열람실', english:'Laptop Reading Room', direction:-1,
    door:planU(100.1), gate:[101.05,104.15].map(planU), entrance:planV(studySheetFront),
    vestibule:planRect(100.1,81.95,studyDivider,studyGateWall),
    rooms:[planRect(88.225,81.95,100.1,98.18),planRect(88.9,98.18,100.1,studySheetRear),
      planRect(100.1,studyGateWall,studyDivider,studySheetRear)],
    banks:[{left:89.48,count:7,pitch:.86},{left:98.08,count:7,pitch:.86}],
    backRow:{left:97.55,count:6,pitch:1.06}},
  {number:104, name:'일반열람실', english:'General Reading Room', direction:1,
    door:planU(110.1), gate:[106.055,109.15].map(planU), entrance:planV(studySheetFront),
    vestibule:planRect(studyDivider,81.95,110.1,studyGateWall),
    rooms:[planRect(110.1,81.95,125.225,studySheetRear),
      planRect(studyDivider,studyGateWall,110.1,studySheetRear)],
    banks:[{left:106.02,count:9,pitch:.725},{left:114.36,count:9,pitch:.725}],
    backRow:{left:119.00,count:2,pitch:1.06}},
] as const
export const plazaStudyFloors = plazaStudyRooms.flatMap(room=>[room.vestibule,...room.rooms])
export const plazaStudyWindow = {u:planU(125.225), v0:planV(studySheetFront), v1:planV(102.697)}
export const plazaStudyWalls = [
  planRect(88.225,studySheetFront,88.225,98.18),
  planRect(88.225,98.18,88.9,98.18),
  planRect(88.9,98.18,88.9,studySheetRear),
  planRect(88.9,studySheetRear,125.225,studySheetRear),
  planRect(125.225,102.697,125.225,studySheetRear),
  planRect(studyDivider,studySheetFront,studyDivider,studySheetRear),
  planRect(100.1,studyGateWall,110.1,studyGateWall),
  planRect(88.9,109.8,90.70,studySheetRear), // enclosed services in the northwest corner
]

export const plazaStudyColumns = [88.9,97,105.1,113.2,121.3].flatMap(x=>
  [82.702,90.802,98.902,107.002].map(y=>[planU(x),planV(y)] as const))
export const studyGateHousings = plazaStudyRooms.flatMap(({gate:[l,r],entrance})=>
  [l+.22,(l+r)/2,r-.22].map(u=>[u,entrance+.49] as const))
export const studyKiosks = plazaStudyRooms.map(({door,direction,entrance})=>
  [door-direction*.43,entrance+.48] as const)

export const plazaStudyDesks = plazaStudyRooms.flatMap(({number,banks,backRow})=>{
  const rows = banks.flatMap(({left,count,pitch})=>Array.from({length:9},(_,index)=>({
    u:planU(left+count*pitch/2), v:planV(87+index*2.65), count,pitch,double:true,number,
  })))
  return [...rows, {
    u:planU(backRow.left+backRow.count*backRow.pitch/2),v:planV(111.32),
    count:backRow.count,pitch:backRow.pitch,double:false,number,
  }]
})

export function inPlazaStudyRoom(u:number,v:number) {
  return plazaStudyRooms.find(({rooms,vestibule})=>inside(u,v,vestibule) || rooms.some(rect=>inside(u,v,rect)))
}

const studyBox = (u:number,v:number,w:number,d:number): Rect => [u-w/2,v-d/2,u+w/2,v+d/2]
const plazaStudyBlocks = [
  ...plazaStudyWalls.map(([l,f,r,b]):Rect=>[l-.09,f-.09,r+.09,b+.09]),
  ...plazaStudyColumns.map(([u,v])=>studyBox(u,v,.60,.60)),
  ...studyGateHousings.map(([u,v])=>studyBox(u,v,.29,.96)),
  ...studyKiosks.map(([u,v])=>studyBox(u,v,.51,.51)),
  [plazaStudyWindow.u-.07,plazaStudyWindow.v0,plazaStudyWindow.u+.07,plazaStudyWindow.v1] as Rect,
  ...plazaStudyRooms.flatMap(({door,gate:[gateLeft,gateRight],entrance,vestibule,direction,rooms})=>{
    const [lower,upper]=studyDoorJambs
    const [left,,,back]=vestibule
    const frontLeft=Math.min(left,rooms[0][0]), frontRight=Math.max(vestibule[2],rooms[0][2])
    return [
      [frontLeft,entrance-.07,gateLeft,entrance+.07] as Rect,
      [gateRight,entrance-.07,frontRight,entrance+.07] as Rect,
      [door-.07,entrance,door+.07,lower] as Rect,
      [door-.07,upper,door+.07,back] as Rect,
      ...studyDoorJambs.map(v=>studyBox(door+direction*.42,v,.86,.07)),
    ]
  }),
  ...plazaStudyDesks.map(({u,v,pitch,count,double})=>studyBox(u,v-(double?0:.20),pitch*count,double?1.88:1.22)),
]

// Room 103 renovation drawing registered to the overall B1 plan at matching
// columns and partitions. Positive v points towards the rear of the plaza.
export const readingPoint = (x: number,y: number): UV => [planU(x-39.2625),planV(y+42.72694)]
const readingRect = (l:number,f:number,r:number,b:number): Rect =>
  [...readingPoint(l,f),...readingPoint(r,b)]

export const graduateRoomFloors = [
  readingRect(181.16,48.12,192.61,60.03),
  readingRect(183.52,60.03,192.61,69.37),
  readingRect(192.61,63.98,198.16,69.37),
]

export const graduateRoomWalls = [
  [181.16,48.12,192.61,48.12],
  [192.61,48.12,192.61,63.98],
  [192.61,63.98,198.16,63.98],
  [198.16,63.98,198.16,69.37],
  [183.52,69.37,198.16,69.37],
  [183.52,60.03,183.52,69.37],
  [181.16,60.03,183.52,60.03],
  [181.16,48.12,181.16,48.46],
  [181.16,52.77,181.16,52.95],
  [181.16,52.95,183.44,52.95],
]

export const graduateRoomEntry = {
  x:183.44,
  front:48.12,
  jambs:[49.56,51.29] as const,
  back:52.95,
  gateX:182.08,
  gateDividers:[49.48,51.40] as const,
}
export const graduateRoomWindow = { x:181.16, front:52.95, back:60.03 }
export const graduateRoomIslands = [53.72,56.61,59.50,62.40,65.30]
  .flatMap(y=>[186.50,189.15,191.80].map(x=>[x,y] as const))
export const graduateRoomCarrels = [
  ...Array.from({length:8},(_,index)=>({x:184.43+index*1.79,y:68.46,facing:1})),
  ...[193.36,195.11,196.88].map(x=>({x,y:65.31,facing:-1})),
]
export const graduateRoomGroupTable = {x:188.6,y:50.46}
export const graduateRoomPlants = [55.01,56.81,58.61].map(y=>[182.80,y] as const)
export const graduateRoomPiers = [[184.92,56.03,1.10],[184.92,64.17,.85]] as const

export function inGraduateRoom(u:number,v:number) {
  return graduateRoomFloors.some(rect=>inside(u,v,rect))
}

const readingBlock = (x:number,y:number,w:number,d:number) =>
  readingRect(x-w/2,y-d/2,x+w/2,y+d/2)
const {x:entryX,front:entryFront,jambs:[entryLower,entryUpper],back:entryBack,gateX,gateDividers}=graduateRoomEntry
const graduateRoomBlocks = [
  ...graduateRoomWalls.map(([l,f,r,b])=>readingRect(l-.09,f-.09,r+.09,b+.09)),
  readingRect(181.095,graduateRoomWindow.front,181.23,graduateRoomWindow.back),
  readingRect(181.17,52.99,181.73,59.98),
  readingRect(entryX-.045,entryFront,entryX+.045,entryLower),
  readingRect(entryX-.045,entryUpper,entryX+.045,entryBack),
  ...[entryLower,entryUpper].map(y=>readingBlock(entryX+.44,y,.92,.065)),
  ...gateDividers.map(y=>readingBlock(gateX,y,.78,.23)),
  ...graduateRoomIslands.map(([x,y])=>readingBlock(x,y,1.60,1.90)),
  ...graduateRoomCarrels.map(({x,y})=>readingBlock(x,y,1.68,1.28)),
  readingBlock(graduateRoomGroupTable.x,graduateRoomGroupTable.y,5.03,2.10),
  ...graduateRoomPiers.map(([x,y,w])=>readingBlock(x,y,w,w)),
  ...graduateRoomPlants.map(([x,y])=>readingBlock(x,y,.57,.57)),
]

// B137 fit-out is photograph-based. The published business area is 303.49 m².
export const futureCafeRoom=[-121.5,83.20,-103,99.60] as const satisfies Rect
export const futureCafeEntrance={opening:[86.95,89.15] as const, leaf:1.05}
export const futureCafeFittings=[
  {kind:'counter',u:-117.74,v:84.77,w:6.45,d:1.26},
  {kind:'prep',u:-117.83,v:83.61,w:6.22,d:.69},
  {kind:'display',u:-108.76,v:84.45,w:3.78,d:1.01},
  {kind:'register',u:-106.26,v:84.46,w:.85,d:.79},
  {kind:'return',u:-120.61,v:88.35,w:.55,d:.69},
  {kind:'bench',u:-119.30,v:98.86,w:3.65,d:.86},
  {kind:'bench',u:-113.91,v:98.86,w:5.93,d:.86},
  {kind:'bar',u:-110.78,v:94.30,w:8.76,d:1.96},
  ...[-118.6,-115.60,-112.60,-109.65].map(u=>({kind:'table',u,v:97.15,w:1.07,d:.74} as const)),
  ...[-119.02,-116.46,-113.91,-111.36].map(u=>({kind:'table',u,v:90.65,w:1.05,d:.80} as const)),
  ...[-108.58,-106.15].map(u=>({kind:'table',u,v:86.55,w:1.03,d:.73} as const)),
  {kind:'pier',u:-118.95,v:94.01,w:.64,d:.65},
  {kind:'pier',u:-112.66,v:88.29,w:.58,d:.58},
]

export function inFutureCafe(u:number,v:number) {
  return inside(u,v,futureCafeRoom)
}

// The illuminated wall linings narrow the clear width inside the SK connector.
export const futureTunnel=[-83.93,85.11,-67.02,92.73] as const satisfies Rect

export function inFutureTunnel(u:number,v:number) {
  return inside(u,v,futureTunnel)
}

// The university's event diagram shows the dining room beyond the B1 stair core.
export const futureDiningRoom=[-112,105,-89,117] as const satisfies Rect
export const futureDiningApproach=[
  [-103,96.75,-89,105.31],
  [-105.4,102.35,-101.25,105.31],
] as const satisfies readonly Rect[]
export const futureDiningCore=[-96.0,98.15,-92.16,103.84] as const satisfies Rect
export const futureDiningEntry={opening:[-99.14,-95.29] as const,leaf:1.12}
export const futureDiningFittings=[
  {kind:'counter',u:-99.31,v:114.66,w:4.58,d:1.03},
  {kind:'counter',u:-93.44,v:114.66,w:4.93,d:1.03},
  {kind:'kitchen',u:-96.88,v:116.18,w:11.70,d:1.10},
  {kind:'return',u:-110.72,v:114.98,w:1.60,d:.70},
  {kind:'menuStand',u:-100.05,v:104.58,w:.57,d:.33},
  {kind:'menuStand',u:-100.74,v:104.64,w:.52,d:.32},
  {kind:'kiosk',u:-99.91,v:107.38,w:.55,d:.53},
  {kind:'kiosk',u:-94.38,v:106.78,w:.55,d:.53},
  {kind:'pier',u:-104.26,v:105.16,w:.57,d:.60},
  {kind:'pier',u:-104.26,v:112.82,w:.57,d:.60},
  ...[-109.50,-106.45,-103.04].flatMap(u=>[108.00,110.72,113.53].map(v=>
    ({kind:'table',u,v,w:1.66,d:.76} as const))),
  ...[108.92,111.55].map(v=>({kind:'table',u:-91.66,v,w:1.46,d:.76} as const)),
  {kind:'bench',u:-105.80,v:116.43,w:6.5,d:.68},
]

export function inFutureDining(u:number,v:number) {
  return inside(u,v,futureDiningRoom)
}

export const centennialLoanKiosk={u:86.25,v:92.96,w:3.75,d:1.33}
export const poscoLowerHall=[137.42,63.0,154,70.8] as const satisfies Rect

export function inPoscoLowerHall(u:number,v:number) {
  return inside(u,v,poscoLowerHall)
}

// KULIB lists the CDL collection and seat counts. Positions are fitted to
// the remaining Centennial B1 footprint beyond the B109 vestibule.
export const cdlSection='백주년기념 학술정보관 국제기구자료실'
export const cdlRoom=[94,98,144,117.8] as const satisfies Rect
export const cdlDoor={left:97.26,right:99.74,v:98}
export const cdlTables=[
  {u:109,v:102.55},{u:118,v:102.55},{u:118,v:112.12},
]
export const cdlSeats=[
  ...cdlTables.flatMap(({u,v})=>[-1,1].flatMap(side=>
    Array.from({length:6},(_,i)=>({u:u+(i-2.5)*1.09,v:v+side*1.08,side})))),
  ...Array.from({length:9},(_,i)=>({u:111+i*1.22,v:116.07,side:-1})),
]
export const cdlTerminals=['자료검색','자료검색','국회도서관 원문','인쇄 전용'].map((name,i)=>({name,u:105.45+i*1.53,v:112.11}))
export const cdlEquipment=[
  {name:'복사기',u:95.1,v:110.66,w:.92,d:1.04},
  {name:'복사기',u:95.1,v:112.09,w:.92,d:1.04},
  {name:'프린터',u:111.65,v:112.11,w:.93,d:.82},
  {name:'마이크로필름',u:105.4,v:116.99,w:1.48,d:1.02},
]
export const cdlStacks=['UN','EU','OECD','학위논문','학위논문'].flatMap((name,i)=>
  [102.75,112.8].map(v=>({name,u:124+i*2.22,v,w:.71,d:6.72})))
export const cdlMobile=Array.from({length:7},(_,i)=>({u:135.8+i*1.01+(i>=4?1:0),v:112.8,w:.93,d:6.72}))
export const cdlPeriodicals=[126.14,131.64,137.14].map(u=>({u,v:98.48,w:5.36,d:.68}))
export const cdlDesk={u:101.82,v:102.5,w:1.24,d:4.25}
export const inCdl=(u:number,v:number)=>u>=cdlRoom[0] && u<=cdlRoom[2] && v>=cdlRoom[1] && v<=cdlRoom[3]

export const centennialConferenceRoom=[102.88,72.82,127.72,94.34] as const satisfies Rect
export const centennialConferenceEntry={opening:[82.27,84.43] as const,leaf:1.06}
export const centennialConferenceAxis=83.35
export const centennialConferenceTiers={start:106.50,going:1.245,step:.142,count:10}
export const centennialConferenceStage={front:122.63,halfWidth:8.15,rise:.425}
export const centennialConferenceSeats=Array.from({length:centennialConferenceTiers.count},(_,row)=>
  [[76.75,5],[centennialConferenceAxis,8],[89.95,5]].flatMap(([center,count])=>
    Array.from({length:count},(_,seat)=>{
      const v=center+(seat-(count-1)/2)*.665
      const u=centennialConferenceTiers.start+(row+.31)*centennialConferenceTiers.going+
        .006*(v-centennialConferenceAxis)**2
      return {u,v,row}
    }),
  )).flat()

export function inCentennialConference(u:number,v:number) {
  return inside(u,v,centennialConferenceRoom)
}

export function centennialStageEdge(v:number) {
  return centennialConferenceStage.front+.012*(v-centennialConferenceAxis)**2
}

export function centennialConferenceHeight(u:number,v:number) {
  const {start,going,step,count}=centennialConferenceTiers
  const {halfWidth,rise}=centennialConferenceStage
  const offset=Math.abs(v-centennialConferenceAxis)
  if(offset<=halfWidth) {
    const edge=centennialStageEdge(v)
    if(u>=edge) return campusB1-step*count+rise
    if(offset>=halfWidth-1.17 && u>=edge-.79) {
      return campusB1-step*count+rise*(1+Math.floor((u-edge+.79)/.265))/3
    }
  }
  return campusB1-step*Math.min(count,Math.max(0,1+Math.floor((u-start)/going)))
}

export const campusFloor: readonly Rect[] = [
  ...campusStairs.flatMap(stair=>[stair.court,
    [stair.flight[0],stair.end-.27,stair.flight[2],stair.end+.08] as const,
  ]),
  centralConcourse,
  ...plazaGalleryFloors,
  ...plazaServiceRooms.map(room=>room.bounds),
  ...gs25Floors,
  ...gongChaFloors,
  plazaRestaurantRoom,
  tigerOpticalRoom,
  planRect(44.25,60.43,44.50,68.58), // joins the west gallery to the 109A facade
  ...plazaStudyFloors,
  ...graduateRoomFloors,
  bakeRoom,juiceRoom,cclRoom,uniRoom,
  ...campusShops.map(shop=>shop.room),
  futureCafeRoom,
  [-86, 84.8, -54, 93],        // SK entry across the shared footprint edge at u = -76.7
  [-103, 82, -80, 99],         // SK Future Hall B1 lobby
  [-105, 74, -95, 83],         // Convenience shop beside the lobby
  ...futureDiningApproach,
  futureDiningRoom,
  [56, 85.3, 99, 93.8],        // Samsung Hall entry across its shared B1 edge at u = 91.5
  [94, 63, 103, 98],           // Samsung Centennial Hall B1 connector
  centennialConferenceRoom,cdlRoom,
  [99, 62.2, 139, 71.5],       // Centennial Hall escalator approach
  [136, 63, 177, 70.8],        // LG-POSCO connection, across the gap between buildings
  [175, 60, 190, 75],          // LG-POSCO 1F landing within its footprint
]
export const campusColumns = [
  [31.5,74.99],[40.28,74.99],[31.5,82.4],[40.28,82.4],
  [129.15,74.99],[137.30,74.99],[129.15,82.4],[137.30,82.4],
].map(([x,y])=>[planU(x),planV(y)] as const)
export const campusStairSection = '중앙광장 지하 출입구'
export const poscoEscalator = {
  start:154, end:160.6, v:66.9, rise:3.2,
  stairs:{center:65.64,width:3.73},
  escalator:{center:68.82,width:1.22,railOffset:.71,treads:18,speed:.45},
}
const {start:poscoRailStart,end:poscoRailEnd,escalator:poscoLane}=poscoEscalator
export const poscoStairRail=63.77
export const poscoRailLines=[
  poscoStairRail,poscoLane.center-poscoLane.railOffset,poscoLane.center+poscoLane.railOffset,
]

export function campusInteriorHeight(u: number) {
  const {start,end,rise} = poscoEscalator
  return campusB1+rise*Math.max(0,Math.min(1,(u-start)/(end-start)))
}

// Speed is measured along the campus u axis. The flat entry and discharge
// plates extend beyond the inclined run and keep riders clear of the rails.
export const poscoBeltStart=poscoRailStart-.42
export const poscoBeltEnd=poscoRailEnd+.48
export const poscoTreadPitch=(poscoRailEnd-poscoRailStart)/poscoLane.treads
export const centennialB1='백주년기념삼성관 지하 1층'

export function poscoBeltTravel(u:number,v:number,section:string,dt:number) {
  if(section!==centennialB1 || u<poscoBeltStart || u>=poscoBeltEnd ||
    Math.abs(v-poscoLane.center)>poscoLane.width/2) return 0
  return Math.min(poscoLane.speed*dt,poscoBeltEnd-u)
}

export function poscoTread(index:number,phase:number) {
  const edge=poscoRailStart+index*poscoTreadPitch+phase
  const left=Math.max(poscoBeltStart,edge),right=Math.min(poscoBeltEnd,edge+poscoTreadPitch)
  return {u:(left+right)/2,width:Math.max(0,right-left),top:campusInteriorHeight(right)+.038}
}

export const campusGateStart = campusWorld(0,-20)
export const campusGateCamera = [...campusGateStart,campusHeading] as const
export const campusPlazaView = campusWorld(.35,9.68)
export const campusStairView = (stair: CampusStair) => campusWorld(stair.center,stair.start-1.8)

const inside = (u: number, v: number, [l,f,r,b]: Rect, radius = 0) =>
  u >= l-radius && u <= r+radius && v >= f-radius && v <= b+radius

export function campusStairTop(stair: CampusStair, ground: (x: number,z: number) => number) {
  return ground(...campusWorld(stair.center,stair.start))
}

export function campusPatioHeight(top:number) {
  return top-2.1
}

export function campusStairHeight(stair:CampusStair,v:number,top:number) {
  const middle=campusPatioHeight(top)
  if(v<=stair.upper[3]) {
    const progress=Math.max(0,Math.min(1,(v-stair.start)/(stair.upper[3]-stair.start)))
    return top+(middle-top)*progress
  }
  const progress=Math.max(0,Math.min(1,(v-stair.flight[1])/(stair.end-stair.flight[1])))
  return middle+(campusB1-middle)*progress
}

const playerClearance=.23
const {front:[gs25Left,gs25Right],opening:[gs25DoorL,gs25DoorR],v:gs25Front}=gs25Entry
const gs25Obstacles=[
  ...gs25Walls.map(([l,f,r,b]):Rect=>[l-.085,f-.085,r+.085,b+.085]),
  [gs25Left,gs25Front-.074,gs25DoorL,gs25Front+.074] as Rect,
  [gs25DoorR,gs25Front-.074,gs25Right,gs25Front+.074] as Rect,
  studyBox(gs25DoorL,gs25Front+.49,.052,.975),
  ...gs25Fittings.map(({u,v,w,d,kind})=>studyBox(u,v,kind==='table'?w+.69:w,d)),
]
const {u:gongFront,extent:[gongLow,gongHigh],opening:[gongDoorLow,gongDoorHigh],leaf:gongLeaf}=gongChaFront
const gongChaObstacles=[
  ...gongChaWalls.map(([l,f,r,b]):Rect=>[l-.086,f-.086,r+.086,b+.086]),
  [gongFront-.08,gongLow,gongFront+.08,gongDoorLow] as Rect,
  [gongFront-.08,gongDoorHigh,gongFront+.08,gongHigh] as Rect,
  ...[gongDoorLow,gongDoorHigh].map(v=>studyBox(gongFront-gongLeaf/2,v,gongLeaf,.057)),
  ...gongChaFittings.map(({u,v,w,d,kind})=>studyBox(u,v,kind==='table'?w+.66:w,d)),
]
const [restaurantWest,restaurantSouth,restaurantEast,restaurantNorth]=plazaRestaurantRoom
const {opening:[restaurantDoorLow,restaurantDoorHigh],leaf:restaurantLeaf}=plazaRestaurantEntry
const plazaRestaurantObstacles: Rect[]=[
  [restaurantWest-.085,restaurantSouth,restaurantWest+.085,restaurantNorth],
  [restaurantWest,restaurantSouth-.085,restaurantEast,restaurantSouth+.085],
  [restaurantWest,restaurantNorth-.085,restaurantEast,restaurantNorth+.085],
  [restaurantEast-.075,restaurantSouth,restaurantEast+.075,restaurantDoorLow],
  [restaurantEast-.075,restaurantDoorHigh,restaurantEast+.075,restaurantNorth],
  ...[restaurantDoorLow,restaurantDoorHigh].map(v=>studyBox(restaurantEast+restaurantLeaf/2,v,restaurantLeaf,.065)),
  ...plazaRestaurantFittings.map(({u,v,w,d,kind})=>studyBox(u,v,w,kind==='table'?d+.82:d)),
]
const [opticalWest,opticalFront,opticalEast,opticalNorth]=tigerOpticalRoom
const {opening:[opticalDoorL,opticalDoorR],leaf:opticalLeaf}=tigerOpticalEntry
const tigerOpticalObstacles: Rect[]=[
  [opticalWest-.084,opticalFront,opticalWest+.084,opticalNorth],
  [opticalEast-.084,opticalFront,opticalEast+.084,opticalNorth],
  [opticalWest,opticalNorth-.084,opticalEast,opticalNorth+.084],
  [opticalWest,opticalFront-.056,opticalDoorL,opticalFront+.056],
  [opticalDoorR,opticalFront-.056,opticalEast,opticalFront+.056],
  studyBox(opticalDoorL,opticalFront+opticalLeaf/2,.046,opticalLeaf),
  ...tigerOpticalFittings.map(({u,v,w,d})=>studyBox(u,v,w,d)),
]
const [futureCafeWest,futureCafeSouth,futureCafeEast,futureCafeNorth]=futureCafeRoom
const {opening:[futureCafeDoorL,futureCafeDoorR],leaf:futureCafeDoorLeaf}=futureCafeEntrance
const futureCafeObstacles:Rect[]=[
  [futureCafeWest-.085,futureCafeSouth,futureCafeWest+.085,futureCafeNorth],
  [futureCafeWest,futureCafeSouth-.085,futureCafeEast,futureCafeSouth+.085],
  [futureCafeWest,futureCafeNorth-.085,futureCafeEast,futureCafeNorth+.085],
  [futureCafeEast-.084,futureCafeSouth,futureCafeEast+.084,futureCafeDoorL],
  [futureCafeEast-.084,futureCafeDoorR,futureCafeEast+.084,futureCafeNorth],
  ...[futureCafeDoorL,futureCafeDoorR].map(v=>studyBox(futureCafeEast-futureCafeDoorLeaf/2,v,futureCafeDoorLeaf,.053)),
  ...futureCafeFittings.map(({u,v,w,d,kind})=>
    studyBox(u,v,w,kind==='table'?d+.84:kind==='bar'?d+.76:d)),
]
const [futureTunnelWest,futureTunnelSouth,futureTunnelEast,futureTunnelNorth]=futureTunnel
const futureTunnelObstacles:Rect[]=[
  [futureTunnelWest,84.80,futureTunnelEast,futureTunnelSouth+.241],
  [futureTunnelWest,futureTunnelNorth-.241,futureTunnelEast,93],
]
const [futureDiningWest,futureDiningFront,futureDiningEast,futureDiningBack]=futureDiningRoom
const {opening:[futureDiningEntryL,futureDiningEntryR],leaf:futureDiningLeaf}=futureDiningEntry
const futureDiningObstacles:Rect[]=[
  futureDiningCore,
  [futureDiningWest,futureDiningFront-.079,futureDiningEntryL,futureDiningFront+.079],
  [futureDiningEntryR,futureDiningFront-.079,futureDiningEast,futureDiningFront+.079],
  [futureDiningWest,futureDiningBack-.085,futureDiningEast,futureDiningBack+.085],
  ...[futureDiningEntryL,futureDiningEntryR].map(u=>studyBox(u,futureDiningFront+futureDiningLeaf/2,.052,futureDiningLeaf)),
  ...futureDiningFittings.map(({u,v,w,d,kind})=>studyBox(u,v,w,kind==='table'?d+.83:d)),
]
const {u:centennialKioskU,v:centennialKioskV,w:centennialKioskW,d:centennialKioskD}=centennialLoanKiosk
const centennialKioskObstacle=studyBox(centennialKioskU,centennialKioskV,centennialKioskW,centennialKioskD)
const cdlObstacles:Rect[]=[
  [94,97.91,cdlDoor.left,98.09],[cdlDoor.right,97.91,103,98.09],
  ...[cdlDoor.left,cdlDoor.right].map(u=>studyBox(u,98.56,.1,1.16)),
  ...cdlTables.map(({u,v})=>studyBox(u,v,6.64,1.46)),
  ...cdlSeats.map(({u,v})=>studyBox(u,v,.54,.61)),
  studyBox(115.88,117.15,10.98,.92),
  ...cdlTerminals.flatMap(({u,v})=>[studyBox(u,v,1.48,.86),studyBox(u,v-.88,.54,.61)]),
  ...[cdlDesk,...cdlEquipment,...cdlStacks,...cdlMobile,...cdlPeriodicals].map(({u,v,w,d})=>studyBox(u,v,w,d)),
]
const poscoRailObstacles:Rect[]=poscoRailLines.map(v=>
  [poscoRailStart-.24,v-.045,poscoRailEnd+.25,v+.045])
const [conferenceFront,conferenceSouth,conferenceBack,conferenceNorth]=centennialConferenceRoom
const {opening:[conferenceDoorLow,conferenceDoorHigh],leaf:conferenceDoorLeaf}=centennialConferenceEntry
const centennialConferenceObstacles:Rect[]=[
  [conferenceFront-.083,conferenceSouth,conferenceFront+.083,conferenceDoorLow],
  [conferenceFront-.083,conferenceDoorHigh,conferenceFront+.083,conferenceNorth],
  [conferenceBack-.093,conferenceSouth,conferenceBack+.093,conferenceNorth],
  ...[conferenceDoorLow,conferenceDoorHigh].map(v=>studyBox(conferenceFront+conferenceDoorLeaf/2,v,conferenceDoorLeaf,.059)),
  ...centennialConferenceSeats.map(({u,v})=>studyBox(u+.04,v,1.10,.58)),
]
const plazaServiceObstacles=[
  ...plazaServiceWalls.concat(plazaServicesPartition).map(([l,f,r,b]):Rect=>[l-.082,f-.082,r+.082,b+.082]),
  ...plazaServiceFrontPiers,
  ...plazaServiceRooms.flatMap(({bounds:[l,,r],opening:[a,b]}):Rect[]=>[
    [l,plazaServicesLintel-.085,a,plazaServicesLintel+.085],
    [b,plazaServicesLintel-.085,r,plazaServicesLintel+.085],
    ...[a,b].map(x=>studyBox(x,plazaServicesLintel+.48,.071,.96)),
  ]),
  ...plazaServiceKiosks.map(([u,v])=>studyBox(u,v,.64,.52)),
  ...plazaServiceBoards.map(({u,v})=>studyBox(u,v,.59,.43)),
  ...plazaServiceFixtures.map(({u,v,w,d})=>studyBox(u,v,w,d)),
  ...plazaClinicDoors.map(({u,v,width,axis})=>
    axis==='u'?studyBox(u+width/2,v,.90,.071):studyBox(u,v-width/2,.071,.87)),
]

const fitsOn=(u:number,v:number,rooms:readonly Rect[]) =>
  [[-.23,0],[.23,0],[0,-.23],[0,.23]].every(([du,dv])=>rooms.some(rect=>inside(u+du,v+dv,rect)))
const shopSideBounds=(u:number,v:number,rect:Rect,insideDoor:UV,frontDoor?:UV)=>{
  const [l,f,r,b]=rect
  if(!inside(u,v,rect,playerClearance)) return false
  const [doorU,doorV]=insideDoor
  if(Math.abs(u-doorU)<playerClearance && Math.abs(v-doorV)<.62) return false
  if(frontDoor && Math.abs(v-frontDoor[1])<playerClearance && Math.abs(u-frontDoor[0])<.94) return false
  return Math.abs(u-l)<playerClearance || Math.abs(u-r)<playerClearance ||
    Math.abs(v-f)<playerClearance || Math.abs(v-b)<playerClearance
}

export const juiceSideDoor = [juiceRoom[0], planV(64.87)] as const
export const bakeSideDoor = [bakeRoom[2], planV(61.05)] as const
export const juicePlazaDoor = plazaPoint(juiceOutsideDoor.u,juiceShop.front,juicePlacement)
export const bakePlazaDoor = plazaPoint(bakeDoor.center,bakeShop.front,bakePlacement)

export function campusWalk(
  x: number, z: number, previousY: number, ground: (x: number,z: number) => number, section: string,
): { y: number; section: string } | false | undefined {
  const [u,v] = campusLocal(x,z)
  const height = ground(x,z)
  if (courtObstacle(u,v,playerClearance))return false
  if (Math.hypot(u-eastCourtRing.u,v-eastCourtRing.v)<eastCourtRing.outer+playerClearance) return false
  for(const flight of plazaCurvedFlights) {
    if(v<flight.front-.18 || v>flight.back+.18) continue
    const foot=plazaCurveU(flight,v,0)
    const run=(u-foot)*flight.direction
    const apron=(plazaCurveApron(flight,v)-foot)*flight.direction
    if(run<apron || run>plazaCurveLength+.58) continue
    if(run>=plazaCurveLength) {
      if(section===campusStairSection && Math.abs(previousY-height)<1.1) return undefined
      continue
    }
    if(v<flight.front+playerClearance || v>flight.back-playerClearance) return false
    if(!section && run<plazaCurveLength-.42) return false
    const top=campusStairTop(flight.stair,ground)
    const y=run<0?campusPatioHeight(top):plazaCurveHeight(run,top)
    return Math.abs(previousY-y)<1.1 ? {y,section:campusStairSection} : false
  }
  const stair = campusStairs.find(candidate=>candidate.shapes.some(rect=>inside(u,v,rect,.16)))
  if (stair && v>=stair.start && v<stair.end) {
    if(!fitsOn(u,v,stair.shapes) && v>stair.start+.30) return false
    const y=campusStairHeight(stair,v,campusStairTop(stair,ground))
    return Math.abs(previousY-y)<1.1 ? {y,section:campusStairSection} : false
  }
  if (!section && stair && v>=stair.start && previousY>campusB1+.55) return false
  if (section) {
    const climbedOut = section===campusStairSection && campusStairs.some(stair =>
      u>stair.upper[0] && u<stair.upper[2] && v<stair.start && v>stair.start-1 && Math.abs(previousY-height)<1.1)
    if (climbedOut) return undefined
    const [bu,bv]=plazaModelPoint(u,v,bakePlacement), [ju,jv]=plazaModelPoint(u,v,juicePlacement)
    const [cu,cv]=plazaModelPoint(u,v,cclPlacement), [uu,uv]=plazaModelPoint(u,v,uniPlacement)
    const pillar=campusColumns.some(([px,pz])=>Math.abs(u-px)<.54 && Math.abs(v-pz)<.54)
    const shaft=plazaShafts.some(rect=>inside(u,v,rect,playerClearance))
    const bakeBlocked=shopSideBounds(u,v,bakeRoom,bakeSideDoor,bakePlazaDoor) || bakeBlocks(bu,bv)
    const juiceBlocked=shopSideBounds(u,v,juiceRoom,juiceSideDoor,juicePlazaDoor) || juiceBlocks(ju,jv)
    const cclBlocked=inside(u,v,cclRoom,.24) && campusCclBlocks(cu,cv)
    const uniBlocked=inside(u,v,uniRoom,1.45) && uniStoreBlocks(uu,uv,-34,12)
    const graduateBlocked=graduateRoomBlocks.some(rect=>inside(u,v,rect,playerClearance))
    const crimsonBlocked=crimsonRoomBlocks(u,v)
    const servicesBlocked=u>planU(72.1) && u<planU(89.45) && v>planV(57.9) && v<planV(76.7) &&
      plazaServiceObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const gsBlocked=u>planU(51.2) && u<planU(65.2) && v>planV(60.04) && v<planV(76.6) &&
      gs25Obstacles.some(rect=>inside(u,v,rect,playerClearance))
    const gongBlocked=u>planU(43.0) && u<planU(54.85) && v>planV(60.03) && v<planV(68.92) &&
      gongChaObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const restaurantBlocked=inside(u,v,plazaRestaurantRoom,1.4) &&
      plazaRestaurantObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const opticalBlocked=inside(u,v,tigerOpticalRoom,.48) &&
      tigerOpticalObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const futureCafeBlocked=inside(u,v,futureCafeRoom,.40) &&
      futureCafeObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const tunnelBlocked=u>futureTunnelWest-.23 && u<futureTunnelEast+.23 &&
      futureTunnelObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const diningBlocked=u<futureDiningEast+.35 && v>futureDiningCore[1]-.30 &&
      futureDiningObstacles.some(rect=>inside(u,v,rect,playerClearance))
    if(v>97.57 && u>93.7 && u<144.3 && cdlObstacles.some(r=>inside(u,v,r,playerClearance)))return false
    const centennialBlocked=inside(u,v,centennialKioskObstacle,playerClearance) ||
      poscoRailObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const conferenceBlocked=inside(u,v,centennialConferenceRoom,.43) &&
      centennialConferenceObstacles.some(rect=>inside(u,v,rect,playerClearance))
    const studyBlocked=v>planV(81.65) && u>planU(87.9) && u<planU(125.6) &&
      plazaStudyBlocks.some(rect=>inside(u,v,rect,playerClearance))
    const retailBlocked=campusShops.some(shop=>{
      if(!inside(u,v,shop.room,.22)) return false
      const [x,z]=plazaModelPoint(u,v,shop.placement)
      if(Math.abs(z-58.04)<.24) return Math.abs(x)>.68
      return Math.abs(x)>shop.width/2-.15 || z<51.18
    })
    if(fitsOn(u,v,campusFloor) && !retailBlocked && !pillar && !shaft && !bakeBlocked && !juiceBlocked &&
       !cclBlocked && !uniBlocked && !graduateBlocked && !studyBlocked && !crimsonBlocked && !servicesBlocked && !gsBlocked && !gongBlocked && !restaurantBlocked && !opticalBlocked && !futureCafeBlocked && !tunnelBlocked && !diningBlocked && !centennialBlocked && !conferenceBlocked) {
      const study=inPlazaStudyRoom(u,v)
      const service=inPlazaServiceRoom(u,v)
      const place = stair && v<stair.end+.32 ? campusStairSection :
        inFutureCafe(u,v) ? '1847 고려대SK미래관점 B137호' :
        inFutureDining(u,v) ? 'SK미래관 지하 식당' :
        u < -76.7 ? 'SK미래관 지하 1층' : u > 174.5 ? 'LG-POSCO경영관 연결부' :
        inCdl(u,v) ? cdlSection :
        inCentennialConference(u,v) ? '백주년기념삼성관 국제원격회의실 B109' :
        u > 91.5 ? centennialB1 :
        inside(u,v,bakeRoom) ? '더베이크' : inside(u,v,juiceRoom) ? '싱싱주스' :
        inCrimsonRoom(u,v) ? '크림슨센터 107A호' :
        service ? `${service.name} ${service.number}` :
        inPlazaGs25(u,v) ? 'GS25 고대중앙광장점' :
        inGongCha(u,v) ? '공차 고려대중앙광장점' :
        inPlazaRestaurant(u,v) ? '끼니와새참 · 동경규동 125호' :
        inTigerOptical(u,v) ? '타이거안경원 117호' :
        study ? `${study.name} ${study.number}호` :
        inGraduateRoom(u,v) ? '대학원열람실 103호' :
        inside(u,v,cclRoom) ? (cclRoomAt(cu,cv)?.name ?? 'CCL') : '중앙광장 지하 1층'
      const y=inCentennialConference(u,v)?centennialConferenceHeight(u,v):campusInteriorHeight(u)
      return {y,section:place}
    }
    return false
  }
  if (campusGateBlocks(u,v,.19)) return false
  return undefined
}

export function campusGateHasSurveyCrossing(x: number,z: number) {
  const [u,v] = campusLocal(x,z)
  return Math.abs(u)>12.5 && Math.abs(u)<23.7 && v>-11 && v<-3
}

// The unnamed link crosses the road below grade. Its surface extrusion
// would seal both sidewalks as well as the carriageway between the halls.
const poscoLinkCorners = [[-72,13.7],[-66.8,18.1],[-48.6,-1.5],[-53.3,-6.1]]

export function campusNonSurfaceBuilding(name: string, ring: readonly number[]) {
  if (name === '고려대학교 정문' || name === '중앙광장지하') return true
  return !name && ring.length === 8 && poscoLinkCorners.every(([x,z]) =>
    ring.some((px,i) => i%2 === 0 && Math.hypot(px-x,ring[i+1]-z) < .2))
}
