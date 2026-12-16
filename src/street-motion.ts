import {campusWorld} from './ku-campus-layout'
import { allGatePosts } from './ku-gate-row-layout'
import { atriumFloor } from './ku-lyceum-atrium-layout'
import { businessVestibule } from './ku-business-court-layout'
import { libraryFirstFloorContains } from './ku-library-entry-layout'
import { asiaticFootOnly } from './ku-asiatic-layout'
import { kuCinemaLaneBollards, kuCinemaPines } from './ku-media-hall-layout'
import { jayuPedestrianOnly } from './ku-jayu-maru-layout'
import { tigerPlanting,tigerPines,tigerGardenTrees } from './ku-tiger-layout'
import { kuMonumentPlanting } from './ku-monument-layout'
import { kuInternationalPines } from './ku-international-hall'
import { crimsonDiningFootOnly } from './ku-crimson-dining-layout'
import { alumniPedestrianOnly } from './ku-alumni-hall-layout'
import { haesongPedestrianOnly } from './ku-haesong-layout'
import { newLawStairsPedestrianOnly } from './ku-new-law-stairs-layout'
import { campusLocal } from './ku-campus-layout'
import { fountain, fountainBlocks, fountainX, fountainZ } from './ku-plaza-fountain-layout'
import { forestTrees } from './ku-forest-layout'
import { lawnBank, lawnPines } from './ku-main-hall-lawn-layout'
import { centennialTrees, centennialPedestrianOnly } from './ku-centennial-layout'
import { politicalGatePedestrianOnly } from './ku-political-gate-layout'
import { lyceumThird, lyceumUpperContains, stationStairZone, lyceumPorchContains } from './ku-station-court-layout'
import { gateHeightOffset, gateWalk } from './ku-centennial-gate-layout'
import { bendWalk, poscoBendLift, poscoWestTrees } from './ku-posco-west-layout'
import { exitOneApproachTrees, kuExitOnePedestrianOnly } from './ku-exit-one-approach-layout'
import { kuOldLawPines, kuOldLawPoint, libraryWalkTrees } from './ku-old-law-layout'
import { seyeongPines } from './ku-seyeong-layout'
import { kuLawGatePoint, kuLawGateTrees } from './ku-law-rear-gate-layout'
import { kuLanguageApproachTrees } from './ku-language-center-access'
import fixtures from './assets/traffic/fixtures.json'
import { solbatFourUtility, solbatTwoUtility } from './naks-shop-layout'
import { solbatPole } from './naks-station-layout'
import { kkachiWoodland } from './kkachigogae-layout'
import { Grid, type Geography } from './geo'
import { civicTrees } from './civic-layout'
import { ganggamchanLampPosition, ganggamchanLampRadius, ganggamchanPoleRadius, naksDriveSurfaceRise, naksExitSixRubberPosts, naks244Bollards, naks244SignPole, naks244UtilityPole, naksExit8MirrorPole, naksExit8SignPole, naksExitSixBollards, naksExitTwoBollards, naksExitTwoBox, naksExitTwoLamp, naksFuelDirection, naksPlaneTrees } from './naks-station-layout'
import { streetLampProfile, streetLamps } from './street-lamps'
import { streetStairHeight } from './stations'
import { hasSurveyedTraffic, surveyedSignalPoles } from './traffic-signals'
import { gaeunsanStreetsidePosts } from './ku-gaeunsan-junction-layout'
import { naksStreetShrub, streetTreeVisible } from './street-vegetation'
import { playerVehicleSpec } from './vehicle-catalog'

interface Position { x:number; y:number; z:number }
interface StreetPose extends Position { angle:number }
interface Post extends Position { radius:number; flexible:boolean }
type TravelMode = 'drive' | 'walk'

const carRadius = playerVehicleSpec.width*.5
const carHalfLength = playerVehicleSpec.length*.5
const carHeadroom = playerVehicleSpec.height+.025
const diskOffset = carHalfLength-carRadius
const carDisks = [-diskOffset,-diskOffset/3,diskOffset/3,diskOffset]
const pedestrianRadius = .22
const contactAngles = Array.from({length:16},(_,i)=>i*Math.PI/8)

export class StreetMotion {
  fountainLit=false
  private readonly posts = new Grid<Post>(16)

