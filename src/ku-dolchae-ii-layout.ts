const origin=[-89.3,-269.7] as const
const span = Math.hypot(12.3,5.5)
const ax=12.3/span,az=-5.5/span

export const pacemFrontFrame={x:origin[0],z:origin[1],ax,az,width:1}
export const pacemNormal:[number,0,number]=[-az,0,ax]
export const pacemFacadeWidth=span
export const pacemStreetLevel=25.52
export const pacemFloor=24.40
export const pacemCeiling=26.88
export const pacemEntry={left:7.76,right:9.37,threshold:.71,tread:.28,steps:6,landing:4.34} as const
export const pacemRoom={left:pacemEntry.right,right:13.15,near:.055,far:6.96} as const
export const pacemDoorway={near:2.85,far:4.02}
export const pacemWindows=[
  {left:9.65,right:10.49},
  {left:10.97,right:12.72},
] as const
export const hairAndGunRoom={left:.54,right:pacemEntry.left,near:.06,far:6.96} as const
export const hairAndGunDoorway={near:2.77,far:4.00} as const
export const hairAndGunWindows=[
  {left:.89,right:2.96},
  {left:3.69,right:6.32},
] as const
export const hairAndGunFurnishings={
  sofa:{left:3.72,right:6.41,near:.18,far:1.03},
  mirrors:[
    {left:.63,right:.89,near:1.16,far:2.17},
    {left:.63,right:.89,near:3.19,far:4.25},
  ],
  chairs:[
    {left:1.19,right:2.18,near:1.24,far:2.07},
    {left:1.20,right:2.18,near:3.32,far:4.18},
  ],
  wash:{left:.72,right:2.69,near:5.42,far:6.32},
  cart:{left:3.01,right:3.56,near:1.73,far:2.23},
  cabinet:{left:4.82,right:7.16,near:6.54,far:6.91},
  counter:{left:6.72,right:7.62,near:4.61,far:5.76},
} as const
export const pacemFurnishings={
  table:{left:10.49,right:11.71,near:1.91,far:4.02},
  chairs:[
    {left:10.01,right:10.49,near:1.94,far:2.48},
    {left:11.71,right:12.18,near:1.94,far:2.47},
    {left:10.02,right:10.50,near:2.58,far:3.11},
    {left:11.71,right:12.18,near:2.66,far:3.15},
  ],
  cooler:{left:9.44,right:10.15,near:.44,far:1.95},
  wrapping:{left:12.57,right:13.11,near:.44,far:3.28},
  shelf:{left:12.67,right:13.11,near:3.42,far:5.77},
  counter:{left:9.72,right:11.62,near:5.63,far:6.25},
  frontCabinet:{left:11.21,right:12.62,near:.10,far:.63},
} as const

export function pacemPoint(u:number,d:number):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

function pacemLocal(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

const heading=Math.atan2(az,-ax)
export const pacemEntryView=[...pacemPoint((pacemEntry.left+pacemEntry.right)*.5,-3.70),heading] as const
export const pacemRoomView=[...pacemPoint(11.72,5.26),heading+Math.PI] as const
export const hairAndGunRoomView=[...pacemPoint(3.93,5.51),heading+Math.PI-.23] as const

export function pacemStepHeight(index:number) {
  return pacemStreetLevel-(index+1)*(pacemStreetLevel-pacemFloor)/pacemEntry.steps
}

function pacemSupport(u:number,d:number) {
  const {left,right,threshold,tread,steps,landing}=pacemEntry
  if (u>=left && u<=right) {
    if (d>=-.64 && d<threshold) return pacemStreetLevel
    if (d>=threshold && d<landing) {
      const index=Math.floor((d-threshold)/tread)
      return index<steps ? pacemStepHeight(index) : pacemFloor
    }
  }
  if([pacemRoom,hairAndGunRoom].some(room=>u>=room.left && u<=room.right && d>=room.near && d<room.far)) return pacemFloor
}

export function dolchaeIiSurface(x:number,z:number,previous:number) {
  if (x>-76 || x< -93 || z> -268 || z< -283) return
  const y=pacemSupport(...pacemLocal(x,z))
  if (y!==undefined && Math.abs(y-previous)<.46) return y
}

const pacemObstacles=Object.values(pacemFurnishings).flat()
const hairAndGunObstacles=Object.values(hairAndGunFurnishings).flat()

export function dolchaeIiPassage(x:number,z:number,y:number,radius:number,headroom:number) {
  if (radius>.38 || x>-76 || x< -93 || z> -268 || z< -283) return false
  const [u,d]=pacemLocal(x,z)
  const floor=pacemSupport(u,d)
  if(floor===undefined || Math.abs(floor-y)>.26) return false
  const {left,right,landing,threshold}=pacemEntry
  const toPacem=d>=pacemDoorway.near+radius && d<=pacemDoorway.far-radius
  const toSalon=d>=hairAndGunDoorway.near+radius && d<=hairAndGunDoorway.far-radius
  const inEntry=u>left+(toSalon?-radius:radius) && u<right+(toPacem?radius:-radius) && d<landing-radius
  if(inEntry) return y+headroom<=pacemStreetLevel+2.42
  if(d<=threshold+.09 || y+headroom>pacemCeiling+.01) return false

  const checkRoom=(room:typeof pacemRoom|typeof hairAndGunRoom,clearLeft:number,clearRight:number,obstacles:typeof pacemObstacles|typeof hairAndGunObstacles)=>
    u>=room.left+clearLeft && u<=room.right-clearRight && d>=room.near+radius && d<room.far-radius &&
    !obstacles.some(rect=>u+radius>rect.left && u-radius<rect.right && d+radius>rect.near && d-radius<rect.far)
  return checkRoom(pacemRoom,toPacem?-radius:radius,radius,pacemObstacles) ||
    checkRoom(hairAndGunRoom,radius,toSalon?-radius:radius,hairAndGunObstacles)
}

export const dolchaeIiTerrainCuts=[
  [pacemEntry.left,pacemEntry.right,0,pacemEntry.landing],
  [pacemRoom.left,pacemRoom.right,0,pacemRoom.far],
  [hairAndGunRoom.left,hairAndGunRoom.right,0,hairAndGunRoom.far],
] as const
