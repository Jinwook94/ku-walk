import type {Building} from './geo'
import type {ScienceCut,ScienceLayout} from './ku-sci-types'

export type Point=[number,number]
export type Rect=[number,number,number,number]
const c=Math.sqrt(.75)
export const world=(u:number,v:number):Point=>[-800+c*u+.5*v,800-.5*u+c*v]
export const local=(x:number,z:number):Point=>[c*(x+800)-.5*(z-800),.5*(x+800)+c*(z-800)]
export const normal=(du:number,dv:number):[number,number,number]=>[c*du+.5*dv,0,-.5*du+c*dv]
export const clamp=(t:number)=>Math.min(1,Math.max(0,t))
export const pad:Rect=[-60,34,-219,68]
const [l,r,n,f]=pad
const origin=local(0,0)
export const opening:ScienceCut={
  bounds:[world(l,n)[0],world(r,n)[1],world(r,f)[0],world(l,f)[1]],
  planes:[[c,-.5,l-origin[0]],[-c,.5,origin[0]-r],[.5,c,n-origin[1]],[-.5,-c,origin[1]-f]]
}
export const robot:Point[]=[[-60.5,54],[-55.5,59.3],[-59.8,63.3],[-55.4,67.9],[-64.7,76.6],[-53.1,88.8],[-41.2,77.6],[-37.6,81.4],[-14.9,59.9],[-39.4,34.1]]
const footprints:[string,number,number,number][]=[
  ['공학관',-916.1,678.4,16],['창의관',-834.4,771.7,8],
  ['신공학관',-780.5,821,8],['로봇융합관',-825.4,877,22]
]
export function replaces(b:Building){
  const ring=b[5][0]
  return footprints.some(([name,x,z,len])=>b[4]===name&&ring.length===len&&ring[0]===x&&ring[1]===z)
}

// The rock-side drive goes under the engineering wing, not through a lobby.
export const masses:Rect[]=[
  [-40,-17,-210,-163],[-80,-56,-163,-144],[-49,9,-163,-144],
  [-15,12,-117,-42],[-24,7,-35,28]
]
export const entries:Rect[]=[[-17,-10,-184,-165],[12,14,-101,-92],[7,9,-9,2]]
// Width across the gable, then distance along the ridge from the exposed end.
export const shelter=(a:number,b:number):Point=>[-27+.6*a-.8*b,34.8+.8*a+.6*b]
export const courtBeds:Rect[]=[[-47.85,-40.15,-175.22,-173.05],[-51.47,-50.42,-174.66,-171.86]]
export const courtVents=[[-200.4,-192.8,5],[-184.6,-173.4,7]] as const
export const vent:Rect=[8,15,18.15,28]
export const porchY=32.71
// Exposed bank beside the bend opposite the laboratory nameplate.
export const bank:Rect=[-51.1,-43.3,-137.5,-132.6]
export const posts:Point[]=[[-40.8,-211.1],[-47.45,-211.45],[-10,-183],[-10,-166]]
for(let v=-138;v<=-114;v+=4)posts.push([-21.5,v])
posts.push([-20,-139.85],[-20,-142.6])
export const trees:Point[]=[[18,-176],[25,-182],[35,-180],[22,-172],[-57,-176],[-57,-189],
  [-37,-134],[-31,-132],[5,-133],[10,-129],[20,-121],[16,-78],[16,-57],[16.9,13.1],[13.5,-18],
  [-29,-94],[-28,-77],[-27,-56],[-33,-35],[-34,-16],[-34,4],[-28,25],[-9,51],
  [-42,-200],[-42.8,-175.6],[-56,-171],[-56,-184],[-57,-199],[-44.8,-135.25],
  [-35,-136],[-40,-137],[-12,49],[-3,48],[4,49],[11,48],[18,49],[-10,55],[-25,-135],[-14,-135],[-4,-136],[-15.8,54.2],[2,43.2],[9,43],[15,44],[-33,31],[-37,29],[-42,30],[-41.7,-173.3],[-45.5,-174.65],[-47.35,-174.35],
  [-50.82,-174.15],[-51.15,-172.45]]
