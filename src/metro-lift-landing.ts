import { Mesh, type Group, type Material } from 'three'
import { metroSign, type MetroFixtures } from './metro-fixtures'
import { liftFloors, liftPoint, type LiftRoute } from './metro-lift-layout'
import { naksLiftDirection } from './naks-lift-layout'

export function liftLanding(group: Group,batch: MetroFixtures,route: LiftRoute,steel: Material,wall: Material,dark: Material,light: Material) {
  const stop = route.from
  const add = (material: Material,side: number,y: number,forward: number,w: number,h: number,d: number) => {
    const {x,z} = liftPoint(stop,forward,side)
    batch.box(material,x,y,z,w,h,d,stop.angle)
  }
  add(wall,0,1.45,-1.10,2.45,2.90,2.18)
  const naks = route.lift.station === '낙성대'
  if(naks) {
    for(const side of [-1,1]) {
      add(steel,side*1.078,1.23,.039,.252,2.43,.066)
      add(dark,side*.659,1.084,.086,.014,2.03,.016)
    }
    add(dark,0,2.327,.094,.42,.115,.023)
    add(light,0,2.327,.114,.124,.031,.013)
    add(steel,.96,.84,.084,.105,.235,.051)
    add(dark,.96,.83,.113,.052,.042,.012)
  }
  add(dark,0,1.085,-.034,1.46,2.17,.14)
  for (const side of [-1,1]) {
    add(steel,side*.337,1.072,.064,.663,2.10,.033)
    add(steel,side*.745,1.10,.088,.127,2.19,.24)
    add(steel,side*.98,.55,.094,.129,.24,.042)
  }
  add(steel,0,2.23,.081,1.63,.125,.23)
  add(steel,0,.014,.124,1.38,.025,.36)
  add(dark,.96,1.09,.083,.18,.33,.105)
  add(light,.96,1.15,.141,.059,.049,.025)
  const target = route.to.floor==='platform2' ? naksLiftDirection(route.to) :
    route.to.floor==='street' && naks ? '6번 출구' : liftFloors[route.to.floor]
  const label = metroSign('엘리베이터',
    naks ? route.lift.name+'  ·  '+target : 'Elevator  ·  '+target,naks ? '#2a9c5b' : '#8653bb',1.88,.36)
  const mesh = new Mesh(label.geometry,label.material)
  const {x,z} = liftPoint(stop,.136)
  mesh.position.set(x,2.52,z)
  mesh.rotation.y = stop.angle
  group.add(mesh)
  return label
}