  constructor(private readonly geo: Geography, lamps: ReturnType<typeof streetLamps>) {
    const add = (x:number,z:number,radius:number,flexible=false,y=geo.meshHeight(x,z)) => {
      const margin=radius+carRadius
      this.posts.add([x-margin,z-margin,x+margin,z+margin],{x,z,y,radius,flexible})
    }
    for (const [kind,x,z,species] of geo.data.points) {
      if (!streetTreeVisible(geo,kind,x,z)) continue
      const tree=geo.data.id==='nakseongdae' && naksPlaneTrees.find(p=>p.x===x && p.z===z)
      const shrub=geo.data.id==='nakseongdae' && kind===4 && naksStreetShrub(x,z,species).low
      add(x,z,tree ? tree.diameter*.5 : .16,shrub)
    }
    if (geo.data.id==='nakseongdae') {
      // These four surveyed poles post-date the generic world signal layer.
      for(const {position:[x,z],heads} of fixtures.signals){
        if(x>=848&&x<=875&&z>=106&&z<=137)add(x,z,heads.some(head=>head[4]!==7) ? .116 : .075)
      }
      for (const {x,z} of kkachiWoodland()) if (geo.walkable(x,z) && !geo.kkachiSouthPavement(x,z)) add(x,z,.14)
      for (const [x,z] of civicTrees) if (geo.walkable(x,z)) add(x,z,.16)
      add(...solbatFourUtility,.137)
      add(...solbatTwoUtility,.156)
      add(...naksExitTwoLamp,.117)
      add(...naksExitTwoBox,.159)
      for(const [x,z] of naksExitTwoBollards) add(x,z,.054)
      add(...naks244SignPole,.133)
      add(...naks244UtilityPole,.132)
      add(solbatPole.x,solbatPole.z,solbatPole.radius)
      for(const [x,z] of naks244Bollards) add(x,z,.061)
      add(...naksExit8SignPole,.105)
      add(...naksExit8MirrorPole,.067)
      const [east,south]=naksFuelDirection
      for (const [u,v] of naksExitSixBollards) add(u*east-v*south,u*south+v*east,.05)
      for (const [u,v] of naksExitSixRubberPosts) add(u*east-v*south,u*south+v*east,.089,true)
    }
    if (geo.data.id==='korea-university') {
      for(const {point,r} of allGatePosts)add(...point,r)
      for (const {point,radius} of kuCinemaLaneBollards) add(...point,radius)
      for (const {point:[x,z]} of [...kuInternationalPines,...kuCinemaPines]) if (geo.walkable(x,z)) add(x,z,.18)
      for (const {point:[x,z],height} of [...kuMonumentPlanting,...tigerPlanting]) {
        if (height>2 && geo.walkable(x,z)) add(x,z,.19)
      }
      for(const [x,z] of tigerPines)add(x,z,.23)
      for(const [u,v] of tigerGardenTrees)add(...campusWorld(u,v),.19)
      add(...campusWorld(76.75,135.72),.26)
      add(...campusWorld(77.31,136.06),.06)
      for(const {x,z,h} of forestTrees(geo))add(x,z,h*.024)
      for(const {x,z} of lawnPines)add(x,z,.18)
      for (const [x,z] of [...exitOneApproachTrees,...poscoWestTrees,...centennialTrees]) add(x,z,.17)
      for (const [u,d] of kuOldLawPines) add(...kuOldLawPoint(u,d),.16)
      for (const {point} of libraryWalkTrees) add(...point,.09)
      for (const {point} of seyeongPines) add(...point,.16)
      for (const [x,z] of kuLanguageApproachTrees) add(x,z,.16)
      for (const [u,v] of kuLawGateTrees) {
        const [x,z]=kuLawGatePoint(u,v)
        if (geo.walkable(x,z)) add(x,z,.16)
      }
      for (const {position:[x,z],radius} of gaeunsanStreetsidePosts) add(x,z,radius)
      for (const {position:[x,z],heads} of surveyedSignalPoles(geo.data.id)) {
        add(x,z,heads.some(([ax,az])=>Math.hypot(ax,az)>.85) ? .116 : .075)
      }
    }
    for (const lamp of lamps) add(lamp.x,lamp.z,streetLampProfile(lamp)?.radius ?? .06,false,lamp.y)
    for (const [x,z,,,,profile] of geo.data.markings?.signals ?? []) {
      if (geo.data.id==='korea-university' && hasSurveyedTraffic(geo.data.id,x,z)) continue
      add(x,z,profile==='ganggamchan'?ganggamchanPoleRadius+.033:.10)
      if(profile==='ganggamchan')add(...ganggamchanLampPosition(x,z),ganggamchanLampRadius+.030)
    }
  }

