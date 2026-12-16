type Point = [x: number,z: number]
type Height = (x: number,z: number) => number

export const studentUnionEntrance: Point = [-293.4,301.1]
const along = [-19.7,23.1] as const
const span = Math.hypot(...along)
const ax = along[0]/span
const az = along[1]/span
const nx = -az
const nz = ax
const half = 16
const depth = 6.6
const stairTop = 5.9
const stairBottom = 3.7
const treads = 4
const rampEdge = 5.7

export function studentUnionOutside(u: number,v: number): Point {
  return [studentUnionEntrance[0]+ax*u+nx*v,studentUnionEntrance[1]+az*u+nz*v]
}

const at=studentUnionOutside

function local(x: number,z: number): Point {
  const dx=x-studentUnionEntrance[0], dz=z-studentUnionEntrance[1]
  return [ax*dx+az*dz,nx*dx+nz*dz]
}

export const studentUnionForecourtView = [...at(.22,24.2),Math.atan2(-nx,-nz)] as const

const outline = [at(-half,0),at(-half,depth),at(half,depth),at(half,0)]
const xs = outline.map(([x]) => x)
const zs = outline.map(([,z]) => z)
const bounds: [number,number,number,number] = [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]

export const studentUnionForecourtOpening = {
  bounds,
  planes: outline.map(([x,z],i): [number,number,number] => {
    const [nextX,nextZ]=outline[(i+1)%outline.length]
    const px=nextZ-z, pz=x-nextX
    return [px,pz,px*x+pz*z]
  }),
}

export const studentUnionRampRails = [
  ...[-rampEdge,rampEdge].map(u=>({u,from:.8,to:3.12})),
  ...[-3.26,3.26].map(u=>({u,from:3.56,to:6.04})),
]

export const studentUnionLamps=[-4.12,4.12].map(u=>({u,v:10.04}))
export const studentUnionBoards=[-2.76,-2.12,1.73,2.37,3.01].map((u,index)=>({u,v:3.12,index}))
export const studentUnionSaplings=[-4.53,4.53].map(u=>({u,v:5.05}))
export const studentUnionPiers=[-14.38,-11.26,-8.14,-5.02,-1.68,1.68,5.02,8.38,11.74,15.10]

// Seat walls and planted pockets at the road edge of the two lower terraces.
export const studentUnionPlanters = [
  {left:-14.6,right:-8.55,near:4.45,far:6.12},
  {left:8.55,right:14.6,near:4.45,far:6.12},
] as const

export const studentUnionTrees = [
  ...studentUnionPlanters.flatMap(({left,right,near,far}) =>
    [.22,.75].map((t,i)=>({point:at(left+(right-left)*t,(near+far)/2),height:4.8+i*.6}))),
  ...studentUnionSaplings.map(({u,v})=>({point:at(u,v),height:5.62})),
]

export function studentUnionForecourtBlocks(x: number,z: number,radius=0) {
  if (x<bounds[0]-radius-4 || z<bounds[1]-radius-4 || x>bounds[2]+radius || z>bounds[3]+radius) return false
  const [u,v]=local(x,z)
  if(v>depth+radius) return studentUnionLamps.some(p=>Math.hypot(u-p.u,v-p.v)<radius+.15)
  if(v>=-radius && v<.56+radius && studentUnionPiers.some(pier=>Math.abs(u-pier)<.17+radius)) return true
  if(studentUnionBoards.some(board=>Math.abs(u-board.u)<.306+radius && Math.abs(v-board.v)<.22+radius)) return true
  if(studentUnionSaplings.some(tree=>Math.abs(u-tree.u)<.89+radius && Math.abs(v-tree.v)<.94+radius)) return true
  return studentUnionRampRails.some(rail=>Math.abs(u-rail.u)<radius+.075 &&
    v>rail.from-radius && v<rail.to+radius) ||
    studentUnionPlanters.some(({left,right,near,far})=>
      u>left-radius && u<right+radius && v>near-.4-radius && v<far+radius)
}

const clamp = (n: number) => Math.max(0,Math.min(1,n))

function forecourtLevel(u: number,v: number,terrain: Height,threshold: number,treadAt=v) {
  const ground=terrain(...at(u,v))
  const crest=Math.max(threshold,terrain(...at(u,stairTop)))
  const riser=(crest-threshold)/treads
  const step=clamp((treadAt-stairBottom)/(stairTop-stairBottom))*treads
  const stair=threshold+Math.floor(step+1e-7)*riser
  const shoulder=clamp((Math.abs(u)-rampEdge)/(half-rampEdge))
  const approach=clamp((v-stairTop)/(depth-stairTop))
  const access=clamp((Math.abs(u)-rampEdge+.5)/1.0)
  const ramp=threshold+(crest-threshold)*clamp(v/stairTop)
  const lowered=stair+(ramp-stair)*access
  const surround=shoulder+(1-shoulder)*approach
  return lowered+(ground-lowered)*surround
}

export function studentUnionForecourtHeight(x: number,z: number,terrain: Height,rawHeight: Height) {
  if (x<bounds[0] || z<bounds[1] || x>bounds[2] || z>bounds[3]) return undefined
  const [u,v]=local(x,z)
  if (Math.abs(u)>half || v<0 || v>depth) return undefined
  return forecourtLevel(u,v,terrain,studentUnionThreshold(rawHeight))
}

function studentUnionThreshold(rawHeight: Height) {
  // Match the generic building mesh's midpoint datum and the door sill.
  return rawHeight(-285.35,311.4)-.21
}

export function studentUnionForecourtGeometry(terrain: Height,rawHeight: Height) {
  const threshold=studentUnionThreshold(rawHeight)
  return {
    at,
    height: (u: number,v: number,treadAt=v)=>forecourtLevel(u,v,terrain,threshold,treadAt),
    across: Array.from({length:half*4+1},(_,i)=>-half+i*.5),
    stations: [
      0,.45,.9,1.35,1.8,2.25,2.7,3.2,stairBottom,
      ...Array.from({length:treads},(_,i)=>stairBottom+(stairTop-stairBottom)*(i+1)/treads),
      6.25,depth,
    ],
    stairBottom,stairTop,
  }
}
