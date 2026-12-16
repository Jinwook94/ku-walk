// Naver panoramas EI6JnaVHAskIjvBHhfOWLg, 0qowY7R2rqTKfdMoh7zt6A and
// lapdy3fxGdi7wOrh5chlLg. Anchors follow the hall's imported footprint.
export const centennialName='백주년기념삼성관'
type Point=readonly [x:number,z:number]
type Ground=(x:number,z:number)=>number
function frame(start:Point,end:Point) {
  const w=Math.hypot(end[0]-start[0],end[1]-start[1])
  const dx=(end[0]-start[0])/w,dz=(end[1]-start[1])/w
  return {start,end,w,dx,dz}
}
function entrance(start:Point,end:Point,u:number,span:number,apron:number,landing:number,floor:number,steps:number) {
  return {...frame(start,end),u,span,apron,landing,floor,steps,depth:3.23}
}
export const centennialFront=entrance([-109.8,53.2],[-86.1,72.6],5.72,5.8,3.05,29.74,30.31,4)
export const centennialRear=entrance([-118,-25.1],[-153.3,17.6],25.62,5.95,4.33,34.39,35.84,10)
export const centennialSide=entrance([-53.1,29.6],[-118,-25.1],36.04,5.86,4.68,32.98,31.90,8)
export const centennialEntrances=[centennialFront,centennialRear,centennialSide] as const
export const centennialEastArcade={...frame([-86.1,72.6],[-66.4,48.7]),from:.35,to:18.63,bays:5}
export const centennialSouthArcade={...centennialFront,from:11.65,to:30.22,bays:5}
export const centennialArcades=[centennialSouthArcade,centennialEastArcade] as const

type Frame=ReturnType<typeof frame>
export function centennialPoint(f:Frame,u:number,d:number):[number,number] {
  return [f.start[0]+f.dx*u+f.dz*d,f.start[1]+f.dz*u-f.dx*d]
}
function local(f:Frame,x:number,z:number) {
  const dx=x-f.start[0],dz=z-f.start[1]
  return [dx*f.dx+dz*f.dz,dx*f.dz-dz*f.dx]
}
// Naver w3pMNkIDar3ylH7EruLDvQ, looking along the colonnade. The brick
// terrace meets the lowest landing. Only the approaches descend to the plaza.
export const centennialBrickLift=.222
export const centennialGradeBounds=[-147,23,-49,119] as const
export function centennialGrade(x:number,z:number,survey:Ground) {
  const [left,top,right,bottom]=centennialGradeBounds
  if(x<left || x>right || z<top || z>bottom)return
  const [u,d]=local(centennialFront,x,z)
  const blend=(n:number)=>{
    const t=Math.max(0,Math.min(1,n))
    return t*t*(3-2*t)
  }
  // The small return around the corner ends before the museum entrance.
  const front=blend((u+18)/10)*blend((61-u)/20)*blend((d+33)/21)*blend((16-d)/12)
  const corner=blend((u-12)/11)*blend((54-u)/15)*blend((d+14)/10)*blend((29-d)/13)
  const weight=Math.max(front,corner)
  if(!weight)return
  const level=centennialFront.landing-centennialBrickLift
  return weight===1?level:level*weight+survey(x,z)*(1-weight)
}

export const centennialCourt:[number,number][]=[
  [-115.95,51.78],[-105.02,57.50],[-85.87,72.86],[-89.96,83.12],
  [-104.08,72.38],[-118.01,60.46],
]
function onCourt(x:number,z:number){
  let inside=false
  for(let i=0,j=centennialCourt.length-1;i<centennialCourt.length;j=i++){
    const [a,b]=centennialCourt[i],[c,d]=centennialCourt[j]
    if((b>z)!==(d>z) && x<a+(z-b)*(c-a)/(d-b))inside=!inside
  }
  return inside
}

