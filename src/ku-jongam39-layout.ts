import type { Building } from './geo'

const origin=[34.79,-442.43] as const
const ax=-.22015,az=-.97547
export const jongam39Normal:[number,0,number]=[-az,0,ax]
export const jongam39Address='종암로 39'
export const jongam39Width=14.62
export const jongam39Depth=12.62
export const jongam39Height=25.65

export function jongam39Point(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

export function jongam39Local(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

const outline=[jongam39Point(0),jongam39Point(jongam39Width),jongam39Point(jongam39Width,jongam39Depth),
  jongam39Point(0,jongam39Depth)].flat()
export const jongam39Building:Building=[jongam39Height,7,0,5,jongam39Address,[outline]]

export const jongam39Marker={left:12.41,right:13.32,near:-2.76,far:-2.42}
const screenDepth={near:-5.48,far:-5.27}
export const jongam39Screens=[
  {...screenDepth,left:-8.45,right:1.39,height:1.43},
  {...screenDepth,left:1.39,right:34.56,height:2.04},
] as const

const frontageObstacles=[
  {...jongam39Marker,top:1.18},
  ...jongam39Screens.map(screen=>({...screen,top:screen.height+.083})),
]

export function jongam39FrontBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<30-radius||x>46+radius||z< -479-radius||z> -430+radius) return false
  const [u,d]=jongam39Local(x,z)
  const height=y-terrain(x,z)
  return frontageObstacles.some(({left,right,near,far,top})=>
    height<top && u+radius>left && u-radius<right && d+radius>near && d-radius<far)
}

const heading=Math.atan2(az,-ax)
export const jongam39StreetView=[...jongam39Point(3.8,-25.9),heading+.16] as const
export const jongam39EntranceView=[...jongam39Point(5.53,-3.65),heading] as const
export const jongam39MarkerView=[...jongam39Point(12.865,-4.62),heading] as const
