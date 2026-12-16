import type { Group } from 'three'
import type { Geography } from './geo'
import { samhoCars } from './naks-samho-layout'
import { addParkedVehicles } from './parked-vehicles'

export function addSamhoParkedVehicles(geo:Geography,world:Group) {
  if(geo.hasSamho) addParkedVehicles(world,samhoCars,(x,z)=>geo.meshHeight(x,z)+.159,'Samho Mansion')
}