export function centennialView(entry:typeof centennialFront,distance:number) {
  return [...centennialPoint(entry,entry.u,-distance),Math.atan2(entry.dz,-entry.dx)] as const
}
export const centennialStreetView=[-103.15,80.66,-3.069] as const
export const centennialTrees = [
  [-81.7,-1.6,10.2,'소나무'],[-72.8,5.4,9.8,'소나무'],
  [-72.7,-1.8,9.0,'소나무'],[-67.5,1.6,9.4,'소나무'],[-64.3,7.4,8.5,'소나무'],
  [-76.0,-10.0,9.45,'소나무'],[-73.18,-6.03,7.3,''],[-140.5,-7.7,8.5,'소나무'],
  [-68.8,-3.0,8.4,'은행나무'],[-64.5,.98,8.65,'은행나무'],[-60.26,4.92,8.2,'은행나무'],
  [-55.95,8.88,8.45,'은행나무'],[-51.66,12.8,7.8,'은행나무'],
  [-82.0,-17.1,8.73,'소나무'],[-85.4,-20.33,9.1,'소나무'],[-89.07,-23.42,8.84,'소나무'],
  [-149.05,3.24,7.5,'소나무'],[-114,55.3,8.4,'소나무'],
] as const
export const centennialLabels = [
  {text:'CENTENNIAL MEMORIAL SAMSUNG HALL',background:'transparent',ink:'#373a36',width:4.85,height:.22},
  {text:'백주년기념삼성관',caption:'CENTENNIAL MEMORIAL SAMSUNG HALL',background:'transparent',ink:'#3f403a',width:4.90,height:.56},
  {text:'THE CRIMSON STORE',background:'#401527',ink:'#fff6ec',width:2.45,height:.31},
  {text:'K O R E A   U N I V E R S I T Y',background:'transparent',ink:'#38262a',width:3.94,height:.31},
  {text:'KOREA',background:'transparent',ink:'#f6ead7',width:.31,height:.12},
  {text:'KOREA',background:'transparent',ink:'#852236',width:.31,height:.12},
  {text:'크림슨스토어',caption:'THE CRIMSON STORE',background:'#eee0ec',ink:'#7f233c',width:.65,height:.31},
  {text:'KU',background:'transparent',ink:'#fff5e3',width:.09,height:.075},
  {text:'百 年 史 展 示 室',caption:'KOREA UNIVERSITY HISTORY HALL',background:'transparent',ink:'#ecd29b',width:2.24,height:.41},
  {text:'INFORMATION',background:'transparent',ink:'#e6dcbd',width:1.58,height:.22},
  {text:'보성전문학교',caption:'Bosung College',background:'transparent',ink:'#e2c294',width:1.66,height:.32},
  {text:'고려대학교',caption:'Korea University',background:'transparent',ink:'#e2c294',width:1.66,height:.32},
  {text:'기증자기념물',background:'transparent',ink:'#695c4c',width:1.61,height:.24},
  {text:'1F',caption:'백년사전시실',background:'#3b4446',ink:'#f1e9cc',width:.83,height:.67},
  {text:'2F',caption:'역사민속 · 고미술',background:'#3b4446',ink:'#f1e9cc',width:.83,height:.67},
  {text:'3F',caption:'현대미술 · 고고',background:'#3b4446',ink:'#f1e9cc',width:.83,height:.67},
  {text:'4F',caption:'인촌기념전시실',background:'#3b4446',ink:'#f1e9cc',width:.83,height:.67},
] as const

export function centennialStepY(entry:typeof centennialFront,d:number) {
  const progress=Math.min(1,Math.max(0,(d+entry.apron-.48)/(entry.apron-.48)))
  const step=Math.floor(progress*entry.steps+1e-7)
  return entry.landing+(entry.floor-entry.landing)*step/entry.steps
}

