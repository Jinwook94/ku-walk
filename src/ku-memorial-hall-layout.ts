type Ground = (x:number,z:number)=>number

export const kuMemorialHallName = '4.18기념관'
export const kuMemorialFront = [[-257.2,310.1],[-237.6,286.2]] as const
const [start,end] = kuMemorialFront
export const kuMemorialFrontWidth = Math.hypot(end[0]-start[0],end[1]-start[1])
const ax = (end[0]-start[0])/kuMemorialFrontWidth
const az = (end[1]-start[1])/kuMemorialFrontWidth
export const kuMemorialFrontNormal: [number,0,number] = [az,0,-ax]
export const kuMemorialBay = kuMemorialFrontWidth/9
export const kuMemorialPorchBack = -1.48

export function kuMemorialPoint(u:number,depth:number): [number,number] {
  return [start[0]+ax*u+az*depth,start[1]+az*u-ax*depth]
}

export const kuMemorialView = [...kuMemorialPoint(20.88,19.16),Math.atan2(-az,ax)-.068] as const
export const kuMemorialSideView = [...kuMemorialPoint(27.4,19.2),Math.atan2(-az-.42*ax,ax-.42*az)] as const

// Camera coordinates from the September 2026 Naver panorama metadata.
const streetView = [-253.13,268.69] as const
const [entranceX,entranceZ]=kuMemorialPoint(17.2,.5)
export const kuMemorialPanoramaView = [...streetView,Math.atan2(entranceX-streetView[0],entranceZ-streetView[1])] as const

export const kuMemorialLabels = [
  {text:'SSC',background:'#e0dbe6',ink:'#702d47',width:3.29,height:6.16,artwork:'kuMemorialSscBanner'},
  {text:'4.18기념관',caption:'4.18 MEMORIAL HALL',background:'#783c42',ink:'#f0e7df',width:.83,height:.44},
  // Reconstructed copy for the white stand. Directory source: https://www.korea.ac.kr/ko/522/subview.do
  {text:'4.18기념관',caption:'4.18 MEMORIAL HALL',background:'#344464',ink:'#fafafa',width:.534,height:.203},
  {text:'3F   Student Success Center',background:'#eeeef4',ink:'#2d3c60',width:.533,height:.117},
  {text:'2F   현장실습지원센터',caption:'206호',background:'#eeeef4',ink:'#2d3c60',width:.533,height:.156},
] as const

export const kuMemorialDirectory={u:20.56,d:3.83,half:.55,depth:.17}
export const kuMemorialPoster={u:16.43,d:-.24,half:.31,depth:.22}

export const kuMemorialPlanting = [
  {left:.45,right:9.65,near:.12,far:3.52},
  {left:25.38,right:30.08,near:.26,far:3.66},
] as const

// Staked saplings along the Student Union side of the shared forecourt.
export const kuMemorialSideTrees = [
  {u:10.94,depth:9.42,height:6.35},
  {u:11.07,depth:16.51,height:6.75},
  {u:11.14,depth:22.08,height:6.12},
  {u:11.31,depth:27.31,height:6.52},
] as const

export const kuMemorialTrees = [
  {u:3.1,depth:1.67,height:7.4},
  {u:28.7,depth:2.12,height:8.6},
] as const

export const kuMemorialPavingLift=.103
export const kuMemorialSideLift=.139

// Staked trees sit in the paving, not on the raised beds against the facade.
// Fit the existing deciduous mesh to their smaller trunks and narrow crowns.
export const kuMemorialSaplings=kuMemorialSideTrees.map(({u,depth,height},i)=>{
  const [x,z]=kuMemorialPoint(u,depth)
  return {x,z,height,lift:kuMemorialPavingLift,diameter:.126+i*.006,width:3.2,depth:2.94,
    yaw:.38+i*2.07,bark:.32,baseBark:.12,leaves:.78}
})
// Paired cross-sections of the angled forecourt, from the ramp to the street.
export const kuMemorialApron=[[30.2,7.54],[30.2,14.61],[24.12,15.92],[20.2,18.26],
  [16.96,22.1],[13.78,29.16],[10.2,32.1]].map(([right,d])=>({left:9.4+(d-7.54)*.018,right,d}))

