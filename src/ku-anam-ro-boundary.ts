import { sideGateBlocks,southBank,southCanopy,southLights,southWalk,southWalkLift } from './ku-anam-south-walk'
import { Wall } from './gwanak-facades'
import { Color } from 'three'
import { drawPineStand } from './ku-law-pines'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'
import { kuRoadAsphalt, kuRoadPaint, kuAnamGranitePavers, kuSidewalkPavers, kuCampusBlockPavers, kuTactileGuide, kuTactileDots } from './ku-street-materials'
import { campusWorld } from './ku-campus-layout'
import { streetShrub } from './kkachigogae-street'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

// Campus-side edge of the mapped footway, aligned to the September 2026
// Naver panorama t_kJG1iM5J0lc32LMIy5aw. Ends stop short of path junctions.
const boundary = [[-65.0,126.3],[-46.0,103.4],[-26.3,78.9],[-9.5,57.9]] as const
// Pine and deciduous canopy bands visible behind the campus fence.
// The street-tree register covers the curb trees. Individual trunks on the bank are estimated.
export const kuAnamRoWoodland = [
  ...southCanopy,
  [-89,146,10.2,'소나무'],[-86,142,8.3,''],[-84,137,10.6,'소나무'],
  [-80,139,8.6,''],[-78,134,9.7,''],[-73,132,7.8,''],[-71,128,9.4,'소나무'],
  [-9,52,9.3,''],[-5,47,7.8,''],[-2,43,10.3,'소나무'],[1,38,7.1,''],
  [-68,121,9.2,'소나무'],[-72,116,11.2,'소나무'],[-64,114,7.1,''],
  [-65,106,10.7,'소나무'],[-59,110,8.0,''],[-57,104,7.4,''],
  [-58,96,12.1,'소나무'],[-52,101,9.3,''],[-49,96,7.8,''],
  [-48,88,11.5,'소나무'],[-43,91,8.5,''],[-38,85,7.9,''],
  [-35,76,10.3,'소나무'],[-32,78,7.6,''],[-28,71,8.4,''],
  [-24,63,10.5,'소나무'],[-20,66,8.1,''],[-15,60,7.3,''],
] as const

// Each station gives the face of the stone bank and the curb on the same
// cross-section. The two gaps in the guard rails land on the surveyed zebras.
type XY=[number,number]
type Station=[wallU:number,wallV:number,curbU:number,curbV:number]
function corner(stations:Station[]){
  const wall=stations.map(([u,v])=>campusWorld(u,v))
  const edge=stations.map(([,,u,v])=>campusWorld(u,v))
  const point=(i:number,k:number):XY=>[edge[i][0]+(wall[i][0]-edge[i][0])*k,edge[i][1]+(wall[i][1]-edge[i][1])*k]
  const rail=stations.map((_,i)=>point(i,.11))
  const guards=fenceSections(rail)
  const bank=fenceSections(wall)
  const pieces=bank.map((_,i)=>({
    landing:i===3,
    at:(s:number,k:number):XY=>{
      const [x,z]=point(i,k),[a,b]=point(i+1,k)
      return [x+s*(a-x),z+s*(b-z)]
    },
    rail:guards[i],
  }))
  const slabs=pieces.map(({at,landing})=>{
    const vertices=[at(0,0),at(1,0),at(1,1),at(0,1)]
    const planes=vertices.map(([a,b],i)=>{
      const [c,d]=vertices[(i+1)%4]
      return [b-d,c-a,a*d-b*c]
    })
    return {planes,lift:landing ? .267 : .285}
  })
  return {pieces,bank,slabs}
}
const corners=[
  corner([[-32.52,-18.4,-30.15,-20.23],[-28.84,-14.3,-26.10,-16.4],[-26.50,-10.3,-22.99,-13.12],
    [-25.72,-8.03,-21.35,-8.81],[-25.48,-2.1,-21.38,-2.98],[-26.31,1.58,-22.61,2.25],
    [-28.16,5.20,-25.05,6.54],[-32.10,9.48,-29.31,11.34],[-36.55,12.66,-33.50,15.27]]),
  corner([[29.1,-18.29,26.64,-20.75],[27.28,-15.45,24.20,-16.34],[25.72,-12.43,22.72,-13],
    [24.94,-9.06,21.29,-9.18],[24.98,-3.14,21.51,-3.37],[25.81,.54,22.64,1.57],
    [27.18,3.15,24.61,5.01],[30.91,7.54,28.63,9.45]]),
]
const southernWall=fenceSections(southBank)
const vergeRails=southWalk.flatMap(({at},i)=>i>=1 && i<=3 ? fenceSections([at(0,.929),at(1,.929)]) : [])
const vergeBeds=southWalk.flatMap(({at,planted})=>planted ? fenceSections([at(0,.805),at(1,.805)]) : [])
const southRails=southWalk.flatMap(({at},i)=>i>=6 && i!==9 ? fenceSections([at(0,.917),at(1,.917)]) : [])
const walls=corners.flatMap(c=>c.bank)
const rails=corners.flatMap(c=>c.pieces.filter(p=>!p.landing).map(p=>p.rail))

