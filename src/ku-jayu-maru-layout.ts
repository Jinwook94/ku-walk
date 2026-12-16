type TerrainHeight = (x:number,z:number)=>number

// The plaza edge and the official campus pin register the deck's long axis.
const origin = [-360.72,246.68] as const
const alongX = .661
const alongZ = -Math.sqrt(1-alongX*alongX)
export const jayuHalfWidth = 14.7
export const jayuBack = 9.85
export const jayuTreads = [
  {near:0,far:.74,rise:.16},
  {near:.74,far:1.48,rise:.32},
  {near:1.48,far:2.22,rise:.48},
  {near:2.22,far:2.96,rise:.64},
] as const
export const jayuTop = jayuTreads.at(-1)!.rise

export function jayuPoint(u:number,depth:number):[number,number] {
  return [origin[0]+alongX*u+alongZ*depth,origin[1]+alongZ*u-alongX*depth]
}

function jayuLocal(x:number,z:number) {
  const rx=x-origin[0],rz=z-origin[1]
  return [rx*alongX+rz*alongZ,rx*alongZ-rz*alongX] as const
}

export function jayuDatum(u:number,terrain:TerrainHeight) {
  const start=terrain(...jayuPoint(-jayuHalfWidth,-.17))
  const end=terrain(...jayuPoint(jayuHalfWidth,-.17))
  return start+(end-start)*(u+jayuHalfWidth)/(2*jayuHalfWidth)+.075
}

export function jayuPedestrianOnly(x:number,z:number) {
  if(x<-389 || x>-348 || z<224 || z>262) return false
  const [u,depth]=jayuLocal(x,z)
  return Math.abs(u)<=jayuHalfWidth && depth>=0 && depth<=jayuBack
}

export function jayuWalkHeight(x:number,z:number,previous:number,terrain:TerrainHeight) {
  if(x<-389 || x>-348 || z<224 || z>262) return undefined
  const [u,depth]=jayuLocal(x,z)
  if(Math.abs(u)>jayuHalfWidth || depth<0 || depth>jayuBack) return undefined
  const datum=jayuDatum(u,terrain)
  if(previous<datum-1.25) return undefined
  return datum+(jayuTreads.find(tread=>depth<tread.far)?.rise ?? jayuTop)
}

export const jayuTrees = [[-11.8,5.05],[-6.38,6.88],[1.65,5.42],[8.45,6.12],[12.2,7.95]] as const
export const jayuPlanters = [[-13.1,4.0],[-8.7,3.85],[-2.8,4.12],[5.15,4.1],[10.98,4.11]] as const
export const jayuBenches = [[-9.85,8.51],[-5.65,8.51],[2.7,8.49],[6.3,8.49]] as const
export const jayuCafeTables = [[-10.1,6.55],[-4.2,5.50],[-1.25,7.01],[4.72,6.32],[9.70,7.71]] as const

export const jayuChairs=jayuCafeTables.map(([u,d])=>[
  {u:u-.72,d,turn:Math.PI/2},{u:u+.72,d,turn:-Math.PI/2},{u,d:d+.73,turn:0},
])

// The seat sits just behind the nosing. Feet rest on the tread below.
function stepSeat(u:number,row:1|2|3,turn:number) {
  const tread=jayuTreads[row]
  return {u,d:tread.near+.17,turn,rise:tread.rise,drop:tread.rise-jayuTreads[row-1].rise}
}
export const jayuStepSeats=[
  stepSeat(-4.35,2,-.14),
  stepSeat(2.58,3,.29),stepSeat(3.5,3,-.29),
  stepSeat(9.53,1,.19),
] as const

export function jayuView(u:number,d:number,a:number,b:number){
  const [x,z]=jayuPoint(u,d),[tx,tz]=jayuPoint(a,b)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export function jayuFixturesBlock(x:number,z:number,ground:number,radius:number,terrain:TerrainHeight) {
  if(x<-390 || x>-347 || z<223 || z>263) return false
  const [u,depth]=jayuLocal(x,z)
  if(ground>jayuDatum(u,terrain)+jayuTop+1.05) return false
  const box = (cx:number,cz:number,a:number,b:number) =>
    Math.hypot(Math.max(0,Math.abs(u-cx)-a),Math.max(0,Math.abs(depth-cz)-b))<=radius
  const side=jayuHalfWidth-.075
  if(depth<3 && jayuStepSeats.some(s=>
    box(s.u,s.d,.27,.22) || box(s.u+.49*Math.sin(s.turn),s.d-.49*Math.cos(s.turn),.25,.28)))return true
  return jayuTrees.some(([a,b])=>box(a,b,.57,.57)) ||
    jayuPlanters.some(([a,b])=>box(a,b,.52,.34)) ||
    jayuBenches.some(([a,b])=>box(a,b,.91,.33)) ||
    // Feet extend beyond the front slats of the occupied seats.
    box(jayuBenches[0][0]+.12,jayuBenches[0][1]-.44,.28,.29) ||
    box(jayuBenches[1][0]-.4,jayuBenches[1][1]-.4,.25,.21) ||
    box(jayuBenches[3][0]+.25,jayuBenches[3][1]-.4,.25,.21) ||
    jayuChairs.some(row=>row.some(seat=>box(seat.u,seat.d,.222,.222))) ||
    jayuCafeTables.some(([a,b])=>Math.hypot(u-a,depth-b)<radius+.43) ||
    box(-side,6.17,.055,3.54) || box(side,6.17,.055,3.54) ||
    box(-10.20,jayuBack,.3+4.20,.065) || box(10.54,jayuBack,4.08,.065)
}

export const jayuOverview = [...jayuPoint(1,-18.8),Math.atan2(alongZ,-alongX)] as const
export const jayuOnDeck = [...jayuPoint(-12.1,7.45),Math.atan2(alongX,alongZ)+.23] as const
