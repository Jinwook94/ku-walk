import type { SurveyCrossing } from './geo'

type Ground = [number,number]

export const solbatPole = {x:-27.81,z:-96.53,radius:.126,height:8.36} as const

export const naksCanopyName = '락성주유소 캐노피'
export const naksBakeryName = '낙성대역길 8'
export const naksAlleyShopName = '낙성대역길 서편 상가'
export const naksFuelCenter: Ground = [-94.64,-13.18]
export const naksFuelDirection: Ground = [.8935,.4491]
// West end of the Exit 5 bike row, with the counter facing the sidewalk.
export const naksBungeoppang = {
  x:-72.37,z:-48.75,angle:Math.PI-Math.atan2(naksFuelDirection[1],naksFuelDirection[0]),
  halfWidth:.99,halfDepth:.415,vendor:[.38,-.652] as Ground,
  posts:[[-.934,-1.08],[.934,-1.08],[-.934,.365],[.934,.365]] as Ground[],
}
export const naksLiteratureCart = {
  x:-58.98,z:-40.97,angle:2.34,halfWidth:.315,halfDepth:.205,
  // Both people stand to the left of the display as seen from the sidewalk.
  people:[{x:-57.64,z:-40.30,angle:2.37},{x:-58.32,z:-40.64,angle:2.32}],
}
export const naksDaangnRack={x:-48.71,z:-46.23,halfWidth:.351,halfDepth:.215}

export function insideNaksDaangnRack(x:number,z:number) {
  const dx=x-naksDaangnRack.x,dz=z-naksDaangnRack.z
  const [east,south]=naksFuelDirection
  return Math.abs(dx*east+dz*south)<naksDaangnRack.halfWidth &&
    Math.abs(dz*east-dx*south)<naksDaangnRack.halfDepth
}
export const naksFuelPumps = [-5.35,0,5.35] as const

export const naksFuelOffice = {name:'락성주유소 사무동',height:8.8,floors:2} as const

export const naksWash = {
  left:8.03,right:11.68,front:-5.14,back:9.05,sideWidth:.19,
  charger:{u:12.07,v:-3.09,halfWidth:.23,halfDepth:.26},
  canopyPost:{u:11.84,v:-8.09,radius:.17},
} as const

function naksFuelServiceObstacle(u:number,v:number) {
  const {left,right,front,back,sideWidth,charger,canopyPost}=naksWash
  if(Math.abs(u-charger.u)<charger.halfWidth && Math.abs(v-charger.v)<charger.halfDepth) return true
  if(Math.hypot(u-canopyPost.u,v-canopyPost.v)<canopyPost.radius) return true
  if(v<front || v>back || u<left || u>right) return false
  return u<left+sideWidth || u>right-sideWidth || v>back-.31
}
export const naksFuelParcel: Ground[] = [[-108.62,-26.08],[-126.22,8.92],[-98.86,22.59],[-81.27,-12.42]]
export const naksAlleyOrigin: Ground = [-109.15,-37.15]
export const naksAlleyDirection: Ground = [.9074,.4202]
export const naksAlleyWall = {edge:5.05,start:8.9,end:40.6}
export const naksNorthForecourt: Ground = [21.36,-12.83]
// Forecourt objects located against the July 2026 roadview and the two frontages.
export const naksSeaForecourt:Ground = [78.64,14.67]
export const naksSeaSpeedPost:Ground = [57.25,13.94]
export const naksSeaAnchor = {left:-4.48,right:-.72,near:-.53,far:2.07}
export const naksSeaShelter = {left:-7.37,right:-2.74,near:7.31,far:9.29}
// South sidewalk components in front of the Kyungdong Building and Exit 3.
export const naksExitThreeForecourt:Ground = [-11,25.4]
export const naksExitThreeAxis:Ground = [-.89443,-.44721]
export const naksExitThreePlanters = [
  {u:4.18,v:4.46,radius:.53},
  {u:6.79,v:4.73,radius:.47},
  {u:1.39,v:2.81,radius:.60},
] as const
export const naksExitThreeBlocks = [
  {left:2.01,right:3.46,near:3.38,far:3.93},
  {left:5.01,right:6.09,near:3.19,far:3.68},
  {left:27.54,right:29.16,near:7.14,far:7.94},
] as const
export const naksExitThreeRail = {left:7.42,right:12.58,v:1.34}
// Curbside plantings and the public bicycle parking at the east end of Exit 4.
export const donglimStreet = {
  origin:[-56.5,4] as Ground,
  curb:-14.97,
  pavement:{left:-22.1,right:25.3,back:-2.15},
  beds:[
    {left:-20.55,right:-4.41,roadside:-14.84,inside:-13.48},
    {left:-3.78,right:11.90,roadside:-14.84,inside:-13.36},
    {left:13.03,right:24.55,roadside:-14.84,inside:-13.44},
  ],
  rack:{left:-4.07,right:3.48,front:-12.64,back:-11.94},
  parking:[
    {u:-3.61,v:-12.14,heading:-.14,model:0},
    {u:-2.73,v:-11.95,heading:.19,model:1},
    {u:-1.96,v:-12.06,heading:.07,model:2},
    {u:-1.18,v:-12.01,heading:-.16,model:0},
    {u:-.28,v:-11.87,heading:.09,model:1},
    {u:.52,v:-12.02,heading:-.12,model:2},
    {u:1.30,v:-11.97,heading:.22,model:0},
    {u:2.86,v:-11.91,heading:-.21,model:1},
  ],
  hydrant:{u:-4.02,v:-14.20,radius:.235},
} as const