function nearSegment({ax,az,dx,dz,length}:typeof walls[number],x:number,z:number,width:number){
  const s=Math.max(0,Math.min(length,(x-ax)*dx+(z-az)*dz))
  return (x-ax-dx*s)**2+(z-az-dz*s)**2<width*width
}

export function gateBankBlocks(x:number,z:number,radius:number) {
  if(x>=-93-radius&&x<=11+radius&&z>=32-radius&&z<=158+radius){
    if(northWalk.some(s=>nearSegment(s,x,z,radius+.21))||northRails.some(s=>nearSegment(s,x,z,radius+.048))||
      shelterEdges.some(s=>nearSegment(s,x,z,radius+.09)))return true
    if(northBeds.some(s=>nearSegment(s,x,z,radius+.51)))return true
    const [px,pz]=stopPoint(13.24,.72)
    if(Math.hypot(x-px,z-pz)<radius+.09)return true
  }
  if(x< -127+radius && x> -203-radius && z>206-radius && z<297+radius &&
    (vergeRails.some(s=>nearSegment(s,x,z,radius+.045)) || vergeBeds.some(s=>nearSegment(s,x,z,radius+.566))))return true
  if(x< -199+radius && z>292-radius && (sideGateBlocks(x,z,radius) ||
    southRails.some(s=>nearSegment(s,x,z,radius+.042))))return true
  if(x>=-277-radius && x<=-130+radius && z>=199-radius && z<=356+radius &&
    southernWall.some(s=>nearSegment(s,x,z,radius+.205)))return true
  if(x< -161-radius || x> -87+radius || z<134-radius || z>203+radius) return false
  return walls.some(s=>nearSegment(s,x,z,radius+.205)) || rails.some(s=>nearSegment(s,x,z,radius+.042))
}

export function gateWalkLift(x:number,z:number) {
  const north=northSurface(x,z)
  if(north!==undefined)return north
  const south=southWalkLift(x,z)
  if(south!==undefined)return south
  if(x< -161 || x> -87 || z<134 || z>203) return
  for(const {slabs} of corners) for(const {planes,lift} of slabs) {
    let positive=false,negative=false
    for(const [a,b,c] of planes){
      const dist=a*x+b*z+c
      if(dist>1e-7) positive=true
      if(dist< -1e-7) negative=true
      if(positive && negative) break
    }
    if(!positive || !negative) return lift
  }
}

export const kuGatePines = [
  {point:campusWorld(28.16,-10.38),height:11.4},
  {point:campusWorld(26.85,-6.19),height:9.7},
  {point:campusWorld(29.52,-3.82),height:12.6},
  {point:campusWorld(27.65,-1.87),height:10.35},
  {point:campusWorld(29.45,2.31),height:12.3},
  {point:campusWorld(32.61,4.58),height:9.84},
  {point:campusWorld(-34.4,-12.6),height:13.3},
  {point:campusWorld(-30.4,-7.5),height:10.7},
  {point:campusWorld(-28.75,-3.12),height:11.5},
  {point:campusWorld(-29.59,1.75),height:9.7},
  {point:campusWorld(-32.1,4.8),height:12.1},
  {point:campusWorld(-34.7,-1.5),height:13.6},
  {point:campusWorld(-39.8,7.7),height:10.3},
] as const

const stone = new Color('#aca69a')
const coping = new Color('#b0aea4')
const steel = new Color('#4e6960')
const sidewalkStone = new Color('#a3a5a0')
const warningYellow = new Color('#c6a34c')
const verge = new Color('#666441')
const shoulder = new Color('#51565b')
const grass = ['#646f34','#758846','#879756','#586b32'].map(color=>new Color(color))
const granite = new Color('#b5ac9d')
const drain = new Color('#494d4d')
const curbOutsets = [4.75,4.52,3.86,3.65] as const
const halfWidth = .20
const up: Normal = [0,1,0]

function fenceSections(outline: readonly (readonly [number,number])[]) {
  return outline.slice(1).map(([bx,bz],i) => {
    const [ax,az] = outline[i]
    const length = Math.hypot(bx-ax,bz-az)
    return {ax,az,bx,bz,length,dx:(bx-ax)/length,dz:(bz-az)/length}
  })
}

