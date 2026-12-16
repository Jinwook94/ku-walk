import { kuOldLawLocal, kuOldLawPoint, libraryAccessibleParking } from './ku-old-law-layout'

type Ground = (x:number,z:number)=>number

export const libraryBikeCourt = {
  near:libraryAccessibleParking.entry+libraryAccessibleParking.stalls*libraryAccessibleParking.stallWidth+2.75,
  rear:53.76,left:-4.7,right:11.41,lift:libraryAccessibleParking.lift,
} as const

export const libraryBikeShelter = {
  left:-4.5,right:10.7,front:49.35,back:53.12,
  eave:2.16,rise:.31,rack:52.29,slots:24,start:-3.92,spacing:.606,
} as const

export const libraryBikePosts = [
  [-4.26,49.82],[1.28,49.82],[6.22,49.82],[10.38,49.82],
  [-4.26,52.86],[1.28,52.86],[6.22,52.86],[10.38,52.86],
] as const
export const libraryBikeRedPost = [10.55,48.56] as const
export const libraryBikeCourtTrees = [[-4.84,45.7,8.9],[-5.05,49.52,6.7]] as const

export const libraryBikeRackU = (slot:number)=>libraryBikeShelter.start+slot*libraryBikeShelter.spacing

export const libraryParkedBikes = [
  [libraryBikeRackU(1),51.86,0,-.14], [libraryBikeRackU(3),51.75,1,.09],
  [libraryBikeRackU(4),51.91,2,-.06], [libraryBikeRackU(10),51.86,2,-.10],
  [libraryBikeRackU(12),51.70,0,.13], [libraryBikeRackU(17),51.77,1,-.09],
  [libraryBikeRackU(18),51.91,2,.07], [libraryBikeRackU(22),51.72,0,.10],
  [9.62,47.74,1,1.36], [9.66,46.67,2,1.40],
] as const

const front=kuOldLawPoint(4.6,40.84),target=kuOldLawPoint(7.2,51.15)
export const libraryBikeCourtView=[...front,Math.atan2(target[0]-front[0],target[1]-front[1])] as const
const rackFront=kuOldLawPoint(4.6,44.05),rackTarget=kuOldLawPoint(3.45,51.15)
export const libraryBikeRackView=[...rackFront,Math.atan2(rackTarget[0]-rackFront[0],rackTarget[1]-rackFront[1])] as const

export function libraryBikeCourtHeight(x:number,z:number,ground:Ground) {
  if (x<-161 || x>-130 || z<-151 || z>-121) return
  const [u,d]=kuOldLawLocal(x,z)
  const {near,rear,left,right,lift}=libraryBikeCourt
  const west=Math.max(left,libraryAccessibleParking.aisle-(d-near)*1.78)
  if (u>=west && u<=right && d>=near && d<=rear) return ground(x,z)+lift
}

export function libraryBikeCourtBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-161 || x>-130 || z<-151 || z>-121 || Math.abs(y-ground(x,z))>2) return false
  const [u,d]=kuOldLawLocal(x,z)
  if (libraryBikePosts.some(([postU,postD])=>Math.hypot(u-postU,d-postD)<radius+.041)) return true
  if (Math.hypot(u-libraryBikeRedPost[0],d-libraryBikeRedPost[1])<radius+.18 ||
      libraryBikeCourtTrees.some(([treeU,treeD])=>Math.hypot(u-treeU,d-treeD)<radius+.205)) return true
  if (libraryParkedBikes.some(([bikeU,bikeD,,angle])=>{
    const a=u-bikeU,b=d-bikeD,c=Math.cos(angle),s=Math.sin(angle)
    return Math.abs(a*c-b*s)<radius+.18 && Math.abs(a*s+b*c)<radius+.58
  })) return true
  const {start,slots,rack}=libraryBikeShelter
  return Math.abs(d-rack)<radius+.32 && u>start-radius-.15 && u<libraryBikeRackU(slots-1)+radius+.15
}
