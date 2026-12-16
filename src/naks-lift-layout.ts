import { liftConnections, type Lift, type LiftStop } from './metro-lift-layout'
import { naksDoorX } from './metro-layout'

// Current aerial footprint and place 1640644311 east of exit 6. The door faces the stairs.
export const naksStreetLift: LiftStop = {floor:'street',x:2.59,z:-17.81,angle:-2.029}
const naksLiftCorridor: LiftStop = {floor:'hall',x:43.89,z:25.27,angle:Math.PI/2}

const naksLifts: readonly Lift[] = [
  {
    station:'낙성대',type:'street',id:'0020-066',name:'외부 1호기',capacity:'15인승 · 1000 kg',distance:7.76,
    stops:[naksStreetLift,naksLiftCorridor],
  },
  {
    station:'낙성대',type:'platform',id:'0020-064',name:'내부 1호기',capacity:'15인승 · 1000 kg',distance:4.64,
    stops:[{floor:'hall',x:78.82,z:-6.50,angle:0,reach:1.91},
      {floor:'platform2',x:naksDoorX(-1,8,2),z:-8.94,angle:0}],
  },
  {
    station:'낙성대',type:'platform',id:'0020-065',name:'내부 2호기',capacity:'15인승 · 1000 kg',distance:4.64,
    stops:[{floor:'hall',x:78.60,z:6.99,angle:Math.PI,reach:1.92},
      {floor:'platform2',x:naksDoorX(1,3,3),z:8.94,angle:Math.PI}],
  },
]

const routes = liftConnections(naksLifts)

export function naksLiftRoutes(floor: string) {
  return routes.filter(route => route.from.floor === floor)
}

export function naksLiftDirection(stop: LiftStop) {
  return stop.z<0 ? '사당 방면' : '서울대입구 방면'
}
