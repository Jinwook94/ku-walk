import { Color } from 'three'
import { kuForecourtAggregate, kuGateAsphalt, kuGatePaint } from './ku-street-materials'
import { westLift, groveLift, groveBlocks, innerLift, innerGateBlocks, eastLaneLift } from './ku-gate-inner-layout'
import { campusLocal, campusWorld } from './ku-campus-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'

type Point = readonly [u: number, v: number]
type Pave = (outline: [number, number][], lift: number, color: Color, kind: number) => void

// The crossing ends and the swept curb follow the September 2026 Naver
// panorama. The traced edge is in the same campus grid as the gate piers.
const curbAnchors: readonly Point[] = [
  [-11.10,-2.93],[-11.17,-8.77],[-10.75,-10.69],[-9.81,-12.36],
  [-8.68,-13.58],[-7.41,-14.49],[-6.04,-15.07],[-4.45,-15.47],
  [-2.34,-15.89],[.31,-16.46],[3.82,-17.28],[6.25,-17.51],
  [7.68,-16.89],[9.79,-14.69],[10.70,-12.90],[11.20,-11.08],
  [11.30,-9.17],[11.17,-2.89],
]
// Ease the western bend without shifting the crossing landings or the
// surveyed eastern yellow line. The top surface and kerb share this edge.
const curb:Point[]=[]
for(const [i,p] of curbAnchors.entries()){
  if(i<2 || i>=10){curb.push(p);continue}
  const a=curbAnchors[i-1], b=curbAnchors[i+1]
  const before:Point=[p[0]*.6+a[0]*.4,p[1]*.6+a[1]*.4]
  const after:Point=[p[0]*.6+b[0]*.4,p[1]*.6+b[1]*.4]
  curb.push(before,[(before[0]+after[0]+2*p[0])*.25,(before[1]+after[1]+2*p[1])*.25],after)
}
const forecourt: readonly Point[] = [[-13,14],[-13,0],...curb,[13,0],[13,14]]
const pavingHeight = .286
const aggregate = new Color('#938285')
const road = new Color('#96938f')
const curbStone = new Color('#aaa59e')
const curbJoint = new Color('#7d7872')
const yellow = new Color('#d7a541')
const tactile = new Color('#cba050')
const tactileRaised = new Color('#deb56a')
const white = new Color('#e1ded4')

// Outer edges sampled in gate coordinates. Split into trapezoids so the terrain
// triangle fan never fills the concave shoulder of the approach.
const roadSections: readonly [v:number,left:number,right:number][] = [
  [-3,-21.49,21.58],[-9,-21.52,21.45],[-13,-23,22.72],
  [-16.34,-24.65,24.2],[-21,-27.4,26.23],[-25.8,-28,26.5],[-30.4,-29.4,26.5],
]
const approachEdges = [
  [-21.49,-4.18,-11.17,-3.87],[-22.61,2.25,-14.53,2.17],
  [-25.05,6.54,-17.72,6.69],[-29.31,11.34,-22.36,11.66],
  [-33.50,15.27,-26.45,15.54],
] as const
const approach = approachEdges.slice(1).map(([a,b,c,d],i):Point[]=>{
  const [l,v,r,w]=approachEdges[i]
  return [[l,v],[r,w],[c,d],[a,b]]
})
// The east road joins the other side of the gate instead of ending at the red paint.
approach.push([[11.12,-3.75],[21.56,-3.78],[22.64,1.57],[13.20,1.6]])
const approachLift=eastLaneLift
const carriageway = roadSections.slice(1).map(([v,l,r],i):Point[]=>{
  const [w,a,b]=roadSections[i]
  return [[a,w],[b,w],[r,v],[l,v]]
})
const crossings: Point[][] = [
  [[-21.38,-2.98],[-21.35,-8.81],[-11.23,-9.26],[-11.14,-3.38]],
  [[11.18,-8.75],[21.29,-9.18],[21.51,-3.37],[11.23,-2.92]],
]

// Match only the two yellow branches and the faded divider at the west table,
// and the four survey fragments of the two dotted turning guides.
export function replacesGateLine(x:number,z:number,ink:number,pattern:number) {
  if (x< -135 || x> -85 || z<160 || z>198) return false
  const [u,v]=campusLocal(x,z)
  const near=(a:number,b:number)=>Math.hypot(u-a,v-b)<.08
  if (pattern===0) return ink===1 ? near(-16.19,-9.14)||near(-16.31,-9.13) : ink===0 && near(-14.55,-9.37)
  return pattern===1 && ink===0 && (near(7.08,-17.63)||near(-3.3,-27.77)||near(.43,-23.57)||near(8.82,-29.82))
}

