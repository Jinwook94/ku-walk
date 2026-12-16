type Point = readonly [number,number]
type Ground = (x:number,z:number)=>number

export const kuOldLawName = '법학관구관'
const origin = [-177.35,-102.95] as const
const width = Math.hypot(30.7,26.1)
const tx = 30.7/width, tz = 26.1/width
export const kuOldLawLandingLevel = 42.45
export const kuOldLawStairSide = 3.50
export const oldLawPortal = {left:-2.62,right:2.62,door:-.88,half:.91,head:2.40,depth:5.52}
export const oldLawLobbyNotice = {left:1.66,right:2.07,near:-2.82,far:-1.12}
export const oldLawLamp = [3.76,6.36] as const
export const oldLawLift = {left:20.11,right:22.62,near:-15.60,far:-12.04,roof:59.0,foot:40.45}
export const oldLawLabels = [
  {text:'글로벌인문사회융합연구지원사업 선정 (5년간 총 100억원 지원)',caption:'고려대학교 심리학부 KU마음건강연구소 (창의기초연구소)',background:'#e1dcd1',ink:'#312522',width:4.79,height:.57},
  {text:'심리학부',caption:'SCHOOL OF PSYCHOLOGY',background:'#e7e2d5',ink:'#611722',width:1.20,height:.44},
  {text:'일방통행',artwork:'old-law-road-legend',ink:'#eae7da',width:3.35,height:2.23},
] as const

export const kuOldLawPines = [[-13.7,2.48,5.4],[-9.9,1.92,4.6],[-6.52,1.73,3.35],[17.6,2.11,5.55]] as const
export const kuOldLawPlanting = [[-14.5,-5.02,.26,2.98],[15.58,19.30,.20,2.58]] as const

export function kuOldLawPoint(u:number,d:number):[number,number] {
  return [origin[0]+tx*u+tz*d,origin[1]+tz*u-tx*d]
}

export function kuOldLawLocal(x:number,z:number):Point {
  const dx=x-origin[0], dz=z-origin[1]
  return [dx*tx+dz*tz,dx*tz-dz*tx]
}

// Centerline inferred from the September 2026 panorama positions at both ends.
export const oldLawStreet = {south:-24.35,north:36.2,halfWidth:2.13,roadLift:.27} as const
export const oldLawApproachJoin = -7.8
export const oldLawRaisedCrossing = {
  south:-5.68,southCrest:-3.46,northCrest:4.67,north:7.77,rise:.112,
} as const
export const librarySidewalk = {curb:oldLawStreet.halfWidth+.32,edge:oldLawStreet.halfWidth+2.44,lift:.056} as const
export const libraryAccessibleParking = {
  aisle:.70,buffer:5.45,head:6.86,wall:10.80,entry:19.26,stallWidth:3.20,stalls:6,lift:.234,
} as const

function oldLawCenter(u:number) {
  return 12.69-.038*u+Math.max(0,oldLawApproachJoin-u)*.05
}

export function oldLawStreetPoint(u:number,across:number) {
  return kuOldLawPoint(u,oldLawCenter(u)+across)
}

function crossingProgress(u:number) {
  const {south,southCrest,northCrest,north}=oldLawRaisedCrossing
  return Math.max(0,Math.min(1,(u-south)/(southCrest-south),(north-u)/(north-northCrest)))
}

export function oldLawCrossingEdges(u:number):Point {
  const open=crossingProgress(u)
  return [-oldLawStreet.halfWidth-.99*open,oldLawStreet.halfWidth+.34*open]
}

export function oldLawCrossingShoulders(u:number):Point {
  const [left,right]=oldLawCrossingEdges(u)
  return [left-.24,Math.max(librarySidewalk.curb,right+.28)]
}

export function oldLawRoadRise(u:number) {
  return oldLawRaisedCrossing.rise*crossingProgress(u)
}

