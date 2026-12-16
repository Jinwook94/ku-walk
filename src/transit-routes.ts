import { artHighSchoolWestBoarding, engineeringBoarding } from './engineering-stop-layout'
import { inheonBoardingLane } from './inheon-stop-layout'
import { namhyeonBoardingLane } from './namhyeon-street-layout'
import { artistsBoardingLane } from './sadang-artists-stop-layout'
import { limit, type Region } from './geo'
import { sadangNorthboundLane } from './sadang-transit'
import { sungryeBoarding, sungryeNorthboundBus, sungryeStopId } from './ku-sungrye-stop-layout'

type Point = [x:number,z:number]
export type BusType = 'city' | 'coach' | 'village'
export interface Stop { id: string; point: Point }
export interface BusRoute {
  number: string
  destination: string
  type: BusType
  color: string
  path: Point[]
  stops: Stop[]
  initialStops: string[]
}

// Eastbound Nambusunhwan-ro carriageway, offset toward its curb for the service lane.
const gwanakEast: Point[] = [
  [-1516.73,-523.28],[-1478.85,-517.88],[-1430.91,-511.67],[-1396.37,-507.77],[-1385.6,-506.57],
  [-1273.41,-492.87],[-1146.9,-477.27],[-1030.22,-463.28],[-994.83,-457.91],[-972.71,-452.28],
  [-954.42,-446.51],[-946.42,-443.91],[-940.81,-442.14],[-921.11,-435.02],[-900.52,-425.07],
  [-852.01,-402.56],[-821.95,-388.68],[-716.55,-337.38],[-681.87,-321.29],[-639.01,-299.41],
  [-529.4,-244.5],[-434.7,-197.1],[-326.49,-143.1],[-311.25,-135.78],[-217.05,-90.58],
  [-162.97,-64.29],[-108.77,-37.89],[-64.47,-16.19],[-2.57,14.11],[105.53,67.11],
  [210.53,118.51],inheonBoardingLane,[323.54,173.91],[329.47,176.31],[338.19,179.72],[351.96,185.05],
  [369.42,191.03],[398.36,197.67],[426.27,203.89],[457.4,208.91],[474.41,211.23],
  [490.52,212.84],[507.17,213.95],[526.92,213.15],[547.56,212.55],[567.1,211.24],
  [593.02,208.42],[612.85,205.44],[767.74,162.42],[847.69,136.7],[880.02,127.52],
  [884.62,126.15],[905,121.73],artistsBoardingLane,[922.8,116.88],[930.94,114.74],[954.11,108.25],[981.75,102.07],[1002.98,97.08],
  [1034.25,91.19],[1060.01,85.79],[1088.28,81.2],[1116.36,75.92],[1163.79,70.63],
  [1199.8,66.24],namhyeonBoardingLane,[1227.3,64.84],[1245.63,63.44],[1254.71,62.94],[1309.88,67.05],
  [1393.57,67.85],[1455.01,68.55],[1487.96,70.45],[1575.84,73.65],[1593.34,75.53],
  [1596.2,75.83],[1607.6,77.23],[1612.8,77.83],[1632.22,80.22],[1642.17,82.09],
  [1665.12,86.48],[1689.76,91.97],[1720.77,99.17],[1754.64,106.49],[1835.09,121.97],
  [1879.04,133.54],[1942.61,150.53],[1991.91,164.75],[2011.47,167.32],
]
const gwanakStops: Stop[] = [
  {id:'21121',point:[-791.7,-366.0]}, {id:'21122',point:[-538.7,-247.7]},
  {id:'21123',point:[-235.8,-96.6]}, {id:'21124',point:inheonBoardingLane},
  {id:'21125',point:artistsBoardingLane}, {id:'21126',point:namhyeonBoardingLane},
]

