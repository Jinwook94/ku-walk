type Bounds={left:number,right:number,far:number,near:number}
type Side='near'|'far'|'left'|'right'
type Door={side:Side,at:number,width:number,doubles?:boolean,shared?:boolean}

export type SportsSupportRoom=Bounds&{
  id:string,floor:1|2,elevation:number,doors:readonly Door[],fixtures:readonly Bounds[],
}

export const sportsDepartmentOffice={
  id:'department',floor:2,left:12.03,right:17.93,far:-9.08,near:-4.85,elevation:0,
  doors:[{side:'far',at:12.85,width:1.35,doubles:true},{side:'near',at:13.07,width:.96}],
  fixtures:[
    {left:14.14,right:16.45,far:-7.81,near:-6.07},
    {left:16.95,right:17.87,far:-7.94,near:-5.93},
    {left:13.88,right:17.84,far:-5.48,near:-4.91},
    {left:13.86,right:15.04,far:-9.04,near:-8.49},
  ],
} as const satisfies SportsSupportRoom

export const sportsUpperStorage={
  id:'upper-storage',floor:2,left:9.18,right:11.97,far:-17.88,near:-11.76,elevation:0,
  doors:[{side:'near',at:10.84,width:1.06}],
  fixtures:[
    {left:9.23,right:9.83,far:-17.73,near:-12.38},
    {left:11.31,right:11.91,far:-17.73,near:-13.18},
  ],
} as const satisfies SportsSupportRoom

// The published 1F and 2F plan extents use the same axes as the existing corridors.
export const sportsWeightsSupportEdge=-13.79
export const sportsSupportRooms=[
  {
    id:'lockers',floor:1,left:36.19,right:41.34,far:-17.84,near:sportsWeightsSupportEdge,elevation:0,
    doors:[{side:'near',at:40.24,width:1.02}],
    fixtures:[
      {left:36.25,right:41.27,far:-17.79,near:-17.17},
      {left:36.24,right:36.82,far:-17.23,near:-14.96},
      {left:40.72,right:41.29,far:-17.23,near:-15.39},
    ],
  },
  {
    id:'weights-office',floor:1,left:41.34,right:47.58,far:-17.84,near:sportsWeightsSupportEdge,elevation:0,
    doors:[{side:'near',at:42.13,width:1.04}],
    fixtures:[{left:42.90,right:46.04,far:-16.71,near:-14.95}],
  },
  {
    id:'prep',floor:1,left:12.45,right:14.90,far:-15.01,near:-11.49,elevation:0,
    doors:[{side:'near',at:14.10,width:.97},{side:'far',at:14.17,width:.89}],
    fixtures:[{left:12.49,right:13.13,far:-14.73,near:-11.96}],
  },
  {
    id:'break',floor:1,left:12.45,right:14.90,far:-17.86,near:-15.01,elevation:0,
    doors:[{side:'near',at:14.17,width:.89,shared:true}],
    fixtures:[{left:12.55,right:13.21,far:-17.66,near:-15.58},{left:13.38,right:14.45,far:-17.77,near:-16.99}],
  },
  sportsDepartmentOffice,
  {
    id:'department-storage',floor:2,left:12.03,right:17.93,far:-4.85,near:-.52,elevation:0,
    doors:[{side:'far',at:13.07,width:.96,shared:true}],
    fixtures:[
      {left:13.69,right:16.58,far:-3.78,near:-1.45},
      {left:13.85,right:17.85,far:-4.73,near:-4.18},
    ],
  },
  {
    id:'instructor-entry',floor:2,left:6.20,right:7.57,far:-15.53,near:-11.76,elevation:.07,
    doors:[
      {side:'near',at:6.86,width:1.00},{side:'far',at:6.97,width:.84},{side:'right',at:-14.64,width:.84},
    ],
    fixtures:[],
  },
  {
    id:'instructor-north',floor:2,left:6.20,right:9.12,far:-17.90,near:-15.53,elevation:.07,
    doors:[{side:'near',at:6.97,width:.84,shared:true}],
    fixtures:[{left:8.54,right:9.08,far:-16.84,near:-15.68}],
  },
  {
    id:'instructor-east',floor:2,left:7.57,right:9.12,far:-15.53,near:-12.32,elevation:.07,
    doors:[{side:'left',at:-14.64,width:.84,shared:true}],
    fixtures:[{left:8.59,right:9.07,far:-14.17,near:-12.47}],
  },
  sportsUpperStorage,
] as const satisfies readonly SportsSupportRoom[]

function liesInside(u:number,d:number,rect:Bounds,margin:number) {
  return u>=rect.left+margin && u<=rect.right-margin && d>=rect.far+margin && d<=rect.near-margin
}

export function sportsSupportHeight(u:number,d:number,floor:1|2,margin=0) {
  if(u<5.9 || u>47.7 || d< -18.0 || d>-.41) return
  for(const room of sportsSupportRooms){
    if(room.floor!==floor) continue
    if(liesInside(u,d,room,margin)){
      if(!margin || !room.fixtures.some(box=>liesInside(u,d,box,-margin))) return room.elevation
      continue
    }
    for(const door of room.doors){
      const across=door.side==='far'||door.side==='near'
      const perpendicular=across?d:u
      if(Math.abs(perpendicular-room[door.side])<margin+.14 &&
         Math.abs((across?u:d)-door.at)+margin<door.width*.5) return room.elevation
    }
  }
}
