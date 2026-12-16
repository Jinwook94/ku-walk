import {campusGateCamera} from './ku-campus-layout'
import {anamStart} from './ku-anam-exit2-layout'
import {kuLawGateStreetView} from './ku-law-rear-gate-layout'

// Shared by the archive baker, speculative loader and actual place links.
// Do not import the full observation catalog on the bootstrap path.
export const entryCameras={
  'ku-main-gate':campusGateCamera,
  'anam-exit2':anamStart,
  'ku-main-hall-front':[-251.37,50.21,-2.1855],
  'ku-law-gate':kuLawGateStreetView,
  'chamsari-gil':[-546.847,386.807,-.04],
  'ku-sci-hana-square':[-850.81,555.11,2.257],
} as const

export function entryCamera(view:string){
  if(Object.hasOwn(entryCameras,view))return entryCameras[view as keyof typeof entryCameras]
}
