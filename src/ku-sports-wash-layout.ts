type Rect={left:number,right:number,far:number,near:number}

const washPlans=[
  {
    floor:1,hall:-11.49,far:-17.89,left:.53,right:7.67,
    toiletRight:3.48,vestibuleRight:5.04,aisleRight:6.35,
    entry:4.27,entrySpan:1.23,sideDoor:-12.43,sideDoorWidth:1.04,
    wetStart:-17.74,wetEnd:-13.13,leftCount:3,rightCount:3,toiletCount:3,
    sinkFar:-13.14,sinkNear:-11.84,
  },
  {
    floor:2,hall:-11.76,far:-17.87,left:.53,right:6.20,
    toiletRight:3.18,vestibuleRight:4.87,aisleRight:6.20,
    entry:3.98,entrySpan:1.25,sideDoor:-12.61,sideDoorWidth:1.06,
    wetStart:-17.74,wetEnd:-13.19,leftCount:4,rightCount:0,toiletCount:4,
    sinkFar:-13.34,sinkNear:-12.10,
  },
] as const

export const sportsWashRooms=washPlans
export type SportsWash=typeof sportsWashRooms[number]
export const sportsDryWashLift=.07
export const sportsWetWashLift=.02

function buildShowerStalls(room:SportsWash) {
  const columns=[
    {left:room.toiletRight+.10,right:room.vestibuleRight,edge:room.vestibuleRight,count:room.leftCount,side:1},
    {left:room.aisleRight,right:room.right-.09,edge:room.aisleRight,count:room.rightCount,side:-1},
  ]
  return columns.flatMap(({left,right,edge,count,side})=>Array.from({length:count},(_,i)=>{
    const pitch=(room.wetEnd-room.wetStart)/count
    const far=room.wetStart+i*pitch,near=far+pitch
    return {left,right,edge,side,far,near,door:(far+near)*.5,width:.73,open:i===count-1}
  }))
}

const showerStalls=washPlans.map(buildShowerStalls)
export const sportsShowerStalls=(room:SportsWash)=>showerStalls[room.floor-1]

export function sportsWashMirror(room:SportsWash) {
  return {u:room.left+.062,far:room.sinkFar+.04,near:room.sinkNear-.035,low:1.052,high:2.343}
}

function inside(u:number,d:number,r:Rect,margin:number) {
  return u>=r.left+margin && u<=r.right-margin && d>=r.far+margin && d<=r.near-margin
}

export function sportsWashLevel(u:number,d:number,floor:1|2,margin=0) {
  const r=sportsWashRooms[floor-1]
  if(u<r.left || u>r.right || d<r.far || d>r.hall+.55) return
  const entryDoor=Math.abs(u-r.entry)+margin<r.entrySpan*.5 &&
    d>=r.hall-.41-margin && d<=r.hall+margin+.13
  if(entryDoor) return sportsDryWashLift
  const sideDoor=Math.abs(d-r.sideDoor)+margin<r.sideDoorWidth*.5 &&
    [r.toiletRight,r.vestibuleRight].some(edge=>Math.abs(u-edge)<margin+.15)
  if(sideDoor) return sportsDryWashLift

  const toilet={left:r.left,right:r.toiletRight,far:r.far,near:r.hall}
  if(inside(u,d,toilet,margin)){
    const theStalls={left:r.left,right:r.left+1.16,far:r.wetStart,near:r.wetEnd}
    const vanity={left:r.left,right:r.left+.51,far:r.sinkFar,near:r.sinkNear}
    if(margin>0 && (inside(u,d,theStalls,-margin)||inside(u,d,vanity,-margin))) return
    return sportsDryWashLift
  }
  if(inside(u,d,{left:r.toiletRight,right:r.vestibuleRight,far:r.wetEnd,near:r.hall},margin) ||
    inside(u,d,{left:r.vestibuleRight,right:r.aisleRight,far:r.far,near:r.hall},margin)) return sportsDryWashLift

  for(const stall of sportsShowerStalls(r)){
    if(!stall.open) continue
    if(Math.abs(u-stall.edge)<margin+.15 && Math.abs(d-stall.door)+margin<stall.width*.5) return sportsWetWashLift
    if(inside(u,d,stall,margin)) return sportsWetWashLift
  }
}
