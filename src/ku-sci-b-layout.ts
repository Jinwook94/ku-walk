import type {Building} from './geo'
import type {ScienceCut} from './ku-sci-types'

export type Point=[number,number]
// Survey rings in world metres. Keep the same corners for ownership, walls and collision.
const hana=[-938.4,416.2,-907,421.6,-902.5,429.5,-927.3,442.7,-921.8,453.2,-878.7,428.5,-896.1,397.8,-931.7,394.7,-945.8,402]
const health=[-970.1,415.8,-975.8,472.3,-969.6,483,-948.2,470.9,-951.8,464.6,-950.3,426.2,-942,421.5,-951.5,405.1]
// Keep the raw survey key separate from the three observed corners.
// B04/B05 give NW, A09/B05 NE and A09/B06 SE. SW closes the parallelogram.
const mediSurvey=[-881.3,486,-858.1,472.7,-874.6,444.2,-897.7,457.5]
const medi=[-883.86,485.17,-855.1,468.95,-870.04,444.78,-898.8,461]
export const mediPorch={start:1.65,end:26.85,piers:[7.25,21.15]} as const
const asanSurvey=[-930.5,541.2,-850.2,495.2,-859.1,479.7,-886.6,495.4,-899.9,472.3,-902.6,469.8,-905.8,468.3,-908.9,467.5,-912.3,467.4,-916.6,468.4,-920.4,470.7,-923.1,473.5,-924.6,475.7,-925.3,478.1,-925.6,480.7,-924.9,484,-911.4,507.5,-923.4,514.4,-939.4,486.6,-956.4,496.3]
// Preserve the axis of the B07 stairs. The stone wing ends before the
// recessed east curtain wall (C04/C07), then the balconies turn toward B06.
const plazaAxis=edge(asanSurvey,0)
export const asanEnd={stone:78.56,end:97.45,recess:1.56,back:19.05}
const asan=[
  ...plazaAxis.at(0),...plazaAxis.at(asanEnd.stone),...plazaAxis.at(asanEnd.stone,-asanEnd.recess),
  ...plazaAxis.at(asanEnd.end,-asanEnd.recess),...plazaAxis.at(asanEnd.end,-asanEnd.back),
  ...asanSurvey.slice(6)
]
export const asanSide={east:3,slot:10,court:18} as const
export const balcony={left:5.95,right:8.62,depth:1.08} as const
const basic=[-1014.6,557.1,-1012.1,555.6,-1005.8,566.2,-955.8,536.6,-966.6,518.5,-1001.3,539.1,-1009.2,526,-1026.9,536.5]
const industry=[-970.4,655.7,-947.5,641.6,-987.8,576.5,-1010.7,590.6]
const annex=[-916.1,434.3,-918.6,430.9,-926,436.4,-923.5,439.8]

export const halls=[
  {id:'hana',name:'하나과학관 A동',ring:hana,base:37.65,floors:7,step:4.15},
  {id:'health',name:'하나과학관 B동',ring:health,base:38.1,floors:7,step:4.15},
  {id:'medi',name:'메디힐지구환경관',ring:medi,base:32.55,floors:7,step:4.12},
  {id:'asan',name:'아산이학관',ring:asan,base:32.72,floors:6,step:3.85},
  {id:'basic',name:'기초과학관',ring:basic,base:37.48,floors:5,step:3.4},
  {id:'industry',name:'산학관',ring:industry,base:36.29,floors:7,step:3.86}
] as const
export type Hall=typeof halls[number]

// A deeper coping above the last Asan window row is visible at C04
// and in the two upward views. Keep all six storey levels unchanged.
export const roofTop=(h:Hall)=>h.base+h.floors*h.step+(h.id==='asan'?1.94:.47)

function matches(a:number[],b:number[]){
  if(a.length!==b.length)return false
  for(let i=0;i<b.length;i+=2)if(a.every((v,j)=>v===b[(i+j)%b.length]))return true
  return false
}
export function replaces(b:Building){
  if(b[5].length!==1)return false
  return b[4]==='' ? matches(annex,b[5][0]) : halls.some(h=>h.name===b[4]&&matches(h.id==='medi'?mediSurvey:h.id==='asan'?asanSurvey:h.ring,b[5][0]))
}

