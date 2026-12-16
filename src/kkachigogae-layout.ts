import type { Road, RoadSegment } from './geo'

export const kkachiBridgeName='관악까치자연길'
export const kkachiBridgeWidth=15
export const kkachiPathWidth=2
export const kkachiBridgeSoffit=1.52

export function kkachiStairPath(road:Road) {
  const [kind,,,,,,points]=road
  return kind===6 && ((points[0]===669.2 && points[1]===161.6) ||
    (points[0]===682.4 && points[1]===189.8))
}

// Road edges along the cut, traced from Seoul's road markings and compared
// with the kerbs and retaining walls in the July 2026 panoramas. The north
// service road and stair landings sit behind the cut, outside the main lanes.
export const kkachiSections = [
  [310,138.45,167.23,.38,.23,59.83],
  [345,153.89,183.64,1.0,.61,60],
  [390,169.81,192.32,1.48,1.03,63.99],
  [450,181.84,205.50,2.12,1.42,65],
  [480,185.40,209.23,2.31,2.06,65],
  [520,187.56,211.02,2.79,2.41,65],
  [550,186.42,210.23,3.02,2.56,65],
  [581,184.04,207.49,3.25,2.70,65],
  [620,178.30,202.28,3.63,2.90,64.13],
  [647,170.88,196.74,3.5,3.10,60],
  [680,161.44,187.00,3.02,2.82,57.16],
  [713,152.48,176.85,2.01,1.71,55],
  [738,147.17,169.83,1.02,1.06,54.72],
  [770,134.76,163.31,0,.22,50.83],
] as const

// North curb from the Inheon intersection to the surveyed road cut.
export const kkachiWestRetainingWall=[
  [234,101.7,.20],[248,109.1,.83],[265,117.3,1.58],
  [283,125.9,1.85],[299,133.2,1.13],
  [kkachiSections[0][0],kkachiSections[0][1],kkachiSections[0][3]],
] as const

function westernWallAt(x:number) {
  if(x<kkachiWestRetainingWall[0][0] || x>kkachiWestRetainingWall.at(-1)![0])return
  for(let i=1;i<kkachiWestRetainingWall.length;i++){
    const [ax,az,ah]=kkachiWestRetainingWall[i-1],[bx,bz,bh]=kkachiWestRetainingWall[i]
    if(x>bx)continue
    const t=(x-ax)/(bx-ax)
    return {edge:az+(bz-az)*t,rise:ah+(bh-ah)*t}
  }
}

export function kkachiWestShrubWall(x:number,z:number,species:string) {
  if(species!=='라일락' && species!=='무궁화')return
  const wall=westernWallAt(x)
  if(wall && z<wall.edge-.08 && z>wall.edge-4.2)return wall
}

// The one-way frontage climbs above the south side of the cut.
export const kkachiServiceGuard = { across:-2.56, base:.27, height:1.01 }
export const kkachiServiceBank = { start:623, end:678, across:2.57, base:.08 }

export function kkachiServiceBankHeight(x:number) {
  return .82+1.46*Math.sin(Math.PI*(x-kkachiServiceBank.start)/(kkachiServiceBank.end-kkachiServiceBank.start))
}

export const kkachiServiceStart=442
export const kkachiServiceEnd=748

function kkachiServiceAxis(road:Road,x:number) {
  const points=road[6]
  for(let i=2;i<points.length;i+=2) {
    const ax=points[i-2],az=points[i-1],bx=points[i],bz=points[i+1]
    if(x>=ax && x<=bx) return az+(bz-az)*(x-ax)/(bx-ax)
  }
}

// The 14 m grid blends the bank across the narrow lane. Preserve the center elevations.
export function kkachiServiceTerrace(road:Road,x:number,z:number,survey:(x:number,z:number)=>number) {
  const source=survey(x,z)
  if(x<=kkachiServiceStart || x>=kkachiServiceEnd || z<166 || z>225) return source
  const center=kkachiServiceAxis(road,x)
  if(center===undefined) return source
  const delta=z-center
  const half=delta<0?2.85:2.76
  const strength=(1-easeUnit((Math.abs(delta)-half)/1.28))*
    easeUnit(Math.min(x-kkachiServiceStart,kkachiServiceEnd-x)/9)
  return strength===0 ? source : source+(survey(x,center)+delta*.015-source)*strength
}

