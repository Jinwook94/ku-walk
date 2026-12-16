// Local metres relative to the main-gate row. The exhibition notice places the
// gallery below grade. The stair run and the room behind it are estimates.
export const suhwoo={
  name:'SUHWOO gallery',left:-126.08,right:-119.47,front:2.88,depth:10.15,
  door:-124.93,partition:-123.92,start:1.21,tread:.274,rise:.17,steps:17,
}
export const print160={door:-114.91,left:-117.63,right:-114.13}
export const stairEnd=suhwoo.start+suhwoo.steps*suhwoo.tread
export const galleryLevel=-suhwoo.rise*suhwoo.steps
export function galleryFloor(d:number){
  return -suhwoo.rise*Math.max(0,Math.min(suhwoo.steps,Math.ceil((d-suhwoo.start)/suhwoo.tread)))
}
export const galleryWalls=[
  {left:suhwoo.partition-.08,right:suhwoo.partition+.08,near:0,far:stairEnd+.16},
  {left:-121.82,right:-120.23,near:4.41,far:4.63},
]
export const printDesks=[
  {left:-117.47,right:-116.42,near:1.01,far:5.46},
  {left:-117.44,right:-114.29,near:6.04,far:7.15},
]
export const galleryBasement={
  bottom:galleryLevel,
  floorAt:(u:number,d:number)=>u<suhwoo.partition?galleryFloor(d):galleryLevel,
}