export function donglimStreetPoint(u:number,v:number):Ground {
  const [x,z]=donglimStreet.origin,[east,south]=naksFuelDirection
  return [x+u*east-v*south,z+u*south+v*east]
}

function donglimStreetObstacle(x:number,z:number,drive:boolean) {
  const [ox,oz]=donglimStreet.origin,[east,south]=naksFuelDirection
  const dx=x-ox,dz=z-oz
  const u=dx*east+dz*south,v=dz*east-dx*south
  const {beds,rack,parking,hydrant}=donglimStreet
  if(Math.hypot(u-hydrant.u,v-hydrant.v)<hydrant.radius) return true
  // The planting is tallest by the curb. Leave the mapped cherry trunks on the inner edge.
  if(!drive && beds.some(bed=>u>bed.left+.18 && u<bed.right-.18 && v>bed.roadside+.09 && v<-14.35)) return true
  if(u>rack.left && u<rack.right && v>rack.front && v<rack.back && Math.abs(v-rack.front)<.075) return true
  return parking.some(bike=>Math.abs(u-bike.u)<.26 && Math.abs(v-bike.v)<.71)
}

export const naksNorthVentPositions: Ground[] = [[59.1,15.55],[60.45,16.23]]
// Approximate dimensions and offsets from the July 2026 Exit 2 roadview.
export const naksExitTwoForecourt:Ground = [15.7,38.7]
export const naksExitTwoLamp:Ground = [27.54,31.88]
export const naksExitTwoBox:Ground = [30.12,33.21]
export const naksExitTwoBollards:Ground[] = [[24.42,40.73],[21.43,41.07],[20.92,40.44]]
// Curbside strip around the two surveyed cherries west of Exit 1.
export const naksExitOneTreeBed = {center:[63.35,47.35] as Ground, halfLength:3.24, halfWidth:.68}
export const naks246SignPole:Ground = [100.17,69.21]
export const naks244SignPole:Ground = [4.28,18.79]
export const naks244UtilityPole:Ground = [2.98,18.23]
export const naks244CafeCorner:Ground = [.7,20.9]
export const naks244Bollards:Ground[] = [[2.76,20.18],[6.02,22.06],[8.15,23.10]]
export const naks244Median = {start:-25.18,end:9.11,offset:3.61,radius:1.58}
const medianRailSpacing=2.18
const medianRailFirst=naks244Median.start+.45
export const naks244MedianRail = {
  first:medianRailFirst,
  last:medianRailFirst+Math.floor((naks244Median.end-.31-medianRailFirst)/medianRailSpacing)*medianRailSpacing,
  spacing:medianRailSpacing,
  inset:.135,
  postRadius:.027,
}
// July 2026 roadview at the Nam Busunhwan-ro 245-gil corner.
export const naksExit8SignPole:Ground = [115.04,40.02]
export const naksExit8MirrorPole:Ground = [116.72,40.61]
export const naksEightEastCurb={
  origin:[140.10,40.98] as Ground,
  axis:[.892,.452] as Ground,
  v:11.32,
  beds:[[-8.2,-3.6],[.48,8.82],[10.72,14.4]] as const,
  mail:{u:9.59,halfWidth:.34,halfDepth:.25},
  cabinets:[{u:-2.81,halfWidth:.60,halfDepth:.33},{u:-1.22,halfWidth:.83,halfDepth:.43}],
}
export const naksExit8Hedge = {left:-6.71,right:.65,near:.12,far:1.14,center:[115.04,40.02] as Ground}
export const naksExit8Crossing:SurveyCrossing = [.89685,.44234,[
  [119.45,35.01,124.35,37.43,125.54,35.01,120.64,32.59],
]]
export const naksPlaneTreeFallback = 'Canopies Nakseongdae exit 6'
// Seoul Tree Map records surveyed 2022-03-22, IDs 1963 and 1968.
export const naksPlaneTrees = [
  {x:-25.3,z:-29.1,height:13,diameter:.43,width:5.25,depth:4.20,yaw:.41,bark:.82},
  {x:-16.0,z:-24.4,height:13,diameter:.38,width:4.80,depth:4.30,yaw:2.48,bark:1.14},
] as const
export const naksExitSixTreeBeds = [
  {from:-38.7,to:-33.3,far:-15.82,near:-14.37},
  {from:-27.1,to:-23.1,far:-15.79,near:-14.37},
] as const
export const naksExitSixCurb = -14.32
export const naksExitSixCurbSpan = [-52.55,10] as const
export const naksExitSixBollards = [[-41.16,-15.05],[-31.13,-14.92],[-28.94,-14.88],[-2.08,-15.14]] as const
export const naksExitSixUtility = {u:-37.44,v:-16.42,halfWidth:.425,halfDepth:.315}
export const naksExitSixRubberPosts = [[-39.21,-15.74],[-38.53,-15.73]] as const
export const ganggamchanPoleRadius = .178
export const ganggamchanLampRadius = .105