export function kkachiSouthWallRise(x:number,z:number,rise:number,road:Road|undefined,terrain:(x:number,z:number)=>number) {
  if(!road || x<=kkachiServiceStart || x>=kkachiServiceEnd) return rise
  const center=kkachiServiceAxis(road,x)
  if(center===undefined || center-z<3.55) return rise
  const cap=Math.max(.28,terrain(x,center)-terrain(x,z)-.48)
  const strength=easeUnit(Math.min(x-kkachiServiceStart,kkachiServiceEnd-x)/12)
  return rise+(Math.min(rise,cap)-rise)*strength
}

export function kkachiSouthService(road:Road) {
  return road[0]===4 && road[4]===1 && road[6][0]===330.7 && road[6][1]===173.2
}

export function kkachiSouthPath(road:Road) {
  return road[0]===7 && road[6][0]===-939.9 && road[6][1]===-428.8
}

export function kkachiServiceSpan(segment:RoadSegment) {
  if(segment.dx<=0 || !(kkachiSouthService(segment.road) || kkachiSouthPath(segment.road))) return
  const from=Math.max(0,(kkachiServiceStart-segment.ax)/segment.dx)
  const to=Math.min(1,(kkachiServiceEnd-segment.ax)/segment.dx)
  if (from<to) return { from,to }
}

export function kkachiServiceCleared(segment:RoadSegment,x:number,z:number) {
  if(!kkachiSouthService(segment.road)) return false
  const span=kkachiServiceSpan(segment)
  if(!span) return false
  const {ax,az,dx,dz,length}=segment
  const along=((x-ax)*dx+(z-az)*dz)/length
  const across=((z-az)*dx-(x-ax)*dz)/length
  return along>=span.from*length-.30 && along<=span.to*length+.30 && across>-2.86 && across<2.92
}

export function kkachiServiceBarrierBlocks(segment:RoadSegment,x:number,z:number,y:number,
  radius:number,headroom:number,height:(x:number,z:number)=>number) {
  if(!kkachiSouthService(segment.road)) return false
  const span=kkachiServiceSpan(segment)
  if(!span) return false
  const { ax,az,dx,dz,length }=segment
  const along=((x-ax)*dx+(z-az)*dz)/length
  const blocks=(across:number,base:number,from:number,to:number,rise:(x:number)=>number)=>{
    if(from>=to) return false
    const t=Math.max(from,Math.min(to,along/length))
    const px=ax+dx*t-dz/length*across,pz=az+dz*t+dx/length*across
    if(Math.hypot(x-px,z-pz)>radius+.076) return false
    const foot=height(px,pz)+base
    return y+headroom>foot && y<foot+rise(ax+dx*t)
  }
  const { across,base,height:rise }=kkachiServiceGuard
  const bank=kkachiServiceBank
  return blocks(across,base,span.from,span.to,()=>rise) ||
    blocks(bank.across,bank.base,Math.max(span.from,(bank.start-ax)/dx),
      Math.min(span.to,(bank.end-ax)/dx),kkachiServiceBankHeight)
}

export function kkachiArterial(road:Road) {
  return road[0]===1 && road[3]===0 && road[5]==='남부순환로'
}

// Reconstruct the observed woodland bands on the banks beside the
// overpass. The imagery shows the canopy extent rather than individual trunks.
export function kkachiWoodland() {
  const trees:{x:number;z:number;height:number}[]=[]
  for(let i=8;i<kkachiSections.length-1;i++){
    const [ax,northA,southA]=kkachiSections[i-1]
    const [bx,northB,southB]=kkachiSections[i]
    const count=Math.ceil((bx-ax)/7.5)
    for(let step=0;step<count;step++){
      for(const side of [-1,1]){
        for(const row of [0,1,2]){
          const seed=i*79+step*31+row*47+side*3
          const t=(step+.5+Math.sin(seed*3.31)*.27)/count
          const edge=side<0 ? northA+(northB-northA)*t : southA+(southB-southA)*t
          const setback=3.5+row*6.8+Math.sin(seed*91.3)*1.5
          const height=5.6+2.18*Math.cos(seed*4.90)
          trees.push({x:ax+(bx-ax)*t,z:edge+setback*side,height})
        }
      }
    }
  }
  return trees
}

