import type { Geography } from './geo'
import {westHallPoint} from './ku-liberal-arts-layout'

type Point=[number,number]
const length=Math.hypot(67.9,77.9)
const dx=67.9/length,dz=-77.9/length
export const forestPoint=(s:number,d:number):Point=>[-343.7+s*dx+d*dz,45.7+s*dz-d*dx]
export function forestLocal(x:number,z:number):Point{
  return [(x+343.7)*dx+(z-45.7)*dz,(x+343.7)*dz-(z-45.7)*dx]
}
// Keep the terrace between the surveyed stair junctions. The coarse
// interpolated hillside otherwise crosses the path four metres above them.
const benches=[[0,42.22],[9,42.08],[16,42.19],[22.5,42.27],[32,43.25],[40,43.85],[46,43.85],[61,42.68],[68,42.14],[80.2,41.34],[92,41.58],[length,42.02]]
export function forestGrade(s:number){
  for(let i=1;i<benches.length;i++){
    const [a,y]=benches[i-1],[b,h]=benches[i]
    if(s<=b)return y+(h-y)*(s-a)/(b-a)
  }
  return benches.at(-1)![1]
}
export const forestHalf=1.23
export const forestJunction=(s:number,side:number)=>side>0 ?
  Math.abs(s-21.45)<1.68 || Math.abs(s-80.35)<1.38 : s>13 && s<21
export function forestFloor(x:number,z:number){
  if(x< -345||x> -274||z< -34||z>47)return
  const [s,d]=forestLocal(x,z)
  if(s>=0&&s<=length&&Math.abs(d)<=forestHalf)return forestGrade(s)
}
export const forestLength=length
const corners=[forestPoint(0,forestHalf),forestPoint(length,forestHalf),forestPoint(length,-forestHalf),forestPoint(0,-forestHalf)]
export const forestOpening={
  bounds:[-345,-34,-274,47] as [number,number,number,number],
  planes:corners.map(([x,z],i):[number,number,number]=>{
    const [u,v]=corners[(i+1)%4],a=z-v,b=u-x
    return [a,b,a*x+b*z]
  })
}
export function forestWallBlocks(x:number,z:number,r:number){
  if(x< -348||x> -270||z< -38||z>50)return false
  const [s,d]=forestLocal(x,z)
  return s>1.5 && s<length-1.6 && !forestJunction(s,d) &&
    Math.abs(Math.abs(d)-forestHalf)<r+.04 && (d>0 || s>24&&s<78)
}
export const poemCenter:Point=[-379.9,99.6]
export const poemRadius=2.42
export const gardenLamps:Point[]=[[-373,106],[-363.2,84.6],[-384.7,140.6],westHallPoint(25,5.7),westHallPoint(47,5.7)]
export const trailLamps=[5.5,29,51,74,96]
export function forestFixturesBlock(x:number,z:number,r:number){
  if(x< -395||x> -265||z< -40||z>172)return false
  return Math.hypot(x-poemCenter[0],z-poemCenter[1])<poemRadius+r ||
    gardenLamps.some(([a,b])=>Math.hypot(x-a,z-b)<.16+r)
}

export function gardenRandom(seed:number){
  let state=seed
  return ()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
}
type Tree={x:number,z:number,h:number,seed:number}
const cache=new WeakMap<Geography,Tree[]>()
export function forestTrees(geo:Geography){
  const cached=cache.get(geo)
  if(cached)return cached
  const trees:Tree[]=[],rand=gardenRandom(1747)
  function plant([x,z]:Point,h:number,clearance=.42){
    if(forestFloor(x,z)!==undefined)return
    const hit=geo.nearest(x,z,false)
    if(hit && hit.distance<hit.segment.road[1]*.5+clearance)return
    if(!geo.walkable(x,z)||forestFixturesBlock(x,z,.38)||trees.some(p=>Math.hypot(p.x-x,p.z-z)<2.25))return
    trees.push({x,z,h,seed:1+trees.length*391})
  }
  for(const d of [-3.2,2.1,6.7,12,19,27]){
    for(let s=1+rand()*4;s<103;s+=4+rand()*3){
      if(d<0 && (s<22 || s>79))continue
      plant(forestPoint(s,d+rand()*1.35),6.8+rand()*6)
    }
  }
  for(const [x,z,h] of [[-383,102,8],[-376,99,7],[-381,94,10],[-373,103,5],[-373,92,9],
    [-373,88,8],[-382,83,11],[-378,77,10],[-366,69,9],[-357,57,11],[-349,51,8],
    [-378,144,10],[-374,153,11],[-368,157,7],[-339,123,5],[-353,104,5]])plant([x,z],h)
  for(const u of [21,45])for(const v of [-21,-28])plant(westHallPoint(u,v),4.6+rand())
  for(const s of [4,10,19,28,36,45,51,64]){
    plant(westHallPoint(s,7.6),8+rand()*3)
    const h=7.3+rand()*2
    if(s<40 || s===64)plant(westHallPoint(s,15.4),h)
  }
  for(let i=0;i<42;i++)plant([-380+rand()*32,39+rand()*46],8+rand()*6)
  cache.set(geo,trees)
  return trees
}
