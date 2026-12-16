// The reading-room wings flank the first-floor lobby. The seat inventory is
// from KLIB 2 and the library's room listing. The interior dimensions are estimates.
export type LibraryRect = {left:number;right:number;near:number;far:number}
export const libraryReadingHeight = 3.41

export const forestRoom = {left:9.10,right:34.92,near:-4.62,far:-25.70,doorNear:-5.72,doorFar:-8.15}
export const oceanRoom = {left:-23.31,right:-8.06,near:-4.62,far:-27.20,doorNear:-5.72,doorFar:-8.15}
export const libraryReadingRooms = [forestRoom,oceanRoom] as const

export const forestBanks = [-10.45,-14.63,-18.82,-22.63].flatMap(d=>[
  {u:11.02,d,count:8},{u:22.65,d,count:9},
])
export const forestPitch=1.25

export const oceanRows = [8,8,8,7].map((count,i)=>({u:-22.24,d:-10.2-i*1.74,count}))
export const oceanPitch=.89
export const oceanPcRows = [-13.68,-10.53].map(u=>({u,d:-10.06,count:9}))
export const oceanPcPitch=.86
export const oceanTiers = {left:-22.67,right:-8.74,near:-19.81,far:-26.90,pitch:1.09,rise:.154,rows:6,placesPerRow:7}
export const oceanTierRail = oceanTiers.right-.045
export const oceanTierSeats = Array.from({length:oceanTiers.rows},(_,i)=>{
  const d=oceanTiers.near-(i+.69)*oceanTiers.pitch
  return Array.from({length:oceanTiers.placesPerRow},(_,seat)=>[-21.50+seat*1.80,d] as const)
}).flat()

export const libraryReadingLabels = [
  {text:'FOREST',background:'transparent',ink:'#286234',width:.91,height:.26},
  {text:'OCEAN',background:'transparent',ink:'#365d85',width:.82,height:.26},
] as const

const within=(room:LibraryRect,u:number,d:number)=>u>=room.left && u<=room.right && d<=room.near && d>=room.far

export const readingRoomAt = (u:number,d:number) => libraryReadingRooms.find(room=>within(room,u,d))

export function readingWingAllows(u:number,d:number,radius:number) {
  return libraryReadingRooms.some(room=>{
    const insideDepth=d<=room.near-radius && d>=room.far+radius
    const insideWidth=u>=room.left+radius && u<=room.right-radius
    const commonWall=room===forestRoom ? room.left : room.right
    const door=d<=room.doorNear-radius && d>=room.doorFar+radius && Math.abs(u-commonWall)<radius+.13
    return insideDepth && (insideWidth || door)
  })
}

export function readingWingLift(u:number,d:number) {
  if (!within(oceanTiers,u,d)) return 0
  const step=Math.min(oceanTiers.rows,Math.floor((oceanTiers.near-d)/oceanTiers.pitch)+1)
  return step*oceanTiers.rise
}

export function readingFurnitureBlocks(u:number,d:number,radius:number) {
  const room=readingRoomAt(u,d)
  if (room===forestRoom) return forestBanks.some(({u:a,d:b,count})=>
    u+radius>a-.60 && u-radius<a+(count-.45)*forestPitch && Math.abs(d-b)<1.02+radius)
  if (room!==oceanRoom) return false
  if (oceanRows.some(({u:a,d:b,count})=>
    u+radius>a-.42 && u-radius<a+(count-.54)*oceanPitch && d-radius<b+.77 && d+radius>b-.43)) return true
  if (oceanPcRows.some(({u:a,d:b,count})=>
    Math.abs(u-a)<.82+radius && d>=b-(count-.47)*oceanPcPitch-radius && d<=b+.41+radius)) return true
  if (d<=oceanTiers.near+radius && d>=oceanTiers.far-radius && Math.abs(u-oceanTierRail)<radius+.045) return true
  return oceanTierSeats.some(([a,b])=>Math.abs(u-a)<.47+radius && Math.abs(d-b)<.195+radius)
}

export function readingWingWallBlocks(u:number,d:number,radius:number) {
  return libraryReadingRooms.some(room=>{
    const commonWall=room===forestRoom ? room.left : room.right
    if (Math.abs(u-commonWall)>=radius+.075 || d>room.near+radius || d<room.far-radius) return false
    // Beyond the lobby the same partition is part of the room envelope.
    return d>room.doorNear-radius || d<room.doorFar+radius
  })
}