export function ganggamchanLampPosition(x:number,z:number): Ground {
  const [east,south]=naksFuelDirection
  return [x-east*1.29+south*.30,z-south*1.29-east*.30]
}

export function naksExitSixWestbound(x:number,z:number,dx:number,dz:number,length:number) {
  const [east,south]=naksFuelDirection
  const across=z*east-x*south
  return across>-4.7 && across<-1.9 && dx*east+dz*south < -.95*length
}

// The November 2026 Seoul stop register places these on opposite sides
// of the alley junction. The mounted signs sit just behind the curb.
export const naksVillageStops = {
  bakery: [-135.26,2.03] as Ground,
  forecourt: [-115.55,12.85] as Ground,
}

export function insideNaksExitSixTreeBed(x:number,z:number) {
  if (x<=-30 || x>=-11 || z<=-33 || z>=-21) return false
  const [east,south]=naksFuelDirection
  const u=x*east+z*south, v=z*east-x*south
  return naksExitSixTreeBeds.some(({from,to,far,near})=>u>from && u<to && v>far && v<near)
}

export function insideNaksExitOneTreeBed(x:number,z:number) {
  const {center:[cx,cz],halfLength,halfWidth}=naksExitOneTreeBed
  const dx=x-cx,dz=z-cz
  const [east,south]=naksFuelDirection
  return Math.abs(dx*east+dz*south)<halfLength-.13 && Math.abs(dz*east-dx*south)<halfWidth-.07
}

