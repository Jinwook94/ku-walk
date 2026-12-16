import type { Ring } from './geo'

// Stair bearings follow OSM way 828743227. Widths and paving divisions are
// estimated from the June 2025 Kakao view and the university exterior photo.
export const hwajeongStairs = {
  landing: [-873.7,-267] as const,
  foot: [-861.7,-256.5] as const,
  width: 11.6,
  steps: 27,
}
const [topX,topZ] = hwajeongStairs.landing
const dx = hwajeongStairs.foot[0]-topX
const dz = hwajeongStairs.foot[1]-topZ
export const hwajeongRun = Math.hypot(dx,dz)
const fx = dx/hwajeongRun
const fz = dz/hwajeongRun

export const hwajeongPlaza: Ring = [
  -891.7,-277.2, -866.7,-274.5, -827.8,-241.6, -837.4,-229.6, -878.0,-247.6, -910.1,-256.1,
]

export function hwajeongStairPoint(across:number,down:number):[number,number] {
  return [topX-fz*across+fx*down,topZ+fx*across+fz*down]
}

export function hwajeongStairLevels(terrain:(x:number,z:number)=>number) {
  const upper = terrain(...hwajeongStairs.landing)+.25
  const lower = terrain(...hwajeongStairs.foot)+.25
  return {upper,lower,tread:hwajeongRun/hwajeongStairs.steps,rise:(upper-lower)/hwajeongStairs.steps}
}

export function hwajeongWalkHeight(x:number,z:number,terrain:(x:number,z:number)=>number) {
  const across = (z-topZ)*fx-(x-topX)*fz
  const down = (x-topX)*fx+(z-topZ)*fz
  if (Math.abs(across)>hwajeongStairs.width/2 || down<0 || down>=hwajeongRun) return
  const {upper,tread,rise} = hwajeongStairLevels(terrain)
  return upper-Math.ceil(down/tread)*rise
}

export const hwajeongDrivewayStart = [-835.9,-247.05] as const
export const hwajeongParkingPortal = [-870.55,-276.08] as const
const driveDx=hwajeongParkingPortal[0]-hwajeongDrivewayStart[0],driveDz=hwajeongParkingPortal[1]-hwajeongDrivewayStart[1]
export const hwajeongParkingRun=Math.hypot(driveDx,driveDz)
export const hwajeongDrivewayX=driveDx/hwajeongParkingRun, hwajeongDrivewayZ=driveDz/hwajeongParkingRun
const nx=-hwajeongDrivewayZ,nz=hwajeongDrivewayX

export function hwajeongDrivewayPoint(u:number,d:number):[number,number] {
  return [hwajeongDrivewayStart[0]+nx*u+hwajeongDrivewayX*d,hwajeongDrivewayStart[1]+nz*u+hwajeongDrivewayZ*d]
}

export function hwajeongDrivewayBlocks(x:number,z:number,ground:number,radius:number,terrain:(x:number,z:number)=>number) {
  const rx=x-hwajeongDrivewayStart[0],rz=z-hwajeongDrivewayStart[1]
  const u=rx*nx+rz*nz,d=rx*hwajeongDrivewayX+rz*hwajeongDrivewayZ
  if (d< -radius || d>hwajeongParkingRun+6.7+radius || Math.abs(u)>4.0+radius) return false
  if (Math.abs(u-3.85) < .19+radius && d<hwajeongParkingRun-.22 && ground<terrain(...hwajeongDrivewayPoint(3.85,d))+3.75) return true
  if (Math.abs(u)>2.9-radius && gymTrunks.some(([a,b])=>Math.hypot(u-a,d-b)<.10+radius)) return true
  if (d<hwajeongParkingRun-.26-radius) return false
  const base=terrain(...hwajeongParkingPortal)
  return ground<base+3.78 && (Math.abs(u)>2.42-radius || d>hwajeongParkingRun+6.33-radius)
}

// The upper apron continues past the stair landing to the glazed vestibule.
// Positive u points towards the parking ramp. d is measured down the stairs.
export const gymPoint=(u:number,d:number)=>hwajeongStairPoint(-u,d)
export const gymDoor=-29.5
export const gymRails=[-5.64,5.64]
export function gymEntryBlocks(x:number,z:number,r:number){
  if(x< -920||x> -855||z< -310||z> -249)return false
  const u=(x-topX)*fz-(z-topZ)*fx
  const d=(x-topX)*fx+(z-topZ)*fz
  return (Math.abs(u)<12+r && d<gymDoor+r && d>gymDoor-8-r) ||
    (d> -r && d<hwajeongRun+r && gymRails.some(a=>Math.abs(u-a)<.05+r))
}

// Keep the crossfall of the surveyed hillside outside the two parallel
// approaches. Elevations are local estimates anchored at the apron and road.
export const gymGradeBounds=[-916,-307,-823,-225] as const
const clamp=(t:number)=>Math.min(1,Math.max(0,t))
export function gymGrade(x:number,z:number,survey:(x:number,z:number)=>number) {
  const [west,north,east,south]=gymGradeBounds
  if(x<west||x>east||z<north||z>south)return
  const u=(x-topX)*fz-(z-topZ)*fx,d=(x-topX)*fx+(z-topZ)*fz
  const width=7.1+5*clamp((-d-10)/18)
  const apron=clamp(Math.min((width+4-Math.abs(u))/4,(d-gymDoor+5)/5,(hwajeongRun+7-d)/6))
  const rx=x-hwajeongDrivewayStart[0],rz=z-hwajeongDrivewayStart[1]
  const lane=rx*nx+rz*nz,along=rx*hwajeongDrivewayX+rz*hwajeongDrivewayZ
  const road=clamp(Math.min((u-5.85)/.75,(5.4-Math.abs(lane))/2.4,(along+6)/6,(hwajeongParkingRun+11-along)/4))
  if(!apron&&!road)return
  const ground=survey(x,z)
  const stair=81.3-3.4*clamp(d/hwajeongRun)+3.65*clamp(d/gymDoor)
  const base=ground+(stair-ground)*apron
  return base+(78.4+2.88*clamp(along/hwajeongParkingRun)-base)*road
}

export const gymTrunks:[number,number][]=[
  ...Array.from({length:8},(_,i):[number,number]=>[-3.53,4.9+i*4.82]),
  ...Array.from({length:6},(_,i):[number,number]=>[3.24,6.3+i*6.1]),
]

// Cut both the ground and pavement where the stair meets the higher lane.
export const gymGradeLines=[
  ...[-7.1,5.85,6.6].map(u=>[fz,-fx,topX*fz-topZ*fx+u]),
  ...[gymDoor,-11,0,hwajeongRun,hwajeongRun+7].map(d=>[fx,fz,topX*fx+topZ*fz+d]),
  ...[-3,3,5.4].map(u=>[nx,nz,hwajeongDrivewayStart[0]*nx+hwajeongDrivewayStart[1]*nz+u]),
  ...[0,hwajeongParkingRun,hwajeongParkingRun+7].map(d=>[hwajeongDrivewayX,hwajeongDrivewayZ,
    hwajeongDrivewayStart[0]*hwajeongDrivewayX+hwajeongDrivewayStart[1]*hwajeongDrivewayZ+d]),
]