export function kkachiRoadbed(x:number,z:number,margin=0) {
  if (x<kkachiSections[0][0] || x>kkachiSections.at(-1)![0]) return false
  for(let i=1;i<kkachiSections.length;i++){
    const [bx,northB,southB]=kkachiSections[i]
    if(x>bx) continue
    const [ax,northA,southA]=kkachiSections[i-1]
    const t=(x-ax)/(bx-ax)
    return z>northA+(northB-northA)*t-margin && z<southA+(southB-southA)*t+margin
  }
  return false
}

function easeUnit(value:number) {
  const t=Math.max(0,Math.min(1,value))
  return t*t*(3-2*t)
}

// Road-center TIN samples, including the slopes outside the retaining walls.
// The central 65 m contour does not resolve smaller variations along the crest.
export const kkachiProfile:readonly (readonly [x:number,z:number,height:number])[]=[
  [162,83.47,53.47],[205,104.55,55],[240,121.73,56.74],[255,129.08,58.33],[280,141.33,59.01],
  [310,156.03,59.65],[332,166.42,59.65],[360,176.8,62.27],
  ...kkachiSections.slice(2,10).map(([x,north,south,,,height])=>[x,(north+south)*.5,height] as const),
  [671,179.95,57.67],[700,171.45,56.23],[713,167.6,55.0],[738,160.3,54.72],
  [770,150.8,50.83],[800,141.05,48.45],[845,126.8,45.0],[890,113.85,41.42],
  [930,103.6,38.72],[995,88,34.2],[1065,73.7,29.11],[1120,64.77,25.6],
  [1180,58.11,23.03],[1220,54.6,21.12],
]
const profileTangents=kkachiProfile.map(([x,,height],i)=>{
  if(!i || i===kkachiProfile.length-1) return 0
  const [a,,low]=kkachiProfile[i-1], [b,,high]=kkachiProfile[i+1]
  const left=(height-low)/(x-a), right=(high-height)/(b-x)
  return left*right<=0 ? 0 : 2*left*right/(left+right)
})

export function kkachiGround(x:number,z:number,surveyHeight:number) {
  const first=kkachiProfile[0][0],last=kkachiProfile.at(-1)![0]
  if(x<=first || x>=last || z<25 || z>246) return surveyHeight
  for(let i=1;i<kkachiProfile.length;i++){
    const [bx,bz,bHeight]=kkachiProfile[i]
    if(x>bx) continue
    const [ax,az,aHeight]=kkachiProfile[i-1]
    const length=bx-ax,t=(x-ax)/length,t2=t*t,t3=t2*t
    const center=az+(bz-az)*t
    const lateral=Math.abs(z-center)
    let separation=lateral-13.2,blend=10
    const west=z<center ? westernWallAt(x) : undefined
    if(west){
      // The north carriageway stays at road level up to the curb above the cut.
      // A transition around the ends preserves the older junction and the cut ramp.
      const weight=easeUnit(Math.min(x-kkachiWestRetainingWall[0][0],kkachiSections[0][0]-x)/12)
      separation+=(Math.min(separation,west.edge-z-.55)-separation)*weight
    }
    const section=kkachiSections.findIndex(([end])=>end>x)
    if(section>0 && x>=kkachiSections[0][0]){
      const [a,northA,southA]=kkachiSections[section-1]
      const [b,northB,southB]=kkachiSections[section]
      const side=(x-a)/(b-a)
      const north=northA+(northB-northA)*side,south=southA+(southB-southA)*side
      const edge=Math.max(north-z,z-south)
      const transition=easeUnit(Math.min(x-kkachiSections[0][0],kkachiSections.at(-1)![0]-x)/30)
      separation+=(edge-4-separation)*transition
      blend+=8*transition
    }
    const strength=(1-easeUnit(separation/blend))*easeUnit(Math.min(x-first,last-x)/55)
    const height=(2*t3-3*t2+1)*aHeight+(-2*t3+3*t2)*bHeight+
      (t3-2*t2+t)*length*profileTangents[i-1]+(t3-t2)*length*profileTangents[i]
    return surveyHeight+(height-lateral*.018-surveyHeight)*strength
  }
  return surveyHeight
}