export function axis(x:number,z:number,X:number,Z:number){
  const length=Math.hypot(X-x,Z-z),dx=(X-x)/length,dz=(Z-z)/length
  return {x,z,dx,dz,length,
    at:(u:number,v=0):Point=>[x+dx*u-dz*v,z+dz*u+dx*v],
    local:(a:number,b:number):Point=>[(a-x)*dx+(b-z)*dz,(b-z)*dx-(a-x)*dz]}
}
export type Axis=ReturnType<typeof axis>
export function edge(r:number[],i:number){
  const j=i*2,k=(j+2)%r.length
  return axis(r[j],r[j+1],r[k],r[k+1])
}
export const lane=axis(-874.9,431.4,-961.8,482.3)
export const north=edge(hana,6),east=edge(hana,5),tech=edge(industry,1),science=edge(asan,0),lab=edge(basic,2)
export const rect=(a:Axis,l:number,r:number,b:number,f:number)=>[a.at(l,b),a.at(r,b),a.at(r,f),a.at(l,f)]
export function cut(a:Axis,l:number,r:number,b:number,f:number):ScienceCut{
  const pts=rect(a,l,r,b,f),xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1])
  const {x,z,dx,dz}=a,u=x*dx+z*dz,v=z*dx-x*dz
  return {bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)],
    planes:[[dx,dz,u+l],[-dx,-dz,-u-r],[-dz,dx,v+b],[dz,-dx,-v-f]]}
}
export const clamp=(k:number)=>Math.min(1,Math.max(0,k))
// The court is on the negative v side. The loading bay is on the positive side.
export const deckTop=(u:number)=>37.42+.43*clamp((u-7)/12)+.52*clamp((u-68)/19)
// Continuous coping, measured from the centre of the lane. Surface, retaining
// wall and lower approach use the same edge so the car park has no buried lip.
export const deckEdge=-1.97,parapet=deckEdge+.36,wallHeight=.84
// Near0. The coarse DEM blends the stair garden with the road. Blend
// back at the two kerbs, keeping the original parapet and lobby levels.
export const hanaApron={start:0,end:7,edge:3.58}
export const apronCut=cut(lane,hanaApron.start,hanaApron.end,parapet,hanaApron.edge)
export function apronLevel(u:number,v:number,terrain:(x:number,z:number)=>number){
  const blend=clamp(u/4.4)*clamp((v+1.33)/.8)*clamp((hanaApron.edge-v)/.62)
  const raw=terrain(...lane.at(u,v))+.08
  return raw+(37.92+.027*v-raw)*blend
}
export function deckSurface(u:number,v:number,terrain:(x:number,z:number)=>number){
  const end=u<12?7:u>83.5?87:undefined
  if(end===undefined)return deckTop(u)
  const join=end===7?12:83.5
  const k=clamp((u-join)/(end-join))
  const lip=end===7?apronLevel(end,v,terrain):terrain(...lane.at(end,v))+.08
  return deckTop(join)*(1-k)+lip*k
}
// B04 and B05 reverse share this podium. Distances run opposite to the upper lane.
export const loadingPorch={origin:83.5,start:5.89,end:13.5,underside:40.73,cap:42.02}
// May B04: outer sliders parked behind the side lights, inner pair closed.
// Width follows the existing jambs. The setback is estimated from Bay0.
export const loadingLobby={left:8.625,right:10.595,front:5.6,rear:7.18,head:40.08}
export const lobbyCut=cut(lane,loadingPorch.origin-loadingLobby.right,loadingPorch.origin-loadingLobby.left,6.38,loadingLobby.rear)
// Short flight against the left jamb, kept clear of the sliding pair.
export const loadingSteps={right:6.62,front:4.66,run:.3,rise:.126,count:4}
// May B04. Local coordinates follow the wall from the left jamb and
// depth from the lane. The bicycle is parallel to the side of the steps.
export const smokingShelter={left:12.83,right:14.33,front:2.78,back:4.02,top:40.29}
export const loadingBike={x:7.22,back:4.55,front:5.43,radius:.214}
export const loadingPot={x:11.94,t:5.46,radius:.21}
export function porchLevel(s:number,t:number){
  const road=deckTop(s)
  return s<70?road:road+(38.14-road)*clamp((t-4.6)/.66)
}
// B08 west. Only the visible descent is modelled, not the garage interior.
export const garage={back:17,mouth:22.4,near:12.3,far:17.4,bed:20.3}
export const garageCut=cut(lab,garage.back,garage.mouth,garage.near,garage.far)
export const courtCut=cut(lab,8,46,.24,18.5)
export const opening=cut(lane,7,87,deckEdge,4.6)
// The recessed delivery lobby sits behind the upper retaining face.
export const loading=cut(lane,52,83.5,4.6,6.38)
export const parking=cut(lane,12,22,-10.5,deckEdge)
export function grade(x:number,z:number){
  // Include the DEM vertices under the enclosing wings. Otherwise the
  // western bays rise well above the base of the condenser cabinets.
  if(x> -951&&x< -910&&z>476&&z<521){
    const [u,v]=serviceBay.local(x,z)
    if(u>0&&u<29&&v> -8&&v<34)return 32.98
  }
  if(x> -960&&x< -871&&z>435&&z<514){
    const [u,v]=lane.local(x,z)
    if(u>10&&u<84&&v< -4&&v> -48)return 32.84+.21*clamp((u-58)/24)
  }
  if(x< -1022||x> -874||z<465||z>627||(z>615&&x> -951))return
  const [u,v]=lab.local(x,z)
  // The last DEM vertex behind the east service bays is at u=57.2.
  // Leaving it at 40 m folds the accessible parking surface up the wall.
  if(u> -8&&u<lab.length&&v> -23&&v<23)return 36.25
  const [a,b]=tech.local(x,z)
  if(a>0&&a<76&&Math.abs(b)<28)return 35.93
  const [l,d]=science.local(x,z)
  if(l>0&&l<92&&d> -20&&d<6&&z<518)return 32.12
}
// Tech east facade coordinates in metres. The raised landing extends past
// the two round supports. The recessed glass line is behind the fascia.
export const entryHall={u:39.15,front:2.91,half:3.28,postV:5.48,soffit:39.13,canopy:6.52}
export const labEntry={a:lab,u:35.4,w:3.15,top:37.48,landing:1.32,n:7,run:.32,rise:.176}
export const labEnd=labEntry.landing+labEntry.n*labEntry.run
export const labSide=.32
// B08 looking north. The narrow garden stair serves the bank, not the
// road behind the hall. The front is measured from the service elevation.
export const labBank={left:46.57,right:54.81,mouth:50.91,width:1.17,front:4.83,run:.32,rise:.15}
// B08 forks between the upper service lane and road 90. Keep the
// diagonal link from road 499 to 441 outside the downhill end of the bed.
// Each cross section gives the distance along the lab and both curb lines.
// The two student lanes turn back at (36.93, 21.63), 0.55 m either side.
// Keep the downhill kerb and the three trunks behind both lanes.
export const forkBed=[
  [34.6,19.95,19.95],[34.82,19.43,20.22],[35.34,18.67,20.4],
  [36.26,17.92,20.5],[37.6,17.21,20.55],[40,16.28,20.61],
  [44,14.94,20.7],[49,13.54,20.81],[53,13.07,20.86],
  [55,13.18,20.69],[56.1,13.84,20.25],[57,15.4,19.41],[57.3,17.71,17.71]
] as const
export const bankEnd=44.5
export const labGuide={u:26.12,v:11.69}
export const labStands=[25.36,27.38]
export const entrancePots=[44.55,45.09,45.63,46.17]
export const stairs=[
  labEntry,
  {a:science,u:57.4,w:8.7,top:33.68,landing:1,n:6,run:1.6/6,rise:.19},
  {a:tech,u:entryHall.u,w:7.76,top:36.29,landing:6.86,n:2,run:.32,rise:.18}
]
export const boothAxis=axis(-881.8,407,-876,418)
export const balconies=edge(asan,asanSide.east)
const mediDoor=edge(medi,1),mediNorth=edge(medi,2),mediWest=edge(medi,3)
// Existing pedestrian signal in the source markings. Extend its shaft only.
export const [signalU,signalV]=north.local(-913.91,392.46)
// Measured faces, shared by the generated masonry and walk clearance.
export const portico={front:.66,soffit:38.74,back:-.72,half:.62,centres:[45,51.4,58.4,64.2]}
export const northBeam=51.46,northCap=44.59
export const posts:[Axis,number,number,number][]=[
  [north,16.95,.06,.52],[north,24.2,.06,.52],
  [tech,35.54,entryHall.postV,.205],[tech,42.49,entryHall.postV,.205],
]
function solid(r:number[],x:number,z:number,radius:number){
  let inside=false
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){
    const a=r[j],b=r[j+1],dx=r[i]-a,dz=r[i+1]-b
    if((b>z)!==(b+dz>z)&&x<a+dx*(z-b)/dz)inside=!inside
    const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz))
    if((a+t*dx-x)**2+(b+t*dz-z)**2<radius*radius)return true
  }
  return inside
}
export const serviceBay=edge(asan,asanSide.court)
export const serviceCut=cut(serviceBay,0,serviceBay.length,0,31.8)
export const courtGarden=[-4.15,1.48,27.38,33.6] as const
export const compressors=[1.6,3.3,8.2,10.1,12.3]
// HanaSouth0, May. The arrival landing is much lower than the side
// pavement. The DEM alone buries the lower two metres of the glass doors.
export const hanaEntry={level:38.36,wall:10.57,back:-3.54,edge:2.48,toe:-.68,
  first:9.87,run:.30,rise:.172,count:12,landing:.45,top:14} as const