export function centennialArcadeLevel(arcade:typeof centennialEastArcade | typeof centennialSouthArcade,u:number,ground:Ground) {
  return ground(...centennialPoint(arcade,u,-.56))+.24
}

function closeToHall(x:number,z:number) {
  return x> -157 && x< -47 && z> -29 && z<84
}

export function centennialHeight(x:number,z:number,ground:Ground,previous=0) {
  if(!closeToHall(x,z)) return
  const [su,sd]=local(storeFrame,x,z)
  const [eu,ed]=local(centennialEastArcade,x,z),mu=eu-museumEnd+3.75
  if(ed>=museumDepth){
    const elevated=gallerySurface(mu,ed,previous,0)
    if(elevated!==undefined)return elevated
  }
  if(ed>=museumDepth && lobbyAllows(mu,ed,0))return museumFloor
  if(Math.abs(mu)<3.5 && ed>=-1.58 && ed<museumDepth)return museumStep(mu,ed)
  if(su>=crimsonStore.left && su<=crimsonStore.right && sd>=-.21 && sd<crimsonStore.depth)return crimsonStore.floor
  if(su>0 && su<storeFrame.w && sd<0 && sd>-3.36)return ground(x,z)+.251
  for(const entry of centennialEntrances) {
    const [u,d]=local(entry,x,z)
    if(Math.abs(u-entry.u)<entry.span/2+.04 && d>=-entry.apron && d<entry.depth) return centennialStepY(entry,d)
  }
  for(const arc of centennialArcades) {
    const [u,d]=local(arc,x,z)
    if(u>arc.from && u<arc.to && d>=-1.03 && d<2.56) return centennialArcadeLevel(arc,u,ground)
  }
  if(onCourt(x,z))return ground(x,z)+centennialBrickLift
}

export function centennialAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if(!closeToHall(x,z)) return false
  const [su,sd]=local(storeFrame,x,z)
  const [eu,ed]=local(centennialEastArcade,x,z)
  if(ed>=museumDepth && y>=museumFloor-.1 && y<=museumFloor+museumStops[3]+.08 && headroom<2.14){
    const elevated=gallerySurface(eu-museumEnd+3.75,ed,y,radius)
    if(elevated!==undefined && Math.abs(elevated-y)<.06)return true
  }
  if(y>museumFloor-.52 && y+headroom<museumFloor+3.14 && museumPassage(eu-museumEnd+3.75,ed,radius))return true
  if(y>crimsonStore.floor-.55 && y+headroom<crimsonStore.floor+2.72 && storePassage(su,sd,radius))return true
  for(const entry of centennialEntrances) {
    const [u,d]=local(entry,x,z)
    if(Math.abs(u-entry.u)+radius<entry.span/2 && d>=-.21-radius && d+radius<entry.depth &&
       y>entry.floor-.48 && y+headroom<entry.floor+4.20) return true
  }
  for(const arc of centennialArcades) {
    const [u,d]=local(arc,x,z)
    if(u-radius<=arc.from || u+radius>=arc.to || d<-.18-radius || d+radius>=2.57) continue
    const level=centennialArcadeLevel(arc,u,ground)
    if(y<level-.32 || y+headroom>level+4.00) continue
    if(d-radius<.82 && d+radius>-.32 && isArcadePier(arc,u,radius)) continue
    return true
  }
  return false
}

function isArcadePier(arc:typeof centennialEastArcade | typeof centennialSouthArcade,u:number,radius:number) {
  const cell=(arc.to-arc.from)/arc.bays
  return Math.abs((u-arc.from)-Math.round((u-arc.from)/cell)*cell)<.48+radius
}

