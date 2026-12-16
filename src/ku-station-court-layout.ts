// Station point (0, 0) is the lip of the stairwell, not the centre of its roof.
const axis=Math.hypot(4,7)
export const kuStationOne={label:'고려대|1',fx:-4/axis,fz:7/axis,depth:6.94,half:3.2,apron:3.6} as const

export function stationApronY(u:number,v:number,level:number,terrain:(x:number,z:number)=>number) {
  const {fx,fz,apron}=kuStationOne
  // The right-hand stone stairs start on the same landing as the exit.
  const bank=terrain(u*fz+apron*fx,-u*fx+apron*fz)+.21
  const edge=bank+(24.78-bank)*Math.min(1,Math.max(0,(u+1.4)/1.32))
  const slope=Math.min(1,Math.max(0,(v-.88)/(apron-.88)))
  return level+slope*(edge-level)
}

export function stationShellBlocks(x:number,z:number,radius:number) {
  if(x< -5 || x>8 || z< -9 || z>4) return false
  const {fx,fz,depth,half}=kuStationOne
  const v=x*fx+z*fz,u=Math.abs(x*fz-z*fx)
  if(v< -depth-radius || v>.29+radius || u>half+.12+radius) return false
  return u>half-.12-radius || v< -depth+.25+radius
}

export const stationLinkA=[-8.45,33.84,3.12] as const
export const stationLinkB=[5.17,33.84,-7.14] as const
export const stationLinkDepth=4.32
export const stationLinkHeight=7.76
export function stationLinkBlocks(x:number,z:number,y:number,headroom:number,radius:number) {
  const [ax,base,az]=stationLinkA
  if(y+headroom<=base || y>base+stationLinkHeight || x< -13 || x>7 || z< -13 || z>5) return false
  const dx=stationLinkB[0]-ax,dz=stationLinkB[2]-az,length=Math.hypot(dx,dz)
  const along=((x-ax)*dx+(z-az)*dz)/length
  const d=((x-ax)*dz-(z-az)*dx)/length
  return along>=-radius && along<=length+radius && d>=-radius && d<=stationLinkDepth+radius
}

export function stationStairZone(x:number,z:number) {
  if(x< -4 || x>7 || z< -8 || z>3) return false
  const {fx,fz,depth,half}=kuStationOne
  const v=x*fx+z*fz
  return v>=-depth && v<.41 && Math.abs(x*fz-z*fx)<=half+.11
}

const span=Math.hypot(11.5,12)
const ax=11.5/span,az=-12/span
export const lyceumPorch={left:1.46,right:5.57,depth:3.14,floor:23.18,head:3.42} as const
export const lyceumFrame={x:8.9,z:-3.2,ax,az,width:1}
export const lyceumLobby={left:1.46,right:8.18,back:9.52,door:3.515,half:.94}
export const lyceumLobbyView=[...lyceumPorchPoint(4.34,4.27),Math.atan2(az,-ax)] as const
export const lyceumDoorView=[...lyceumPorchPoint(lyceumLobby.door,-2.9),Math.atan2(az,-ax)] as const
export function lyceumPorchPoint(u:number,d:number):[number,number] {
  return [lyceumFrame.x+ax*u+az*d,lyceumFrame.z+az*u-ax*d]
}
export function lyceumPorchContains(x:number,z:number,radius=0) {
  if(x<2 || x>15 || z< -17 || z> -3) return false
  const u=(x-8.9)*ax+(z+3.2)*az,d=(x-8.9)*az-(z+3.2)*ax
  const {left,right,depth}=lyceumPorch
  const lobby=lyceumLobby
  if(d>depth+.06+radius) return u>lobby.left+radius && u<lobby.right-radius && d<lobby.back-.11-radius
  if(d>depth-.13-radius) return Math.abs(u-lobby.door)<lobby.half-.04-radius
  return u>left+radius && u<right-radius && d>-.34-radius
}
export function lyceumPorchAllows(x:number,z:number,y:number,radius:number,headroom:number) {
  const {floor,head}=lyceumPorch
  return y>=floor-.43 && y+headroom<=floor+head && lyceumPorchContains(x,z,radius)
}