export const hanaCut=cut(east,hanaEntry.toe,hanaEntry.top,hanaEntry.back,hanaEntry.edge)
// The ground falls sharply across this verge. Align the wheels along
// the contour and use the same local axes for their collision bounds.
export const hanaCycles=[[-1.39,-.54],[-1.65,-1.99],[-1.79,-3.57]].map(([u,v])=>
  axis(...east.at(u,v),...east.at(u+.32,v+.95)))
export function hanaTread(i:number){
  return hanaEntry.first+i*hanaEntry.run+(i>=6?hanaEntry.landing:0)
}
export function hanaLevel(u:number,v:number,terrain:(x:number,z:number)=>number){
  const {level,toe,first,rise,count}=hanaEntry
  if(u<0)return level+(terrain(...east.at(toe,v))+.115-level)*(u/toe)
  if(u<first)return level
  let steps=1
  while(steps<count&&u>=hanaTread(steps))steps++
  return level+steps*rise
}

// B04 and B05 both show the flexible posts on the court side of the road.
export const markerV=parapet+.64
export const markers=Array.from({length:43},(_,i)=>7.5+1.65*i)
// The south planter follows the end of the parking row before the E01 turn.
export const endBed={left:6.6,right:8.7,back:2.55,front:7.1}
// MedEast0, May. The clipped shrubs start before the uphill pier.
// Keep both the outer path and the narrow passage behind the pier clear.
export const mediHedge={start:14.18,end:19.7,front:4.99,back:5.32}
export const stairGarden={front:4.39,back:9.6,outer:5.76,lampU:5.45,lampV:4.72}
export const upperPosts=[[3.65,-2.65,.095],[3.65,-.49,.095]] as const
export const junction={left:2.2,right:4.42,toe:5.2,start:7.2,run:.33,rise:.16,base:36.18,end:11.6}
export const farMarkers=Array.from({length:15},(_,i)=>8.4+2.7*i)
export const slope=axis(-871.9,429.6,-833.6,491.5)
// B06 and the two adjacent September views show a single grass island.
export const lawn={start:44.4,end:68.25,right:-1.24,left:1.48,tables:[55.2,61.35]} as const
// M0 and M1, September. Leave the passage behind the last pine open.
export const greenwayBeds=[
  {start:50,end:56,edge:9.5,side:1},
  {start:61,end:66,edge:9.5,side:1},
  // Road 499 crosses this row near u=71.45.
  {start:57,end:70,edge:-4.5,side:-1},
  {start:73,end:74,edge:-4.5,side:-1}
] as const
export const gardenLamp=[65.84,9.72] as const
export const pathEnd=77.75
// B06 looking west. Two wide posts, then slim ones along the red paving.
export const pathPosts=[
  [74.79,-3.81,.086],[74.64,-.32,.086],[74.29,.99,.042],[75.19,2.51,.042],
  [75.16,3.58,.042],[74.88,4.97,.042],[74.96,6.19,.042]
] as const
export const slopeCut=cut(slope,12,pathEnd,-4.5,9)
export const west=axis(-1006,514,-972,495)
const westWall=rect(west,0,west.length,-.6,0).flat()
export const planting:[Axis,number,number,number][]=[
  [north,12.7,3.1,6.1],[north,6,3,5.1],[east,17.2,2,4.1],[east,14.6,1.76,4.43],[east,21.62,1.95,4.22],[east,25.7,2,4.7],
  [science,46,5.9,6.4],[science,70.7,2.34,3.6],[science,73,3,3.4],[science,79.8,4.2,8.3],
  [science,85.3,4.38,8.7],[science,91.5,4.12,7.6],[science,96.1,4.02,7.4],
  [tech,12.3,18.6,7.45],[tech,23,17.3,9.1],[tech,30,19,8.8],[tech,43,18,8.6],
  [tech,51,19,10.3],[tech,61,17,10.2],[tech,34.6,18.55,10.9],[tech,48,17.92,11.1],[tech,55.1,18.51,9.7],
  [tech,58,22.4,10.7],[tech,61.3,24.9,11.2],[tech,57.3,28.4,8.1],[tech,60.7,29.9,9.6],[lab,37.32,19.08,3.12],[lab,40.41,18.13,3.48],[lab,45.22,16.54,4.06],
  [lab,39.8,19.76,8.6],[lab,46.9,19.78,10.2],[lab,53.62,19.82,8.85],
  [lab,50.47,16.3,7.8],[lab,55,16.56,8.37],
  [lab,42.8,33.36,9.85],[lab,48.4,33.11,10.41],[lab,53.25,34.28,8.69],
  [lab,16.4,10.6,9.5],[lab,5,14,7.5],[lab,15,16.5,6.3],
  [slope,51,9.85,5.4],[slope,55.7,9.73,5.7],[slope,61,9.81,5.6],[slope,65.1,9.63,6.5],
  [slope,57,-5.15,6.6],[slope,63,-5.3,7.4],[slope,69,-5.2,8.6],[slope,73,-5.3,7.7],
  [west,4,-2,7.2],[west,12,-2,6.8],[west,26,-2,8.3]
]
// T0 to T4 and S0. Leave two table gaps and the mapped road 452 approach open.
export const bankEdge=(v:number)=>62.51+.55*Math.sin((v-19)*.47)
// September CourtSouth2 and LobbySouth0. Leave room behind the
// parking stops and a clear break at the entrance on both sides.
export const industryPlanters=[[10.25,27.9],[48.72,71.42]] as const
export const industryFrames=[12.1,19.86,26.95,49.04,56.58,64.14,71.1] as const
export const industryBikes=[30.83,47.89] as const
export const industryBeds=[[18,27],[29,43],[45,52],[55,61]] as const
// T0–T4. Leave the two breaks through to the planted bank open.
// Both covered and uncovered tables have the same footprint.
export const picnicTables=[[20.5,false],[24,true],[31,true],[35,false],[40,true],[47,true],[50,false]] as const
export const terrace={front:14.14,back:16.54,mid:15.31,lift:.342}
export const terraces=industryBeds.slice(0,3)
// B10. Keep the access aisle and the central flight clear.
export const industryCones=[[25.1,13.94],[30.3,13.94],[35.8,13.94],[43.2,13.94],
  [46.4,13.94],[28.72,7.97],[30.98,7.97],[47.32,7.46],[49.66,7.97]]
