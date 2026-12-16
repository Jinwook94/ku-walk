/// <reference lib="webworker" />
import {vehicleSpecs,type VehicleModel} from './vehicle-catalog'
import {buildVehicle} from './vehicle-model'
import {buildWheel} from './vehicle-details'
import {packParts,vehicleKey,type TrafficModel} from './traffic-geometry'

const scope=self as DedicatedWorkerGlobalScope
for(const level of ['far','medium','near'] as const){
  for(const model of Object.keys(vehicleSpecs) as VehicleModel[]){
    for(const taxi of model==='sonata-the-edge'?[false,true]:[false]){
      const transfer=new Set<ArrayBuffer>()
      const near=level==='near'
      const body=packParts(buildVehicle(model,near,taxi,!near,level==='far'),transfer)
      const wheels=near?packParts(buildWheel(model,true).take(),transfer):[]
      scope.postMessage({key:vehicleKey(model,taxi,level),body,wheels} satisfies TrafficModel,[...transfer])
    }
  }
}
scope.postMessage(null)