// The mapped walking paths continue across the forecourt, but their generic
// asphalt must end at the paving. Clip the ribbons, keeping the routes intact.
export const kuMemorialPavingCuts=kuMemorialApron.map((far,i)=>{
  const near=i===0 ? {left:.33,right:30.2,d:0} : kuMemorialApron[i-1]
  const edge=i===0 ? {...far,left:.33} : far
  const points=[kuMemorialPoint(near.left,near.d),kuMemorialPoint(near.right,near.d),
    kuMemorialPoint(edge.right,edge.d),kuMemorialPoint(edge.left,edge.d)]
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=points.map(([x,z],j):[number,number,number]=>{
    const [a,b]=points[(j+1)%4]
    const nx=b-z,nz=x-a
    return [nx,nz,nx*x+nz*z]
  })
  return {bounds,planes}
})

// September 2026 g23Oo51nmbA32bV46v4NGg, 181°, 192° and 199°.
export const kuMemorialLightRadius=.116
export const kuMemorialLights=[{u:10.64,d:6.92},{u:11.25,d:10.39},{u:11.05,d:15.47}]
export const kuMemorialBike={u:9.02,d:4.83,angle:.14,model:'lime'} as const
export const kuMemorialRail={u:7.74,from:3.75,to:6.84}

function onApron(u:number,d:number) {
  for(let i=1;i<kuMemorialApron.length;i++) {
    const a=kuMemorialApron[i-1],b=kuMemorialApron[i]
    if(d<a.d || d>b.d) continue
    const t=(d-a.d)/(b.d-a.d)
    return u>=a.left+(b.left-a.left)*t && u<=a.right+(b.right-a.right)*t
  }
  return false
}
export const kuMemorialStairs = {
  left:10.44,right:20.9,porchFront:1.61,firstNose:2.48,bottom:3.39,rise:.09,
}
export const kuMemorialHandrails = {
  sides:[kuMemorialStairs.left+.13,kuMemorialStairs.right-.13],start:1.77,end:3.22,radius:.027,
}
export const kuMemorialRamp = {left:21.26,right:23.22,top:1.61,bottom:6.49}
// The planters follow the diagonal curb, clear of the entry and ramp axes.
export const kuMemorialPots=[[14.62,20.52],[16.45,19.12],[18.32,17.66]] as const
export const kuMemorialCurbRail = {left:25.11,right:27.17,depth:15.07}
// The red temporary shelters are visible in September 2026 between the hall and the court.
// The repeated peaks recede along the hall's side wall toward the rear of the court.
export const kuMemorialShelters = Array.from({length:6},(_,i)=>({u:32.2,depth:4.22-i*2.42,half:1.14}))