  private support(x:number,z:number,previous:Position,mode:TravelMode) {
    const [left,near,right,far]=this.geo.data.bounds
    if (x<left || x>right || z<near || z>far) return undefined
    // The Lyceum walkway crosses above the subway stairwell.
    if(this.geo.data.id==='korea-university' && mode==='walk' && x> -8 && atriumFloor(x,z,previous.y)===undefined && Math.abs(previous.y-lyceumThird)<.38 &&
      lyceumUpperContains(previous.x,previous.z)) return lyceumUpperContains(x,z)?lyceumThird:undefined
    if(this.geo.data.id==='korea-university' && previous.y>fountain.grade-1 && (x-fountainX)**2+(z-fountainZ)**2<121){
      if(mode==='drive' && Math.hypot(x-fountainX,z-fountainZ)<fountain.radius)return
      // Allow a walker under a newly switched-on arch to step clear of its foot.
      if(fountainBlocks(...campusLocal(x,z),pedestrianRadius,this.fountainLit) &&
        ((previous.x===x && previous.z===z) || !fountainBlocks(...campusLocal(previous.x,previous.z),pedestrianRadius,this.fountainLit)))return
    }
    const stairs=streetStairHeight(this.geo,x,z,previous.x,previous.z)
    return stairs===null ? undefined : stairs ?? this.geo.surfaceHeight(x,z,previous.y,mode)
  }

  private touchesPost(x:number,z:number,y:number,radius:number,kind:'any' | 'solid' | 'flexible') {
    return this.posts.at(x,z)?.some(post=>(kind==='any' || post.flexible===(kind==='flexible')) &&
      Math.abs(y-post.y)<1.5 && (x-post.x)**2+(z-post.z)**2<(radius+post.radius)**2) ?? false
  }

  private blocked(x:number,z:number,y:number,radius:number,headroom:number,mode:TravelMode) {
    return this.geo.hitsBuilding(x,z,y,radius,headroom) ||
      this.touchesPost(x,z,y,radius,mode==='drive' ? 'solid' : 'any')
  }

  private heightAt(x:number,z:number,angle:number,from:Position,mode:TravelMode) {
    const height=this.support(x,z,from,mode)
    if (height===undefined || Math.abs(height-from.y)>(mode==='walk' ? .8 : .55)) return undefined
    if (mode==='walk') {
      return this.blocked(x,z,height,pedestrianRadius,1.8,mode) ? undefined : height
    }
    if(this.geo.data.id==='korea-university') {
      const gate=gateHeightOffset(x,z)
      if((lawnBank(x,z) && height>this.geo.meshHeight(x,z)-.5) || centennialPedestrianOnly(x,z) || gate===gateWalk || (gate===undefined && poscoBendLift(x,z)===bendWalk))return undefined
    }
    if(this.geo.data.id==='korea-university' && (stationStairZone(x,z) || atriumFloor(x,z,height)!==undefined || businessVestibule(x,z) || lyceumPorchContains(x,z) || libraryFirstFloorContains(x,z) || asiaticFootOnly(x,z,height) || kuExitOnePedestrianOnly(x,z) || politicalGatePedestrianOnly(x,z) || newLawStairsPedestrianOnly(x,z) || haesongPedestrianOnly(x,z) || alumniPedestrianOnly(x,z) ||
        crimsonDiningFootOnly(x,z,height,(px,pz)=>this.geo.meshHeight(px,pz)))) return undefined
    if(this.geo.data.id==='korea-university' && jayuPedestrianOnly(x,z)) return undefined
    const dx=Math.sin(angle), dz=Math.cos(angle)
    for (const offset of carDisks) {
      const ax=x+dx*offset, az=z+dz*offset
      const axle=this.support(ax,az,{x:from.x+dx*offset,y:height,z:from.z+dz*offset},mode)
      if (axle===undefined || Math.abs(axle-height)>.39+Math.abs(offset)*.28 ||
          this.blocked(ax,az,axle,carRadius,carHeadroom,mode)) return undefined
      // Each side of the car needs support, including over the edge of a deck.
      for (const side of [-carRadius,carRadius]) {
        const sideX=ax+dz*side, sideZ=az-dx*side
        const edge=this.support(sideX,sideZ,{x:from.x+dx*offset+dz*side,y:axle,z:from.z+dz*offset-dx*side},mode)
        if (edge===undefined || Math.abs(edge-axle)>.49) return undefined
      }
    }
    for (const offset of [-carHalfLength,carHalfLength]) {
      const end=this.support(x+dx*offset,z+dz*offset,{x:from.x+dx*offset,y:height,z:from.z+dz*offset},mode)
      if (end===undefined || Math.abs(end-height)>1.01) return undefined
    }
    return height
  }