const sections = fenceSections(boundary)
// Retain the registered lamp offsets on the three central sections.
const gateReturn=fenceSections([campusWorld(29.1,-18.29),[-80.43,143.66],boundary[0]])
const stationReturn=fenceSections([boundary[3],[-4.14,50.42],[5.7,33.03]])
export const northWalk=[...gateReturn,...sections,...stationReturn]
export const northWidths=[3.36,4.67,...curbOutsets,4.31,4.08]
// Short guardrail in front of the final hedge, before the Exit 1 plaza.
const stationRail=fenceSections([.34,1].map(t=>anamRoadsidePoint(northWalk[6],
  t*northWalk[6].length,northWidths[6]*(1-t)+northWidths[7]*t-.21)))
const northRails=[...stationRail,...fenceSections([[-78.62,146.88],[-68.66,135.67],[-61.76,128.94],[-55.21,121.1]])]
const northBeds=northWalk.slice(3).map((segment,i)=>fenceSections([
  anamRoadsidePoint(segment,0,northWidths[i+3]-.72),
  anamRoadsidePoint(segment,segment.length,northWidths[i+4]-.72)
])[0])
export const shelterSection=sections[0]
export const stopPoint=(s:number,d:number)=>anamRoadsidePoint(shelterSection,s,d)
const shelterEdges=fenceSections([stopPoint(19.51,.72),stopPoint(23.44,.72),stopPoint(23.44,1.45)])
function northSurface(x:number,z:number){
  if(x< -92||x>11||z<32||z>158)return
  for(const [i,{ax,az,dx,dz,length}] of northWalk.entries()){
    const s=(x-ax)*dx+(z-az)*dz,d=(z-az)*dx-(x-ax)*dz
    if(s<-.35||s>length+.35||d<0)continue
    const width=northWidths[i]+(northWidths[i+1]-northWidths[i])*s/length
    if(d<=width)return i>=3 && d>width-1.38?.208:.229
  }
}
function fenceBlocks(segments: typeof sections,x:number,z:number) {
  return segments.some(({ax,az,length,dx,dz}) => {
    const along = Math.max(0,Math.min(length,(x-ax)*dx+(z-az)*dz))
    return Math.hypot(x-ax-along*dx,z-az-along*dz) < halfWidth+.19
  })
}

export function kuAnamRoBoundaryBlocks(x:number,z:number) {
  if (gateBankBlocks(x,z,0)) return true
  return x>=-66 && x<=-8 && z>=56 && z<=129 && fenceBlocks(sections,x,z)
}

export function kuAnamRoBoundary(batch:GeometryBatch,geo:Geography) {
  drawBoundary(batch,geo,gateReturn,2.23,1.27,true,true,true)
  drawBoundary(batch,geo,sections.slice(0,2),2.43,1.27,true,true,true)
  // The coping stays horizontal between drops in the retaining wall. Absolute
  // elevations are fitted to the local terrain, not surveyed heights.
  const terrace=(i:number,start:number,end:number,level:number,fenced=true)=>{
    const section=northWalk[i]
    const at=(t:number,d=0)=>anamRoadsidePoint(section,t*section.length,d)
    const span=fenceSections([at(start),at(end)])
    drawBoundary(batch,geo,span,2.4,fenced?1.27:0,true,true,true,level)
    if(!fenced){
      const count=Math.ceil(span[0].length/.88)
      for(let j=0;j<count;j++){
        const [x,z]=at(start+(end-start)*(j+.5)/count,-.66)
        drawClippedCrown(batch,[x,level+.16,z],.86,.49+.14*Math.sin(j*2),61+j,true,vergeLeaves,1.41)
      }
    }
  }
  terrace(4,0,.43,26.31)
  terrace(4,.43,.69,25.84)
  terrace(4,.69,.86,25.33)
  terrace(4,.86,1,24.86)
  terrace(5,0,.54,24.4)
  terrace(5,.54,1,23.94)
  terrace(6,0,.28,23.55)
  terrace(6,.28,.68,23.11,false)
  terrace(6,.68,1,22.63,false)
}

function anamRoadsidePoint(section:typeof sections[number],distance:number,lateral:number):[number,number] {
  const {ax,az,dx,dz}=section
  return [ax+dx*distance-dz*lateral,az+dz*distance+dx*lateral]
}

// The galvanized poles and the third pole's number plate are visible in the
// September 2026 panoramas. Distances are registered against the planted curb.
export const kuAnamRoLampSites = [...southLights,...[6.7,15.7,24.1].map((distance,i)=>{
  const segment = sections[i]
  const station = Math.min(distance,segment.length-.4)
  const curb = curbOutsets[i]+(curbOutsets[i+1]-curbOutsets[i])*station/segment.length
  const [x,z] = anamRoadsidePoint(segment,station,curb-1.13)
  return {x,z,dx:-segment.dz,dz:segment.dx,numberPlate:i===2 ? 3 as const : undefined}
})]

