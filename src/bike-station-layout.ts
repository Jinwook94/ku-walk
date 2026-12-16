// Seoul Open Data Plaza OA-13252, June 2026 (KOGL type 1).
// Keep the published WGS84 pins and pavement row placements together.
type BikeStationRecord = {
  id:number
  name:string
  lat:number
  lon:number
  docks:number
  row:readonly [x:number,z:number,angle:number]
  signSide?:-1|1
}

const records:BikeStationRecord[] = [
  {id:2034,name:"사당역 7번출구쪽",lat:37.47689056,lon:126.98057556,docks:20,row:[1508.5,24.1,-0.068]},
  {id:2089,name:"사당역10번출구(금강빌딩)",lat:37.47910690,lon:126.98150635,docks:10,row:[1590.73,-222.74,1.539]},
  {id:2104,name:"사당역 5번출구",lat:37.47608948,lon:126.98133087,docks:13,row:[1575.23,112.15,1.868],signSide:-1},
  {id:2111,name:"서울대입구역 1번출구",lat:37.48086929,lon:126.95331573,docks:10,row:[-893.71,-417.34,2.707]},
  {id:2112,name:"서울대입구역 마에스트로",lat:37.48133850,lon:126.95064545,docks:15,row:[-1135.61,-470.42,3.022]},
  {id:2116,name:"에이스에이존빌딩",lat:37.48170471,lon:126.95082855,docks:9,row:[-1119.66,-506.29,-0.129]},
  {id:2128,name:"관악구청교차로",lat:37.47916412,lon:126.95258331,docks:12,row:[-964.41,-225.59,-1.682]},
  // The public pin is on the carriageway. The row follows the sidewalk between exits 4 and 3.
  {id:2148,name:"낙성대역 3번출구 뒤",lat:37.47702789,lon:126.96339417,docks:10,row:[-35.38,3.14,2.676],signSide:-1},
  {id:2165,name:"JK장평타워",lat:37.47648239,lon:126.96536255,docks:10,row:[164.54,68.55,-0.457]},
  {id:2167,name:"낙성대역 1번출구",lat:37.47629547,lon:126.96495819,docks:12,row:[130.54,85.32,2.686]},
  {id:2171,name:"서울대입구역 5번출구",lat:37.48154831,lon:126.95200348,docks:17,row:[-1015.63,-493.7,-0.102]},
  {id:2222,name:"사당역 12번출구 뒤",lat:37.47806931,lon:126.98203278,docks:10,row:[1637.24,-107.58,-1.592]},
  // The 3305 row follows the curbside edge, beyond the Tae Yang storefront steps.
  {id:3305,name:"낙성대역 8번 출구",lat:37.47677612,lon:126.96486664,docks:10,row:[116.02,36.39,2.676]},
  {id:3311,name:"서울대입구역 4번 출구",lat:37.48122025,lon:126.95157623,docks:12,row:[-1053.38,-457.29,3.022],signSide:-1},
  // The bikes sit just inside the tactile strip, with the sign at the east end.
  {id:3813,name:"낙성대역 5번출구",lat:37.47752762,lon:126.96276855,docks:7,row:[-68.97,-46.41,-0.466]},
  {id:4348,name:"사당역 1번출구",lat:37.47597885,lon:126.98390961,docks:5,row:[1803.04,124.43,2.951]},
]

const spacing=.72
export const bikeStations=records.map(({row:[x,z,angle],...station})=>({
  ...station,x,z,angle,cos:Math.cos(angle),sin:Math.sin(angle),
}))
export type BikeStation=typeof bikeStations[number]

export function bikeSlot(station:BikeStation,index:number) {
  return (index-(station.docks-1)/2)*spacing
}

export function bikeSignOffset(station:BikeStation) {
  return (station.signSide??1)*(bikeSlot(station,station.docks-1)+.56)
}

// A representative scene arrangement. Dock counts come from the register.
export function bikeSlotOccupied(station:BikeStation,index:number) {
  return (index*7+station.id)%11>=4
}

export function bikeStationObstacle(x:number,z:number) {
  for(const station of bikeStations){
    const dx=x-station.x,dz=z-station.z
    if(dx*dx+dz*dz>(station.docks*spacing*.5+1)**2) continue
    const u=dx*station.cos-dz*station.sin,v=dx*station.sin+dz*station.cos
    if(Math.abs(u-bikeSignOffset(station))<.225 && Math.abs(v-.15)<.031) return true
    const index=Math.round(u/spacing+(station.docks-1)/2)
    if(index<0 || index>=station.docks) continue
    const side=Math.abs(u-bikeSlot(station,index))
    if(side<.16 && v>.435 && v<.825) return true
    if(bikeSlotOccupied(station,index) && side<.275 && v>-.87 && v<.87) return true
  }
  return false
}