// The north carriageway carries 461 toward Yeouido. These are the lane center
// and the three documented kerbside boarding points on the modeled stretch.
const gwanakWest:Point[]=[
  [1360.7,40.66],[1311.6,34.56],[1270.9,40.16],[1208.85,44.67],[1142.95,50.98],
  [1105.2,56.16],[1059.6,63.18],[1024.5,71.24],[1000.6,75.92],[960.55,84.05],
  [936.0,90.65],[886.99,103.69],[853.1,113.52],[845.93,115.80],
  engineeringBoarding,[807.89,127.51],[756.38,144.29],[621.97,185.66],
  [600.88,190.35],[570.33,193.67],[546.27,195.25],[514.45,195.24],
  [473.88,192.18],[448.08,188.83],[416.7,182.87],[378.7,172.59],
  [332.19,155.65],[219.76,100.59],[200.17,90.89],artHighSchoolWestBoarding,
  [115.48,49.30],[6.78,-4.10],[-54.48,-34.17],[-98.67,-57.49],
  [-143.94,-78.92],[-153,-83.35],[-208.0,-109.51],[-317.2,-162.16],[-423.6,-214.65],
  [-510.8,-257.94],[-624.8,-315.40],[-680.6,-342.99],[-745.63,-375.20],
  [-845.55,-424.52],[-888.3,-445.93],[-906,-453.93],[-940.06,-466.94],[-1014,-485.6],
]

// The mapped portion of 02-2 follows the curb from the relocated 21785
// boarding point, turns from Bongcheon-ro into Nakseongdae-ro and heads to SNU.
const naksVillageOutbound: Point[] = [
  [-540.0,-250.9],[-425.2,-197.0],[-325.5,-148.7],[-215.3,-90.9],[-161.4,-64.6],
  [-113.7,-41.4],[-108.8,-38.4],[-108.3,-35.7],[-109.9,-31.8],
  [-119.6,-11.7],[-128.9,7.8],[-131.0,9.8],[-133.7,10.8],[-137.3,9.9],[-141.3,7.95],[-144.5,5.5],
  [-147.2,2.25],[-149.5,-.65],[-154.4,-2.85],[-166.0,-7.15],[-181.2,-11.4],[-241.6,-40.0],[-272.6,-55.2],[-335.5,-87.3],
  [-343.4,-90.1],[-347.8,-89.2],[-351.1,-85.9],[-353.0,-82.3],[-369.9,-52.7],
  [-377.7,-36.8],[-388.1,-12.0],[-392.7,4.4],[-395.6,21.5],[-397.0,34.4],
  [-397.3,49.3],[-396.6,61.7],[-396.0,73.0],[-396.0,98.8],[-391.8,238.9],
  [-391.9,252.1],[-388.5,282.1],[-386.8,301.7],[-386.4,332.1],[-387.7,358.4],
  [-392.1,390.8],[-400.5,438.1],[-412.8,488.7],[-415.7,498.4],[-421.2,505.6],
  [-438.1,568.4],[-446.8,600.0],[-451.3,627.9],[-451.7,640.3],[-455.3,664.0],
  [-461.6,685.3],[-469.1,719.8],[-478.2,784.3],[-481.4,805.9],[-489.3,876.0],
  [-495.5,945.1],[-497.1,963.5],[-501.1,1002.7],[-504.9,1053.0],
  [-506.6,1081.2],[-509.5,1120.5],[-512.0,1160.8],[-512.0,1198.7],
]

