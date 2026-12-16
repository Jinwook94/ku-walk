import type { LibraryRect } from './ku-library-reading-layout'

export const libraryStair = {
  left:-2.52,right:1.66,near:-19.62,far:-24.88,turn:-23.18,
  lowerRight:-.61,upperLeft:-.27,rise:.17,treads:12,
}
export const libraryStairTread = (libraryStair.near-libraryStair.turn)/libraryStair.treads
export const libraryHalfLanding = libraryStair.rise*libraryStair.treads
export const librarySecondRise = libraryHalfLanding*2
export const librarySecondHeight = 3.42
export const libraryThirdRise = librarySecondRise*2
export const libraryFourthRise = librarySecondRise*3
export const libraryUpperFloors = [librarySecondRise,libraryThirdRise,libraryFourthRise] as const
export const libraryStairBases = [0,librarySecondRise,libraryThirdRise] as const

export const librarySecondLanding = {left:-3.66,right:4.68,near:-16.45,far:libraryStair.near}
export const libraryJournalRoom = {left:-12.26,right:24.10,near:-5.05,far:librarySecondLanding.near}
export const libraryJournalDoor = {left:-.46,right:2.17,depth:libraryJournalRoom.far}
export const libraryJournalBench = {u:3.92,d:-12.42,radius:1.25}
export const libraryJournalShelves = [
  {left:-10.64,right:-2.61,near:-12.68,far:-13.48},
  {left:-10.64,right:-2.61,near:-10.19,far:-10.99},
  {left:-10.64,right:-2.61,near:-7.71,far:-8.51},
  {left:6.43,right:12.12,near:-8.12,far:-8.92},
  {left:15.38,right:21.43,near:-8.12,far:-8.92},
] as const
export const libraryJournalTables = [7.55,12.0,16.45,20.87].flatMap(u=>[-11.80,-14.36].map(d=>[u,d] as const))
export const libraryFricCounter = {left:18.04,right:23.33,near:-6.19,far:-7.02}
export const libraryGlassLift = {left:2.30,right:4.49,near:-15.94,far:-18.29}

export const librarySecondLabels = [
  {text:'제1자료실',caption:'Journals & References',background:'transparent',ink:'#efe7d8',width:1.73,height:.44},
  {text:'외국학술지지원센터',caption:'Foreign Research Information Center',background:'#e7e4d9',ink:'#4a453c',width:2.61,height:.49},
  {text:'2F',background:'transparent',ink:'#ede4d4',width:.47,height:.37},
  {text:'3F',background:'transparent',ink:'#ede4d4',width:.47,height:.37},
  {text:'4F',background:'transparent',ink:'#ede4d4',width:.47,height:.37},
  {text:'제2자료실',caption:'Books',background:'transparent',ink:'#efe7d8',width:1.73,height:.44},
  {text:'제3자료실',caption:'Books',background:'transparent',ink:'#efe7d8',width:1.73,height:.44},
  {text:'조지훈 열람실',background:'transparent',ink:'#443228',width:1.56,height:.34},
  {text:'동양서 000–599',background:'#eee8d9',ink:'#4d4a3f',width:.72,height:.22},
  {text:'동양서 600–999',background:'#eee8d9',ink:'#4d4a3f',width:.72,height:.22},
] as const

const within=(r:LibraryRect,u:number,d:number,radius=0)=>
  u>=r.left+radius && u<=r.right-radius && d<=r.near-radius && d>=r.far+radius

export function libraryStairOffset(u:number,d:number) {
  const stair=libraryStair
  if (!within(stair,u,d)) return
  if (d<=stair.turn) return libraryHalfLanding
  if (u<=stair.lowerRight) return Math.ceil((stair.near-d)/libraryStairTread)*stair.rise
  if (u>=stair.upperLeft) return libraryHalfLanding+Math.ceil((d-stair.turn)/libraryStairTread)*stair.rise
}

function secondRoomHasFloor(u:number,d:number) {
  return within(librarySecondLanding,u,d) || within(libraryJournalRoom,u,d)
}

export function libraryUpperOffset(u:number,d:number,previous:number) {
  const stair=libraryStairOffset(u,d)
  if (stair!==undefined) {
    const base=libraryStairBases.find(h=>Math.abs(previous-h-stair)<.90)
    if (base!==undefined) return base+stair
  }
  if (!secondRoomHasFloor(u,d)) return
  return libraryUpperFloors.find(h=>Math.abs(previous-h)<.80)
}

