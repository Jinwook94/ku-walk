import { kuLanguageCrosswalk } from './ku-language-center-access'

export const bukaksanDescentView = [-213.42,-181.23,108*Math.PI/180] as const
export const bukaksanLawHallView = [-203.46,-189.03,19*Math.PI/180] as const

const east = 77/Math.hypot(77,32.8)
const north = 32.8/Math.hypot(77,32.8)
const [x0,z0] = kuLanguageCrosswalk

export function bukaksanPoint(along:number,across:number):[number,number] {
  return [x0+east*along+north*across,z0-north*along+east*across]
}

export const bukaksanSidewalk = {start:10.2,end:68.3}
export const bukaksanRails = [
  {start:10.2,end:68.3,across:-5.28,crash:false},
  {start:11.1,end:68.3,across:-3.34,crash:true},
  {start:23.7,end:66.1,across:3.64,crash:false},
] as const
export const bukaksanStop = {along:15.3,across:4.34}
export const bukaksanLamp = {along:19.8,across:4.27}

export const bukaksanUtilityPoles = [[17.8,4.49,9.5],[58.6,4.54,9.0]] as const
export const bukaksanHedge = {start:11.4,end:44.7,across:5.67}

export function bukaksanDescentBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  const dx=x-x0,dz=z-z0
  const along=east*dx-north*dz
  if(along<bukaksanSidewalk.start-radius || along>bukaksanSidewalk.end+radius) return false
  const across=north*dx+east*dz
  if(Math.abs(across)>6+radius) return false
  const height=y-terrain(x,z)
  if(height<-.22) return false
  if (height<1.40 && bukaksanRails.some(rail=>
    Math.abs(across-rail.across-(rail.crash?.061:0))<radius+(rail.crash?.14:.06) && along>=rail.start-radius && along<=rail.end+radius)) return true
  if (height<2.85 && Math.abs(along-bukaksanStop.along)<radius+.23 && Math.abs(across-bukaksanStop.across)<radius+.09) return true
  if (bukaksanUtilityPoles.some(([s,d,top])=>height<top && Math.hypot(along-s,across-d)<radius+.136)) return true
  return height<6.2 && Math.hypot(along-bukaksanLamp.along,across-bukaksanLamp.across)<radius+.077
}

export const bukaksanPlantings = [
  [10.2,7.5,7.4,'소나무'],[11.8,7.3,8.1,'소나무'],[14.4,7.2,7.7,'소나무'],
  [16.9,6.8,4.5,'느티나무'],[22.2,6.2,5.7,'소나무'],[28.4,5.9,4.8,'주목'],
  [32.7,5.8,3.3,'주목'],[37.5,6.0,4.2,'주목'],[44.6,6.1,3.8,'주목'],
  [15.7,-7.9,7.9,'느티나무'],[30.5,-7.1,8.7,'느티나무'],
  [45.8,-7.7,8.2,'은행나무'],[56.1,-8.1,8.9,'느티나무'],
] as const