// KUBS news 770 shows a vestibule on 3F, then a right turn into LG-POSCO 2F.
// Heights and offsets are estimated between the two mapped walls below the upper bridge.
export const lyceumThird=30.95
export const lyceumLifts=[3.06,5.64] as const
export const lyceumExitYaw=Math.atan2(-ax,-az)
export const lyceumUpperView=[...lyceumPorchPoint(4,7.76),lyceumExitYaw] as const
export const lyceumPassageView=[...lyceumPorchPoint(-3.7,7.72),lyceumExitYaw+.156] as const
export const lyceumPoscoView=[...lyceumPorchPoint(-18.86,9.37),Math.atan2(az,-ax)] as const
export function lyceumLocal(x:number,z:number) {
  return [(x-lyceumFrame.x)*ax+(z-lyceumFrame.z)*az,(x-lyceumFrame.x)*az-(z-lyceumFrame.z)*ax] as const
}
export function lyceumNear(u:number) {
  return 6.02+Math.min(2.56,Math.max(0,-u*.16))
}
export function lyceumUpperContains(x:number,z:number,r=0) {
  if(x< -35 || x>14 || z< -17 || z>22) return false
  const [u,d]=lyceumLocal(x,z)
  const edge=lyceumNear(u)
  if(u<poscoLounge.east) return loungeClearance(u,d,r)
  if(u<poscoLounge.east+r+.10 && Math.abs(d-poscoLounge.entry)>1.02-r) return false
  if(u>=lyceumLobby.right-r) return false
  if(u>1.46+r) return d>3.14+r && d<lyceumLobby.back-.11-r
  if(u< -16.52-r) {
    if(d<=edge+r || d>=17.36-r || (d>12.08 && u>=-17.12-r)) return false
    return Math.abs(d-12.08)>.11+r || Math.abs(u+18.86)<1.13-r
  }
  if(d<=edge+r || d>=edge+3.50-r) return false
  if(u>-.7-r && u<1.46+r && Math.abs(d-7.77)>=.99-r) return false
  return true
}
export function lyceumLiftAt(x:number,z:number,y:number) {
  if(Math.min(Math.abs(y-lyceumThird),Math.abs(y-lyceumPorch.floor))>.25) return
  const [u,d]=lyceumLocal(x,z)
  if(d<7.23 || d>9.44) return
  const car=lyceumLifts.find(center=>Math.abs(center-u)<1.26)
  if(car!==undefined) return {car,from:y>27?lyceumThird:lyceumPorch.floor,to:y>27?lyceumPorch.floor:lyceumThird,u,d}
}

// KUBS photos 666 and 1862 show the carpet island, paired lounge seats and study
// tables. The plan and the transition between the two existing levels are inferred.
export const poscoLounge={west:-38.27,east:-21.42,front:6.04,back:20.76,westDoor:17.59,entry:14.95}
export const poscoStudyTables=[-34.38,-30.75,-27.12,-23.52].flatMap(u=>[10.38,13.49].map(d=>[u,d] as const))
export const poscoLoungeSeats=[-36.6,-33.56,-30.52,-27.48,-24.44].map(u=>[u,7.12] as const)
export const poscoPillars=[[-35.9,8.74],[-25.2,8.74],[-35.9,18.99],[-25.2,18.99]] as const
export const poscoLoungeView=[...lyceumPorchPoint(-22.16,15.38),lyceumExitYaw+.49] as const
export const poscoStudyView=[...lyceumPorchPoint(-29.1,16.48),lyceumExitYaw+1.53] as const
export function loungeStepFloor(u:number) {
  const steps=Math.max(0,Math.min(5,Math.floor((u+38.02)/.32+1e-7)))
  return 30.21+steps*(lyceumThird-30.21)/5
}
export function loungeFloorAt(x:number,z:number) {
  if(x< -35 || x> -9 || z< -4 || z>22) return
  const [u,d]=lyceumLocal(x,z)
  if(u<poscoLounge.west-.05 || u>=poscoLounge.east || d<=poscoLounge.front || d>=poscoLounge.back) return
  if(u< -36.42 && Math.abs(d-poscoLounge.westDoor)<1.20) return loungeStepFloor(u)
  return lyceumThird
}
export function loungeClearance(u:number,d:number,r:number) {
  const {west,east,front,back,westDoor,entry}=poscoLounge
  if(d<=front+r || d>=back-r || u<west-.05) return false
  if(u<west+.11+r && Math.abs(d-westDoor)>.70-r) return false
  if(u< -36.42+r && Math.abs(Math.abs(d-westDoor)-1.2)<.07+r) return false
  if(u>east-.10-r && Math.abs(d-entry)>1.02-r) return false
  const near=(x:number,z:number,w:number,h:number)=>Math.abs(x-u)<w+r && Math.abs(z-d)<h+r
  if(poscoPillars.some(([x,z])=>near(x,z,.45,.45))) return false
  if(poscoStudyTables.some(([x,z])=>near(x,z,.69,.57)||near(x,z,.31,1.06)||near(x,z,1.18,.31))) return false
  if(poscoLoungeSeats.some(([x,z])=>near(x,z,1.23,.49))) return false
  if(near(-30.54,20.21,3.91,.51)) return false
  return true
}
