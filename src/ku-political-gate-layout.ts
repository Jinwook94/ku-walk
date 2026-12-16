type Ground = (x:number,z:number)=>number

const entrance = [-497.72,320.13] as const
const forwardX=.751
const forwardZ=-Math.sqrt(1-forwardX**2)

export function politicalGatePoint(u:number,depth:number):[number,number] {
  return [entrance[0]-forwardZ*u+forwardX*depth,entrance[1]+forwardX*u+forwardZ*depth]
}

export const politicalGatePiers = [-2.74,2.74] as const
export const politicalGateHoops = [.86,1.28,1.7,2.12] as const
export const politicalGateWall = [[3.04,1.45],[6.54,-1.22],[9.77,-3.90]] as const
// Six level courses over the raised plinth. Two additional courses abut
// the dark parapet of the gacha shop, beyond the last part of the hedge.
export const wallPlinth=.55,wallCourse=.31,wallReturn=1.02
export const wallCoping=wallPlinth+6*wallCourse
export function gateWallDatum(ground:Ground){
  return ground(...politicalGatePoint(...politicalGateWall[2]))
}
export const gateHedge=Array.from({length:12},(_,i)=>{
  const t=(i+.5)/12
  return politicalGatePoint(4.24+5.28*t,2.18-4.15*t)
})
// Angles measured from +u toward the campus. Front wheel points along the axis.
export const gateCycles=[
  {u:1.63,d:-1.32,angle:.81,model:'lime'},
  {u:3.49,d:-2.24,angle:2.84,model:'graphite'},
  {u:4.55,d:-1.82,angle:2.60,model:'ivory'},
] as const
export const gateBin={u:5.8,d:-2.79,angle:-.54}
export const gateSidewalk=[[3.19,-.52],[6.63,-2.48],politicalGateWall[2],politicalGateWall[1],[3.19,1.33]] as const
export const gateSidewalkRise=.378
export const politicalGateTrees = [[3.87,3.3,8.25],[5.76,5.7,8.9],[6.59,8.14,7.3]] as const
export const politicalGatePole = [-3.91,.24] as const
export const politicalGateLamp = [-3.43,.16] as const
export const politicalLanePole = [-487.3,359.0] as const

// The shop side wall approaches the path as the path climbs.
export const gateBoardStart=2.15
export const gateBoardEnd=14.4
export const gateBoardU=(d:number)=>-2.84+.056*(d-gateBoardStart)

export const politicalGateSteps = [
  {near:-.49,far:.052,rise:.145},{near:.052,far:.594,rise:.29},{near:.594,far:1.18,rise:.435},
] as const
export const politicalGateLandingEnd=2.55
export const politicalGateWidth=2.28
export const politicalGateStreetView = [...politicalGatePoint(-.90,-4.9),Math.atan2(forwardX,forwardZ)] as const
export const politicalGateLaneView = [-479.0,367.2,Math.PI+.237] as const

export function politicalGateDatum(ground:Ground) {
  return ground(...politicalGatePoint(0,-.80))+.145
}

function coordinates(x:number,z:number) {
  const dx=x-entrance[0],dz=z-entrance[1]
  return [-forwardZ*dx+forwardX*dz,forwardX*dx+forwardZ*dz]
}

export function politicalGateHeight(x:number,z:number,ground:Ground) {
  if (x<-503 || x>-490 || z<314 || z>331) return
  const [u,d]=coordinates(x,z)
  if(u>=gateSidewalk[0][0] && u<=gateSidewalk[2][0]){
    let inside=false
    for(let i=0,j=gateSidewalk.length-1;i<gateSidewalk.length;j=i++){
      const [a,b]=gateSidewalk[i],[c,e]=gateSidewalk[j]
      if((b>d)!==(e>d) && u<a+(c-a)*(d-b)/(e-b))inside=!inside
    }
    if(inside)return ground(x,z)+gateSidewalkRise
  }
  if (Math.abs(u)>politicalGateWidth || d<politicalGateSteps[0].near || d>politicalGateLandingEnd+1.25) return
  const base=politicalGateDatum(ground)
  const step=politicalGateSteps.find(({far})=>d<far)
  if (step) return base+step.rise
  const level=base+politicalGateSteps.at(-1)!.rise
  if(d<=politicalGateLandingEnd) return level
  const end=politicalGateLandingEnd+1.25
  return level+(ground(...politicalGatePoint(u,end))+.16-level)*(d-politicalGateLandingEnd)/(end-politicalGateLandingEnd)
}