export function naks244MedianRailBlocks(x:number,z:number,radius:number) {
  const [east,south]=naksFuelDirection
  const {first,last,inset,postRadius}=naks244MedianRail
  const {offset,radius:medianRadius}=naks244Median
  const u=x*east+z*south, v=z*east-x*south-offset
  const along=Math.max(first-u,u-last,0)
  return Math.hypot(along,Math.abs(v)-(medianRadius-inset))<radius+postRadius
}

function insideNaks244Median(x:number,z:number) {
  if (x<=-27 || x>=13 || z<=-14 || z>=10) return false
  const [east,south]=naksFuelDirection
  const {start,end,offset,radius}=naks244Median
  const u=x*east+z*south, v=z*east-x*south
  return Math.hypot(u-Math.max(start,Math.min(u,end)),v-offset)<radius
}

function insideNaksExitEightHedge(x:number,z:number) {
  const hedge=naksExit8Hedge
  const hx=x-hedge.center[0],hz=z-hedge.center[1]
  if (Math.abs(hx)<7.8 && Math.abs(hz)<4.6) {
    const u=hx*.89685+hz*.44234,v=hz*.89685-hx*.44234
    if (u>hedge.left && u<hedge.right && v>hedge.near && v<hedge.far) return true
  }
  if (x<=125 || x>=154 || z<=45 || z>=59) return false
  const {origin,axis,v,beds}=naksEightEastCurb
  const dx=x-origin[0],dz=z-origin[1]
  const along=dx*axis[0]+dz*axis[1], across=dz*axis[0]-dx*axis[1]-v
  return Math.abs(across)<.53 && beds.some(([a,b])=>along>a && along<b)
}

export function naksDriveSurfaceRise(x:number,z:number) {
  if (insideNaksExitOneTreeBed(x,z)) return .175
  if (insideNaksExitSixTreeBed(x,z)) return .235
  if (insideNaks244Median(x,z)) return .210
  if (insideNaksExitEightHedge(x,z)) return .152
  if (x>-81 && x<-22 && z>-23 && z<11) {
    const [ox,oz]=donglimStreet.origin,[east,south]=naksFuelDirection
    const dx=x-ox,dz=z-oz
    const u=dx*east+dz*south, v=dz*east-dx*south
    if (donglimStreet.beds.some(bed=>u>bed.left && u<bed.right && v>bed.roadside && v<bed.inside)) return .20
  }
}

