import { cjRoadNorthEdgeAtX } from './ku-cj-utilities-layout'

type GroundHeight=(x:number,z:number)=>number

// Street edge, lower cap height, hillside face toe and crest, and the near edge of the bank.
export const bugaksanWallSections=[
  {x:-218.2,edge:-214.26,cap:1.31,toe:-212.95,crest:-211.05,rise:5.36},
  {x:-214.1,edge:-210.76,cap:1.58,toe:-209.44,crest:-207.48,rise:5.86},
  {x:-209.7,edge:-208.21,cap:1.64,toe:-206.78,crest:-205.12,rise:6.07},
  {x:-205.5,edge:-206.42,cap:1.67,toe:-204.88,crest:-203.46,rise:6.21},
  {x:-200.3,edge:-205.78,cap:1.66,toe:-204.29,crest:-202.77,rise:6.18},
  {x:-198.8,edge:-205.67,cap:1.65,toe:-204.33,crest:-202.67,rise:6.08},
  {x:-193.2,edge:-205.56,cap:1.59,toe:-203.86,crest:-202.52,rise:6.03},
  {x:-187.2,edge:-205.29,cap:1.60,toe:-203.79,crest:-202.65,rise:5.92},
  {x:-180.5,edge:-207.03,cap:1.59,toe:-206.19,crest:-204.71,rise:5.72},
  {x:-175.1,edge:-209.02,cap:1.33,toe:-207.99,crest:-206.72,rise:5.28},
] as const

export const bugaksanWallEastEnd=bugaksanWallSections[bugaksanWallSections.length-1].x
export const bugaksanWallMaterialBreak=-198.8
export const bugaksanWallHydrant=[-207.62,-207.87] as const
export const bugaksanWallPole=[-212.32,-210.34] as const
export const bugaksanWallNotices=[
  {x:-202.79,width:.42,height:.31},
  {x:-203.23,width:.29,height:.18},
  {x:-203.7,width:.45,height:.34},
] as const

export const bugaksanWallTerrainBounds=[-225,-232,-166,-198] as const

function smooth(t:number) {
  t=Math.max(0,Math.min(1,t))
  return t*t*(3-2*t)
}

export function bugaksanWallTerrain(x:number,z:number,ground:GroundHeight) {
  const [left,north,right,south]=bugaksanWallTerrainBounds
  if(x<=left || x>=right || z<=north || z>=south) return
  const end=bugaksanWallSections.findIndex(section=>section.x>x)
  const b=end<0?bugaksanWallSections[bugaksanWallSections.length-1]:bugaksanWallSections[Math.max(1,end)]
  const a=end<0?bugaksanWallSections[bugaksanWallSections.length-2]:bugaksanWallSections[Math.max(0,end-1)]
  const t=Math.max(0,Math.min(1,(x-a.x)/(b.x-a.x)))
  const edge=a.edge+(b.edge-a.edge)*t
  const offset=z-edge
  const blend=smooth((x-left)/7)*smooth((right-x)/9)*
    smooth((offset+11)/3)*(1-smooth((offset-.12)/3.5))
  if(blend<=0) return
  const altitude=ground(x,z)
  const road=30.09+.016*(x+218)+.014*offset
  return altitude+(road-altitude)*blend
}

export function bugaksanWallCrestHeight(x:number,edge:number,rise:number,ground:GroundHeight) {
  const fromLowerStreet=ground(x,edge)+rise+.54
  if(x<bugaksanWallMaterialBreak) return fromLowerStreet
  return Math.min(fromLowerStreet,ground(x,cjRoadNorthEdgeAtX(x))-.91)
}

export function bugaksanWallBlocks(x:number,z:number,y:number,radius:number,ground:GroundHeight) {
  if(x<bugaksanWallSections[0].x-radius || x>bugaksanWallSections[bugaksanWallSections.length-1].x+radius || z<-215.5-radius || z>-199.8+radius) return false
  if([bugaksanWallHydrant,bugaksanWallPole].some(([px,pz],i)=>
    Math.hypot(x-px,z-pz)<radius+.15 && y<ground(px,pz)+(i===0?.78:9.9))) return true
  for(let i=1;i<bugaksanWallSections.length;i++) {
    const a=bugaksanWallSections[i-1],b=bugaksanWallSections[i]
    if(x<a.x-radius || x>b.x+radius) continue
    const t=Math.max(0,Math.min(1,(x-a.x)/(b.x-a.x)))
    const edge=a.edge+(b.edge-a.edge)*t
    const crest=a.crest+(b.crest-a.crest)*t
    const cap=ground(x,edge)+(a.cap+(b.cap-a.cap)*t)
    const rail=bugaksanWallCrestHeight(x,edge,a.rise+(b.rise-a.rise)*t,ground)+1.08
    if(z>edge-radius-.048 && z<edge+radius+.20 && y<cap) return true
    if(a.x>=bugaksanWallMaterialBreak && z>crest-radius-.08 && z<crest+radius+.08 && y<rail) return true
  }
  return false
}

const view=(x:number,z:number,px:number,pz:number)=>[x,z,Math.atan2(px-x,pz-z)] as const
export const bugaksanWallBendView=view(-206.3,-213.4,-199.1,-205.7)
export const bugaksanWallFaceView=view(-196.7,-210.5,-199.5,-204.6)