export function politicalGatePedestrianOnly(x:number,z:number) {
  if (x<-503 || x>-490 || z<314 || z>331) return false
  const [u,d]=coordinates(x,z)
  return Math.abs(u)<=politicalGateWidth && d>=politicalGateSteps[0].near && d<=politicalGateLandingEnd+1.25
}

export function politicalGateBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(gateWalkBlocks(x,z,y,radius,ground))return true
  if (Math.hypot(x-politicalLanePole[0],z-politicalLanePole[1])<radius+.13 && y<ground(x,z)+8.5) return true
  if (x<-504-radius || x>-483+radius || z<307-radius || z>330+radius || y>ground(x,z)+9) return false
  const [u,d]=coordinates(x,z)
  if (politicalGatePiers.some(p=>Math.abs(u-p)<.48+radius && Math.abs(d-1.53)<.59+radius)) return true
  if (politicalGateTrees.some(([a,b])=>Math.hypot(a-u,b-d)<radius+.22)) return true
  if (Math.hypot(u-politicalGatePole[0],d-politicalGatePole[1])<radius+.135) return true
  if (Math.hypot(u-politicalGateLamp[0],d-politicalGateLamp[1])<radius+.095 && y<ground(x,z)+6.7) return true
  if (Math.abs(u-politicalGateLamp[0])<.17+radius && Math.abs(d-.06)<.108+radius && y<ground(x,z)+1.53) return true
  if (d>1.9-radius && d<2.48+radius && y<politicalGateDatum(ground)+1.32 &&
      politicalGateHoops.some(p=>Math.abs(p-u)<radius+.035)) return true
  if (d>gateBoardStart-radius && d<gateBoardEnd+radius && Math.abs(u-gateBoardU(d))<.20+radius &&
      y<ground(x,z)+2.6) return true
  const grade=ground(x,z)
  if (y>grade+3.5) return false
  const overlaps=(item:{u:number,d:number,angle:number},halfLength:number,halfWidth:number)=>{
    const a=Math.cos(item.angle),b=Math.sin(item.angle)
    const along=Math.abs((u-item.u)*a+(d-item.d)*b)
    const across=Math.abs((d-item.d)*a-(u-item.u)*b)
    return along<halfLength+radius && across<halfWidth+radius
  }
  if(y<ground(x,z)+1.2 && overlaps(gateBin,.42,.245))return true
  if(y<ground(x,z)+1.5 && gateCycles.some(c=>c.model==='graphite'?overlaps(c,.91,.24):overlaps(c,.72,.17)))return true
  const datum=gateWallDatum(ground)
  if(y>datum+wallCoping+2*wallCourse+.07)return false
  return politicalGateWall.slice(1).some(([b,f],i)=>{
    const [a,e]=politicalGateWall[i]
    const du=b-a,dv=f-e
    const t=Math.max(0,Math.min(1,((u-a)*du+(d-e)*dv)/(du*du+dv*dv)))
    const raised=i===1&&(1-t)*Math.hypot(du,dv)<wallReturn+radius
    const top=datum+wallCoping+(raised?2*wallCourse:.07)
    return y<top&&Math.hypot(u-a-du*t,d-e-dv*t)<.23+radius
  })
}

// Gate-local centre line of the surveyed uphill service road, from
// (-487.6,311.5) to (-430.1,244.6). Offsets increase toward Sangnam Hall.
const uphillStart=coordinates(-487.6,311.5)
const uphillEnd=coordinates(-430.1,244.6)
export const uphillCenter=(d:number)=>uphillStart[0]+(d-uphillStart[1])*
  (uphillEnd[0]-uphillStart[0])/(uphillEnd[1]-uphillStart[1])