export function centennialExteriorBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(!closeToHall(x,z)) return false
  const [su,sd]=local(storeFrame,x,z)
  if(y>crimsonStore.floor-.94 && y<crimsonStore.floor+2.72) {
    const [eu,ed]=local(centennialEastArcade,x,z),mu=eu-museumEnd+3.75
    if(bayBlocks(su-2.23,sd,radius) || bayBlocks(mu+5.98,ed,radius))return true
    if(Math.abs(mu)<3.75 && ed>-.18-radius && ed<museumDepth && !museumPassage(mu,ed,radius))return true
    if(Math.abs(su-5.14)<.36+radius && Math.abs(sd+.44)<.22+radius)return true
    for(const bike of storeCycles) {
      const a=su-bike.u,b=sd-bike.d,c=Math.cos(bike.angle),s=Math.sin(bike.angle)
      if(Math.abs(a*c+b*s)<.91+radius && Math.abs(b*c-a*s)<.22+radius)return true
    }
    if(su>crimsonStore.left && su<crimsonStore.right && sd>-.19-radius && sd<crimsonStore.depth &&
       !storePassage(su,sd,radius))return true
  }
  for(const entry of centennialEntrances) {
    const [u,d]=local(entry,x,z),side=Math.abs(u-entry.u)
    if(side+radius>entry.span/2 && side-radius<entry.span/2+.50 && d> -entry.apron-radius &&
       d<.32 && y<Math.max(entry.floor,entry.landing)+1.37) return true
  }
  for(const arc of centennialArcades) {
    const [u,d]=local(arc,x,z)
    if(u>arc.from-.47-radius && u<arc.to+.47+radius && d>-.34-radius && d<.83+radius &&
       y<centennialArcadeLevel(arc,u,ground)+4.18 && isArcadePier(arc,u,radius)) return true
  }
  return false
}

export const centennialOpenings = centennialEntrances.map(entry=>{
  const w=entry.span/2+.08
  const points=[[-w,-entry.apron],[w,-entry.apron],[w,entry.depth],[-w,entry.depth]]
    .map(([u,d])=>centennialPoint(entry,entry.u+u,d))
  const bounds=[Math.min(...points.map(([x])=>x)),Math.min(...points.map(([,z])=>z)),
    Math.max(...points.map(([x])=>x)),Math.max(...points.map(([,z])=>z))] as [number,number,number,number]
  const planes=points.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=points[(i+1)%points.length]
    return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
  })
  return {bounds,planes}
})

// H6PN / 0o_kOM: first bay of four immediately past the projecting stair
// tower. Keep separate from the three stepped museum entrances.
export const storeFrame=frame([-66.4,48.7],[-53.1,29.6])
export const crimsonStore={left:5.12,right:17.92,door:6.72,depth:7.56,floor:30.065,bay:3.20}
export const storePoint=(u:number,d:number)=>centennialPoint(storeFrame,u,d)
export const storeIslands=[
  [9.04,2.55,2.01,1.12],[9.04,4.65,2.01,1.12],
  [13.43,2.55,2.51,1.12],[13.43,4.65,2.51,1.12],
] as const
export const storeCycles=[{u:10.94,d:-1.14,angle:-.22},{u:12.01,d:-1.18,angle:2.77}]
const storeHeading=Math.atan2(storeFrame.dz,-storeFrame.dx)
export const storeStreetView=[...storePoint(8.28,-7.01),storeHeading+.145] as const
export const storeShelfView=[...storePoint(6.84,1.29),storeHeading-Math.PI*.28] as const
export const storeCounterView=[...storePoint(11.08,5.99),storeHeading+Math.PI-.32] as const

function storePassage(u:number,d:number,r:number) {
  const {left,right,door,depth}=crimsonStore
  if(u<left+.1+r || u>right-.1-r || d<-.32-r || d>depth-.57-r)return false
  const offset=Math.abs(u-door)
  if(d<.34+r && offset>.91-r)return false
  if(d<1.14+r && offset>.91-r && offset<1.1+r)return false
  if(u<left+.67+r || u>right-.67-r)return false
  return !storeIslands.some(([x,z,w,h])=>Math.abs(x-u)<w/2+r && Math.abs(z-d)<h/2+r)
}