export const services: Record<Region,BusRoute[]> = {
  'korea-university': [
    {number:'148',destination:'번동',type:'city',color:'#2867b9',
      path:sungryeNorthboundBus,stops:[{id:sungryeStopId,point:sungryeBoarding}],initialStops:[sungryeStopId]},
  ],
  nakseongdae: [
    {
      number:'관악02-2',destination:'서울대 행정관',type:'village',color:'#579d37',
      path:naksVillageOutbound,initialStops:['21785'],
      stops:[
        {id:'21785',point:[-149.5,-.65]}, {id:'21800',point:[-373.0,-54.86]},
        {id:'21819',point:[-397.0,63.82]}, {id:'21844',point:[-387.8,296.89]},
        {id:'21858',point:[-426.7,512.42]}, {id:'21864',point:[-484.4,836.35]},
      ],
    },
    {number:'461',destination:'장지공영차고지',type:'city',color:'#2362ae',
      path:gwanakEast,stops:gwanakStops,initialStops:['21121','21125']},
    {number:'461',destination:'여의도공원',type:'city',color:'#2362ae',
      path:gwanakWest,stops:[{id:'20142',point:engineeringBoarding},{id:'21101',point:artHighSchoolWestBoarding},
        {id:'21102',point:[-143.94,-78.92]}],initialStops:['20142']},
    {number:'5528',destination:'사당역',type:'city',color:'#4c8e2f',
      path:gwanakEast,stops:gwanakStops.slice(0,5),initialStops:['21123']},
    {
      number:'5513',destination:'서울대학교',type:'city',color:'#4c8e2f',
      // Southbound on Gwanak-ro from Wiverpolis through the covered stops.
      path:[[-853.2,-646],[-879,-599],[-907.4,-548],[-928.4,-514.6],[-943.4,-501.8],
        [-951.6,-475.4],[-958.5,-450.8],[-962.4,-438.5],[-967.9,-415.2],[-970.1,-399.6],[-972.2,-381],
        [-975.7,-345.6],[-979.8,-323.8],[-991.1,-235.4],[-996.2,-196],[-1002.6,-121],[-1001.4,-74],
        [-997.4,-39],[-984.7,41],[-965.6,158],[-958.3,204.9],[-945.2,289.5],[-941.7,317.9],
        [-929.5,401.6],[-928.3,439.3],[-930.2,454.9],[-936,505],[-947.4,554.4],[-970,627]],
      stops:[{id:'21330',point:[-976.716,-399.619]},{id:'21140',point:[-965.41,204.99]},
        {id:'21141',point:[-941.29,454.82]}],initialStops:['21330'],
    },
    {
      number:'7770',destination:'사당역',type:'coach',color:'#ce3036',
      // The shared, mapped northbound bus lane passes the 22028 boarding island.
      path:[[1884.25,840.98],[1840.51,784.79],[1804.33,727.79],[1763.36,646.94],
        [1742.16,601.05],[1728.83,571.94],[1719.71,549.19],
        ...[...sadangNorthboundLane].reverse(),[1607.99,197.58],[1604.79,173.57],
        [1601.21,129.51],[1601.13,106.26],[1608.02,73.86],[1618.27,40.2],[1619.48,1.11],
        [1619.87,-87.93],[1622.08,-162.85],[1629.73,-279.07]],
      stops:[{id:'22028',point:[1627.79,304.43]}],initialStops:['22028'],
    },
  ],
}

interface Hop { x: number; z: number; dx: number; dz: number; start: number; span: number }
interface Leg { start: number; arrival: number; leave: number; from: number; to: number; ramp: number; cruise: number; stopId: string }
export interface BusPose {
  phase: 'accelerating' | 'cruising' | 'braking' | 'at-stop' | 'layover'
  x: number; z: number; heading: number; speed: number; brake: number; door: number; stopId: string; active: boolean
}

const ease = (value:number) => {
  const t = limit(value,0,1)
  return t*t*(3-2*t)
}

export class TransitPath {
  readonly period: number
  private readonly hops: Hop[] = []
  private readonly legs: Leg[] = []
  private readonly acceleration: number
  private readonly span: number