function local(x:number,z:number): [number,number] {
  const dx=x-start[0],dz=z-start[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

function nearEntrance(x:number,z:number,padding=0) {
  return x>=-263-padding && x<=-233+padding && z>=282-padding && z<=314+padding
}

export function kuMemorialFloor(ground:Ground) {
  return ground(...kuMemorialPoint(15.3,3.4))+.355
}

export function kuMemorialRampFoot(ground:Ground) {
  const {left,right,bottom}=kuMemorialRamp
  return ground(...kuMemorialPoint((left+right)/2,bottom))+kuMemorialPavingLift
}

export function kuMemorialWalkHeight(x:number,z:number,ground:Ground) {
  if (x< -277 || x> -233 || z<276 || z>314) return
  const [u,d] = local(x,z)
  const stairs = kuMemorialStairs
  const ramp = kuMemorialRamp
  if (u>=stairs.left && u<=ramp.right && d>=0 && d<=stairs.porchFront) return kuMemorialFloor(ground)
  if (u>=stairs.left && u<=stairs.right && d>stairs.porchFront && d<=stairs.bottom) {
    return kuMemorialFloor(ground) - stairs.rise*(d<=stairs.firstNose ? 1 : 2)
  }
  if (u>=ramp.left && u<=ramp.right && d>ramp.top && d<=ramp.bottom) {
    const fraction=(d-ramp.top)/(ramp.bottom-ramp.top)
    const floor=kuMemorialFloor(ground)
    return floor+(kuMemorialRampFoot(ground)-floor)*fraction
  }
  if(d>=0 && d<=stairs.bottom && u>=kuMemorialPlanting[0].right && u<stairs.left) return ground(x,z)+kuMemorialSideLift
  if((d>=0 && d<=7.54 && u>=.33 && u<=30.2) || (d>7.54 && onApron(u,d))) return ground(x,z)+kuMemorialPavingLift
  if (d>=kuMemorialPorchBack && d<0 && u>=stairs.left && u<=stairs.right) return kuMemorialFloor(ground)
}

export function kuMemorialFixturesBlock(x:number,z:number,radius=0) {
  const [u,d]=local(x,z)
  if(u<-.1-radius || u>39+radius || d< -9.2-radius || d>28+radius) return false
  if(u>10-radius && u<12+radius && kuMemorialLights.some(p=>
    (u-p.u)**2+(d-p.d)**2<(kuMemorialLightRadius+radius)**2)) return true
  const bike=kuMemorialBike
  if(Math.abs(u-bike.u)<1+radius && Math.abs(d-bike.d)<1+radius) {
    const c=Math.cos(bike.angle),s=Math.sin(bike.angle)
    if(Math.abs((u-bike.u)*c+(d-bike.d)*s)<.71+radius &&
      Math.abs((d-bike.d)*c-(u-bike.u)*s)<.22+radius) return true
  }
  if(Math.abs(u-kuMemorialRail.u)<.029+radius && d>kuMemorialRail.from-radius && d<kuMemorialRail.to+radius) return true
  if(u>10-radius && u<12+radius && kuMemorialSideTrees.some(tree=>
    (u-tree.u)**2+(d-tree.depth)**2<(.50+radius)**2)) return true
  if(kuMemorialPots.some(([x,z])=>(u-x)**2+(d-z)**2<(.52+radius)**2)) return true
  const rail=kuMemorialCurbRail
  if(u>rail.left-radius && u<rail.right+radius && Math.abs(d-rail.depth)<.045+radius) return true
  if(kuMemorialShelters.some(({u:center,depth,half})=>
    Math.abs(Math.abs(u-center)-half)<radius+.046 && Math.abs(Math.abs(d-depth)-half)<radius+.046)) return true
  if (!nearEntrance(x,z,radius)) return false
  const railings=kuMemorialHandrails
  if(d>railings.start-radius-railings.radius && d<railings.end+radius+railings.radius &&
    railings.sides.some(side=>Math.abs(u-side)<radius+railings.radius)) return true
  return kuMemorialPlanting.some(({left,right,near,far})=>
    u>left-radius && u<right+radius && d>near-radius && d<far+radius) ||
    [kuMemorialDirectory,kuMemorialPoster].some(board=>Math.abs(u-board.u)<board.half+radius &&
      Math.abs(d-board.d)<board.depth+radius) ||
    [kuMemorialRamp.left,kuMemorialRamp.right].some(side=>Math.abs(u-side)<radius+.038 &&
      d>2.03-radius && d<kuMemorialRamp.bottom+radius)
}

export function kuMemorialPorchAllows(x:number,z:number,radius:number) {
  const [u,d]=local(x,z)
  if (d<kuMemorialPorchBack+radius || d>.6) return false
  return [3.5,4.5,5.5].some(bay=>Math.abs(u-kuMemorialBay*bay)<kuMemorialBay*.5-.30-radius)
}