export function centennialPedestrianOnly(x:number,z:number) {
  if(!closeToHall(x,z))return false
  const [u,d]=local(storeFrame,x,z)
  const [eu,ed]=local(centennialEastArcade,x,z)
  if(ed>=museumDepth && (gallerySurface(eu-museumEnd+3.75,ed,galleryLevel,0)!==undefined ||
    gallerySurface(eu-museumEnd+3.75,ed,museumFloor+museumStops[2],0)!==undefined || lobbyAllows(eu-museumEnd+3.75,ed,0)))return true
  if(Math.abs(eu-museumEnd+3.75)<3.75 && ed>-1.58 && ed<museumDepth)return true
  return u>crimsonStore.left && u<crimsonStore.right && d>-.29 && d<crimsonStore.depth
}

function rectangularCut(point:typeof storePoint,left:number,right:number,front:number,depth:number) {
  const p=[[left,front],[right,front],[right,depth],[left,depth]].map(([u,d])=>point(u,d))
  return {
    bounds:[Math.min(...p.map(a=>a[0])),Math.min(...p.map(a=>a[1])),Math.max(...p.map(a=>a[0])),Math.max(...p.map(a=>a[1]))] as [number,number,number,number],
    planes:p.map(([x,z],i):[number,number,number]=>{
      const [a,b]=p[(i+1)%4]
      return [b-z,x-a,(b-z)*x+(x-a)*z]
    })
  }
}
centennialOpenings.push(rectangularCut(storePoint,crimsonStore.left,crimsonStore.right,0,crimsonStore.depth))

// Ground plan 994A. Positive d goes through the two door lines into 100-2.
export const museumEnd=centennialEastArcade.w
export const museumPoint=(u:number,d:number)=>centennialPoint(centennialEastArcade,museumEnd-3.75+u,d)
export const museumFloor=30.08
export const museumDoors=[1.42,4.42]
export const museumDepth=11.52
const museumAngle=Math.atan2(centennialEastArcade.dz,-centennialEastArcade.dx)
export const museumStreetView=[...museumPoint(.1,-9.8),museumAngle] as const
export const museumInsideView=[...museumPoint(-1.62,8.25),museumAngle+Math.PI+.31] as const
export function museumStep(u:number,d:number) {
  if(d>=-.38)return museumFloor
  const progress=Math.max(0,(d+1.58)/1.20)
  return museumFloor-.29+.29*(u>=2.08?progress:Math.ceil(progress*2)/2)
}
function museumPassage(u:number,d:number,r:number) {
  if(d>=museumDepth)return lobbyAllows(u,d,r)
  if(Math.abs(u)+r>3.46 || d<-.32-r)return false
  return !museumDoors.some(line=>Math.abs(d-line)<.09+r && Math.abs(u)+r>1.01)
}
function bayBlocks(x:number,d:number,r:number) {
  const side=Math.abs(x)-r
  return side<2.14 && d<.16+r && d>-(1.62+r-Math.max(0,side-1.25)*.86)
}
centennialOpenings.push(rectangularCut(museumPoint,-3.57,3.57,0,museumDepth))