  constructor(readonly route: BusRoute) {
    this.acceleration = route.type === 'coach' ? 1.55 : 1.8
    let distance = 0
    const points = route.path
    for (let i = 1; i < points.length; i++) {
      const [x,z] = points[i-1]
      const dx = points[i][0]-x, dz = points[i][1]-z
      const span = Math.hypot(dx,dz)
      if (span < .025) continue
      this.hops.push({x,z,dx:dx/span,dz:dz/span,start:distance,span})
      distance += span
    }
    this.span = distance
    let clock = 0, previous = 0
    const stops = route.stops.map(stop=>({id:stop.id,at:this.nearest(stop.point)})).sort((a,b)=>a.at-b.at)
    for (const {id,at} of [...stops,{id:'',at:distance}]) {
      const delta = at-previous
      if (delta <= .25) continue
      const a = this.acceleration
      const maxSpeed = route.type === 'village' ? 7.8 : route.type === 'coach' ? 12.8 : 11.0
      const ramp = Math.min(maxSpeed/a,Math.sqrt(delta/a))
      const cruise = Math.max(0,(delta-a*ramp*ramp)/(a*ramp))
      const arrival = clock+2*ramp+cruise
      const leave = arrival+(id ? route.type === 'coach' ? 9.0 : 6.6 : 4.2)
      this.legs.push({start:clock,arrival,leave,from:previous,to:at,ramp,cruise,stopId:id})
      previous = at
      clock = leave
    }
    this.period = clock
  }

  private nearest([x,z]: Point) {
    let best = Infinity, distance = 0
    for (const hop of this.hops) {
      const t = limit((x-hop.x)*hop.dx+(z-hop.z)*hop.dz,0,hop.span)
      const gap = (x-hop.x-hop.dx*t)**2+(z-hop.z-hop.dz*t)**2
      if (gap < best) {
        best = gap
        distance = hop.start+t
      }
    }
    return distance
  }

  initialPhase(stopId: string) {
    return (this.legs.find(leg=>leg.stopId===stopId)?.arrival ?? 2.5)-2.5
  }

  private hopAt(address: number) {
    let left = 0, right = this.hops.length-1
    while (left < right) {
      const mid = (left+right+1)>>1
      if (address < this.hops[mid].start) right = mid-1
      else left = mid
    }
    return this.hops[left]
  }

  sample(clock: number, pose: BusPose) {
    const time = clock%this.period
    const leg = this.legs.find(candidate=>time<candidate.leave) ?? this.legs[0]
    const t = time-leg.start, a = this.acceleration
    const remaining = leg.arrival-time
    const wait = time-leg.arrival
    let at = leg.to
    pose.active = Boolean(leg.stopId) || remaining > 0
    pose.speed = 0
    pose.door = 0
    pose.stopId = ''
    pose.brake = 0
    if (t < leg.ramp) {
      pose.phase = 'accelerating'
      at = leg.from+.5*a*t*t
      pose.speed = a*t
    } else if (t < leg.ramp+leg.cruise) {
      pose.phase = 'cruising'
      at = leg.from+.5*a*leg.ramp*leg.ramp+(t-leg.ramp)*a*leg.ramp
      pose.speed = a*leg.ramp
    } else if (remaining > 0) {
      pose.phase = 'braking'
      at = leg.to-.5*a*remaining*remaining
      pose.speed = a*remaining
      pose.brake = 1
    } else if (leg.stopId) {
      pose.phase = 'at-stop'
      pose.stopId = leg.stopId
      pose.brake = 1
      pose.door = ease((wait-.25)/.65)*ease((leg.leave-time-.34)/.7)
    } else {
      pose.phase = 'layover'
    }
    const hop = this.hopAt(at)
    pose.x = hop.x+(at-hop.start)*hop.dx
    pose.z = hop.z+(at-hop.start)*hop.dz
    // Lead and trail samples smooth heading as the two axles cross a join.
    const a0 = Math.max(0,at-2.6), a1 = Math.min(this.span,at+2.7)
    const back = this.hopAt(a0), front = this.hopAt(a1)
    const dx = front.x+(a1-front.start)*front.dx-back.x-(a0-back.start)*back.dx
    const dz = front.z+(a1-front.start)*front.dz-back.z-(a0-back.start)*back.dz
    pose.heading = Math.atan2(dx,dz)
  }
}