export function drawKuAnamRoVerge(batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number,pigment:Color,kind:number)=>void) {
  // Glazed bus shelter, timetable case and separate blue shade canopy.
  const stop=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=stopPoint(s,d)
    return [x,geo.meshHeight(x,z)+.229+y,z]
  }
  const {dx,dz}=shelterSection
  const frame=new Wall(batch,stop(19.51,.72,0),stop(23.44,.72,0),[-dz,0,dx],2.72)
  for(const u of [0,1.07,2.51,3.86])frame.fixture(u,u+.071,0,2.68,-.06,.07,drain,6)
  frame.fixture(0,3.93,.22,2.42,-.021,.023,new Color('#466267'),16)
  frame.fixture(-.12,4.05,2.56,2.69,-.24,1.32,drain,6)
  frame.fixture(-.06,3.99,2.35,2.59,0,.14,drain,6)
  for(let i=0;i<3;i++){
    const u=.12+i*1.24
    frame.fixture(u,u+1.06,.72,2.18,.075,.11,i?sidewalkStone:new Color('#38a8ba'),6)
    for(let j=0;j<8;j++)frame.fixture(u+.08,u+.98,1.98-j*.148,2.032-j*.148,.112,.127,j%3?steel:drain,6)
  }
  frame.fixture(1.14,3.74,.42,.51,.05,.59,new Color('#916b45'),6)
  for(const u of [1.29,3.58])frame.fixture(u,u+.09,0,.44,.21,.39,drain,6)
  tube(batch,stop(13.24,.72,0),stop(13.24,.72,2.84),.067,drain,.067,8)
  const shadePoint=(i:number)=>stop(14.42+1.52*Math.cos(i*Math.PI/4),1.76+1.52*Math.sin(i*Math.PI/4),2.43)
  for(let i=0;i<8;i++){
    const peak=stop(14.42,1.76,2.98)
    batch.quad(shadePoint(i),shadePoint(i+1),peak,peak,new Color(i%2?'#227dc3':'#2471b6'),up,6)
    tube(batch,peak,shadePoint(i),.018,coping,.018,5)
  }
  tube(batch,stop(13.24,.72,2.78),stop(14.42,1.76,2.98),.05,drain,.05,7)
  for(const {ax,az,dx,dz,length} of northRails){
    const v=(s:number,y:number):Vertex=>[ax+s*dx,geo.meshHeight(ax+s*dx,az+s*dz)+y,az+s*dz]
    const n=Math.ceil(length/1.85)
    for(let j=0;j<=n;j++)tube(batch,v(length*j/n,.22),v(length*j/n,1.23),.046,steel,.046,7)
    for(const y of [.44,.77,1.16])tube(batch,v(0,y),v(length,y),.027,drain,.027,6)
  }
  for (const [i,section] of northWalk.entries()) {
    const {length,dx,dz}=section
    const curbAt = (distance:number) => northWidths[i]+(northWidths[i+1]-northWidths[i])*distance/length
    const at = (d:number,offset:number) => anamRoadsidePoint(section,d,offset)
    const planted=i>=3
    const vergeAt = (d:number) => curbAt(d)-(planted?1.38:0)
    const formerEdge = (d:number) => at(d,curbAt(d)+5.8)
    pave([at(0,.19),at(length,.19),at(length,vergeAt(length)),at(0,vergeAt(0))],.229,sidewalkStone,kuSidewalkPavers)
    if(planted)pave([at(0,vergeAt(0)),at(length,vergeAt(length)),at(length,curbAt(length)),at(0,curbAt(0))],.208,verge,0)
    if(i>=2 && i<=4)pave([at(0,curbAt(0)),at(length,curbAt(length)),formerEdge(length),formerEdge(0)],.178,shoulder,kuRoadAsphalt)

    // Solid yellow edge and diagonal hatching approach the station plaza.
    if(planted){
      // Both sides of a bend share the same paint endpoints.
      const line=(t:number,d:number):XY=>{
        const next=northWalk[i+1]
        if(t===length && next)return anamRoadsidePoint(next,0,northWidths[i+1]+d)
        return at(t,curbAt(t)+d)
      }
      const stripe=(a:number,b:number,d:number,e:number,slant=0)=>
        pave([line(a,d),line(b,d),line(b+slant,e),line(a+slant,e)],.197,warningYellow,kuRoadPaint)
      stripe(0,length,.16,.29)
      if(i>=5){
        stripe(0,length,1.12,1.25)
        for(let t=.1;t<length-.89;t+=1.12)stripe(t,t+.15,.28,1.13,.68)
      }
    }
    const plantCount = planted?Math.floor(length/.54):0
    for (let index=0;index<plantCount;index++) {
      const distance = (index+.5)*length/plantCount
      const seed = index+i*41
      const [x,z] = at(distance,curbAt(distance)-.72+Math.sin(seed*1.76)*.22)
      const y = geo.meshHeight(x,z)+.20
      streetShrub(batch,x,y-.09,z,seed,.66+.08*Math.sin(seed*1.8),true)
      if(Math.sin(seed*.48)>.12){
        drawClippedCrown(batch,[x,y+.38,z],.53,.34+.17*Math.sin(seed*1.37),seed,true,vergeLeaves,1.41)
      }else drawGrassClump(batch,x,y,z,seed)
      if(i===6 && index===13)for(let j=0;j<4;j++)
        drawClippedCrown(batch,[x,y+.39+j*.34,z],.49-j*.089,.46,j+21,true,vergeLeaves,1.41)
    }

    if(i===0||i===2){
      const mid=i===0?10.54:21.34
      const l=mid-1.76,r=mid+1.76
      pave([at(l,curbAt(l)-.55),at(r,curbAt(r)-.55),at(r,curbAt(r)-.21),at(l,curbAt(l)-.21)],.254,warningYellow,kuTactileDots)
    }
    const stones = Math.ceil(length/.95)
    for (let index=0;index<stones;index++) {
      const from = length*index/stones, to = length*(index+1)/stones
      const raised = (distance:number,offset:number,lift:number):Vertex => {
        const [x,z]=at(distance,curbAt(distance)+offset)
        return [x,geo.meshHeight(x,z)+lift,z]
      }
      const start = from+.007, end = to-.007
      pave([at(start,curbAt(start)-.15),at(end,curbAt(end)-.15),
        at(end,curbAt(end)),at(start,curbAt(start))],.294,granite,6)
      batch.quad(raised(start,0,.17),raised(end,0,.17),raised(end,0,.294),raised(start,0,.294),
        granite,[-dz,0,dx],6)
      if ((index+2*i)%13===5) {
        const d=(from+to)*.5
        pave([at(d-.19,curbAt(d)+.035),at(d+.19,curbAt(d)+.035),at(d+.19,curbAt(d)+.34),at(d-.19,curbAt(d)+.34)],.185,drain,6)
      }
    }
  }
}