for(let u=-17;u< -3;u+=2)posts.push([u,-140.1])
export const roadside:Point[]=[[15.65,27.35],[15.7,17.9],[19.7,8.5]]
export function contains([a,b,g,h]:Rect,u:number,v:number,p=0){
  return u>a-p&&u<b+p&&v>g-p&&v<h+p
}
const [portalStart,portalEnd]=[robot[9],robot[8]]
const du=portalEnd[0]-portalStart[0],dv=portalEnd[1]-portalStart[1],span=Math.hypot(du,dv)
// Local axes for the glass parapet and name stone left of the doors.
export const forecourt=(s:number,d:number):Point=>[
  portalStart[0]+du*(.5+s/span)+dv*d/span,
  portalStart[1]+dv*(.5+s/span)-du*d/span
]
export const portalPier={offset:5.1,depth:2.39,halfWidth:.095}
export const lightwell:Rect=[5.5,11,.15,5.6]
function robotSolid(u:number,v:number,radius:number){
  if(u> -13||v<32)return false
  const along=((u-portalStart[0])*du+(v-portalStart[1])*dv)/span
  const front=((u-portalStart[0])*dv-(v-portalStart[1])*du)/span
  if(contains(lightwell,along-span/2,front,radius))return true
  if(front>=0&&front<portalPier.depth+radius&&Math.abs(Math.abs(along-span/2)-portalPier.offset)<portalPier.halfWidth+radius)return true
  if(front>=0&&Math.abs(along-span/2)<6.1+radius&&front<1.43+radius)return true
  let inside=false
  for(let i=0;i<robot.length;i++){
    const [a,b]=robot[i],[x,z]=robot[(i+1)%robot.length],dx=x-a,dz=z-b
    const along=((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)
    const t=clamp(along)
    if((a+t*dx-u)**2+(b+t*dz-v)**2<radius**2)return true
    if((b>v)!==(z>v)&&u<a+dx*(v-b)/dz)inside=!inside
  }
  return inside
}
// Clip the west landing to B's surveyed Industry wall and the south
// landing to the bend of Engineering. Use the same outline for both levels.
const end=local(-947.5,641.6),next=local(-987.8,576.5)
const west=end[0]+(-217-end[1])*(next[0]-end[0])/(next[1]-end[1])
export const bridge:Point[]=[[west,-217],[-32,-217],[-32,-210],[-40,-210],end]
const edges=bridge.map(([u,v],i)=>{
  const [x,z]=bridge[(i+1)%bridge.length],length=Math.hypot(x-u,z-v)
  // Effective wall includes the landing reveals and side rails.
  const inset=i===4?.38:i===2?.32:.12
  return {u,v,a:(v-z)/length,b:(x-u)/length,inset}
})
function clearance(u:number,v:number,inside=false){
  let d=Infinity
  for(const edge of edges)d=Math.min(d,edge.a*(u-edge.u)+edge.b*(v-edge.v)-(inside?edge.inset:0))
  return d
}
export const deck=40.15
export const postTop=(v:number)=>v< -200?deck-.45:v< -150?38.4:36.25
export const blocks:NonNullable<ScienceLayout['blocks']>=(x,z,y,p,head)=>{
  if(x< -1000||x> -728||z<570||z>920)return false
  const [u,v]=local(x,z)
  if(y+head>deck-.45&&y<deck+3.55){
    const d=clearance(u,v)
    if(d> -p&&(y<deck-.1||clearance(u,v,true)<p||y+head>deck+3.25))return true
  }
  if(robotSolid(u,v,p)||masses.some(q=>contains(q,u,v,p))||entries.some(q=>contains(q,u,v,p)))return true
  if(contains([-10,5,-42,-35],u,v,p)&&y+head>33.5&&y<37.8)return true
  if(contains([-56,-49,-163,-144],u,v,p)&&y+head>38.9)return true
  if(contains([7,8.7,-34,26],u,v,p)&&Math.abs((v+34)%2.7-1.35)<.76+p)return true
  if(contains(vent,u,v,p)||contains(bank,u,v,p))return true
  if(contains([-25,-22.82,-141.82,-141.74],u,v,p)||contains([-19.44,-19.36,-143.5,-142.38],u,v,p))return true
  if(contains([-29,-24.4,-144,-143.44],u,v,p)||contains([-24.4,-18,-144,-143.59],u,v,p))return true
  if(contains([-31.6,-31.1,-93,18],u,v,p)||contains([-22.95,-22.77,-135,-118],u,v,p))return true
  if(contains([8.9,9.25,5.8,18.15],u,v,p)||contains([14.1,16,-93.1,-92.98],u,v,p))return true
  if(contains([-15,7,28,29.38],u,v,p)||contains([0,3,0,6],.6*(u+27)+.8*(v-34.8),-.8*(u+27)+.6*(v-34.8),p))return true
  if(contains([-60,-49.9,-209.72,-209.4],u,v,p))return true
  if(contains([-60,-54.69,-201,-165],u,v,p))return true
  if(contains([-42.8,-40,-206.6,-202.4],u,v,p))return true
  if(courtBeds.some(q=>contains(q,u,v,p)))return true
  if(contains([-42.24,-42.16,-187.2,-176.42],u,v,p))return true
  if((u+40.52)**2+(v+190.8)**2<(p+.41)**2)return true
  if(contains([9.6,11.4,6,16.4],u,v,p))return true
  if(contains([13.6,15.4,-90.24,-89],u,v,p))return true
  if(roadside.some(([a,b])=>(a-u)**2+(b-v)**2<(p+.13)**2))return true
  if(posts.some(([a,b])=>y<postTop(b)&&(a-u)**2+(b-v)**2<(p+(b< -200?.35:.14))**2))return true
  return trees.some(([a,b])=>(a-u)**2+(b-v)**2<(p+.2)**2)
}

// Keep the two imported OSM flights (#680, #792) in control of their
// own treads. Blend the adjoining pavement into their DEM-based landings.
const flights=[
  [local(-875.4,698.6),local(-849.6,684.4)],
  [local(-887.5,689.7),local(-875.3,710.5)]
]
function stepDistance(u:number,v:number){
  if(v< -147||v> -107||u< -31||u>24)return Infinity
  let distance=Infinity
  for(const [[a,b],[x,z]] of flights){
    const dx=x-a,dz=z-b
    const along=((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)
    const t=clamp(along)
    const d=Math.hypot(a+t*dx-u,b+t*dz-v)
    if(along>=0&&along<=1&&d<=.85)return 0
    distance=Math.min(distance,d)
  }
  return distance
}

// The imported treads use the DEM, while the upper terrace is a surveyed
// level. Match the last step before climbing gently to the rear promenade.
function stairAprons(u:number,v:number,height:number){
  if(u< -29||u>22||v< -137||v> -80)return height
  if(v>=-119&&u< -11){
    const lateral=clamp((8-Math.abs(u+20.46))/5.5)
    const join=clamp((v+119)/3.8)*lateral
    const top=33.15+.4*clamp((-v-80)/60)
    const slope=30.92+(top-30.92)*clamp((v+114.5)/29.5)
    height+=(slope-height)*join
  }
  // Follow the four runs of road 680. Blend towards the natural grade
  // beyond the verge, leaving the existing tread mesh and height provider.
  const offset=Math.abs(v+125.51-(u+14.6)*.6/29.45)
  if(offset<10&&u> -20&&u<21){
    const along=clamp((u+20)/5.4)*clamp((21-u)/6.15)
    const weight=clamp((10-offset)/8.4)*along
    const grade=30.6-.76*clamp((u+14.6)/7.36)-1.49*clamp((u+7.24)/7.36)
      -clamp((u-.12)/7.36)-.77*clamp((u-7.48)/7.37)
    height+=(grade-height)*weight
  }
  return height
}

// A terrace at the third floor wraps behind the lower street-level façades.
export function level(u:number,v:number,base:number){
  const edge=clamp(Math.min((u-l)/6,(r-u)/3,(v-n)/6,(f-v)/6))
  const court=32+2.8*clamp((-u-6)/34)
  const low=25-.45*clamp((v+91)/56)+2.65*clamp((v-28)/11)*clamp((25-u)/35)
  const rear=33.15+clamp((-v-80)/60)*.4
  const terrace=clamp((-u+3)/17)*clamp((34-v)/10)
  const south=low+(rear-low)*terrace
  const slope=clamp((-v-116)/37)
  const robotCourt=clamp((v-28)/8)*clamp((19-u)/22)*clamp((u+50)/12)
  // Behind the corner kerb the planted bank rises away from the lane.
  const rise=2.65*clamp((u+9)/9)*clamp((22-u)/6)*clamp((v-41)/8)
  // Continue the court's crossfall underneath the screen, away from the
  // high rear landing. The change of grade begins under the building.
  const apron=clamp((u+23)/8)*clamp((v-24)/4)*clamp((36-v)/3)*clamp((16-u)/9)
  const grade=24.55+2.65*clamp((19-u)/22)+.2*clamp((v-28)/8)*clamp((u+3)/10)
  const woodland=clamp((-u-55)/2.4)*clamp((v+202)/3)*clamp((-v-164)/8)
  const target=south+(court-south)*slope+(27.2-south)*robotCourt+rise+woodland*3.8
  if(apron>0)return base+(target+(grade-target)*apron-base)*edge
  const height=stairAprons(u,v,base+(target-base)*edge*clamp((stepDistance(u,v)-1.5)/5.5))
  // Keep the doors on a single landing, blending out before road 792.
  if(v< -148||v> -136||u< -29.6||u> -15)return height
  const landing=clamp(Math.min((u+29.6)/4.6,(-15-u)/3.4,(v+148)/4,(-138-v)/4))
  const approach=height+(porchY-height)*landing
  // Entry onto the imported flight changes height providers. Approach its
  // actual first tread from both edges instead of snapping down at the lip.
  const tread=clamp((v+142)/2.65)*clamp((2.6-Math.abs(u+20.65))/1.6)*clamp((-136-v)/2)
  return approach+(31.96-approach)*tread
}
// Stair treads and the side ramp share the same continuous high landing.
export function entranceRise(u:number,v:number){
  if(u<12||u>=17.4||v< -101||v> -91)return 0
  if(v> -93)return .36*clamp((17.4-u)/3.2)
  return u<15?.36:u<15.45?.24:u<15.9?.12:0
}
export const surface:NonNullable<ScienceLayout['surface']>=(x,z,previous,mode,terrain)=>{
  if(x< -1000||x> -728||z<570||z>920)return
  const [u,v]=local(x,z)
  if(mode==='walk'&&Math.abs(previous-deck)<.55&&clearance(u,v)>0)return deck
  if(stepDistance(u,v)===0)return
  if(contains(pad,u,v))return level(u,v,terrain(x,z))+entranceRise(u,v)
}