export function libraryUpperAllows(u:number,d:number,h:number,radius:number,headroom:number) {
  const stair=libraryStair
  if (Math.abs(d-stair.near)<=radius && u>=stair.left+radius && u<=stair.lowerRight-radius && headroom<2.55 &&
    libraryStairBases.some(base=>h>=base-.04 && h<base+stair.rise+.08)) return true
  const offset=libraryStairOffset(u,d)
  if (offset!==undefined && libraryStairBases.some(base=>Math.abs(base+offset-h)<.08) && d>=stair.far+radius &&
      u>=stair.left+radius && u<=stair.right-radius) {
    // Each half landing connects both flights around the end of the central rail.
    if(d<stair.turn-radius || u<=stair.lowerRight-radius || u>=stair.upperLeft+radius) return true
  }
  if (!libraryUpperFloors.some(floor=>Math.abs(h-floor)<.09) || headroom>librarySecondHeight-.12) return false
  if (within(librarySecondLanding,u,d,radius) || within(libraryJournalRoom,u,d,radius)) return true
  if (Math.abs(d-libraryJournalDoor.depth)<=radius &&
    u>=libraryJournalDoor.left+radius && u<=libraryJournalDoor.right-radius) return true
  return Math.abs(d-stair.near)<=radius && u>=stair.upperLeft+radius && u<=stair.right-radius
}

export const libraryThirdBookcases = [
  ...[-13.42,-11.08,-8.67,-6.53].map(d=>({left:-10.76,right:-2.71,near:d,far:d-.72})),
  ...[-13.40,-11.00,-8.60,-6.51].map(d=>({left:6.89,right:15.31,near:d,far:d-.76})),
] as const
export const libraryFourthBookcases = [
  ...[-13.38,-11.11,-8.79,-6.52].map(d=>({left:-10.64,right:-2.85,near:d,far:d-.76})),
  ...[-12.31,-9.70,-7.09].map(d=>({left:5.56,right:13.21,near:d,far:d-.77})),
] as const
export const libraryThirdBench = {u:3.65,d:-12.21,radius:1.17}
export const libraryThirdTables = [-1.22,2.55,17.40,21.18].map(u=>[u,-6.52] as const)
export const libraryFourthTables = [-1.22,5.05,10.20].map(u=>[u,-14.84] as const)
export const libraryChoRoom = {left:15.21,right:24.10,near:-5.05,far:-14.85,doorNear:-11.18,doorFar:-13.31}
export const libraryChoTable = {left:17.69,right:21.93,near:-9.37,far:-10.53}
export const libraryChoCases = [
  {left:16.21,right:22.95,near:-5.20,far:-5.64},
  {left:23.57,right:24.10,near:-6.28,far:-12.32},
] as const

export function libraryStacksBlock(u:number,d:number,h:number,radius:number) {
  const third=Math.abs(h-libraryThirdRise)<.10
  const fourth=Math.abs(h-libraryFourthRise)<.10
  if ((!third && !fourth) || !within(libraryJournalRoom,u,d)) return false
  const touches=(r:LibraryRect)=>u+radius>r.left && u-radius<r.right && d-radius<r.near && d+radius>r.far
  const bench=libraryThirdBench
  if (third && Math.hypot(u-bench.u,d-bench.d)<bench.radius+radius) return true
  if (fourth) {
    const room=libraryChoRoom
    if (d<room.near && d>=room.far-radius &&
      Math.abs(u-room.left)<radius+.10 && (d>room.doorNear-radius || d<room.doorFar+radius)) return true
    if (u>=room.left-radius && Math.abs(d-room.far)<radius+.10) return true
    if (touches(libraryChoTable) || libraryChoCases.some(touches)) return true
  }
  return (third ? libraryThirdBookcases : libraryFourthBookcases).some(touches) ||
    (third ? libraryThirdTables : libraryFourthTables).some(([a,b])=>Math.abs(u-a)<1.14+radius && Math.abs(d-b)<.76+radius)
}

export function libraryLiftBlocks(u:number,d:number,h:number,radius:number) {
  const lift=libraryGlassLift
  return h>=-.3 && h<libraryFourthRise+librarySecondHeight && u+radius>lift.left && u-radius<lift.right && d-radius<lift.near && d+radius>lift.far
}

export function librarySecondFurnitureBlocks(u:number,d:number,h:number,radius:number) {
  if (Math.abs(h-librarySecondRise)>.10 || !within(libraryJournalRoom,u,d)) return false
  const touches=(r:LibraryRect)=>u+radius>r.left && u-radius<r.right && d-radius<r.near && d+radius>r.far
  const bench=libraryJournalBench
  return Math.hypot(u-bench.u,d-bench.d)<bench.radius+radius ||
    libraryJournalShelves.some(touches) || touches(libraryFricCounter) ||
    libraryJournalTables.some(([x,z])=>Math.abs(u-x)<1.28+radius && Math.abs(d-z)<.87+radius)
}
