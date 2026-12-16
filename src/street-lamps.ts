import { bankPoint,bankGrade } from './ku-goryeodae-114-layout'
import { icePoint,iceGrade } from './ku-goryeodae-104-layout'
import { kuMemorialLightRadius, kuMemorialLights, kuMemorialPavingLift, kuMemorialPoint } from './ku-memorial-hall-layout'
import { dakjangPoint, dakjangRoadFurniture } from './ku-dakjang-layout'
import { mainHallCourtPoint } from './ku-business-court-layout'
import { cjFrontage, cjFrontagePoint } from './ku-cj-north'
import { cjLampSites } from './ku-cj-utilities-layout'
import { kkachiRoadbed } from './kkachigogae-layout'
import type { Geography } from './geo'
import { kuExpresswayDecks, projectKuDeck } from './ku-expressway'
import expresswaySites from './assets/traffic/ku-expressway-lamps.json'
import {lamp85,row85} from './chamsari-85-layout'
import { kuAnamRoLampSites } from './ku-anam-ro-boundary'
import { naks244UtilityPole, naksExitSixCurb, naksExitSixCurbSpan, naksExitSixWestbound, naksExitTwoLamp, naksFuelDirection } from './naks-station-layout'

export const streetLampReach = 12
export const streetLampHeight = 7.02

export type StreetLamp = {
  x:number; y:number; z:number; dx:number; dz:number
  profile?: 'expressway' | 'anam-ro' | 'cj-north' | 'business-globe' | 'dakjang' | 'memorial'
  numberPlate?: 3
}

const lampProfiles = {
  memorial: {height:3.62,arm:.09,rise:-.46,radius:kuMemorialLightRadius,heads:[1]},
  dakjang: {height:3.76,arm:.435,rise:.39,radius:.081,heads:[-1,1]},
  'business-globe': {height:3.53,arm:.72,rise:-.41,radius:.064,heads:[1]},
  expressway: {height:9.12,arm:2.9,rise:.23,radius:.114,heads:[1,-1]},
  'anam-ro': {height:7.85,arm:2.43,rise:.43,radius:.097,heads:[1]},
  'cj-north': {height:5.49,arm:1.58,rise:.74,radius:.067,heads:[1]},
} as const

export function streetLampProfile(lamp:StreetLamp) {
  return lamp.profile ? lampProfiles[lamp.profile] : undefined
}

export function streetLampLightPoints(lamp:StreetLamp) {
  const {x,y,z,dx,dz}=lamp
  const profile=streetLampProfile(lamp)
  if (!profile) return [{x:x+dx*.85,y:y+streetLampHeight,z:z+dz*.85}]
  return profile.heads.map(side=>({x:x+side*dx*profile.arm,y:y+profile.height+profile.rise,z:z+side*dz*profile.arm}))
}

function expresswayLamps(geo:Geography):StreetLamp[] {
  const decks=kuExpresswayDecks(geo)
  const lamps:StreetLamp[]=[]
  for (const [,x,z] of expresswaySites as [string,number,number][]) {
    const projected=decks.map(segments=>projectKuDeck(segments,x,z)).filter(p=>p && p.distance<14)
    const [a,b]=projected
    if (!a || !b) continue
    const nx=b.x-a.x,nz=b.z-a.z,spacing=Math.hypot(nx,nz)
    if (spacing<7 || spacing>18) continue
    // Project each inventory station to the median between the modeled decks.
    // The source coordinates occasionally fall inside a lane in the road mesh.
    lamps.push({x:(a.x+b.x)*.5,y:(a.y+b.y)*.5+.29,z:(a.z+b.z)*.5,
      dx:nx/spacing,dz:nz/spacing,profile:'expressway'})
  }
  return lamps
}