const trunks=planting.map(([a,u,d])=>a.at(u,d))
export function blocks(x:number,z:number,y:number,r:number,head:number){
  if(x< -1030||x> -826||z<390||z>659)return false
  const [s,t]=lane.local(x,z)
  if(s>7-r&&s<87+r){
    const approach=s<12||s>83.5
    if(t>deckEdge-r&&t<parapet+r&&(approach?y<41:y+head>deckTop(s)-.45&&y<deckTop(s)+wallHeight))return true
    if(Math.abs(t-3.14)<r+.055&&y<41&&(approach||y>=deckTop(s)-.12)&&farMarkers.some(u=>Math.abs(s-u)<r+.055))return true
    const u=markers[Math.round((s-markers[0])/1.65)]
    if(u!==undefined&&Math.abs(s-u)<.055+r&&Math.abs(t-markerV)<.055+r&&(approach?y<41:y>=deckTop(s)-.12&&y<deckTop(s)+.76))return true
    if(!approach&&t>deckEdge-r&&t<5&&y<deckTop(s)-.68&&(y+head>deckTop(s)-.52||s<12+r||s>22-r||t>3.7-r))return true
  }
  const {origin,start,end,underside,cap}=loadingPorch
  const shelter=smokingShelter
  if(s>origin-shelter.right-r&&s<origin-shelter.left+r&&t>shelter.front-r&&t<shelter.back+r&&
    y<shelter.top&&y+head>deckTop(s))return true
  const lobby=loadingLobby
  const wallU=origin-s
  if(wallU>lobby.left-r&&wallU<lobby.right+r&&t>lobby.front-r&&t<lobby.rear+.12+r&&y<cap){
    return wallU<=lobby.left+r||wallU>=lobby.right-r||t>=lobby.rear-r||y+head>=lobby.head||y<37.8
  }
  if(s>52-r&&s<origin+r&&t>4.04-r&&t<6.38+r&&y<cap){
    const x=origin-s
    if(y+head>=underside||y<37.8)return true
    if(x>start+r&&x<end-r){
      const bike=loadingBike
      if(Math.abs(x-bike.x)<r+.215&&t>bike.back-bike.radius-r&&t<bike.front+bike.radius+r)return true
      if(Math.hypot(x-loadingPot.x,t-loadingPot.t)<r+loadingPot.radius)return true
      const doors=x>7.5-r&&x<11.72+r
      return t>=(doors?lobby.front:5.85)-r
    }
    // The row of side lights has a deep reveal between each pair of piers.
    if(x>end&&x<31.5-r&&(x-end)%3>.9+r&&(x-end)%3<3-r)return t>=5.23-r
    return true
  }
  if(s>12&&s<22&&t> -10.5&&t<deckEdge&&(s<12.12+r||s>21.88-r))return true

  if(y<47&&solid(westWall,x,z,r))return true
  for(const [tx,tz] of trunks)if((x-tx)**2+(z-tz)**2<(r+.12)**2)return true
  const [sx,sz]=north.local(x,z)
  if(Math.abs(sx-signalU)<.076+r&&Math.abs(sz-signalV)<.076+r&&y<50.64)return true
  if(Math.abs(sx-signalU+.94)<.31+r&&Math.abs(sz-signalV+.41)<.31+r&&y<45.1)return true
  for(const [a,u,v,w] of posts){
    const [l,d]=a.local(x,z)
    if(a===tech){
      if(y<entryHall.soffit&&y+head>36.29&&Math.hypot(l-u,d-v)<w+r)return true
    }else if(Math.abs(l-u)<w+r&&Math.abs(d-v)<w+r)return true
  }
  const [bu,bv]=boothAxis.local(x,z)
  if(Math.abs(bu-2.5)<.9+r&&Math.abs(bv)<.61+r&&y<42.78&&y+head>39.2)return true
  const [au,av]=balconies.local(x,z)
  if(au>balcony.left-r&&au<balcony.right+r&&av>0&&av<balcony.depth+r&&y+head>32.72&&y<55.82)return true
  const [mu,mv]=mediDoor.local(x,z)
  if(mv>0&&mv<2.3+r&&y<40.6&&y+head>31){
    if(mu>0&&mu<mediDoor.length&&mv<r+(Math.abs(mu-mediDoor.length/2)<3.55+r ? .235 : .1))return true
    if(mv>1.29-r&&mv<1.95+r&&mediPorch.piers.some(u=>Math.abs(mu-u)<.37+r))return true
    if(mu>mediPorch.start-r&&mu<mediPorch.end+r&&y+head>37.39&&y<38)return true
  }
  // The north return climbs past the first horizontal stone shelf.
  // Test the shelf itself, leaving the low end of the passage open.
  if(y+head>35.92&&y<36.5){
    const [u,v]=mediNorth.local(x,z)
    if(u>-.23-r&&u<mediNorth.length+.23+r&&v>0&&v<.47+r)return true
  }
  if(y+head>35.17&&y<35.6){
    const [u,v]=mediWest.local(x,z)
    if(Math.abs(u-3.4)<2.57+r&&v>0&&v<1.88+r)return true
  }
  const [nu,nv]=north.local(x,z)
  if(nu>11.56-r&&nu<17.49+r&&nv>0&&nv<.68+r&&y<northCap&&y+head>42.2)return true
  const [e,d]=east.local(x,z)
  if(y<42.1&&y+head>36.5){
    if(e>-.39-r&&e<-.29+r&&d> -3.45-r&&d<-.17+r)return true
    if(e>-.3-r&&e<hanaEntry.top+r&&Math.abs(d-2.37)<.072+r)return true
    if(e>1-r&&e<hanaEntry.wall+r&&d< -3.16+r&&d> -3.55-r)return true
    if(e<-.6&&e> -2.6&&d<.7&&d> -4.8)for(const bike of hanaCycles){
      const [u,v]=bike.local(x,z)
      if(Math.abs(u)<.66+r&&Math.abs(v)<.215+r)return true
    }
  }
  if(e>14-r&&e<28+r&&d>3-r&&d<3.14+r)return true
  const [along,across]=slope.local(x,z)
  if(y<41&&y+head>34){
    for(const [u,v,radius] of upperPosts){
      if(Math.hypot(along-u,across-v)<r+radius||Math.abs(along-u+.37)<.23+r&&Math.abs(across-v)<.17+r)return true
    }
    if(Math.hypot(along-17.8,across+10.25)<r+.04)return true
    const {left,right,start,end,toe}=junction
    const inside=(l:number,h:number,a:number,b:number)=>along>l-r&&along<h+r&&across>a-r&&across<b+r
    const bed=stairGarden
    if(inside(mediHedge.start,mediHedge.end,mediHedge.front,mediHedge.back))return true
    if(inside(left-.35,left,start,end)||inside(right,bed.outer,bed.front,bed.back)||inside(right,right+.22,bed.back,end)||
      inside(left,right,end-.13,end)||inside(left,left+.79,6,6.42)||
      inside(left-.08,left,toe,start))return true
  }
  if(along>50-r&&along<74+r&&y<36&&y+head>31){
    for(const bed of greenwayBeds){
      const depth=(across-bed.edge)*bed.side
      if(along>bed.start-r&&along<bed.end+r&&depth> -r&&depth<.68+r)return true
    }
  }
  if(y<36&&Math.hypot(along-gardenLamp[0],across-gardenLamp[1])<r+.094)return true
  if(along>74-r&&along<75.4+r&&y<33){
    for(const [u,v,radius] of pathPosts)if(Math.hypot(along-u,across-v)<r+radius)return true
  }
  if(along>lawn.start-r&&along<lawn.end+r&&across>lawn.right-r&&across<lawn.left+r&&y<35)return true
  const [cu,cv]=serviceBay.local(x,z)
  const [left,right,near,far]=courtGarden
  if(cu>left-r&&cu<right+r&&cv>near-r&&cv<far+r&&y<33.62)return true
  if(cv>0&&cv<1.21+r&&y<34.23&&y+head>32.64&&compressors.some(u=>Math.abs(u-cu)<.6+r))return true
  if(cv>0&&cv<1.66+r&&cu>0&&cu<serviceBay.length&&y<35.54&&y+head>35.18)return true
  const [p,q]=tech.local(x,z)
  if(y<40.2&&y+head>35.5){
    if(q>.41-r&&q<1.94+r&&y<36.86&&industryPlanters.some(([a,b])=>p>a-r&&p<b+r))return true
    if(q>1.62-r&&q<2.11+r&&industryFrames.some(x=>Math.abs(p-x)<.19+r))return true
    if(q>5.24-r&&q<6.56+r&&y<37.32&&industryBikes.some(x=>Math.abs(p-x)<.215+r))return true
    if(p>61-r&&q<18.5+r&&Math.hypot(p-61,Math.min(0,q-17.05))<bankEdge(18.5)-61+r&&y<37.8)return true
    if(p>55-r&&p<61+r&&q>15.65-r&&q<16.54+r&&y<37.8)return true
  }
  if(q>18.5-r&&q<bankEnd+r&&p>56-r&&p<bankEdge(q)+r&&y<37.4&&y+head>34)return true
  if(q>16.54-r&&q<19.4+r&&y<37.4&&y+head>34&&industryBeds.some(([l,d])=>p>l-r&&p<d+r))return true
  if(q>7&&q<15&&y<37&&y+head>35&&industryCones.some(([u,v])=>Math.hypot(p-u,q-v)<r+.13))return true
  if(p>endBed.left-r&&p<endBed.right+r&&q>endBed.back-r&&q<endBed.front+r&&y<37.8&&y+head>34.6)return true
  if(q>0&&q<1.27+r&&y<37.7&&y+head>36.29&&entrancePots.some(u=>Math.abs(p-u)<.26+r))return true
  if(q>0&&q<1+r&&p>33.25-r&&p<33.92+r&&y<37.73&&y+head>36.29)return true
  if(q>0&&q<entryHall.front+r&&Math.abs(p-entryHall.u)<entryHall.half+r&&y<entryHall.soffit&&y+head>36.25)return true
  if(q>0&&q<entryHall.canopy+r&&Math.abs(p-entryHall.u)<7.8+r&&y+head>entryHall.soffit&&y<39.75)return true
  if(p>27.9-r&&p<29.15+r&&q>1-r&&q<4.88+r&&y<37.48&&y+head>35.9)return true
  if(Math.abs(p-29.28)<.175+r&&Math.abs(q-4.83)<.175+r&&y<39.96&&y+head>35.9)return true
  if(Math.abs(q-terrace.mid)<.97+r&&picnicTables.some(([u])=>Math.abs(p-u)<1+r))return true
  const [lu,lv]=lab.local(x,z)
  if(lu>forkBed[0][0]-r&&lu<forkBed[forkBed.length-1][0]+r&&y<38.45&&y+head>34.6){
    for(let i=1;i<forkBed.length;i++){
      const [x,b,f]=forkBed[i-1],[u,l,h]=forkBed[i]
      if(lu<x-r||lu>u+r)continue
      const t=Math.max(0,Math.min(1,(lu-x)/(u-x)))
      if(lv>b+(l-b)*t-r&&lv<f+(h-f)*t+r)return true
    }
  }
  if(lu>labBank.left-r&&lu<labBank.right+r&&lv>0&&lv<labBank.front+r&&y<39.15){
    if(lu<labBank.mouth+r||lu>labBank.mouth+labBank.width-r||lv<labBank.front-1.49+r)return true
  }
  if(y<38&&y+head>36.2){
    if(Math.abs(lu-labGuide.u)<.345+r&&Math.abs(lv-labGuide.v)<.33+r)return true
    if(Math.abs(lv-6.22)<.19+r&&labStands.some(u=>Math.abs(lu-u)<.19+r))return true
  }
  if(lu>garage.back-r&&lu<garage.mouth+r&&lv>garage.near-r&&lv<garage.bed+r&&y<39.04&&y+head>34.9)return true
  const side=Math.abs(lu-labEntry.u)-labEntry.w
  if(lv> -r&&lv<labEnd+r&&side> -r&&side<labSide+r&&y<38.44&&y+head>36.16)return true
  if(lv>0&&lv<.58+r&&lu>18.37-r&&lu<19.36+r&&y<37.13&&y+head>36.2)return true
  if(lv>0&&lv<.65+r&&lu>11-r&&lu<13+r&&y<38.1&&y+head>36.2)return true
  if(lv>0&&lv<.72+r&&y<39.39&&y+head>37.48&&[33.74,36.62].some(x=>Math.abs(lu-x)<.11+r))return true
  if(lv>0&&lv<2.05+r&&lu>32.21-r&&lu<37.79+r&&y+head>39.39&&y<40.07)return true
  const [su,sv]=science.local(x,z)
  if(sv>portico.back-r&&sv<portico.front+r&&y<portico.soffit&&y+head>31.7&&
      portico.centres.some(u=>Math.abs(su-u)<portico.half+r))return true
  if(su>44-r&&su<65.1+r&&sv>0&&sv<.94+r&&y+head>portico.soffit&&y<39.92)return true
  if(sv>0&&sv<.46+r&&su>=64.2-r&&y<39.4&&su<science.length+r&&y+head>32)return true
  if(sv>.5-r&&((sv<2.02+r&&su>66.3-r&&su<67.5+r)||(sv<2.4+r&&su>71.7-r&&su<75.1+r)))return true
  if(su>76.28-r&&su<77.72+r&&sv>0&&sv<1.03+r&&y<33.42&&y+head>32.4)return true
  if(su>asanEnd.stone&&su<asanEnd.end&&sv> -asanEnd.recess&&sv< -asanEnd.recess+.22+r&&y<55.88)return true
  for(const h of halls){
    if(y>=roofTop(h)+.23||!solid(h.ring,x,z,r))continue
    if(h.id==='asan'&&y+head<portico.soffit){
      const [u,v]=science.local(x,z)
      if(u>45+r&&u<64.2-r&&v> -1.28+r)continue
    }
    if(h.id==='hana'){
      const [u,v]=north.local(x,z)
      if(u>17.5+r&&u<23.65-r&&v> -24&&y+head<northBeam-.03)continue
      const [i,j]=east.local(x,z)
      if(i>1+r&&i<hanaEntry.wall-r&&j> -3.16+r&&y+head<41.85)continue
    }
    return true
  }
  return false
}
export function surface(x:number,z:number,prev:number,mode:'walk'|'drive',terrain:(x:number,z:number)=>number){
  if(x< -1030||x> -828||z<390||z>660)return
  const [s,t]=lane.local(x,z)
  if(s>=hanaApron.start&&s<hanaApron.end&&t>=parapet&&t<=hanaApron.edge)return apronLevel(s,t,terrain)
  if(s> -1&&s<6&&t>3.5&&t<19){
    const [u,v]=east.local(x,z)
    if(u>=hanaEntry.toe&&u<=hanaEntry.top&&v>=hanaEntry.back&&v<=hanaEntry.edge)return hanaLevel(u,v,terrain)
  }
  if(mode==='walk'&&s<10&&s>1){
    const [u,v]=slope.local(x,z)
    const {left,right,start,end,toe,run,rise,base}=junction
    if(u>=left&&u<=right&&v>=toe-.75&&v<=end){
      if(v<toe)return terrain(x,z)+.19*clamp((v-toe+.75)/.75)
      if(v<start){
        const low=terrain(...slope.at(u,toe))+.19
        return low+(base-low)*(v-toe)/(start-toe)
      }
      return base+rise*Math.min(3,1+Math.floor((v-start)/run))
    }
  }
  if(mode==='walk'&&x< -937&&z>580&&z<625){
    const [u,v]=tech.local(x,z)
    if(v>=terrace.front&&v<=terrace.back&&terraces.some(([l,r])=>u>=l&&u<=r))return terrain(x,z)+terrace.lift
    // Taper at the ends of the paved shoulder to meet the base terrain.
    if(u>16&&u<54&&v>12&&v<17.6){
      const ramp=clamp(Math.min(u-16,54-u,v-12,17.6-v))
      return terrain(x,z)+.23*ramp
    }
  }
  const [lu,lv]=lab.local(x,z)
  if(lu>=labBank.mouth&&lu<=labBank.mouth+labBank.width&&lv<=labBank.front&&lv>labBank.front-1.49){
    return terrain(...lab.at(labBank.mouth+labBank.width/2,labBank.front))+
      labBank.rise*Math.min(4,1+Math.floor((labBank.front-lv)/labBank.run))
  }
  const {left,right,front,rear}=loadingLobby
  if(s>loadingPorch.origin-right&&s<loadingPorch.origin-left&&t>=front&&t<rear)return 38.14
  const steps=loadingSteps
  if(s>=loadingPorch.origin-steps.right&&s<loadingPorch.origin-loadingPorch.start&&t>=steps.front&&t<5.9){
    return 38.14+steps.rise*Math.min(steps.count,1+Math.floor((t-steps.front)/steps.run))
  }
  if(s>52&&s<loadingPorch.origin-loadingPorch.start&&t>4.6&&t<6)return porchLevel(s,t)
  if(s>=12&&s<=22&&t>=-10.5&&t<deckEdge){
    const ground=terrain(...lane.at(s,-10.5))+.08
    return 33.05+(ground-33.05)*(deckEdge-t)/(10.5+deckEdge)
  }
  if(s>=7&&s<=87&&t>=deckEdge&&t<=4.6){
    if(prev<deckTop(s)-2&&s>=12&&s<=22)return 33.05
    return deckSurface(s,t,terrain)
  }
  for(const {a,u,w,n,run,top,landing,rise} of stairs){
    const [l,d]=a.local(x,z)
    if(Math.abs(l-u)>w||d<(a===science?-1.4:0)||d>landing+n*run)continue
    // Horizontal treads disappear into the uphill side of the plaza.
    // Use the same plane for the visible stone and the walking surface.
    const tread=top-rise*Math.max(0,Math.floor((d-landing)/run))
    return Math.max(tread,terrain(x,z))
  }
}
