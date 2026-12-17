import {entry,westBays} from './ku-sci-a-entries'
import type {Building} from './geo'
import type {ScienceLayout} from './ku-sci-types'

export type Point=[number,number]
export type Hall={name:string;ring:number[];floor:number;levels:number;rise:number}
export const halls:Hall[]=[
  {name:'생명과학관 동관',floor:37.4,rise:4.18,levels:4,
    ring:[-694.6,463.1,-701,467,-694.9,477.2,-667.6,460.9,-662.5,462.3,-656.8,463.9,-639.5,492.4,-617.9,479.4,-642.9,438.1,-660.1,433,-698.8,456.1]},
  {name:'생명과학관 서관',floor:33.52,rise:3.68,levels:5,
    ring:[-833.1,460.4,-843.2,466.3,-832.3,484.8,-764.2,444.8,-753.1,438.2,-741.4,431.5,-750.1,416.7,-809.7,451.7,-831.4,414.8,-852.6,427.2]},
  {name:'CJ 식품과학관',floor:41.05,rise:3.92,levels:5,
    ring:[-818.3,414.9,-811.5,414.8,-811.3,424.2,-787.9,423.9,-788.1,414.5,-756.1,413.9,-756.2,402.7,-760.1,402.8,-760.1,399,-812.5,399.9,-812.4,404.6,-818.5,404.7]},
  {name:'',floor:40.4,rise:3.86,levels:3,
    ring:[-681.9,422.1,-682,412.9,-671.2,412.8,-671.3,406.5,-701.2,406.9,-701.1,422.3]},
]
// Retain survey outlines for matching, separate from the visible wall alignment.
const imported=halls.map(h=>h.ring)
halls[0]={...halls[0],ring:[-688.2,458.9,-690.3,459.99,-686.6,467.6,...imported[0].slice(6,-2),-692.25,451.6]}
// The long window wall sits behind the plaza-side plinth and end returns.
// R1, R2, R4, R6 and A09 put the end return east of the imported
// outline. Shorten the front from the west without moving its other bays.
const westRing=imported[1].map((n,i)=>i>=4&&i<12?n-(i%2===0?1.73:2.92):n)
const originalBays=18
for(const i of [4,5])westRing[i]+=(westRing[i+2]-westRing[i])*(1-westBays/originalBays)
westRing.splice(0,4,-831.56,454.45,-838.44,458.49)
westRing.splice(-2,2,-851.8,426.55)
halls[1]={...halls[1],floor:33.93,ring:westRing}
// The two wings share one recessed entrance. Keep the survey vertex as
// the threshold, with the glass set back behind the three shallow treads.
const east=halls[0],dx=10.8/Math.hypot(10.8,3),dz=dx*3/10.8
const point=(u:number,v:number):Point=>[-662.5+dx*u-dz*v,462.3+dz*u+dx*v]
const local=(x:number,z:number):Point=>[(x+662.5)*dx+(z-462.3)*dz,(z-462.3)*dx-(x+662.5)*dz]
const height=(v:number)=>east.floor+.39-.13*Math.max(0,Math.min(3,Math.floor((v-.33)/.38)+1))
export const eastDoor={
  dx,dz,point,local,height,half:3.5,
  support(x:number,z:number,terrain:(x:number,z:number)=>number){
    const [u,v]=local(x,z)
    if(Math.abs(u)<=3.5&&v>=-1.2&&v<=1.47)return Math.max(height(v),terrain(x,z))
  },
  blocked(x:number,z:number,r:number){
    const [u,v]=local(x,z)
    return Math.hypot(Math.abs(u)-2.95,v-2.95)<.18+r
  }
}
// The two planter returns flank the red court in the university approach
// photograph. Taper with the paving and stop short of the cross path.
export const courtBeds=[-1,1].map(side=>{
  const at=(v:number,d:number)=>eastDoor.point(side*(3.69+1.25*(v-1.47)/14.13+d),v)
  // The southeast path bends back along the right edge of the court.
  if(side>0)return [at(9.4,1.1),at(12.1,1.1),at(12.1,2.26),at(9.4,2.26)]
  return [at(10.25,0),at(14.75,0),at(14.75,1.16),at(10.25,1.16)]
})
const courtRings=courtBeds.map(points=>points.flat())
const entryRing=[...east.ring.slice(0,8),...point(-2.25,0),...point(-2.25,-1.2),
  ...point(2.25,-1.2),...point(2.25,0),...east.ring.slice(10)]