// 100-2 → 9950 → FL01 → 106. The plan's 7.5 m grid puts the two
// lifts in front of the entrance, with circulation on their west side.
export const rotundaD=33.46
export const rotundaRadius=11.12
export function rotundaPoint(i:number,r=rotundaRadius):[number,number] {
  const a=i*Math.PI/32
  return [Math.sin(a)*r,rotundaD+Math.cos(a)*r]
}
export const rotundaEntry:Point[]=[
  [-3.46,museumDepth],[-3.46,14.32],[-4.23,16.9],[-7.53,19.98],rotundaPoint(-20),
]
export const rotundaReturn:Point[]=[rotundaPoint(28),[3.46,21.74],[3.46,museumDepth]]
export const historyDoor=rotundaPoint(12)[0]
export const historyGallery:Point[]=[
  rotundaPoint(12),[historyDoor,rotundaD+1.10],[12.12,rotundaD+1.10],
  [12.12,rotundaD+4.12],[19.92,rotundaD+4.12],[19.92,rotundaD-4.12],
  [12.12,rotundaD-4.12],[12.12,rotundaD-1.1],[historyDoor,rotundaD-1.10],rotundaPoint(20),
]
export const lobbyFixtures=[
  [-3.20,3.20,22.42,25.36], // lift pair
  [1.38,3.45,14.09,17.55], // information
  [8.9,10.1,31.13,31.61], // exhibition easel
  [18.87,19.92,29.35,37.58], // cases
  [13.29,18.85,29.33,29.77],
  [14.88,15.67,35.26,36.98],
] as const
const outline:Point[]=[...rotundaEntry,...Array.from({length:31},(_,i)=>rotundaPoint(i-19)),
  ...historyGallery,...Array.from({length:7},(_,i)=>rotundaPoint(i+21)),...rotundaReturn]
const edges=outline.slice(1).map(([b,e],i)=>{
  const [a,c]=outline[i],dx=b-a,dz=e-c
  return {a,c,dx,dz,length2:dx*dx+dz*dz}
})
function lobbyAllows(u:number,d:number,r:number) {
  if(u< -11.2 || u>20 || d>44.6 || d<museumDepth)return false
  let inside=false
  for(const {a,c,dx,dz,length2} of edges){
    const x=u-a,z=d-c
    if((z<0)!==(z<dz) && x<dx*z/dz)inside=!inside
    const t=Math.max(0,Math.min(1,(x*dx+z*dz)/length2))
    if((x-t*dx)**2+(z-t*dz)**2<(r+.12)**2)return false
  }
  if(!inside || lobbyFixtures.some(([l,h,b,f])=>u>l-r && u<h+r && d>b-r && d<f+r))return false
  return true
}
export const rotundaView=[...museumPoint(-4.1,29.62),museumAngle-1.28] as const
export const canopyView=[...museumPoint(1.45,36.14),museumAngle+Math.PI+.14] as const
export const historyView=[...museumPoint(12.42,33.49),museumAngle-Math.PI/2] as const
centennialOpenings.push(rectangularCut(museumPoint,-11.38,11.38,museumDepth,44.84),
  rectangularCut(museumPoint,11.38,20.16,29.13,37.75))

// The northeast stair is radial. s increases clockwise across the flights,
// t runs from the lobby toward the landing. The gallery overlaps the first run.
export const galleryStair={start:rotundaRadius*Math.cos(Math.PI/32),run:.30,lower:16,upper:8,
  left:-3.27,divider:-1.09,right:1.09,landing:1.8,rise:4.02}
const stair=galleryStair
export const galleryTurn=stair.start+stair.lower*stair.run
export const galleryExit=galleryTurn-stair.upper*stair.run
export const galleryLevel=museumFloor+stair.rise
export const galleryRiser=stair.rise/(stair.lower+stair.upper)
export const galleryPoint=(s:number,t:number):[number,number]=>[(s+t)*Math.SQRT1_2,rotundaD+(t-s)*Math.SQRT1_2]
export const galleryStartView=[...museumPoint(...galleryPoint(0,7)),museumAngle-Math.PI/4] as const
export const galleryView=[...museumPoint(...rotundaPoint(2,12.54)),museumAngle+Math.PI-Math.PI/16+.035] as const

