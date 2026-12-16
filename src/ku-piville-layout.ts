export const piVilleName = '고려대학교 파이빌99'

const originX = -455.3
const originZ = 345.2
const angle = Math.atan2(10.4,20.7)
export const piVilleAxis = Math.cos(angle)
export const piVilleCross = Math.sin(angle)

export function piVillePoint(u:number,d:number): [number,number] {
  return [originX+piVilleAxis*u-piVilleCross*d,originZ-piVilleCross*u-piVilleAxis*d]
}

export function piVilleView(u:number,d:number,towardU:number,towardD:number): [number,number,number] {
  const [x,z]=piVillePoint(u,d)
  const [tx,tz]=piVillePoint(towardU,towardD)
  return [x,z,Math.atan2(tx-x,tz-z)]
}

type Paint = 'red' | 'orange' | 'silver' | 'burgundy'
type End = 'doors' | 'glazed' | 'steel'
type Container = {
  u:number
  d:number
  level:number
  length:6.058|12.192
  direction:'along'|'across'
  paint:Paint
  end:End
  glazedSide:boolean
}

export const containerWidth=2.438
export const storey=2.896
const short=6.058
const long=12.192

function along(u:number,d:number,level:number,paint:Paint,end:End,glazedSide=false):Container {
  return {u,d,level,length:long,direction:'along',paint,end,glazedSide}
}
function across(u:number,d:number,level:number,paint:Paint,end:End,glazedSide=false):Container {
  return {u,d,level,length:short,direction:'across',paint,end,glazedSide}
}

// Architectural plans orient the auditorium lengthwise and the studios across the site.
export const piVilleContainers:readonly Container[]=[
  along(6.6,0,0,'burgundy','steel'),
  along(6.6,2.438,0,'burgundy','glazed',true),
  along(6.6,4.876,0,'red','glazed'),
  along(6.6,7.314,0,'burgundy','glazed',true),
  across(19.55,2.46,0,'red','glazed',true),
  along(0,0,1,'silver','glazed',true),
  along(0,2.438,1,'silver','glazed'),
  along(0,4.876,1,'silver','glazed'),
  along(0,7.314,1,'silver','glazed',true),
  along(0,0,2,'orange','doors'),
  along(0,2.438,2,'orange','doors'),
  along(0,4.876,2,'orange','doors'),
  along(0,7.314,2,'orange','glazed',true),
  along(6.6,0,3,'silver','steel'),
  along(6.6,2.438,3,'silver','glazed'),
  along(6.6,4.876,3,'silver','glazed'),
  along(6.6,7.314,3,'silver','steel',true),

  across(23.75,9.80,1,'red','steel',true),
  across(28.63,12.06,1,'silver','glazed',true),
  across(33.50,12.06,1,'red','doors',true),
  across(23.75,2.38,1,'red','doors',true),
  across(26.19,.96,1,'silver','glazed'),
  across(28.63,2.96,1,'burgundy','glazed',true),
  across(33.50,2.96,1,'red','doors'),
  across(23.75,12.50,2,'red','glazed',true),
  across(28.63,12.50,2,'orange','glazed',true),
  across(33.50,12.50,2,'red','glazed',true),
  across(23.75,-.19,2,'silver','glazed',true),
  across(28.63,-.19,2,'silver','glazed',true),
  across(33.50,-.19,2,'burgundy','glazed',true),
  across(26.19,11.75,3,'burgundy','doors',true),
  across(31.07,11.75,3,'orange','glazed',true),
  across(26.19,-2.95,3,'burgundy','steel',true),
  across(31.07,-2.95,3,'red','glazed',true),
  across(28.63,5.75,4,'silver','glazed'),
]

export function piVilleModuleBounds(module:Container): [number,number,number,number] {
  return [module.u,module.d,
    module.u+(module.direction==='along'?module.length:containerWidth),
    module.d+(module.direction==='across'?module.length:containerWidth)]
}

export const piVilleDecks = [
  [0,0,6.6,9.75,4],
  [12.19,0,23.75,9.75,1],
  [18.79,3.26,26.19,5.48,3],
  [23.75,5.88,33,11.84,2],
  [33,5.88,35.94,9.20,2],
  [26.19,3.26,33,11.84,3],
] as const

export const piVilleUpperStairs = {
  west:33,east:36.46,landingEnd:38,
  south:9.20,middle:10.52,north:11.84,treads:9,
} as const

// Each floor has two opposing flights and an open landing at the east end.
export const piVilleFlights = [1,2].flatMap(level=>{
  const {west,east,south,middle,north,treads}=piVilleUpperStairs
  return [
    {start:west,end:east,near:south,far:middle,bottom:level*storey,treads},
    {start:east,end:west,near:middle,far:north,bottom:(level+.5)*storey,treads},
  ]
})

export const piVilleLandings = [1,2].map(level=>{
  const {east,landingEnd,south,north}=piVilleUpperStairs
  return [east,south,landingEnd,north,level+.5] as const
})

type Rail = readonly [u:number,d:number,endU:number,endD:number,bottom:number,top?:number]
const {west,east,landingEnd,south,middle,north}=piVilleUpperStairs