function inside(outline:readonly Point[],u:number,v:number) {
  let hit=false
  for(let i=0,j=outline.length-1;i<outline.length;j=i++){
    const [a,b]=outline[i], [c,d]=outline[j]
    if ((b>v)!==(d>v) && u<(c-a)*(v-b)/(d-b)+a) hit=!hit
  }
  return hit
}

export function kuGateForecourtHeight(x: number,z: number,ground: (x:number,z:number)=>number) {
  const [u,v] = campusLocal(x,z)
  const verge=groveLift(u,v) ?? westLift(u,v)
  if(verge!==undefined)return ground(x,z)+verge
  if (u< -34 || u>37 || v< -31 || v>29) return
  const lift=innerLift(u,v)
  if(lift!==undefined)return ground(x,z)+lift
  if (inside(forecourt,u,v)) return ground(x,z)+pavingHeight
  if (crossings.some(p=>inside(p,u,v))) return ground(x,z)+.244
  if (carriageway.some(p=>inside(p,u,v))) return ground(x,z)+.178
  if (approach.some(p=>inside(p,u,v))) return ground(x,z)+approachLift
}

type Paint = (points: Point[],lift:number,pigment:Color,kind:number)=>void
function approachPaint(paint:Paint) {
  const chalk=new Color('#c2bfb5')
  const worn=new Color('#aaa79e')
  const edge=(a:Point,b:Point,width:number,ink:Color,lift=.212,kind=kuGatePaint)=>{
    const dx=b[0]-a[0], dz=b[1]-a[1], k=.5*width/Math.hypot(dx,dz)
    const p=([u,v]:Point,s:number):Point=>[u-s*k*dz,v+s*k*dx]
    paint([p(a,1),p(b,1),p(b,-1),p(a,-1)],lift,ink,kind)
  }
  const path=(points:Point[],width:number,ink:Color,lift?:number,kind?:number)=>{
    for(let i=1;i<points.length;i++) edge(points[i-1],points[i],width,ink,lift,kind)
  }
  path([[-16.24,-9.02],[-16.30,-13.30],[-15.79,-16],[-14.74,-18.45],[-13.32,-20.42]],.134,yellow)
  path([[-16.30,-13.30],[-16.61,-13.72],[-17.05,-15.07]],.126,yellow,.214)
  path([[-13.86,-13.02],[-13.07,-14.8],[-11.79,-16.69],[-10.5,-18.18],[-7.76,-20.3]],.108,chalk)
  edge([-13.86,-13.02],[-13.91,-12.62],.069,worn)
  // The inner exit lane is marked independently of the surveyed outer turn.
  // The inner stop line runs out at the curb, crossing the dotted guide.
  edge([-12.45,-19.27],[-6.28,-15.18],.263,chalk,.218)
  path([[-12.36,-11.66],[-11.63,-13.07],[-9.84,-15.79],[-9.19,-15.37]],.203,chalk,.215)
  paint([[-9.58,-15.19],[-8.61,-14.95],[-9.12,-15.91]],.219,white,kuGatePaint)
  // Short painted rectangles lead opposing turning movements across the apron.
  const guide=(a:Point,b:Point,count:number)=>{
    const at=(t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
    for(let i=0;i<count;i++) edge(at(i/count),at((i+.48)/count),.134,i%4===2 ? chalk : white)
  }
  guide([7.08,-17.63],[-.27,-25.14],10)
  guide([-.27,-25.14],[-9.76,-32.63],11)
  guide([-7.42,-18.09],[.43,-23.57],8)
  guide([.43,-23.57],[8.82,-29.82],10)
  guide([8.82,-29.82],[14.77,-33.44],6)

  // 입구, below the straight arrow, rotated into the entry lane.
  const letter=(x:number,y:number):Point=>[5.26+.735*x+.678*y,-22.21-.678*x+.735*y]
  const stroke=(x:number,y:number,a:number,b:number)=>edge(letter(x,y),letter(a,b),.108,white)
  for(let i=0;i<16;i++){
    const t=Math.PI*i/8, s=t+Math.PI/8
    stroke(-.81+.286*Math.cos(t),.50+.39*Math.sin(t),-.81+.286*Math.cos(s),.50+.39*Math.sin(s))
  }
  stroke(-.27,.04,-.27,1.04)
  for (const x of [-1,-.28]) stroke(x,-1,x,-.10)
  for (const y of [-.96,-.6]) stroke(-1,y,-.28,y)
  stroke(.23,.89,1.06,.89)
  stroke(1.01,.89,1.01,-.04)
  stroke(.12,-.06,1.13,-.06)
  stroke(.62,-.06,.62,-1)

  // Tire wear and sealed fissures continue across the red coating and stripes.
  const seal=new Color('#615f5a'), hairline=new Color('#79756e')
  const crack=(points:Point[],width:number)=>{
    let seed=37
    for(let i=1;i<points.length;i++){
      const [u,v]=points[i-1], [x,z]=points[i]
      const count=Math.ceil(Math.hypot(x-u,z-v)/.121)
      let last=points[i-1]
      for(let j=1;j<=count;j++){
        seed=(seed*16807)%2147483647
        const drift=j===count ? 0 : (seed/2147483647-.5)*.068
        const next:Point=[u+(x-u)*j/count+drift,v+(z-v)*j/count-drift*.57]
        edge(last,next,width*(.92+drift*9),width>.016 ? seal : hairline,
          (last[1]+next[1])/2> -9.08 ? .266 : .219,kuGateAsphalt)
        last=next
      }
    }
  }
  crack([[-14.68,-13.21],[-14.87,-14.12],[-14.48,-14.57],[-14.39,-15.22],[-14.72,-15.87],[-14.35,-16.38],[-14.54,-17.09]],.017)
  crack([[-14.48,-14.57],[-15.41,-14.64],[-15.86,-15.17],[-16.66,-15.03]],.012)
  crack([[-14.35,-16.38],[-13.98,-17.13],[-13.12,-17.40],[-12.34,-18.27],[-11.35,-18.35]],.012)
  crack([[7.91,-18.88],[8.56,-18.78],[9.02,-18.08],[9.46,-17.94],[10.27,-16.96],[11.02,-16.82],[11.49,-15.97],[12.56,-15.48],[13.1,-14.61],[13.74,-14.16]],.016)
  crack([[11.02,-16.82],[11.07,-15.99],[10.76,-15.66],[10.84,-14.95]],.012)
  crack([[-14.5,-14.7],[-14.68,-13.21],[-14.38,-12.58],[-14.54,-11.72],[-14.33,-10.8],[-14.34,-9.57],[-14.70,-8.47],[-14.38,-7.86],[-14.7,-6.25],[-14.57,-4.74]],.022)
  crack([[-14.38,-12.58],[-14.01,-12.48],[-13.75,-12],[-12.66,-11.83],[-12.35,-11.25]],.011)
  crack([[-14.7,-8.47],[-15.23,-8.04],[-15.88,-8.23],[-16.34,-7.95],[-16.7,-8.45],[-17.43,-8.62]],.021)
  crack([[-15.23,-8.04],[-15.03,-7.19],[-15.49,-6.58],[-15.21,-5.70],[-15.51,-4.95]],.012)
  crack([[-16.34,-7.95],[-16.03,-7.23],[-16.31,-6.73]],.014)
  crack([[-15.88,-8.23],[-15.64,-9.26],[-15.78,-10.44],[-16.13,-10.9]],.012)
  crack([[-11.72,-14.32],[-12.42,-13.41],[-12.22,-12.63],[-12.66,-11.83]],.017)
}

export function drawKuGateForecourt(batch: GeometryBatch,geo: Geography,pave: Pave) {
  const world = ([u,v]: Point) => campusWorld(u,v)
  const paint = (outline: Point[],lift: number,pigment: Color,kind: number) =>
    pave(outline.map(world),lift,pigment,kind)
  for (const outline of carriageway) paint(outline,.178,road,kuGateAsphalt)
  for (const outline of approach) paint(outline,approachLift,road,kuGateAsphalt)
  approachPaint(paint)
  // The T-GIS crossing point is on the lighter, uncolored upper road surface.
  const entry = (u:number,v:number):Point => [-23.45+u-.43*v,3.72+.19*u+v]
  for (let stripe=0;stripe<8;stripe++) {
    const u = .39+stripe*.87
    paint([entry(u,-1.08),entry(u+.43,-1.08),entry(u+.43,1.08),entry(u,1.08)],.237,white,kuGatePaint)
  }
  paint([entry(.26,-2.5),entry(7.72,-2.5),entry(7.72,-2.23),entry(.26,-2.23)],.224,white,kuGatePaint)

  pave(forecourt.map(world),pavingHeight,aggregate,kuForecourtAggregate)

  for (const [index,[a,b]] of curb.slice(0,-1).entries()) {
    const [c,d] = curb[index+1]
    const length = Math.hypot(c-a,d-b)
    const du = (c-a)/length, dv = (d-b)/length
    const point = (along:number,inset:number):Point => [a+du*along-dv*inset,b+dv*along+du*inset]
    const vertex = (p:Point,h:number):Vertex => {
      const [x,z] = world(p)
      return [x,geo.meshHeight(x,z)+h,z]
    }
    const crossingEnd = index===0 || index===curb.length-2
    const roadHeight = crossingEnd ? .237 : .168
    const normal = campusWorld(dv,-du)
    const origin = campusWorld(0,0)
    const count = Math.ceil(length/.87)
    for (let stone=0;stone<count;stone++) {
      const start = stone*length/count, end = (stone+1)*length/count
      const shortEnd = end-.013
      const left = point(start,0), right = point(shortEnd,0)
      const top = pavingHeight+.021
      paint([left,right,point(shortEnd,.17),point(start,.17)],top,curbStone,6)
      paint([right,point(end,0),point(end,.17),point(shortEnd,.17)],top-.008,curbJoint,6)
      batch.quad(vertex(left,roadHeight),vertex(right,roadHeight),vertex(right,top),vertex(left,top),
        curbStone,[normal[0]-origin[0],0,normal[1]-origin[1]],6)
    }
    // The city marking data supplies the line along the east return.
    if (!crossingEnd && a<3.82) {
      paint([point(0,-.045),point(length,-.045),point(length,-.175),point(0,-.175)],.213,yellow,5)
    }
  }

  // Warning studs at the two crossing landings and directional ribs into the plaza.
  for (const side of [-1,1]) {
    const patch = (from:number,to:number,v:number,depth:number,h:number,color:Color) =>
      paint([[from*side,v],[to*side,v],[to*side,v+depth],[from*side,v+depth]],h,color,6)
    const edge = 10.88
    for (let column=0;column<17;column++) {
      const v = -8.56+column*.30
      patch(edge-.30,edge,v,.289,.315,tactile)
      for (const du of [.065,.15,.235]) {
        for (const dv of [.06,.146,.232]) patch(edge-du-.017,edge-du+.017,v+dv-.017,.034,.324,tactileRaised)
      }
    }
    for (let tile=0;tile<5;tile++) {
      const u = edge-.30-tile*.30
      patch(u-.289,u,-6.43,.289,.315,tactile)
      for (const v of [-6.379,-6.29,-6.201]) patch(u-.265,u-.024,v,.034,.324,tactileRaised)
    }
  }
}

// From the gate-facing tip around the outer shoulder and back to the turn lane.
// These are two different return radii, not a mirrored pair.
export const gateIslands: readonly Point[][]=[
  [[-16.91,-15.5],[-17.14,-15.62],[-22.53,-21.46],[-22.59,-21.69],[-22.45,-21.83],
   [-22.22,-21.9],[-12.82,-21.57],[-12.55,-21.46],[-12.50,-21.21],[-12.61,-21.02],
   [-15.33,-18.09],[-16.15,-16.89],[-16.59,-15.7],[-16.72,-15.54]],
  [[16.12,-15.11],[16.41,-15.21],[23.31,-21.67],[23.38,-21.93],[23.27,-22.18],
   [23.06,-22.29],[10.86,-22.68],[10.53,-22.57],[10.39,-22.29],[10.51,-21.96],
   [15.81,-15.24]],
]

// Intersection of four panorama bearings to the centre of the red disc.
export const gateNoEntryPoint=[-4.16,-14.79] as const
export const gateWarningPoint=[6.26,-16.17] as const
export const gatePairedLamps=[[-10.65,-8.90],[10.80,-9.13]] as const

export function gatePostBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  if(x> -128 && x< -62 && z>89 && z<156 && groveBlocks(...campusLocal(x,z),y-ground(x,z),radius))return true
  if (innerGateBlocks(x,z,y,radius,ground))return true
  if (x< -130-radius || x> -105+radius || z<160-radius || z>182+radius) return false
  const [u,v]=campusLocal(x,z)
  if(Math.hypot(u-gateNoEntryPoint[0],v-gateNoEntryPoint[1])<radius+.027) return y<ground(x,z)+2.534
  if(Math.hypot(u-gateWarningPoint[0],v-gateWarningPoint[1])<radius+.036) return y<ground(x,z)+1.896
  return gatePairedLamps.some(([a,b])=>Math.hypot(u-a,v-b)<radius+.19) && y<ground(x,z)+5.2
}

export function gateIslandBlocks(x:number,z:number,radius:number) {
  if(x< -130-radius || x> -89+radius || z<154-radius || z>198+radius) return false
  const [u,v]=campusLocal(x,z)
  if(v< -22.7-radius || v> -15+radius || Math.abs(u)<10.3-radius) return false
  const ring=gateIslands[u<0 ? 0 : 1]
  if(inside(ring,u,v)) return true
  return ring.some(([a,b],i)=>{
    const [c,d]=ring[(i+1)%ring.length], du=c-a,dv=d-b
    const t=Math.min(1,Math.max(0,((u-a)*du+(v-b)*dv)/(du*du+dv*dv)))
    return Math.hypot(u-a-t*du,v-b-t*dv)<radius
  })
}
