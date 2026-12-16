import { Group, Mesh, type MeshStandardMaterial } from 'three'
import type { VehicleModel } from './vehicle-catalog'
import { vehicleSpecs } from './vehicle-catalog'
import { vehicleDecals } from './vehicle-details'
import { buildVehicle, createVehicleMaterials, createVehicleShadow } from './vehicle-model'

// Geometry and decals are identical for all parked cars of a model. Scope
// ownership to the region so a region switch cannot invalidate a live car.
function parkingAssets(){
  const atlas=vehicleDecals(),materials=createVehicleMaterials(atlas)
  for(const name of ['rear','stop','indicator','front'] as const)materials[name].emissiveIntensity=0
  const shapes=new Map<VehicleModel,ReturnType<typeof buildVehicle>>()
  const paints=new Map<string,MeshStandardMaterial>()
  const shadow=createVehicleShadow()
  function dispose(){
    shadow.geometry.removeEventListener('dispose',dispose)
    shadow.material.dispose()
    atlas.dispose()
    for(const m of Object.values(materials))m.dispose()
    for(const m of paints.values())m.dispose()
  }
  shadow.geometry.addEventListener('dispose',dispose)
  return {materials,shapes,paints,shadow}
}
const regions=new WeakMap<Group,ReturnType<typeof parkingAssets>>()
export class ParkedCar extends Group {}
export function prepareParking(world:Group,parked:(model:VehicleModel)=>ReturnType<typeof buildVehicle>|undefined){
  const assets=parkingAssets()
  for(const model of Object.keys(vehicleSpecs) as VehicleModel[]){
    const shape=parked(model)
    if(shape)assets.shapes.set(model,shape)
  }
  regions.set(world,assets)
}

type ParkingPlace={x:number,z:number,angle:number,model:VehicleModel,paint:string,followGrade?:boolean}
export function addParkedVehicles(world:Group,cars:readonly ParkingPlace[],ground:(x:number,z:number)=>number,site:string) {
  if(!cars.length)return
  let assets=regions.get(world)
  if(!assets)regions.set(world,assets=parkingAssets())
  const {materials,shapes,paints,shadow}=assets
  for(const {x,z,angle,model,paint,followGrade} of cars) {
    const car=new ParkedCar(),spec=vehicleSpecs[model]
    car.name=spec.name+' parked at '+site
    car.position.set(x,ground(x,z),z)
    car.rotation.y=angle
    if(followGrade){
      const dx=Math.sin(angle)*1.4,dz=Math.cos(angle)*1.4
      car.rotateX(-Math.atan2(ground(x+dx,z+dz)-ground(x-dx,z-dz),2.8))
    }
    let body=paints.get(paint)
    if(!body){
      body=materials.paint.clone()
      body.color.set(paint)
      paints.set(paint,body)
    }
    let shape=shapes.get(model)
    if(!shape)shapes.set(model,shape=buildVehicle(model,false))
    const contact=new Mesh(shadow.geometry,shadow.material)
    contact.scale.set(spec.width*1.34,1,spec.length*1.02)
    contact.position.y=.016
    car.add(contact)
    for(const [surface,geometry] of shape)car.add(new Mesh(geometry,surface==='paint'?body:materials[surface]))
    world.add(car)
  }
}