export function gallerySurface(u:number,d:number,previous:number,r:number) {
  const z=d-rotundaD,t=(u+z)*Math.SQRT1_2,s=(u-z)*Math.SQRT1_2
  if(previous>galleryLevel+1.5){
    const upper=previous>museumFloor+(museumStops[2]+museumStops[3])/2?3:2
    const radius=Math.hypot(u,z)
    const [l,h,b,f]=lobbyFixtures[0]
    if(radius<10.84+r || radius>13.78-r || (u>=l-r-.1 && u<=h+r+.1 && d>b-r-.1 && d<f+r+.1))return
    return museumFloor+museumStops[upper]
  }
  if(t>stair.start-.61 && t<=galleryTurn+stair.landing-r && s>=stair.left+.10+r && s<=stair.right-.10-r){
    const mid=stair.divider
    if(t>galleryTurn+.08+r)return museumFloor+stair.lower*galleryRiser
    if(s>mid+.12+r && (previous<galleryLevel-.66 || t>stair.start+7*stair.run)){
      const step=Math.min(stair.lower,Math.max(0,Math.ceil((t-stair.start)/stair.run)))
      return museumFloor+step*galleryRiser
    }
    if(s<mid-.12-r && t>=galleryExit){
      const step=Math.max(0,Math.ceil((galleryTurn-t)/stair.run))
      return museumFloor+(stair.lower+step)*galleryRiser
    }
  }
  if(previous<galleryLevel-.66)return
  const radius=Math.hypot(u,z)
  const [l,h,b,f]=lobbyFixtures[0]
  if(u>=l-r-.1 && u<=h+r+.1 && d>b-r-.1 && d<f+r+.1)return
  if(-u>=benchMouth-.42 && -u<=26.32-r && Math.abs(z)<benchHalf-.09-r){
    if(gallerySeats.some(([a,b,c,h])=>-u>a-r && -u<b+r && z>c-r && z<h+r))return
    return galleryLevel
  }
  // The opening at the return flight is straight, not concentric. Clear
  // its full width even where the player's radius overlaps the outer arc.
  if(t>=stair.start && t<galleryExit && s>stair.left+.1+r && s<stair.divider-.12-r)return galleryLevel
  if(radius<10.84+r || radius>13.78-r)return
  if(s>=stair.left-r && s<=stair.right+r && t>=stair.start+7*stair.run-.06-r){
    if(s<=stair.left+.1+r || s>=stair.divider-.12-r || t>=galleryExit)return
  }
  return galleryLevel
}
centennialOpenings.push(rectangularCut(museumPoint,4.8,13.6,44.84,48.5))

// 2014-11-14, National Museum of Korean Contemporary History 2016015480.
// The photographed seating bay has no compass reference. Align the window
// end with the long wing, leaving the museum's outer stone shell intact.
export const benchHalf=13.85*Math.sin(Math.PI/16)
export const benchMouth=13.85*Math.cos(Math.PI/16)
export const gallerySeats=[
  [17.85,18.35,.59,2.17],[17.85,18.35,-2.17,-.59],
  [19.14,22.58,2.03,2.57],[19.14,22.58,-2.57,-2.03],
  [23.33,23.79,.08,1.68],[23.33,23.79,-1.68,-.08],
] as const
export const benchView=[...museumPoint(-15.15,rotundaD),museumAngle+Math.PI/2] as const

// Both panoramic cars face corridor 100-2. Upper doorways open onto the
// outer part of the circular walkway behind the shafts.
export const museumStops=[0,galleryStair.rise,7.96,11.90] as const
export const museumCars=[-1.65,1.65] as const
export const museumNormal=[-centennialEastArcade.dz,0,centennialEastArcade.dx] as const
export function museumLocal(x:number,z:number):[number,number] {
  const [s,t]=local(centennialEastArcade,x,z)
  return [s-museumEnd+3.75,t]
}
export const museumLiftView=[...museumPoint(museumCars[0],21.37),museumAngle] as const
export const museumThirdView=[...museumPoint(...rotundaPoint(14,12.46)),museumAngle+Math.PI-14*Math.PI/32] as const
export const museumFourthView=[...museumPoint(...rotundaPoint(-6,12.6)),museumAngle+Math.PI+6*Math.PI/32] as const