export const kkachiBridgeEnds=[[639.6,144.1],[655.9,220.5]] as const
const [bridgeStart,bridgeEnd]=kkachiBridgeEnds
const bridgeDX=bridgeEnd[0]-bridgeStart[0],bridgeDZ=bridgeEnd[1]-bridgeStart[1]
const bridgeLength=Math.hypot(bridgeDX,bridgeDZ)
export const kkachiBridgePiers=[.12,.86].flatMap(t=>[-4.65,4.65].map(across=>({
  x:bridgeStart[0]+bridgeDX*t-bridgeDZ/bridgeLength*across,
  z:bridgeStart[1]+bridgeDZ*t+bridgeDX/bridgeLength*across,t,radius:.64,
})))

export function kkachiPierBlocks(x:number,z:number,y:number,radius:number,height:(x:number,z:number)=>number) {
  return kkachiBridgePiers.some(p=>
    Math.hypot(p.x-x,p.z-z)<p.radius+radius && y<height(p.x,p.z)+.16)
}

export const sadangDescentIslands=[
  [[869,123.30,.10],[890,113.68,1.32],[930,103.28,2.33],[966,94.72,2.18],[974,92.75,.18]],
  [[994,88.12,.25],[1027,81.42,2.12],[1060,74.55,2.06],[1096,69.37,1.92],
    [1134,63.54,2.19],[1170,59.11,1.94],[1209,54.42,1.47],[1224,53.22,.14]],
] as const

function wallSegmentBlocks(x:number,z:number,y:number,radius:number,height:(x:number,z:number)=>number,
  ax:number,az:number,aHeight:number,bx:number,bz:number,bHeight:number,service?:Road) {
  if(x<ax-radius-.13 || x>bx+radius+.13) return false
  const dx=bx-ax,dz=bz-az
  const along=Math.min(1,Math.max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
  const px=ax+along*dx,pz=az+along*dz
  if(Math.hypot(px-x,pz-z)>radius+.13) return false
  return y<height(px,pz)+kkachiSouthWallRise(px,pz,aHeight+(bHeight-aHeight)*along,service,height)+(service?.15:.03)
}

export function kkachiWallBlocks(x:number,z:number,y:number,radius:number,height:(x:number,z:number)=>number,service?:Road) {
  if(x<kkachiWestRetainingWall[0][0]-radius-.13 || x>kkachiSections.at(-1)![0]+radius+.13) return false
  if(x<kkachiSections[0][0]+radius+.13){
    for(let i=1;i<kkachiWestRetainingWall.length;i++){
      const [ax,az,low]=kkachiWestRetainingWall[i-1], [bx,bz,high]=kkachiWestRetainingWall[i]
      if(wallSegmentBlocks(x,z,y,radius,height,ax,az,low,bx,bz,high)) return true
    }
  }
  for(let i=1;i<kkachiSections.length;i++){
    const [ax,northA,southA,northHeightA,southHeightA]=kkachiSections[i-1]
    const [bx,northB,southB,northHeightB,southHeightB]=kkachiSections[i]
    if(wallSegmentBlocks(x,z,y,radius,height,ax,northA,northHeightA,bx,northB,northHeightB) ||
       wallSegmentBlocks(x,z,y,radius,height,ax,southA,southHeightA,bx,southB,southHeightB,service)) return true
  }
  return false
}
