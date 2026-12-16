export type StationName = '낙성대' | '서울대입구' | '사당'
export type SadangPassage = 'sadang-inner' | 'sadang-outer'
export type StreetLevel = 'hall' | 'platform2' | 'transfer' | 'platform4' | SadangPassage
type Landing = [floor: StreetLevel, x: number, z: number, angle: number]
type Flight = [Landing,Landing]

export const floorNames: Record<StreetLevel,string> = {
  hall:'지하 1층 대합실',
  platform2:'지하 2층 · 2호선 승강장',
  transfer:'지하 2층 · 4호선 대합실',
  platform4:'지하 3층 · 4호선 승강장',
  'sadang-inner':'낙성대 방면 환승통로',
  'sadang-outer':'방배 방면 환승통로',
}

const east = Math.PI/2
const west = -east

// Ten cars and four doors per car. The first car leads each direction.
export function naksDoorX(direction:number,car:number,door:number) {
  return direction*(102.5-(car-1)*20-door*5)
}

export const sadangPassages = {
  'sadang-inner': {turnX:28, endZ:-13.8, halfWidth:2.12, direction:'낙성대'},
  'sadang-outer': {turnX:13.8, endZ:-12.4, halfWidth:2.45, direction:'방배'},
} satisfies Record<SadangPassage,{turnX:number,endZ:number,halfWidth:number,direction:string}>

// Public Seoul Metro station diagrams 226, 227, 228 and 433, and drawings for
// B1 and Seoul Nat'l Univ. B2. Endpoints are local to their represented floor.
const flights: Record<StationName,Flight[]> = {
  '낙성대': [
    // The two flights in each fare-paid area descend in opposite directions.
    // B1 follows the July 2022 survey. B2 openings align to Seoul Metro's
    // fast-exit doors, with the across-platform offset estimated.
    [['hall',-35.2,-7.43,west],['platform2',naksDoorX(-1,2,3),-7.22,east]],
    [['hall',-24.8,-7.43,east],['platform2',naksDoorX(-1,4,2),-7.22,west]],
    [['hall',-35.2,7.43,west],['platform2',naksDoorX(1,9,2),7.22,east]],
    [['hall',-24.8,7.43,east],['platform2',naksDoorX(1,7,3),7.22,west]],
    [['hall',71.6,-7.43,west],['platform2',naksDoorX(-1,7,4),-7.22,east]],
    [['hall',83.3,-7.43,east],['platform2',naksDoorX(-1,9,2),-7.22,west]],
    [['hall',71.6,7.43,west],['platform2',naksDoorX(1,4,1),7.22,east]],
    [['hall',83.3,7.43,east],['platform2',naksDoorX(1,2,3),7.22,west]],
  ],
  '서울대입구': [
    [['hall',-13,1.2,west],['platform2',-38,-1.8,east]],
    [['hall',14,1.2,east],['platform2',37,-1.6,west]],
  ],
  '사당': [
    [['hall',36,-2,west],['platform2',48,-6.3,east]],
    [['hall',36,2,west],['platform2',48,6.3,east]],
    [['hall',-36,-2,east],['platform2',-50,-6.3,west]],
    [['hall',-36,2,east],['platform2',-50,6.3,west]],
    [['hall',10,19,Math.PI],['transfer',-37,0,east]],
    [['hall',10,-19,0],['transfer',38,0,west]],
    [['transfer',-17,0,east],['platform4',-31,0,west]],
    [['transfer',22,0,west],['platform4',38,0,east]],
    [['platform2',8,6.3,west],['sadang-inner',0,0,west]],
    [['sadang-inner',sadangPassages['sadang-inner'].turnX,sadangPassages['sadang-inner'].endZ,Math.PI],['platform4',-62,0,west]],
    [['platform2',-6,-6.3,east],['sadang-outer',0,0,west]],
    [['sadang-outer',sadangPassages['sadang-outer'].turnX,sadangPassages['sadang-outer'].endZ,Math.PI],['platform4',79,0,east]],
  ],
}

// Exit pairs are ordered as shown on the public longitudinal station sections.
export const streetEntries: Record<StationName, [number,number,number][]> = {
  '낙성대': [
    [-55,-2.6,east],[-40,-2.6,east],[22,-2.6,east],[41,-8,0],
    [41,8,Math.PI],[22,2.6,east],[-40,2.6,east],[-55,2.6,east],
  ],
  '서울대입구': [
    [-18,-15,.62],[-12,-8,0],[0,10,Math.PI],[13,-7,-.7],
    [22,-16,-.85],[11,4,west],[-11,4,east],[-24,2,east],
  ],
  '사당': [
    [-48,-2.8,east],[-39,-4,east],[10,25,Math.PI],[12,22,Math.PI],
    [36,5.8,west],[48,2.8,west],[48,-2.8,west],[36,-5.8,west],
    [10,-24,0],[8,-22,0],[12,-23,0],[10,-20,0],[-39,4,east],[-48,2.8,east],
  ],
}

export interface MetroStairs {
  label: string
  x: number
  z: number
  angle: number
  down: boolean
  passage?: boolean
  walkthrough?: boolean
  triggerWidth?: number
  destination: {floor: StreetLevel,x:number,z:number,angle:number}
}

const depth: Record<StreetLevel,number> = {
  hall:1, platform2:2, transfer:2, platform4:3,
  'sadang-inner':2, 'sadang-outer':2,
}

export function floorBadge(floor: StreetLevel) {
  if (isSadangPassage(floor)) return 'B2–B3'
  return 'B'+depth[floor]
}

export function isSadangPassage(floor: StreetLevel): floor is SadangPassage {
  return floor === 'sadang-inner' || floor === 'sadang-outer'
}

function direction(station: StationName,z: number) {
  if (station === '낙성대') return z < 0 ? '사당 방면' : '서울대입구 방면'
  if (station === '사당') return z < 0 ? '방배 방면' : '낙성대 방면'
  return '2호선 승강장'
}

export function stairsOn(station: StationName,floor: StreetLevel) {
  const routes: MetroStairs[] = []
  for (const pair of flights[station]) {
    const match = pair.findIndex(endpoint => endpoint[0] === floor)
    if (match < 0) continue
    const [,x,z,angle] = pair[match]
    const [target,tx,tz,vertical] = pair[1-match]
    let label = 'B1 대합실'
    if (isSadangPassage(target)) label = floor === 'platform4' ? '2호선 · '+sadangPassages[target].direction+' 방면' : '4호선 환승통로'
    else if (target === 'platform2') label = isSadangPassage(floor) ? '2호선 · '+direction(station,tz) : direction(station,tz)
    else if (target === 'platform4') label = floor === 'platform2' ? '4호선 환승' : '4호선 승강장'
    else if (target === 'transfer') label = '4호선 대합실'
    const arrivalAngle = target === 'transfer' && Math.abs(tx) > 35
      ? -Math.sign(tx)*Math.PI/3
      : vertical+Math.PI
    const walkthrough = isSadangPassage(target) || isSadangPassage(floor)
    routes.push({
      label,x,z,angle,down:depth[target]>depth[floor],
      passage:walkthrough,walkthrough,
      destination:{floor:target,x:tx-Math.sin(vertical)*2,z:tz-Math.cos(vertical)*2,angle:arrivalAngle},
    })
  }
  return routes
}