function drawGrassClump(batch:GeometryBatch,x:number,y:number,z:number,seed:number){
  for (let blade=0;blade<13;blade++) {
    const angle = blade*2.4+seed*.91
    const bx = Math.cos(angle), bz = Math.sin(angle)
    const lean = .12+.22*(.5+.5*Math.sin(blade*4.4+seed))
    const h = .29+.49*(.5+.5*Math.cos(blade*2.05+seed))
    const baseX = x+bx*lean*.32, baseZ = z+bz*lean*.32
    const base = (width:number):Vertex => [baseX-bz*width,y,baseZ+bx*width]
    const knee = (width:number):Vertex => [baseX+bx*lean*.31-bz*width,y+h*.59,baseZ+bz*lean*.31+bx*width]
    const tip:Vertex = [baseX+bx*lean,y+h,baseZ+bz*lean]
    const tint = grass[(seed+blade)%grass.length]
    const normal:Normal = [bx*.70,.71,bz*.70]
    batch.quad(base(-.023),base(.023),knee(.014),knee(-.014),tint,normal,6)
    batch.tri(knee(-.014),knee(.014),tip,tint,normal,6)
  }
}

const pineBark=new Color('#4a392a')
const vergeLeaves=['#41562d','#55692d','#68763c','#3a552a','#777d35'].map(hex=>new Color(hex))
function vergePine(batch:GeometryBatch,x:number,y:number,z:number,seed:number){
  const fork:Vertex=[x+.055,y+.28,z]
  tube(batch,[x,y,z],fork,.069,pineBark,.044,7)
  for(let i=0;i<5;i++){
    const angle=seed+i*2.4
    const tip:Vertex=[x+.39*Math.cos(angle),y+.62+.14*Math.sin(i*4.75+seed),z+.35*Math.sin(angle)]
    tube(batch,fork,tip,.031,pineBark,.012,5)
    drawClippedCrown(batch,tip,.445,.214,seed+i,true,vergeLeaves,1.41)
  }
  drawClippedCrown(batch,[x,y+.826,z],.528,.274,seed,true,vergeLeaves,1.41)
}