export const uphillPoint=(offset:number,d:number)=>politicalGatePoint(uphillCenter(d)+offset,d)
export const uphillTrees=[
  [18.91,6.1],[22.36,8.8],[26.62,10.5],[31.48,9.7],[36.5,10.6],
  [41.87,9.3],[47.1,10.5],[52.51,8.7],[58.4,9.8],[64.25,10.7],
].map(([d,height],i)=>({d,height,offset:-2.94+.14*Math.sin(i*7)}))
export const uphillBeds=[
  {side:-1,start:17.85,end:66.2,width:1.44},
  {side:1,start:17.13,end:30.82,width:1.04},
  {side:1,start:34.62,end:49.76,width:.91},
  {side:1,start:54.36,end:64.87,width:.87},
]
export const uphillEdge=2.08
// Wall crest and the handrail around the corner of the planted bank.
export const gateBank=[[3.19,2.35,1.21],[3.22,7.36,1.57],[4.25,8.74,1.63],[8.84,10.16,1.91]] as const
export const gateRampRail=[[3.32,9.18],[5.79,9.95],[8.61,10.82]] as const
export function gateWalkBlocks(x:number,z:number,y:number,r:number,ground:Ground){
  if(x< -500-r || x> -432+r || z<247-r || z>323+r)return false
  const [u,d]=coordinates(x,z)
  if(d>=66.2-r && bendBlocks(u-uphillCenter(d),d,y-ground(x,z),r))return true
  if(d>=17-r && d<=66.3+r){
    const lateral=u-uphillCenter(d)
    if(Math.abs(lateral)>5+r)return false
    if(uphillTrees.some(t=>Math.hypot(lateral-t.offset,d-t.d)<.21+r && y<ground(x,z)+t.height))return true
    return uphillBeds.some(b=>d>b.start-r && d<b.end+r && lateral*b.side>uphillEdge-r &&
      lateral*b.side<uphillEdge+b.width+r && y<ground(x,z)+.69)
  }
  if(u<2.9-r || u>9.2+r || d<2.1-r || d>11+r)return false
  const hit=(line:readonly (readonly number[])[],width:number,limit:number)=>{
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],du=line[i][0]-a,dd=line[i][1]-b
      const t=Math.max(0,Math.min(1,((u-a)*du+(d-b)*dd)/(du*du+dd*dd)))
      if(Math.hypot(u-a-du*t,d-b-dd*t)<width+r &&
        y<ground(x,z)+(line[i][2]===undefined ? limit : line[i-1][2]*(1-t)+line[i][2]*t))return true
    }
    return false
  }
  return hit(gateBank,.19,0)||hit(gateRampRail,.046,1.15)
}

// The left kerb flares toward the recessed planting bed at Tiger Plaza.
export const tigerKerb=[[-2.08,66.2],[-2.22,71],[-2.88,75],[-3.3,78],[-3.57,80.5],[-3.97,81.15],[-5.86,81.65]] as const
export const tigerDirectory=[-3.78,81.52] as const
export const tigerStops=[-2.16,-.27,1.62] as const
export const tigerStopDepth=78.85
export const tigerShade=[
  [-3.18,68.4,9.4],[-3.54,72.6,10.7],[-4.26,76.38,9.1],[-4.78,79.52,7.45],[-7.1,79.26,10.8],
] as const
export function tigerBendView(u:number,d:number,a:number,b:number){
  const [x,z]=uphillPoint(u,d),[tx,tz]=uphillPoint(a,b)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

function bendBlocks(u:number,d:number,h:number,r:number){
  if(d<66.2-r||d>93.3+r)return false
  if(h<.78 && Math.abs(d-tigerStopDepth)<.246+r && tigerStops.some(c=>Math.abs(u-c)<r+.245))return true
  if(h<3.24 && Math.abs(u-tigerDirectory[0])<.48+r && Math.abs(d-tigerDirectory[1])<.205+r)return true
  if(tigerShade.some(([a,b,height])=>h<height && Math.hypot(u-a,d-b)<.18+r))return true
  if(h>.78)return false
  if(d<92.5+r && u>2.08-r && u<2.78+r)return true
  for(let i=1;i<tigerKerb.length;i++){
    const [a,b]=tigerKerb[i-1],[c,e]=tigerKerb[i]
    if(d<b-r||d>e+r)continue
    const edge=a+(c-a)*Math.max(0,Math.min(1,(d-b)/(e-b)))
    if(u>edge-1.48-r && u<edge+r)return true
  }
  return false
}

// Two long notice frames separated by the campus directory. Use the same
// uphill baseline for the woodwork, printed faces and interaction zone.
export const gatePanels=[gateBoardStart,7.05,9.5,gateBoardEnd]
export function gatePanel(i:number,ground:Ground){
  const start=gatePanels[i],end=gatePanels[i+1]
  const point=(d:number)=>politicalGatePoint(gateBoardU(d),d)
  const [x,z]=point(start),[bx,bz]=point(end)
  const span=Math.hypot(bx-x,bz-z)
  const base=ground(...point((start+end)/2))
  return {x,z,bx,bz,base,span,nx:(z-bz)/span,nz:(bx-x)/span}
}

export function nearGateNotices(x:number,z:number){
  const [u,d]=coordinates(x,z)
  const along=Math.max(gateBoardStart,Math.min(gateBoardEnd,d))
  const front=u-gateBoardU(along)
  return front>=0 && front**2+(d-along)**2<=3.65**2
}