// Derive the fixtures and their light positions from the same road segments.
export function streetLamps(geo: Geography) {
  const lamps: StreetLamp[] = []
  if (geo.data.id==='korea-university') {
    lamps.push(...expresswayLamps(geo))
    for(const {u,d} of kuMemorialLights) {
      const [x,z]=kuMemorialPoint(u,d)
      const [a,b]=kuMemorialPoint(u+1,d)
      lamps.push({x,z,y:geo.meshHeight(x,z)+kuMemorialPavingLift,dx:a-x,dz:b-z,profile:'memorial'})
    }
    for(const {u,d} of dakjangRoadFurniture.lamps) {
      const [x,z]=dakjangPoint(u,d)
      const turn=Math.PI/2+(u<0 ? .31 : .02)
      const [a,b]=dakjangPoint(u+Math.cos(turn),d+Math.sin(turn))
      lamps.push({x,z,y:geo.meshHeight(x,z)+.254,dx:a-x,dz:b-z,profile:'dakjang'})
    }
    const [x,z]=mainHallCourtPoint(-7.52,53.56)
    const [a,b]=mainHallCourtPoint(-8.52,53.56)
    lamps.push({x,z,y:geo.meshHeight(x,z)+.11,dx:a-x,dz:b-z,profile:'business-globe'})
    for(const site of cjLampSites) {
      const [x,z]=cjFrontagePoint(site.u,site.d)
      const [dx,dz]=cjFrontage.tangent
      lamps.push({x,z,y:geo.meshHeight(x,z)+.18,dx:dz,dz:-dx,profile:'cj-north'})
    }
    lamps.push({x:lamp85[0],z:lamp85[1],y:geo.meshHeight(...lamp85)+.23,dx:-row85.az,dz:row85.ax,profile:'anam-ro'})
    for (const {x,z,dx,dz,numberPlate} of kuAnamRoLampSites) {
      lamps.push({x,y:geo.meshHeight(x,z)+.23,z,dx,dz,profile:'anam-ro',numberPlate})
    }
  }
  const surveyedLamp=geo.data.markings?.signals.find(signal=>signal[5]==='ganggamchan')
  for (const s of geo.segments) {
    if (s.road[0] < 1 || s.road[0] > 3 || s.road[3] || s.length < 2 || !s.road[5]) continue
    const t = (Math.ceil(s.offset/38)*38-s.offset)/s.length
    if (t >= 1) continue
    const dx = s.dz/s.length
    const dz = -s.dx/s.length
    const verge = s.rightEdge+1.5
    let x = s.ax+s.dx*t-dx*verge
    let z = s.az+s.dz*t-dz*verge
    if(geo.data.id==='korea-university' && s.road[5]==='고려대로' && x< -277 && x> -354 && z>376 && z<382){
      const u=x< -300?69.24:30.23
      const [px,pz]=bankPoint(u,-4.92)
      lamps.push({x:px,y:bankGrade(u,-4.92),z:pz,dx,dz})
      continue
    }
    // The generated pole sits on the clear walking line in front of 106.
    if(geo.data.id==='korea-university' && s.road[5]==='고려대로' && Math.hypot(x+394.37,z-384.13)<.5){
      const [px,pz]=icePoint(6.22,-5.64)
      lamps.push({x:px,y:iceGrade(6.22,-5.64),z:pz,dx,dz})
      continue
    }
    if(geo.data.id==='nakseongdae' && s.road[5]==='남부순환로' && naksExitSixWestbound(s.ax,s.az,s.dx,s.dz,s.length)) {
      const [east,south]=naksFuelDirection
      const along=x*east+z*south
      if(along>=naksExitSixCurbSpan[0] && along<=naksExitSixCurbSpan[1]) {
        const off=naksExitSixCurb-1.26-(z*east-x*south)
        x-=south*off
        z+=east*off
      }
    }
    // The generated Goryeodae-ro verge crosses the Chamsari-gil entrance here.
    if (geo.data.id==='korea-university' && s.road[5]==='고려대로' && Math.hypot(x+546.7,z-390.2)<.5) continue
    if (geo.data.id==='korea-university' && s.road[5]==='종암로' && Math.hypot(x-41.50,z+421.47)<1.5) continue
    if (geo.data.id==='nakseongdae' && kkachiRoadbed(x,z)) continue
    if(geo.data.id==='korea-university' && s.road[5]==='북악산로' && x>-220 && x<-157 && z>-212 && z<-175) continue
    if (lamps.length === 550 || !geo.walkable(x,z)) continue
    // The adjacent post by the Ganggamchan sign is drawn from the panorama.
    if(surveyedLamp && Math.hypot(x-surveyedLamp[0],z-surveyedLamp[1])<6) continue
    if(geo.data.id==='nakseongdae' &&
        (Math.hypot(x-naksExitTwoLamp[0],z-naksExitTwoLamp[1])<6 ||
         Math.hypot(x-naks244UtilityPole[0],z-naks244UtilityPole[1])<3.2 ||
         // This generated pole falls in the Exit 1 side-street crossing.
         Math.hypot(x-104.76,z-70.24)<1.15)) continue
    if (lamps.some(other => other.profile!=='expressway' && Math.abs(x-other.x) < 9 && Math.abs(z-other.z) < 9)) continue
    const y = geo.meshHeight(x,z)
    lamps.push({x,y,z,dx,dz})
  }
  return lamps
}
