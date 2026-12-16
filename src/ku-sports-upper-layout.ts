export const sportsThirdFloor=34.04
export const sportsUpperHall={left:.53,right:18.08,far:-11.76,near:-9.08,doorFar:-11.09,doorNear:-9.32}

type Bounds={left:number,right:number,far:number,near:number}
export type SportsUpperRoom=Bounds&{door:number,opening:number,elevation:number,side:'north'|'south'}

export const sportsDance={
  left:.53,right:11.74,far:sportsUpperHall.near,near:-.51,
  door:1.83,opening:1.67,elevation:.105,side:'south',
} as const satisfies SportsUpperRoom
export const sportsFitness={
  left:.53,right:10.83,far:-17.88,near:sportsUpperHall.far,
  door:9.12,opening:1.69,elevation:.05,side:'north',
} as const satisfies SportsUpperRoom
export const sportsResearch={
  left:.53,right:6.21,far:sportsUpperHall.near,near:-.51,
  door:5.53,opening:1.04,elevation:0,side:'south',
} as const satisfies SportsUpperRoom
export const sportsResearchAnnex={left:6.21,right:12.01,far:-4.84,near:-.51}
export const sportsSmallSeminar={
  left:6.21,right:12.01,far:sportsUpperHall.near,near:-4.84,
  door:7.11,opening:1.04,elevation:0,side:'south',
} as const satisfies SportsUpperRoom
export const sportsSeminar={
  left:12.23,right:17.94,far:sportsUpperHall.near,near:-.51,
  door:13.17,opening:1.04,elevation:0,side:'south',
} as const satisfies SportsUpperRoom

// Rectangles match the larger equipment visible in the photo and indicated on the plan.
export const sportsFitnessEquipment=[
  {type:'rack',left:1.34,right:2.94,far:-17.18,near:-15.47},
  {type:'rack',left:3.62,right:5.33,far:-17.31,near:-15.58},
  {type:'cable',left:7.17,right:9.87,far:-17.26,near:-15.47},
  {type:'bike',left:1.35,right:2.72,far:-13.68,near:-12.62},
  {type:'cable',left:3.46,right:5.12,far:-13.55,near:-12.18},
  {type:'bench',left:6.31,right:7.97,far:-13.33,near:-12.52},
] as const

export const sportsSeminarTable={left:13.88,right:16.23,far:-7.44,near:-2.3}
export const sportsSmallSeminarTable={left:7.34,right:10.58,far:-7.51,near:-5.51}

function inBounds(u:number,d:number,b:Bounds,margin:number) {
  return u>=b.left+margin&&u<=b.right-margin&&d>=b.far+margin&&d<=b.near-margin
}

function inRoom(u:number,d:number,room:SportsUpperRoom,margin:number) {
  const edge=room.side==='north'?room.near:room.far
  return inBounds(u,d,room,margin) ||
    (Math.abs(u-room.door)+margin<=room.opening*.5 && Math.abs(d-edge)<margin+.14)
}

export function sportsUpperRoomLevel(u:number,d:number,base:number,third:boolean,margin=0) {
  const rooms=third?[sportsFitness,sportsResearch,sportsSmallSeminar,sportsSeminar]:[sportsDance]
  if(third && (
    sportsFitnessEquipment.some(machine=>inBounds(u,d,machine,-margin)) ||
    inBounds(u,d,sportsSeminarTable,-margin) || inBounds(u,d,sportsSmallSeminarTable,-margin)
  )) return
  for(const room of rooms){
    if(inRoom(u,d,room,margin)) return base+room.elevation
  }
  if(third && (inBounds(u,d,sportsResearchAnnex,margin) ||
    (d>sportsResearchAnnex.far+margin && d<sportsResearchAnnex.near-margin && Math.abs(u-sportsResearchAnnex.left)<margin+.13))) return base
}