export function drawKuGateBank(batch:GeometryBatch,geo:Geography,
  pave:(outline:XY[],lift:number,pigment:Color,kind:number)=>void) {
  const bushes=['#29382a','#37492d','#314931','#455731'].map(c=>new Color(c))
  const point=([x,z]:XY,h:number):Vertex=>[x,geo.meshHeight(x,z)+h,z]
  for(const [index,{ax,az,dx,dz,length}] of vergeRails.entries()){
    const v=(s:number,h:number)=>point([ax+dx*s,az+dz*s],h)
    const count=Math.ceil(length/2.42),span=length/count
    const metal=index===0?drain:coping
    for(let j=0;j<=count;j++){
      const u=j*span
      tube(batch,v(u,.22),v(u,1.08),.032,metal,.032,6)
      if(j===count)break
      if(index===0){
        for(const h of [.51,.76,1.04])tube(batch,v(u,h),v(u+span,h),.023,metal,.023,6)
      }else{
        const wave=(i:number,h:number)=>v(u+i*span/8,h+.093*Math.sin(i*Math.PI/4))
        for(const h of [.423,.967])for(let i=0;i<8;i++)tube(batch,wave(i,h),wave(i+1,h),.018,metal,.018,5)
        tube(batch,v(u,.703),v(u+span,.703),.015,drain,.015,5)
        tube(batch,v(u+.065,.32),v(u+.065,.99),.016,metal,.016,5)
        tube(batch,v(u+span-.065,.32),v(u+span-.065,.99),.016,metal,.016,5)
        if(j%3===0){
          const disk=(k:number)=>v(u+span/2+.155*Math.cos(k*Math.PI/8),.703+.155*Math.sin(k*Math.PI/8))
          for(let k=0;k<16;k++)batch.tri(v(u+span/2,.703),disk(k+1),disk(k),coping,[dz,0,-dx],6)
        }
      }
    }
  }
  for(const {ax,az,dx,dz,length} of southRails){
    const v=(s:number,h:number)=>point([ax+dx*s,az+dz*s],h)
    const n=Math.ceil(length/1.78)
    for(let j=0;j<=n;j++)tube(batch,v(j*length/n,.21),v(j*length/n,1.24),.036,drain,.036,7)
    for(const h of [.41,.74,1.16])tube(batch,v(0,h),v(length,h),.027,drain,.027,6)
  }
  drawBoundary(batch,geo,southernWall.slice(0,11),2.13,1.3,true,true,true)
  drawBoundary(batch,geo,southernWall.slice(11),1.09,1.34,true,true)
  for(const [index,{at,planted,length,landing}] of southWalk.entries()){
    const floor=landing?.155:.229
    const strips=Math.ceil(length/1.08)
    const strip=(t:number,u:number,f:number,g:number,y:number,color:Color,material:number)=>
      pave([at(t,f),at(t,g),at(u,g),at(u,f)],y,color,material)
    strip(0,1,0,1,floor,sidewalkStone,index<=7?kuAnamGranitePavers:kuSidewalkPavers)
    if(index>=1 && index<=6){
      // Measure the road paint in metres even where the verge narrows.
      const lane=(s:number,d:number):XY=>{
        const [x,z]=at(s/length,1)
        return [x+.777*d,z+.63*d]
      }
      const ribbon=(a:number,b:number,u:number,v:number,y:number,color:Color)=>
        pave([lane(a,u),lane(a,v),lane(b,v),lane(b,u)],y,color,y===.107?kuRoadAsphalt:kuRoadPaint)
      const white=new Color('#e4e1d9')
      ribbon(0,length,0,6.31,.107,shoulder)
      ribbon(0,length,.22,.35,.124,warningYellow)
      for(let s=.58;s<length;s+=7.6)ribbon(s,Math.min(s+3.68,length),3.37,3.5,.124,white)
      if(index===2){
        for(const d of [1.84,5.05]){
          const triangle=(s:number,h:number,w:number)=>[lane(s,d-w),lane(s,d+w),lane(s+h,d)]
          const outer=triangle(7.4,3.94,1.01),inner=triangle(7.61,3.02,.772)
          for(let i=0;i<3;i++){
            const j=(i+1)%3
            pave([outer[i],outer[j],inner[j],inner[i]],.125,white,kuRoadPaint)
          }
        }
      }
      if(index===3 || index===6){
        for(const d of [1.84,5.05]){
          ribbon(13,16.94,d-.113,d+.113,.124,white)
          pave([lane(16.14,d-.624),lane(18.65,d),lane(16.14,d+.624),lane(16.74,d)],.125,white,kuRoadPaint)
        }
      }
    }
    for(let j=0;j<strips;j++){
      const seed=index*47+j
      const mid=at((j+.5)/strips,-.28-.1*Math.sin(seed))
      drawClippedCrown(batch,point(mid,(index>=11?1.32:2.26)+.36*Math.sin(seed*3.3)),
        1.05+.28*Math.sin(seed),.92+.37*Math.cos(seed*4.2),seed,true,bushes)
    }
    strip(0,1,.04,.095,floor+.008,drain,6)
    strip(0,1,.943,1,floor+.013,coping,6)
    if(landing){
      strip(0,1,.84,.94,floor+.022,warningYellow,kuTactileDots)
      strip(.45,.55,.38,.84,floor+.021,warningYellow,kuTactileGuide)
    }
    if(planted){
      strip(0,1,.682,.94,floor+.015,verge,6)
      strip(0,1,.65,.682,floor+.036,coping,6)
    }
    for(let j=0;j<strips;j++){
      const t=(j+.5)/strips
      strip(j/strips,(j+.023)/strips,.943,1,floor+.019,drain,6)
      if(planted){
        const [x,z]=at(t,.79+.05*Math.sin(j*3.51))
        const seed=101*index+j,y=geo.meshHeight(x,z)+floor+.016
        if(j%5===2)vergePine(batch,x,y,z,seed)
        else drawClippedCrown(batch,[x,y+.272,z],.59+.11*Math.sin(seed),.34+.098*Math.cos(seed),seed,true,vergeLeaves,1.41)
        for(let k=0;k<3;k++){
          const [a,b]=at((j+(k+.5)/3)/strips,.889+.019*Math.sin(seed+k))
          drawGrassClump(batch,a,geo.meshHeight(a,b)+floor+.015,b,seed*3+k)
        }
      }
      const a=at(j/strips,1),b=at((j+1)/strips,1)
      const edge=(p:XY,h:number):Vertex=>[p[0],geo.meshHeight(...p)+h,p[1]]
      const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
      batch.quad(edge(a,.01),edge(b,.01),edge(b,floor+.013),edge(a,floor+.013),coping,[dz/len,0,-dx/len],6)
    }
  }
  drawPineStand(batch,geo,kuGatePines.map(({point,height},i)=>({
    point,height,lean:.32*Math.sin(i*4),reach:2.15+.39*Math.cos(i*1.6),radius:.165+.02*Math.sin(i),
  })))
  // Fill the interior of the whorls. Fine needles above are kept on the outer twigs.
  const needles=['#22382b','#2b432d','#20372f','#354d32'].map(c=>new Color(c))
  for(const [i,{point:[x,z],height}] of kuGatePines.entries()){
    const base=geo.meshHeight(x,z)
    for(let tier=0;tier<5;tier++){
      const a=2.4*tier+i, f=.48+.11*tier
      const r=1.9-.19*tier+.19*Math.sin(a)
      drawClippedCrown(batch,[x+.67*Math.cos(a),base+height*f,z+.72*Math.sin(a)],r,r*.75,i*5+tier,true,needles)
    }
  }
  const footwayBands=Array.from({length:16},(_,i)=>sidewalkStone.clone().multiplyScalar(
    .83-.32*(i/15)**2-.24*(i/15)**12))
  const silver=new Color('#888986'), shade=new Color('#494b45')
  const foliage=['#213c29','#314833','#273727','#46572c'].map(c=>new Color(c))
  const vertex=([x,z]:XY,h:number):Vertex=>[x,geo.meshHeight(x,z)+h,z]
  let seed=0
  for(const {bank,pieces} of corners){
    drawBoundary(batch,geo,bank,1.02,1.27,true,true)
    for(const [index,{at,landing,rail}] of pieces.entries()){
      const floor=landing ? .267 : .285
      const strip=(a:number,b:number,k:number,t:number,lift:number,c:Color,kind:number)=>
        pave([at(a,k),at(b,k),at(b,t),at(a,t)],lift,c,kind)
      for(const [j,tint] of footwayBands.entries()){
        strip(0,1,j/footwayBands.length,(j+1)/footwayBands.length,floor,tint,kuCampusBlockPavers)
      }
      strip(0,1,0,.046,floor+.009,coping,6)
      strip(0,1,.44,.526,floor+.009,warningYellow,kuTactileGuide)
      const [x,z]=at(0,0),[u,v]=at(0,1),width=Math.hypot(u-x,v-z)
      batch.quad(vertex(at(0,0),.119),vertex(at(1,0),.119),vertex(at(1,0),floor),vertex(at(0,0),floor),
        coping,[(x-u)/width,0,(z-v)/width],6)
      if(landing){
        strip(.05,.95,.076,.151,floor+.019,warningYellow,kuTactileDots)
        strip(.46,.52,.151,.44,floor+.018,warningYellow,kuTactileGuide)
      }else{
        const posts=Math.ceil(rail.length/1.82)
        for(let j=0;j<=posts;j++){
          if(j===0 && index!==0 && index!==4) continue
          const p=at(j/posts,.11)
          tube(batch,vertex(p,floor),vertex(p,1.199),.039,silver,.039,8)
          tube(batch,vertex(p,1.10),vertex(p,1.16),.041,warningYellow,.041,8)
          tube(batch,vertex(p,floor),vertex(p,floor+.052),.081,shade,.081,8)
        }
        for(const h of [.54,.82,1.08]) tube(batch,vertex(at(0,.11),h),vertex(at(1,.11),h),.022,silver,.022,7)
      }
      // Rising soil and overlapping evergreen masses conceal the far side of the masonry.
      strip(0,1,1.02,2.32,.927,verge,0)
      const count=Math.ceil(bank[index].length/1.05)
      for(let j=0;j<count;j++){
        const p=at((j+.5)/count,1.46+.09*Math.sin(seed))
        drawClippedCrown(batch,vertex(p,1.91+.31*Math.cos(seed*4)),1.54,1.28+.41*Math.sin(seed*3.77),seed++,true,foliage)
        if(seed%3!==0){
          const tip=at((j+.28)/count,1.09+.075*Math.sin(seed*8))
          drawClippedCrown(batch,vertex(tip,2.59+.17*Math.cos(seed)),.89,.49,seed+9,true,foliage)
        }
      }
    }
  }
}

