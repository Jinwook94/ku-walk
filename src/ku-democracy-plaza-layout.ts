type Point = readonly [number, number]
type Height = (x: number, z: number) => number

// Two surveyed outdoor flights and their switchback landing on the SK Future Hall side.
export const democracyPlazaStairs = [
  { from: [-313.2, 223.3], to: [-298.6, 236.2], width: 2.1, treads: 7 },
  { from: [-318.7, 229.0], to: [-301.7, 243.1], width: 2.1, treads: 7 },
] as const

type Flight = typeof democracyPlazaStairs[number]

export function democracyStairFrame({from,to}: Flight) {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1])
  const dx = (to[0] - from[0]) / length
  const dz = (to[1] - from[1]) / length
  return {
    length, dx, dz,
    point: (run: number, across: number): Point => [from[0] + dx*run - dz*across, from[1] + dz*run + dx*across],
  }
}

export function democracyStairTread(flight: Flight, tread: number, ground: Height) {
  const { length, point } = democracyStairFrame(flight)
  const start = (tread / flight.treads) * length
  const end = ((tread + 1) / flight.treads) * length
  const half = flight.width / 2
  const corners = [point(start,-half),point(start,half),point(end,half),point(end,-half)] as const
  // The heightfield stays continuous outside the stair. Follow the higher terrain
  // corner within each tread so the steps stay above the surrounding mesh.
  const height = Math.max(...corners.map(corner => ground(...corner))) + .055
  return { corners, height }
}

export function democracyStairHeight(x: number, z: number, ground: Height) {
  if (x < -320 || x > -296 || z < 221 || z > 246) return undefined
  for (const flight of democracyPlazaStairs) {
    const { dx, dz, length } = democracyStairFrame(flight)
    const deltaX = x - flight.from[0]
    const deltaZ = z - flight.from[1]
    const run = deltaX * dx + deltaZ * dz
    const across = deltaZ * dx - deltaX * dz
    if (run < 0 || run >= length || Math.abs(across) >= flight.width / 2) continue
    return democracyStairTread(flight, Math.floor(run / length * flight.treads), ground).height
  }
  return undefined
}

export const unionMenuLabels = [
  { text:'BAGEL', caption:'ALL DAY', background:'#e8e2d4', ink:'#784337', artwork:'kuUnionBagel' },
  { text:'BAGEL', caption:'ALL DAY', background:'#244438', ink:'#f6e9d6', artwork:'kuUnionBagel' },
  { text:'PAPA JOHNS', caption:'PIZZA', background:'#204a33', ink:'#faf0d5', artwork:'kuUnionPizza' },
  { text:'MAMA CHICKEN', caption:'CHICKEN', background:'#282527', ink:'#f5e6c9', artwork:'kuUnionChicken' },
  { text:'MENU', caption:'1F', background:'#252b2a', ink:'#eee8da', artwork:'kuUnionMenu' },
].map(label=>({...label,width:.56,height:1.41}))

export const democracyPlazaLabels = [
  { text: '宇堂敎養館', background: '#b8b5aa', ink: '#292a29', width: 2.42, height: .45 },
  { text: '한투스퀘어', caption: 'Student Union', background: '#302526', ink: '#f0d6bc', width: 2.58, height: .45, artwork:'kuUnionName' },
  { text: 'ROUTINE COFFEE', background: '#f4f2e9', ink: '#263e38', width: 2.08, height: .33, artwork:'routineCoffee' },
  { text: 'Christmas Event', background: '#ac4655', ink: '#fff2ea', width: .89, height: .35, artwork:'routineMenu' },
  { text: 'JEJU MATCHA LATTE', background: '#35463a', ink: '#f8f0d5', width: .56, height: .70, artwork:'routinePoster' },
  { text: 'SESAME CARAMEL', background: '#8d6b4c', ink: '#fff1d2', width: .56, height: .70, artwork:'routinePoster' },
  { text: 'CHOCOLATE LATTE', background: '#443127', ink: '#f1ddc8', width: .56, height: .70, artwork:'routinePoster' },
  { text: 'PICK UP', background: '#b6aa91', ink: '#27231e', width: .50, height: .15 },
  ...unionMenuLabels,
] as const

// Plaza-facing banners in the September 2026 Naver panorama, left to right.
export const studentUnionBanners = [
  {u:16.35,width:2.31,height:11.02,text:'CCC',caption:'고려대학교',background:'#c37b63',ink:'#f4e2c9',artwork:'kuUnionCcc'},
  {u:8.21,width:2.18,height:10.91,text:'고려다원',caption:'고려대학교 중앙동아리',background:'#496560',ink:'#e4e7d4',artwork:'kuUnionTea'},
  {u:4.74,width:2.08,height:10.86,text:'고대농악대',caption:'고려대학교',background:'#333238',ink:'#eee8db',artwork:'kuUnionFolk'},
  {u:-5.58,width:1.94,height:10.75,text:'네비게이토',caption:'고려대학교',background:'#ddd6e2',ink:'#433a4c',artwork:'kuUnionNavigator'},
  {u:-8.54,width:2.09,height:10.68,text:'예술비평연구회',caption:'고려대학교',background:'#d7cfe1',ink:'#716180',artwork:'kuUnionCritic'},
  {u:-11.70,width:2.12,height:10.52,text:'댄스 스포츠',caption:'중앙 동아리',background:'#d9cdd1',ink:'#663a46',artwork:'kuUnionArts'},
  {u:-15.36,width:2.05,height:10.39,text:'고려대학교 관현악부',caption:'KOREA UNIVERSITY',background:'#d6c4bc',ink:'#692f3f',artwork:'kuUnionOrchestra'},
] as const

// Canopy locations are aligned to the plaza edges visible in the 2026 panorama.
export const democracyPlazaCanopies = [
  [-339.0,227.5,11.8,''],
  [-328.4,235.0,12.2,''],
  [-318.5,243.6,11.4,''],
  [-309.3,251.4,10.7,''],
] as const