export const entrances=[entry(halls[1],2,true),eastDoor] as const
export function replaces(b:Building){
  return imported.some((ring,i)=>b[4]===halls[i].name && b[5].length===1 &&
    ring.length===b[5][0].length && ring.every((v,i)=>v===b[5][0][i]))
}
function inside(r:number[],x:number,z:number,radius:number){
  let hit=false
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){
    const a=r[j],b=r[j+1],dx=r[i]-a,dz=r[i+1]-b
    if((b>z)!==(r[i+1]>z)&&x<a+(z-b)*dx/dz)hit=!hit
    const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    if((x-a-t*dx)**2+(z-b-t*dz)**2<radius*radius)return true
  }
  return hit
}

// u crosses the recessed lane towards Hana Square. v points down the lane to A10.
const c=Math.cos(.534),s=Math.sin(.534)
export function bridgePoint(u:number,v:number):Point{return [-751-c*u+s*v,482+s*u+c*v]}
export function bridgeLocal(x:number,z:number):Point{return [-(x+751)*c+(z-482)*s,(x+751)*s+(z-482)*c]}
export const deck=39.58
// C01 terminates at C-local (91,-5.9). Only the turn into the
// underpass belongs to A. Both the mesh and collision use this polyline.
export const bend:Point[]=[
  [-5.940936,21.311017],[-4.42,21.25],[-2.9,21.04],[0,20.13],
  [1.75,18.92],[3.23,17.31],[4.32,15.4],[4.94,13.5],
]
// A10 southwest view shows the railing ending at the convex mirror.
// Beyond this point a low curb connects the square footpath across the lane.
export const divider=bend.slice(0,3)
function nearDivider(u:number,v:number,r:number){
  if(u< -6-r||u>5+r||v<13.4-r||v>21.4+r)return false
  for(let i=1;i<divider.length;i++){
    const [x,z]=divider[i-1],dx=divider[i][0]-x,dz=divider[i][1]-z
    const t=clamp(((u-x)*dx+(v-z)*dz)/(dx*dx+dz*dz))
    if((x+t*dx-u)**2+(z+t*dz-v)**2<(r+.08)**2)return true
  }
  return false
}
export const planter:Point[]=[[-6.04,6.04],[-6.04,10],[-6.25,11.23],[-6.97,12.1],[-8.13,12.6],[-10.3,12.6],[-10.3,6.04]]
const plantedRing=planter.flat()
// September A07, row of pale pots inside the rail. Keep the narrow
// footway beside the tree continuous from the crossing to the turn.
export const mapleLink={x:-701.49,z:466.42,dx:.24,dz:Math.sqrt(1-.24**2),length:2.06,width:1.08}
export const eastPots={start:468.41,step:.282,count:20,offset:4.69,radius:.137}
export const median={start:468,end:476}
export const uphillMedian={start:455,end:461}
export function hasKerbRail(z:number,side:number){
  if(side>0&&z>=442&&z<446)return false
  return z>=414&&z<462||z>=468&&z<476
}
export const gate=[-723.075,410.83] as const
// The east pier is set back from the kerb. Both grilles face the drive.
export const eastGate=[-706.54,409.24] as const
// The west pier is narrower along the drive. Hold the surveyed north corner
// fixed as its south face moves in. Both the plinth and jambs share this scale.
export const gatePiers=[{at:gate,sign:1,depthScale:.76},{at:eastGate,sign:-1,depthScale:1}] as const
// In the west pier frame the sloped lawn narrows towards the crossing.
// Its back edge includes the short concrete retaining curb seen from G6.
export const pierLawn=[-2.66,-.47,-.81,-.47,-.3,-.86,-1.93,-3.74,-2.66,-3.74]
export const center=(z:number)=>-717.3+.101*(z-402.6)
// GateSide0. Unlabelled campus directory on the inside of the pillar.
export const gateDirectory={x:-729.57,z:411.51,half:1.28}
// September G3 and Post0. Two small parked vehicles on the rail side
// of the footway, clear of the tree grates and the restriction sign.
export const gateScooters=[416.92,419.13] as const
export const busPost=[center(414.35)-4.72,414.35] as const
// The measured yellow paint in world.markings ends inside the approach.
export const stripeStart:Point=[-715.71,412.9]
// A narrow planting strip separates the red brick walk from path 644.
// Keep the upper junction with path 478 open behind the stonework.
export const gateBank=[413.15,417,420,423,426,429,432,434.6]
export const gateLights:Point[]=[[-726.11,417.72],[-726.64,428.94]]
export const westHedge:Point[]=[]
// B supplies the last cluster at u=66, v=-5.1 on the common slope.
for(let i=1;i<34;i++){
  const u=1.08+i*2.16
  if(u>23&&u<39)continue
  westHedge.push([-834.03+.862*u,484.11-.507*u])
}
// Shrub beds taper toward the service walk. The upper edge stays behind
// the narrow paved turn and does not obstruct the footpath along the hall.
export const eastBeds=[
  [-705.9,436.6,-698.4,436.9,-689.1,434,-680,431,-680,436.2,-689.1,438,-698.4,440.4,-705.9,440.6],
  [-702.7,445.1,-698.4,443.5,-693.3,442.3,-688.3,441,-688.3,441.91,-693.3,444,-698.4,445.45,-702.7,447.24],
]
// September approach from (-775.71,387.20) and (-780.68,387.04).
// Keep the two trunks flanking the doorway and align the break with the doors.
export const cjDoorX=-773.6
export const cjFence=[[-812,cjDoorX-2.6],[cjDoorX+2.6,-760]] as const
export const trees:Point[]=[]
for(const side of [-1,1])for(let i=0;i<10;i++){
  const z=414+i*6.57+(side===1?2:0)
  const rowZ=side===1&&i===4?439.7:side===1&&i===8?470.9:z
  trees.push([center(rowZ)+side*5.32+(side===1?1:0),rowZ])
}
for(let i=0;i<15;i++)trees.push([-817+i*3.76+(i===4?-2.6:0),397.9+Math.sin(i)*.6])
for(let i=0;i<11;i++)trees.push([-827+i*5.4,490-i*3.16])
for(let i=0;i<14;i++)trees.push([-735+Math.sin(i*3.8)*4,417+i*3.3])
// Pines bracket the opening seen from A06. Keep the mapped path clear.
export const eastPines=trees.length
trees.push([-704,439.5],[-699.3,439],[-697.2,445],[-693.7,444],[-690,437.5],
  [-686,436.8],[-681,435.4],[-676,433.2],[-671,430.4],[-666,428.1])