  place(x:number,z:number,y:number,angle:number,mode:TravelMode) {
    // Resolve the current surface before testing the footprint, including a
    // landing from fly mode where the camera was well above street level.
    const previous={x,y,z}
    const ground=this.support(x,z,previous,mode)
    if (ground===undefined) return
    previous.y=ground
    if (this.heightAt(x,z,angle,previous,mode)!==undefined) return previous
  }

  placeNearby({x,y,z,angle}:StreetPose,mode:TravelMode) {
    const here=this.place(x,z,y,angle,mode)
    if (here) return {...here,angle}
    for (const radius of [1,2,3]) {
      for (let step=0;step<8;step++) {
        const direction=step*Math.PI/4
        const position=this.place(x+Math.sin(direction)*radius,z+Math.cos(direction)*radius,y,angle,mode)
        if (position) return {...position,angle}
      }
    }
  }

  placeOnRoad(x:number,z:number,heading:number) {
    // A road centreline can cross bollards or a pedestrian-only plaza. Try
    // successive segments in distance order, testing the actual car footprint.
    for (const hit of this.geo.driveRoadsByDistance(x,z)) {
      const {angle,road}=hit.segment
      const facing=road[4] || Math.cos(angle-heading)>=0 ? angle : angle+Math.PI
      const position=this.place(hit.x,hit.z,hit.y,facing,'drive')
      if (!position) continue
      // Leave room to pull away, even at a dead end or a road barrier.
      if (this.heightAt(hit.x+Math.sin(facing),hit.z+Math.cos(facing),facing,position,'drive')!==undefined)
        return {...position,angle:facing}
    }
  }

  private crossesSoftSurface({x,y,z,angle}:StreetPose) {
    const dx=Math.sin(angle),dz=Math.cos(angle)
    for (const offset of [-diskOffset,0,diskOffset]) {
      const ax=x+dx*offset,az=z+dz*offset
      if (this.touchesPost(ax,az,y,carRadius,'flexible')) return true
      if (this.geo.data.id==='nakseongdae' && [-carRadius,carRadius].some(side=>
        naksDriveSurfaceRise(ax+dz*side,az-dx*side)!==undefined)) return true
    }
    return false
  }

  private contactNormal(contact:StreetPose) {
    const blocked=(angle:number)=>this.heightAt(contact.x+Math.cos(angle)*.075,
      contact.z+Math.sin(angle)*.075,contact.angle,contact,'drive')===undefined
    const probes=contactAngles.map(blocked)
    let nx=0,nz=0
    // Refine the edge of each blocked arc before averaging it. A coarse direction
    // alone can point farther into a diagonal wall than the original movement.
    for (const [i,angle] of contactAngles.entries()) {
      const wasBlocked=probes[i]
      if (wasBlocked===probes[(i+1)%probes.length]) continue
      let low=angle,high=angle+Math.PI/8
      for (let j=0;j<4;j++) {
        const middle=(low+high)*.5
        if (blocked(middle)===wasBlocked) low=middle
        else high=middle
      }
      const edge=(low+high)*.5, sign=wasBlocked ? 1 : -1
      nx+=Math.sin(edge)*sign
      nz-=Math.cos(edge)*sign
    }
    const length=Math.hypot(nx,nz)
    return length>.15 ? {x:nx/length,z:nz/length} : undefined
  }