export function naksStationObstacle(x:number,z:number,drive=false) {
  if ((x-solbatPole.x)**2+(z-solbatPole.z)**2<solbatPole.radius**2) return true
  const withinExitFour=x>-81 && x<-22 && z>-23 && z<11
  if(withinExitFour && donglimStreetObstacle(x,z,drive)) return true
  const withinExitThree=x>-42 && x<-6 && z>1 && z<28
  if (withinExitThree) {
    const [east,south]=naksExitThreeAxis
    const dx=x-naksExitThreeForecourt[0],dz=z-naksExitThreeForecourt[1]
    const u=dx*east+dz*south,v=dz*east-dx*south
    if (naksExitThreeBlocks.some(b=>u>b.left && u<b.right && v>b.near && v<b.far)) return true
    if (naksExitThreePlanters.some(b=>(u-b.u)**2+(v-b.v)**2<b.radius**2)) return true
    if (u>naksExitThreeRail.left && u<naksExitThreeRail.right && Math.abs(v-naksExitThreeRail.v)<.042) return true
  }
  if ((x-naksSeaSpeedPost[0])**2+(z-naksSeaSpeedPost[1])**2<.067**2) return true
  if (x>64 && x<88 && z>9 && z<29) {
    const [east,south]=naksFuelDirection
    const dx=x-naksSeaForecourt[0],dz=z-naksSeaForecourt[1]
    const u=dx*east+dz*south,v=dz*east-dx*south
    const anchor=naksSeaAnchor,shelter=naksSeaShelter
    if (u>anchor.left && u<anchor.right && v>anchor.near && v<anchor.far) return true
    if (v>shelter.near+.12 && v<shelter.far-.10 && u>shelter.left+.18 && u<shelter.right-.18) return true
    if ([shelter.left,shelter.right].some(edge=>Math.abs(u-edge)<.06) &&
      [shelter.near,shelter.far].some(edge=>Math.abs(v-edge)<.06)) return true
  }
  if ((x-naks246SignPole[0])**2+(z-naks246SignPole[1])**2<.118**2) return true
  if(!drive && insideNaks244Median(x,z)) return true
  if(insideNaksDaangnRack(x,z)) return true
  const cartX=x-naksLiteratureCart.x,cartZ=z-naksLiteratureCart.z
  if(Math.abs(cartX)<.4 && Math.abs(cartZ)<.4) {
    const c=Math.cos(naksLiteratureCart.angle),s=Math.sin(naksLiteratureCart.angle)
    if(Math.abs(cartX*c-cartZ*s)<naksLiteratureCart.halfWidth &&
       Math.abs(cartX*s+cartZ*c)<naksLiteratureCart.halfDepth) return true
  }
  if(naksLiteratureCart.people.some(person=>(x-person.x)**2+(z-person.z)**2<.245**2)) return true
  const stallX=x-naksBungeoppang.x, stallZ=z-naksBungeoppang.z
  if(Math.abs(stallX)<1.65 && Math.abs(stallZ)<1.65) {
    const {angle,halfWidth,halfDepth,posts,vendor}=naksBungeoppang
    const c=Math.cos(angle),s=Math.sin(angle)
    const u=stallX*c-stallZ*s,v=stallX*s+stallZ*c
    if(Math.abs(u)<halfWidth && Math.abs(v)<halfDepth) return true
    if((u-vendor[0])**2+(v-vendor[1])**2<.21**2) return true
    if(posts.some(([postX,postZ])=>(u-postX)**2+(v-postZ)**2<.044**2)) return true
  }
  if(x>125 && x<154 && z>45 && z<59) {
    const {origin,axis,v:curbDepth,mail,cabinets}=naksEightEastCurb
    const dx=x-origin[0],dz=z-origin[1]
    const u=dx*axis[0]+dz*axis[1]
    const v=dz*axis[0]-dx*axis[1]-curbDepth
    if(Math.abs(u-mail.u)<mail.halfWidth && Math.abs(v)<mail.halfDepth) return true
    if(cabinets.some(box=>Math.abs(u-box.u)<box.halfWidth && Math.abs(v)<box.halfDepth)) return true
  }
  if (!drive && insideNaksExitEightHedge(x,z)) return true
  if (x>-29 && x<-23 && z>-35 && z<-28) {
    const [east,south]=naksFuelDirection
    const {u,v,halfWidth,halfDepth}=naksExitSixUtility
    if (Math.abs(x*east+z*south-u)<halfWidth && Math.abs(z*east-x*south-v)<halfDepth) return true
  }
  if (Math.abs(x-59.8)<1.8 && Math.abs(z-15.9)<1.6) {
    const [east,south]=naksFuelDirection
    return naksNorthVentPositions.some(([cx,cz])=>{
      const dx=x-cx,dz=z-cz
      return Math.abs(dx*east+dz*south)<.59 && Math.abs(dz*east-dx*south)<.48
    })
  }
  const dx=x-naksFuelCenter[0], dz=z-naksFuelCenter[1]
  if (Math.abs(dx)>33 || Math.abs(dz)>32) return false
  const [east,south]=naksFuelDirection
  const u=dx*east+dz*south, v=dz*east-dx*south
  if (naksFuelPumps.some(island=>Math.abs(u-island)<.57 && Math.abs(v)<2.18)) return true
  if (naksFuelServiceObstacle(u,v)) return true
  const localX=x-naksAlleyOrigin[0], localZ=z-naksAlleyOrigin[1]
  const [alongX,alongZ]=naksAlleyDirection
  const across=localX*alongX+localZ*alongZ, along=localZ*alongX-localX*alongZ
  return Math.abs(across-naksAlleyWall.edge)<.26 && along>naksAlleyWall.start && along<naksAlleyWall.end
}