// A09 looks across a planted verge. The shared north lane is paved by B.
for(let i=0;i<7;i++)trees.push([-855.75+i*.65,431+i*3.68])
// Evergreen screen at the gate. Keep the two crossings and both walks clear.
export const gatePineStart=trees.length
trees.push([-703.6,410.4],[-704.8,413.4],[-704.1,418.6],[-703.9,422.8],
  [-700,425],[-695.9,426.3],[-691.7,427.7],[-728.8,404.7],[-729.2,409.5],[-725.82,416.1],
  [-730.18,418.3],[-730.42,422.1],[-731.1,426.3],[-725.36,425.2],[-730.49,431.7])
// Upper and lower planting pockets, leaving the cross path open at u=0.
export const slopeTrees=trees.length
trees.push([-864.25,421.25],[-861.45,420.8],[-861.3,428.15],[-860.65,430.6],
  [-854.18,436.64],[-852.2,443.05],[-850.4,448.4])
export const outerGinkgo=trees.length
trees.push([-721.65,408.61],[-709.66,406.68])
const clamp=(t:number)=>Math.max(0,Math.min(1,t))
export function bridgeY(u:number,v:number,terrain:(x:number,z:number)=>number){
  const end=u<0?-24:25
  const landing=terrain(...bridgePoint(end,v))+.12
  const t=clamp((Math.abs(u)-7)/(Math.abs(end)-7))
  return deck+(landing-deck)*t
}
export const boothZ=451.5
// B's slope starts at AB. Negative offsets run towards the west hall.
const run=Math.hypot(38.3,61.9)
export const northWalk=(u:number,v:number):Point=>[-871.9+(38.3*u-61.9*v)/run,429.6+(61.9*u+38.3*v)/run]
export const hedgeRuns=[[-6,-1],[1.5,8]]
// The planted edge against the west return is visible in R4 and W3.
export const endTrees=trees.length
for(const [u,v] of [[49,-8.7],[54,-10],[59,-8],[62,-10.1]])trees.push(northWalk(u,v))
// A06 and G4 show upright and leaning trunks between the fork and the hall.
// Append here to preserve the deterministic silhouettes of the other trees.
export const eastMaples=trees.length
trees.push([-701.58,464.7],[-700.35,463.46],[-700.97,468.14])
export const forkPines=trees.length
trees.push([-702.32,446.92],[-700.53,445.88],[-701.46,445.21],[-697.64,436.84])
// Skyview shows a continuous canopy between CJ and the west return, then
// smaller groups behind the east hall. Estimated centres, height and spread
// in metres. The two sides of footway 478 are deliberately staggered.
export const rearGrove:[number,number,number,number][]=[
  [-821.6,411,7.2,2.48],[-818,418,8.5,2.83],[-810,429,10.6,3.96],
  [-805,433,12.1,4.49],[-799,429,11.2,4.15],[-794,432,9.9,3.84],
  [-792,427,8.6,2.5],[-783,426,11.6,4.27],[-783,420,9.4,3.81],
  [-777,421,11.8,4.47],[-772,418,8.9,3.12],[-765,418,9.4,3.18],
  [-814,436,9.7,3.64],[-811,441,10.7,3.44],[-804,444,8.7,3.25],
  [-797,439,11.1,3.67],[-789,436,8.6,2.53],[-781,432,7.4,2.11],
  [-695,431,8.6,3.49],[-689,433,10.4,3.76],[-682,430,9.6,3.63],
  [-655,425,10.3,3.58],[-647,427,9.9,3.95],[-640,433,8.8,3.51],
  [-633,441,11.8,4.13],[-629,447,9.9,3.86],[-624,453,10.4,3.73],
  [-620,460,8.3,3.54],[-615,468,9.7,3.7]
]
export const westBank=[44,48,52,56,60,65]
const northHedge=hedgeRuns.map(([a,d])=>[...northWalk(a,-7.37),...northWalk(d,-7.37),...northWalk(d,-8.66),...northWalk(a,-8.66)])
export const priorityPost=northWalk(.64,-5.85)
export const islandOffset=1.17
export const boothX=center(boothZ)+islandOffset
export const armZ=446.6
export const armPost=center(armZ)+4.38
export const surface:ScienceLayout['surface']=(x,z,previous,mode,terrain)=>{
  if(x< -865||x> -635||z<405||z>510)return
  if(z>452&&z<480&&mode==='walk'){
    for(const entrance of entrances){
      const landing=entrance.support(x,z,terrain)
      if(landing!==undefined)return landing
    }
  }
  const [u,v]=bridgeLocal(x,z)
  if(Math.abs(v)<6 && u>=-24&&u<=25){
    const h=bridgeY(u,v,terrain)
    if(mode==='walk'&&previous>h-.55)return h
    if(Math.abs(u)<7)return terrain(x,z)
  }

}
export const blocks:NonNullable<ScienceLayout['blocks']>=(x,z,y,r,head)=>{
  if(x< -857&&x> -871&&z>418&&z<437&&northHedge.some(ring=>inside(ring,x,z,r)))return true
  if((x-priorityPost[0])**2+(z-priorityPost[1])**2<(r+.061)**2)return true
  if(x< -865||x> -599||z<389||z>510)return false
  if(Math.abs(z-398.68+(x+812)*.017)<.07+r&&cjFence.some(([a,b])=>x>a-r&&x<b+r))return true
  if(halls.some(h=>y<h.floor+h.rise*h.levels&&inside(h===east&&y+head<east.floor+3.45?entryRing:h.ring,x,z,r)))return true
  if(z>406&&z<415){
    for(const {at:[a,b],sign,depthScale} of gatePiers){
      const gu=((x-a)*.995-(z-b)*.1)*sign
      const gv=(x-a)*.1+(z-b)*.995
      if(Math.abs(gu)<.94+r&&Math.abs(gv)<1.14*depthScale+r)return true
      if(sign===1&&gu<0&&gu> -3-r&&inside(pierLawn,gu,gv,r))return true
    }
    if(Math.hypot(x-busPost[0],z-busPost[1])<r+.047)return true
  }
  if(x< -822&&x> -853&&z>456&&z<487){
    const u=((x+871.9)*38.3+(z-429.6)*61.9)/run
    const v=((z-429.6)*38.3-(x+871.9)*61.9)/run
    if(u>westBank[0]-r&&u<westBank[westBank.length-1]+r&&v> -7.31-r&&v< -5.46+r)return true
  }
  const offset=x-center(z)
  if(x< -720&&x> -731&&z>=413-r&&z<=435+r){
    if(z>=gateBank[0]-r&&z<=gateBank[gateBank.length-1]+r&&Math.abs(offset+8.38)<.67+r)return true
    if(gateLights.some(([a,b])=>Math.hypot(x-a,z-b)<r+.09))return true
  }
  if(Math.abs(offset-islandOffset)<.735+r&&Math.abs(z-boothZ)<2.91+r)return true
  if(Math.abs(z-armZ)<.06+r&&x>=center(armZ)+islandOffset+.81-r&&x<=armPost+r)return true
  if(Math.abs(z-armZ)<.24+r&&Math.abs(x-armPost)<.18+r)return true
  if(z>=uphillMedian.start-r&&z<=uphillMedian.end+r&&Math.abs(offset-islandOffset)<.07+r)return true
  if(z>=median.start-r&&z<=median.end+r&&Math.abs(x-center(z))<.07+r)return true
  if(Math.abs(x-gateDirectory.x)<.096+r&&Math.abs(z-gateDirectory.z)<gateDirectory.half+r)return true
  if(z>416&&z<420&&Math.abs(offset+4.76)<.215+r&&gateScooters.some(t=>Math.abs(z-t)<.57+r))return true
  if(hasKerbRail(z,offset)&&Math.abs(Math.abs(offset)-4.45)<.06+r)return true
  if(x> -620.14-r&&x< -599.95+r&&z>399.64-r&&z<403.69+r)return true
  if(Math.hypot(x+615.41,z-393.37)<.16+r)return true
  const depth=(x+611.9)*.998789-(z-394.5)*.049201
  const lateral=(x+611.9)*.049201+(z-394.5)*.998789
  if(depth>-.16-r&&depth<6.76+r&&Math.abs(Math.abs(lateral)-1.115)<.15+r)return true
  if(depth>6.42-r&&depth<6.74+r&&Math.abs(lateral)<1.22+r)return true
  if(x> -674&&x< -655&&z>462&&z<480&&courtRings.some(ring=>inside(ring,x,z,r)))return true
  if(z>452&&z<480&&entrances.some(e=>e.blocked(x,z,r)))return true
  if(x< -765&&z>443&&westHedge.some(([a,b])=>
    Math.abs((x-a)*.862-(z-b)*.507)<1.08+r&&Math.abs((x-a)*.507+(z-b)*.862)<.565+r))return true
  if(x> -707&&x< -679&&z>430&&z<448&&eastBeds.some(ring=>inside(ring,x,z,r)))return true
  const pots=eastPots
  if(z>pots.start-pots.radius-r&&z<pots.start+(pots.count-1)*pots.step+pots.radius+r&&
    Math.abs(offset-pots.offset)<pots.radius+r)return true
  if(z>462&&z<470&&x> -704&&x< -698){
    const {x:a,z:b,dx,dz,length,width}=mapleLink
    if(Math.abs((x-a)*dx+(z-b)*dz)<length/2+r&&Math.abs((z-b)*dx-(x-a)*dz)<width/2+r)return true
    for(let i=eastMaples;i<forkPines;i++){
      const dx=x-trees[i][0],dz=z-trees[i][1]
      if(Math.abs(.856*dx-.517*dz)<.79+r&&Math.abs(.517*dx+.856*dz)<.57+r)return true
    }
  }
  if(z>410&&z<469&&rearGrove.some(([a,b,h])=>(x-a)**2+(z-b)**2<(r+h*.017)**2))return true
  if(trees.some(([a,b])=>(x-a)**2+(z-b)**2<(r+.126)**2))return true
  const [u,v]=bridgeLocal(x,z)
  if(nearDivider(u,v,r))return true
  if(u> -11-r&&u< -6+r&&v>6-r&&v<13+r&&inside(plantedRing,u,v,r))return true
  if(Math.abs(v)<6+r&&u> -24-r&&u<25+r){
    if(Math.abs(u)<7 && y+head>deck-.87 && y<deck-.35)return true
    if(Math.abs(u)<7 && Math.abs(u)>5.9-r && y<deck-.4)return true
    if(Math.abs(Math.abs(v)-5.9)<.09+r&&(Math.abs(u)>=7||y>deck-1.1))return true
  }
  return false
}

// The imported approach is a 3.5 m lane. Its edge marking otherwise crosses
// the middle of the two-way pavement. Keep the existing zebra at the mouth.
export const pavingCuts:NonNullable<ScienceLayout['pavingCuts']>=[{
  bounds:[center(404.5)-7.55,404.5,center(480)+7.55,480],
  planes:[[0,1,404.5],[0,-1,-480],[1,-.101,center(0)-7.55],[-1,.101,-center(0)-7.55]]
}]