export const piVilleUpperRails: readonly Rail[] = [
  [18.79,3.26,33,3.26,3*storey],
  [18.79,5.48,26.19,5.48,3*storey],
  [26.19,5.48,26.19,11.84,3*storey],
  [26.19,11.84,33,11.84,3*storey],
  [33,3.26,33,10.52,3*storey],
  [23.75,5.88,35.94,5.88,2*storey],
  [23.75,5.88,23.75,11.84,2*storey],
  [23.75,11.84,33,11.84,2*storey],
  [35.94,5.88,35.94,south,2*storey],
  [35.94,south,east,south,2*storey],
  ...[1,2].flatMap(level=>[
    [west,south,east,south,level*storey,(level+.5)*storey],
    [west,middle,east,middle,level*storey,(level+.5)*storey],
    [east,north,west,north,(level+.5)*storey,(level+1)*storey],
    [east,middle,west,middle,(level+.5)*storey,(level+1)*storey],
    [east,south,landingEnd,south,(level+.5)*storey],
    [landingEnd,south,landingEnd,north,(level+.5)*storey],
    [landingEnd,north,east,north,(level+.5)*storey],
  ] as const),
]

export const piVilleCourt = {left:24.1,right:36.35,near:-2.68,far:17.58} as const
export const piVilleStairs = {left:18.85,right:24.1,near:-2.68,far:-.32,treads:17} as const

const groundPad = [1.45,-4.25,23.25,0] as const
export const piVilleForecourt=groundPad
export const piVilleBase=(ground:(x:number,z:number)=>number) => ground(...piVillePoint(11,-.65))+.045

export function piVilleLocal(x:number,z:number): [number,number] {
  return [(x-originX)*piVilleAxis-(z-originZ)*piVilleCross,-(x-originX)*piVilleCross-(z-originZ)*piVilleAxis]
}

const solidDecks = [...piVilleDecks,...piVilleLandings]
const upperSurfaces = solidDecks.filter(([, , , ,level])=>level>=1.5 && level<=3)

function piVilleUpperHeight(u:number,d:number,previous:number) {
  let height: number|undefined
  const accept=(surface:number)=>{
    if (Math.abs(surface-previous)<.38) height = Math.max(height ?? -Infinity,surface)
  }
  for(const [left,near,right,far,level] of upperSurfaces) {
    if(u>=left && u<=right && d>=near && d<=far) accept(level*storey)
  }
  for(const {start,end,near,far,bottom,treads} of piVilleFlights) {
    const t=(u-start)/(end-start)
    if(t<0 || t>=1 || d<near || d>far) continue
    accept(bottom+(Math.floor(t*treads)+1)*storey/(2*treads))
  }
  return height
}

export function piVilleCourtHeight(x:number,z:number,previous:number,ground:(x:number,z:number)=>number) {
  if (x<-468||x>-417||z<305||z>351) return
  const [u,d]=piVilleLocal(x,z)
  const base=piVilleBase(ground),court=piVilleCourt,stairs=piVilleStairs
  const upper=piVilleUpperHeight(u,d,previous-base)
  if(upper!==undefined) return base+upper
  if(u>=stairs.left && u<court.left && d>=stairs.near && d<=stairs.far) {
    const step=Math.floor((u-stairs.left)/(stairs.right-stairs.left)*stairs.treads)+1
    return base+step*storey/stairs.treads
  }
  if (u>=court.left && u<=court.right && d>=court.near && d<=court.far && Math.abs(previous-base-storey)<.38) {
    return base+storey
  }
}

export function piVilleBlocks(x:number,z:number,y:number,radius:number,headroom:number,ground:(x:number,z:number)=>number) {
  if (x<-468-radius||x>-417+radius||z<305-radius||z>351+radius) return false
  const base=piVilleBase(ground)
  const [u,d]=piVilleLocal(x,z)
  const overlaps=(a:number,b:number,c:number,e:number)=>
    u+radius>a && u-radius<c && d+radius>b && d-radius<e
  const {left,right,near,far}=piVilleCourt
  if(y<base+storey-.22 && overlaps(left,near,right,far) &&
    !(d-radius>=piVilleStairs.near && d+radius<=piVilleStairs.far && u<left)) return true
  if(y<base+storey+1.04 && (
    overlaps(left,near-.06,right,near+.06) || overlaps(left,far-.06,right,far+.06) ||
    overlaps(right-.06,near,right+.06,far) || overlaps(left-.06,piVilleStairs.far,left+.06,far))) return true
  if(piVilleUpperRails.some(([a,b,c,e,bottom,top=bottom])=>{
    if(!overlaps(Math.min(a,c)-.044,Math.min(b,e)-.044,Math.max(a,c)+.044,Math.max(b,e)+.044)) return false
    const along=a===c ? (d-b)/(e-b) : (u-a)/(c-a)
    const yAt=base+bottom+(top-bottom)*Math.min(1,Math.max(0,along))
    return y+headroom>yAt && y+.08<yAt+1.10
  })) return true
  return piVilleContainers.some(module=>{
    const bottom=base+module.level*storey
    return y+headroom>bottom && y+.08<bottom+storey && overlaps(...piVilleModuleBounds(module))
  }) || solidDecks.some(([a,b,c,e,level])=>{
    const top=base+level*storey
    return y+headroom>top-.17 && y+.08<top && overlaps(a,b,c,e)
  }) || piVilleFlights.some(({start,end,near,far,bottom,treads})=>{
    if(!overlaps(Math.min(start,end),near,Math.max(start,end),far)) return false
    const t=Math.min(.999,Math.max(0,(u-start)/(end-start)))
    const top=base+bottom+(Math.floor(t*treads)+1)*storey/(2*treads)
    return y+headroom>top-.13 && y+.18<top
  }) || (y<base+storey && [6.6,12.7,18.7].some(u=>overlaps(u-.09,-.12,u+.09,.12)))
}