export function oldLawRoadHeight(x:number,z:number,previous:number,ground:Ground) {
  if (x<-194 || x>-139 || z<-134 || z>-82) return
  const [u,d]=kuOldLawLocal(x,z)
  if (u<oldLawStreet.south || u>oldLawStreet.north) return
  const grade=ground(x,z)
  if (Math.abs(grade-previous)>=.72) return
  const parking=libraryAccessibleParking
  if (u>=parking.aisle && u<=parking.wall && d>=parking.entry && d<=parking.entry+parking.stalls*parking.stallWidth+2.75) {
    return grade+parking.lift
  }
  const across=d-oldLawCenter(u)
  const [left,right]=oldLawCrossingEdges(u)
  if (across>=left && across<=right) return grade+oldLawStreet.roadLift+oldLawRoadRise(u)
  if (u>=oldLawRaisedCrossing.south && u<=oldLawRaisedCrossing.north) {
    const [west,east]=oldLawCrossingShoulders(u)
    const rise=oldLawRoadRise(u)
    if (across>=west && across<left) return grade+oldLawStreet.roadLift+rise+(.046-rise)*(left-across)/(left-west)
    if (across>right && across<=east) return grade+oldLawStreet.roadLift+rise+(librarySidewalk.lift-rise)*(across-right)/(east-right)
  }
  if (across>=librarySidewalk.curb && across<=librarySidewalk.edge) return grade+oldLawStreet.roadLift+librarySidewalk.lift
  const westEdge=u<oldLawApproachJoin ? oldLawCenter(u)-3.67 : 9.32-.035*(u-oldLawApproachJoin)
  if (across<left && d>=westEdge) return grade+oldLawStreet.roadLift+.046
}

export const oldLawRoadView=[...oldLawStreetPoint(33.99,-.05),Math.atan2(-tx,-tz)] as const
export const oldLawCrossingView=[...oldLawStreetPoint(10.05,.38),Math.atan2(-tx,-tz)] as const
export const libraryAccessibleParkingView=[...kuOldLawPoint(9.25,12.99),Math.atan2(tz,-tx)] as const
export const libraryWalkView=[...oldLawStreetPoint(10.8,3.05),Math.atan2(tx,tz)+.10] as const

// The trunks follow the central library wall, which is not parallel to the curb.
export const libraryWalkTrees = [
  [13.25,17.14,2.06,.74], [16.37,17.20,2.64,.64], [19.52,17.20,2.85,.74],
  [22.53,17.11,2.60,.67], [25.15,17.23,2.46,.65], [27.61,17.05,2.65,.76],
  [30.51,17.05,2.41,.70], [33.71,16.90,2.77,.73], [36.28,17.11,2.38,.65],
].map(([u,d,height,width])=>({point:kuOldLawPoint(u,d),height,width}))

const heading=Math.atan2(-tz,tx)
export const kuOldLawView=[...kuOldLawPoint(.12,13.95),heading] as const
export const kuOldLawRampView=[...kuOldLawPoint(5.60,6.22),heading] as const
export const oldLawDoorView=[...kuOldLawPoint(-.92,2.27),heading] as const
const liftCamera=kuOldLawPoint(37.9,.82)
const liftTarget=kuOldLawPoint(oldLawLift.right,-13.82)
export const oldLawLiftView=[...liftCamera,Math.atan2(liftTarget[0]-liftCamera[0],liftTarget[1]-liftCamera[1])] as const
export const oldLawLobbyView=[...kuOldLawPoint(-1.38,-3.61),heading+Math.PI-.18] as const

export function oldLawPortalAllows(x:number,z:number,y:number,radius:number,headroom:number) {
  if (x<-183 || x>-168 || z<-111 || z>-95 || radius>.46 || Math.abs(y-kuOldLawLandingLevel)>.20 || headroom>oldLawPortal.head) return false
  const [u,d]=kuOldLawLocal(x,z)
  if (d>=-.18-radius) return d<.65 && Math.abs(u-oldLawPortal.door)<oldLawPortal.half-radius
  if (d<=-oldLawPortal.depth+radius || u<=oldLawPortal.left+radius || u>=oldLawPortal.right-radius) return false
  const panel=oldLawLobbyNotice
  return u<panel.left-radius || u>panel.right+radius || d<panel.near-radius || d>panel.far+radius
}

export function oldLawExteriorBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-183 || x>-154 || z<-117 || z>-70) return false
  const [u,d]=kuOldLawLocal(x,z)
  const lift=oldLawLift
  if (u>lift.left-radius && u<lift.right+radius && d>lift.near-radius && d<lift.far+radius && y>lift.foot-.55 && y<lift.roof) return true
  if (d>-.12 && d<2.94+radius && Math.abs(y-kuOldLawLandingLevel)<.8 && Math.abs(u+3.0)<.20+radius) return true
  if (Math.abs(u-3.12)<.17+radius && Math.abs(d-2.65)<.13+radius && Math.abs(y-kuOldLawLandingLevel)<.75) return true
  return Math.hypot(u-oldLawLamp[0],d-oldLawLamp[1])<radius+.14 && Math.abs(y-ground(x,z))<2.15
}

const landingFar = 2.66
const stairStart = 7.18
const steps = 12
const rampLow = [5.10,13.50,3.38,5.24] as const
const rampHigh = [kuOldLawStairSide,13.50,1.0,2.66] as const
const rampTurn = [13.50,15.27,1.0,5.24] as const
const rampJoin = [5.10,6.11,5.24,5.90] as const

