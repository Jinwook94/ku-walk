import { jongam39Local, jongam39Normal, jongam39Point, jongam39Screens } from './ku-jongam39-layout'

export const dongbukScreenEnd=jongam39Screens[1].right
export const dongbukFenceEnd=53.68
export const dongbukBoardDepth=-3.10
export const dongbukApron={left:37.19,right:56.42,near:-8.96,far:-8.38,height:.85}
export const dongbukOffice={left:43.30,right:47.44,near:-1.27,far:5.22,base:2.52,top:5.16}
export const dongbukBooth={left:48.14,right:49.74,near:-2.42,far:-.66,top:2.19}

export const dongbukRestArea={left:54.21,right:68.40,road:-6.88,bed:.96}
export const dongbukShelter={left:61.74,right:65.00,near:-2.04,far:-.20,height:2.46}
const shelterPosts=[dongbukShelter.left,dongbukShelter.right].flatMap(u=>
  [dongbukShelter.near,dongbukShelter.far].map(d=>({left:u-.05,right:u+.05,near:d-.05,far:d+.05,top:2.49})))

const worksiteObstacles=[
  {...dongbukApron,top:dongbukApron.height+.16},
  {left:56.01,right:56.60,near:-8.99,far:-7.19,top:.99},
  {left:dongbukScreenEnd,right:37.30,near:-5.54,far:-3.02,top:2.39},
  {left:37.18,right:dongbukFenceEnd,near:dongbukBoardDepth-.07,far:dongbukBoardDepth+.07,top:2.49},
  {left:dongbukFenceEnd-.06,right:dongbukFenceEnd+.08,near:dongbukBoardDepth,far:7.54,top:3.42},
  {left:57.15,right:67.93,near:.79,far:2.32,top:1.19},
  {left:65.46,right:67.93,near:-.22,far:.80,top:1.19},
  {left:64.41,right:64.93,near:-1.79,far:-.27,top:.63},
  {left:54.11,right:54.77,near:-5.81,far:-5.64,top:1.40},
  ...shelterPosts,
] as const

export function dongbukWorksiteBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<14-radius||x>42+radius||z< -513-radius||z> -473+radius) return false
  const [u,d]=jongam39Local(x,z)
  const height=y-terrain(x,z)
  return worksiteObstacles.some(({left,right,near,far,top})=>
    u+radius>left&&u-radius<right&&d+radius>near&&d-radius<far&&height<top)
}

const heading=Math.atan2(-jongam39Normal[0],-jongam39Normal[2])
export const dongbukStreetView=[...jongam39Point(48.18,-29.74),heading+.04] as const
export const dongbukGateView=[...jongam39Point(49.5,-14.40),heading+.11] as const
export const dongbukRestView=[...jongam39Point(61.58,-9.22),heading+.11] as const
export const dongbukWalkView=[...jongam39Point(58.05,-4.74),heading+.79] as const