  private slideVehicle(from:StreetPose,dx:number,dz:number,reversing:boolean) {
    const {x,y,z,angle}=from
    // A tight turn can be blocked by the body swinging out while translation is still clear.
    const straightHeight=this.heightAt(x+dx,z+dz,angle,from,'drive')
    if (straightHeight!==undefined) return {x:x+dx,y:straightHeight,z:z+dz,angle,travelled:Math.hypot(dx,dz)}

    // Advance to the last clear footprint before using the remaining displacement.
    let clear=0, blocked=1, ground=y
    for (let i=0;i<6;i++) {
      const middle=(clear+blocked)*.5
      const height=this.heightAt(x+dx*middle,z+dz*middle,angle,from,'drive')
      if (height===undefined) blocked=middle
      else {
        clear=middle
        ground=height
      }
    }
    const contact={x:x+dx*clear,y:ground,z:z+dz*clear,angle}
    const travelled=Math.hypot(dx,dz)*clear
    const contactNormal=this.contactNormal(contact)
    if (!contactNormal) return {...contact,travelled}
    const {x:nx,z:nz}=contactNormal
    const normal=Math.max(0,dx*nx+dz*nz)
    const sx=(dx-normal*nx)*(1-clear),sz=(dz-normal*nz)*(1-clear)
    const tangent=Math.hypot(sx,sz)
    // Discard tiny sideways motion from the sampled normal in a head-on impact.
    if (tangent<Math.hypot(dx,dz)*(1-clear)*.22) return {...contact,travelled}

    for (const bias of [0,.18]) {
      const tx=contact.x+sx-nx*tangent*bias,tz=contact.z+sz-nz*tangent*bias
      const height=this.heightAt(tx,tz,angle,contact,'drive')
      if (height===undefined ||
          this.heightAt((tx+contact.x)*.5,(tz+contact.z)*.5,angle,contact,'drive')===undefined) continue
      const heading=Math.atan2(reversing ? -sx : sx,reversing ? -sz : sz)
      const delta=Math.atan2(Math.sin(heading-angle),Math.cos(heading-angle))
      const steer=Math.max(-tangent*.65,Math.min(tangent*.65,delta))
      const turned=this.heightAt(tx,tz,angle+steer,contact,'drive')
      return {x:tx,y:turned ?? height,z:tz,angle:turned===undefined ? angle : angle+steer,travelled:travelled+tangent}
    }
    return {...contact,travelled}
  }

  move(from:StreetPose,distance:number,turn:number,mode:TravelMode) {
    let {x,y,z,angle}=from
    const count=Math.max(1,Math.ceil(Math.abs(distance)/.36),Math.ceil(Math.abs(turn)/.10))
    const step=distance/count
    let travelled=0,softDistance=0,blocked=false
    for (let i=0;i<count;i++) {
      const heading=angle+turn/count
      const dx=Math.sin(heading)*step, dz=Math.cos(heading)*step
      const previous={x,y,z}
      let targetX=x+dx, targetZ=z+dz, nextAngle=heading
      let nextHeight=this.heightAt(targetX,targetZ,heading,previous,mode)
      if (nextHeight===undefined) {
        blocked=true
        nextAngle=angle
        if (mode==='drive') {
          const slide=this.slideVehicle({...previous,angle},dx,dz,step<0)
          if (slide.travelled===0) break
          travelled+=slide.travelled
          if (this.crossesSoftSurface(slide)) softDistance+=slide.travelled
          x=slide.x
          y=slide.y
          z=slide.z
          angle=slide.angle
          continue
        }
        if (dx && dz) {
          targetZ=z
          nextHeight=this.heightAt(targetX,targetZ,heading,previous,mode)
          if (nextHeight===undefined) {
            targetX=x
            targetZ=z+dz
            nextHeight=this.heightAt(targetX,targetZ,heading,previous,mode)
          }
        }
      }
      if (nextHeight===undefined) break
      const progress=Math.hypot(targetX-x,targetZ-z)
      travelled+=progress
      x=targetX
      z=targetZ
      y=nextHeight
      angle=nextAngle
      if (mode==='drive' && this.crossesSoftSurface({x,y,z,angle})) softDistance+=progress
    }
    return {x,y,z,angle,travelled,softDistance,blocked}
  }
}