type Deck = {left:number; right:number; near:number; far:number; leftY:number; rightY:number}

export function kuOldLawDecks(ground:Ground):Deck[] {
  const bottom = ground(...kuOldLawPoint(0,stairStart))+.16
  const rise = (kuOldLawLandingLevel-bottom)/steps
  const result:Deck[] = []
  // Six treads on either side of the wide middle landing.
  const tread=.31
  for(let i=0;i<steps;i++) {
    const far = stairStart-i*tread-(i>=6 ? .80 : 0)
    const y = bottom+(i+1)*rise
    result.push({left:-kuOldLawStairSide,right:kuOldLawStairSide,near:far-tread,far,leftY:y,rightY:y})
  }
  const rest = stairStart-6*tread
  result.push({left:-kuOldLawStairSide,right:kuOldLawStairSide,near:rest-.80,far:rest,leftY:bottom+6*rise,rightY:bottom+6*rise})
  result.push({left:-kuOldLawStairSide,right:kuOldLawStairSide,near:.02,far:landingFar+.008,
    leftY:kuOldLawLandingLevel,rightY:kuOldLawLandingLevel})
  const low = ground(...kuOldLawPoint(rampLow[0],rampLow[3]))+.17
  const turn=(low+kuOldLawLandingLevel)*.5
  for (const [[left,right,near,far],leftY,rightY] of [
    [rampLow,low,turn],[rampHigh,kuOldLawLandingLevel,turn],[rampTurn,turn,turn],[rampJoin,low,low],
  ] as const) {
    result.push({left,right,near,far,leftY,rightY})
  }
  return result
}

type Rail = {from:Point; to:Point; granite?:boolean}
export const kuOldLawRails:Rail[] = [
  {from:[-kuOldLawStairSide,.06],to:[-kuOldLawStairSide,7.27],granite:true},
  {from:[kuOldLawStairSide,2.67],to:[kuOldLawStairSide,7.27],granite:true},
  {from:[kuOldLawStairSide,2.65],to:[13.50,2.65]},
  {from:[kuOldLawStairSide,.99],to:[15.27,.99]},
  {from:[15.27,.99],to:[15.27,5.25]},
  {from:[6.11,5.24],to:[15.27,5.24]},
  {from:[5.1,3.38],to:[13.5,3.38]},
  {from:[5.1,3.38],to:[5.1,5.23]},
]

export function kuOldLawDeckHeight(decks:Deck[],u:number,d:number) {
  const deck=decks.find(item=>u>=item.left-.022 && u<=item.right+.022 && d>=item.near-.015 && d<=item.far+.015)
  if (!deck) return
  const ratio=Math.min(1,Math.max(0,(u-deck.left)/(deck.right-deck.left)))
  return deck.leftY+(deck.rightY-deck.leftY)*ratio
}

export function kuOldLawHeight(x:number,z:number,previous:number,ground:Ground) {
  if (x<-183 || x>-159 || z<-110 || z>-88) return
  const [u,d]=kuOldLawLocal(x,z)
  if (u<-3.6 || u>15.4 || d< -oldLawPortal.depth || d>7.3) return
  if (d<.023 && u>oldLawPortal.left && u<oldLawPortal.right && Math.abs(previous-kuOldLawLandingLevel)<.69) return kuOldLawLandingLevel
  const y=kuOldLawDeckHeight(kuOldLawDecks(ground),u,d)
  if (y!==undefined && Math.abs(previous-y)<.69) return y
}

export function kuOldLawRailBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-184-radius || x>-159+radius || z<-110-radius || z>-88+radius) return false
  const [u,d]=kuOldLawLocal(x,z)
  if (u<-3.65-radius || u>15.4+radius || d<-.2-radius || d>7.45+radius) return false
  const decks=kuOldLawDecks(ground)
  return kuOldLawRails.some(({from:[a,b],to:[c,e],granite})=>{
    const dx=c-a,dz=e-b
    const t=Math.min(1,Math.max(0,((u-a)*dx+(d-b)*dz)/(dx*dx+dz*dz)))
    const lu=a+dx*t,ld=b+dz*t
    if (Math.hypot(u-lu,d-ld)>radius+(granite ? .22 : .052)) return false
    const foot=kuOldLawDeckHeight(decks,lu,ld) ?? ground(...kuOldLawPoint(lu,ld))
    return y>=foot-.65 && y<foot+(granite ? .71 : 1.05)
  })
}