function drawBoundary(batch:GeometryBatch,geo:Geography,segments:typeof sections,wallHeight:number,fenceHeight:number,
  roughStone=false,arched=false,pairedStone=false,level?:number) {
  let offset = 0
  for (const {ax,az,length,dx,dz} of segments) {
    const nx = -dz, nz = dx
    const outward:Normal = [nx,0,nz]
    const inward:Normal = [-nx,0,-nz]
    const vertex = (s:number,y:number,t:number):Vertex => {
      const x = ax+dx*s+nx*t, z = az+dz*s+nz*t
      const grade=geo.meshHeight(ax+dx*s,az+dz*s)
      return [x,(level===undefined || y<0 ? grade : level-wallHeight)+y,z]
    }
    const strip = (a:number,b:number,base:number,top:number,width:number,material:Color,kind=6,style=0) => {
      const p = vertex(a,base,width), q = vertex(b,base,width)
      const r = vertex(b,top,width), s = vertex(a,top,width)
      const t = vertex(a,top,-width), u = vertex(b,top,-width)
      batch.quad(p,q,r,s,material,outward,kind,style,b-a,top-base)
      batch.quad(vertex(b,base,-width),vertex(a,base,-width),t,u,material,inward,kind,style,b-a,top-base)
      batch.quad(s,r,u,t,material,up,6)
    }
    const steps = Math.ceil(length/3)
    for (let i=0;i<steps;i++) {
      const a=i*length/steps,b=(i+1)*length/steps
      strip(a,b,-.08,wallHeight,halfWidth,roughStone ? granite : stone,21,pairedStone ? 8.22 : roughStone ? 8.2 : 0)
      strip(a,b,wallHeight,wallHeight+.065,halfWidth+.045,coping)
      if(fenceHeight)for (const y of arched ? [wallHeight+.24,wallHeight+.63,wallHeight+.97] : [wallHeight+.21,wallHeight+fenceHeight-.12]) strip(a,b,y,y+.034,.032,steel)
      if (roughStone) strip(a,b,wallHeight-.18,wallHeight-.107,halfWidth+.025,coping)
    }
    if(level!==undefined){
      for(const s of [0,length]){
        const normal:Normal=s?[dx,0,dz]:[-dx,0,-dz]
        const edge=(y:number,d:number)=>vertex(s,y,d)
        batch.quad(edge(-.08,-halfWidth),edge(-.08,halfWidth),edge(wallHeight+.065,halfWidth),
          edge(wallHeight+.065,-halfWidth),granite,normal,6)
      }
    }
    if(!fenceHeight)continue
    for (let position=Math.ceil(offset/.14)*.14;position<offset+length;position+=.14) {
      const at=position-offset
      const pier=Math.round(position/.14)%16===0
      const width=pier ? .062 : .020
      if(pairedStone && pier){
        const top=wallHeight+fenceHeight
        for(const h of [top-.18,top+.02])strip(at-.094,at+.094,h,h+.032,.046,steel)
        for(const d of [-.088,.088])strip(at+d-.014,at+d+.014,top-.18,top+.032,.032,steel)
      }
      const bottom=wallHeight+.06
      const crown=arched ? .205*Math.abs(Math.cos(Math.PI*position/2.24)) : 0
      strip(Math.max(0,at-width*.5),Math.min(length,at+width*.5),bottom,wallHeight+fenceHeight-crown,width*.5,steel)
    }
    offset+=length
  }
}
