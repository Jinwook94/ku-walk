import { MeshLambertMaterial } from 'three'
import { addPlazaSeats } from './ku-plaza-garden'
import { addFutureBanner } from './ku-future-banner'
import {loadCarvings} from './ku-carvings'
import type {SceneWork} from './scene-work'
import {campusRooms} from './ku-room-stream'
import {campusArtwork} from './ku-artwork'
import {combineFixtures} from './ku-fixture-batches'
import {streetVisibility} from './ku-shop-visibility'
import {beginShopRun} from './ku-shop-sources'
import type {PreparedShops} from './ku-shop-catalog'
import {createShopDetails} from './ku-shop-panels'
import {partitionFloorBoxes} from './ku-floor-boxes'
import { addPoscoNameplate } from './ku-posco-nameplate'
import { addPlazaFountain } from './ku-plaza-fountain'
import { addBoards } from './features/guestbook/board'
import {tabletView} from './render-capacity'
import { addGateRow,type StreetSection } from './ku-gate-row'
import { addBusinessReception } from './ku-business-reception'
import { addPoscoSixth } from './ku-posco-sixth'
import { addHyundaiHall } from './ku-hyundai-hall'
import { addPoscoSecond } from './ku-posco-second'
import { addNoticeFaces } from './features/daejabo/wall'
import { addPlazaCourts } from './ku-plaza-courts'
import { addLawGarageLabels } from './ku-law-garage-signs'
import { addEastDirectory, addLawDirectory } from './ku-plaza-directory'
import {
  Box3, Frustum, type PerspectiveCamera, BufferGeometry, CanvasTexture, CatmullRomCurve3, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, Path, RepeatWrapping, Shape, SRGBColorSpace, TextureLoader, TubeGeometry, Vector2, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Geography } from './geo'
import { addWoodangCycles, addCinemaCycles, addDakjangBicycles, addGateCycles, addLawParkedBicycles, addLibraryParkedBicycles, addPoscoParkedBicycles } from './bike-stations'
import { newLawMarkerPose } from './ku-new-law-stairs-layout'
import { kuLanguageTowerCrest } from './ku-language-center-access'
import crestUrl from './assets/ku-campus-crest.png'
import { MetroFixtures, metroSign } from './metro-fixtures'
import { addUniStore } from './ku-unistore'
import { addGateWarning } from './ku-gate-warning'
import { gatePairedLamps } from './ku-gate-forecourt'
import { drawKuMainGate } from './ku-main-gate'
import { addInclineLandmarks,inclineMaterials } from './ku-incline-landmarks'
import { addKuTigerSculpture,tigerMaterials } from './ku-tiger-sculpture'
import { addKuMonumentInscription,addPoemTitle } from './ku-monument-inscription'
import { addCampusCcl } from './ku-ccl'
import { addCampusBake } from './ku-bake'
import { addCampusJuice } from './ku-juice'
import { addGraduateReadingRoom } from './ku-reading-room'
import { addPlazaStudyRooms } from './ku-plaza-study-rooms'
import { addCrimsonCenter } from './ku-crimson-center'
import { addPlazaServices } from './ku-plaza-services'
import { addPlazaGs25 } from './ku-gs25'
import { addPlazaRestaurant } from './ku-plaza-restaurant'
import { addCentennialLibrary } from './ku-centennial-library'
import { addCentennialConference } from './ku-centennial-conference'
import { addCentennialConnection } from './ku-centennial-connection'
import { addFutureDining } from './ku-future-dining'
import { addFutureTunnel } from './ku-future-tunnel'
import { addFutureCafe } from './ku-future-cafe'
import { addTigerOptical } from './ku-tiger-optical'
import { addPlazaGongCha } from './ku-gong-cha'
import { createCampusBusinessInterior } from './ku-business-interior'
import {
  bakePlacement, bakeSideDoor, campusB1, campusCeiling, campusColumns, campusFloor, campusHeading,
  campusInteriorHeight, campusOpenCeilings, campusPatioHeight, campusShops, campusStairs, campusStairHeight, campusStairTop,
  campusWorld, campusYaw, cclPlacement, centralConcourse, inBake, inCentennialConference, inCrimsonRoom, inGraduateRoom, inJuice, inPlazaStudyRoom, juicePlacement, juiceSideDoor,
  eastCourtRing, plazaCurveApron, plazaCurveHeight, plazaCurveRuns, plazaCurveSamples, plazaCurveU,
  inFutureCafe, inFutureDining, inFutureTunnel, inGongCha, inPlazaGs25, inPlazaRestaurant, inPoscoLowerHall, inPlazaServiceRoom, inTigerOptical, plazaCurvedFlights, plazaServiceRooms, plazaShafts, poscoEscalator, uniPlacement,
  inCdl, lowerPassage, poscoSecondPlan, type CampusRect, type PlazaTransform,
} from './ku-campus-layout'

function tileTexture(size: number, base: string, seam: string, variation: number) {
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = size
  const ctx = sheet.getContext('2d')!
  // CPU generated pixels. Reading a freshly cleared GPU canvas here can
  // serialize the entire shader compilation queue on Android.
  const rgb=parseInt(base.slice(1),16)
  const pixels=ctx.createImageData(size,size)
  let sequence = 8491
  for (let i = 0; i < pixels.data.length; i += 4) {
    sequence = (Math.imul(1664525,sequence)+1013904223) >>> 0
    const tone = ((sequence >>> 24)/255-.5)*variation
    pixels.data[i]=(rgb>>16)+tone
    pixels.data[i+1]=((rgb>>8)&255)+tone
    pixels.data[i+2]=(rgb&255)+tone
    pixels.data[i+3]=255
  }
  ctx.putImageData(pixels,0,0)
  ctx.fillStyle = seam
  ctx.fillRect(0,0,size,1)
  ctx.fillRect(0,0,1,size)
  const map = new CanvasTexture(sheet)
  map.colorSpace = SRGBColorSpace
  map.wrapS = map.wrapT = RepeatWrapping
  map.anisotropy = 4
  return map
}

export function createKuCampus(geo: Geography, world: Group, assets?:PreparedShops,work?:SceneWork) {
  const lifetime=new AbortController()
  const carvings=loadCarvings(lifetime.signal)
  const street=new Group()
  world.add(street)
  const seeds=new Map(assets?.catalog.seeds)
  beginShopRun(street,seeds)
  const blocks=tabletView()?assets?.catalog.blocks:undefined
  const deferred:{build:StreetSection,first:number,end:number,box:Box3}[]=[]
  const row=addGateRow(street,geo,blocks?sections=>{
    if(blocks.length!==sections.length || blocks.some((block,i)=>block.length!==6 ||
      !block.every(Number.isFinite) || block[0]!== (i?blocks[i-1][1]:0) || block[0]>block[1] ||
      block[2]>block[4] || block[3]>block[5]))return sections.map(build=>build(street))
    sections.forEach((build,i)=>{
      const [first,end,x,z,u,v]=blocks[i]
      deferred.push({build,first,end,box:new Box3(new Vector3(x,-100,z),new Vector3(u,600,v))})
    })
    return []
  }:undefined)
  const shops=createShopDetails(street,assets,!!deferred.length)
  const disposeFixtures=combineFixtures(street)
  const visibility=streetVisibility(street)
  const artwork=campusArtwork()
  artwork.bind(street)
  const streetResources=[
    row,shops,addBoards(world,geo),addNoticeFaces(geo,world),addDakjangBicycles(geo,world),
    addGateCycles(geo,world),addCinemaCycles(geo,world),addWoodangCycles(geo,world),
  ]
  // Work from the full extent of each business, never its entrance.
  // First attach the immediate street. Build the approach ring in small
  // batches. A camera jump reprioritizes the remaining builders in place.
  const anchor=new Vector3(Infinity,0,0)
  let lastZoom=0
  function prepareStreet(eye:Vector3,zoom:number){
    if(!deferred.length)return
    if(lastZoom!==zoom || anchor.distanceToSquared(eye)>16){
      anchor.copy(eye)
      lastZoom=zoom
      deferred.sort((a,b)=>b.box.distanceToPoint(eye)-a.box.distanceToPoint(eye))
    }
    if(deferred[deferred.length-1].box.distanceToPoint(eye)>104*zoom)return
    const root=new Group()
    const start=performance.now()
    while(deferred.length){
      const next=deferred[deferred.length-1],distance=next.box.distanceToPoint(eye)
      const urgent=distance<=36*(Number.isFinite(zoom)?zoom:1)
      if(distance>104*zoom || (!urgent && (work ? !work.available : performance.now()-start>2)))break
      deferred.pop()
      const build=()=>{
        const run=beginShopRun(root,seeds,next.first)
        streetResources.push(next.build(root))
        if(run.index!==next.end)console.warn('Street artwork changed',next.first,next.end,run.index)
      }
      if(work)work.run('buildings',build)
      else build()
    }
    if(!root.children.length)return
    const attach=()=>{
      street.add(root)
      shops.attach(root)
      streetResources.push({dispose:combineFixtures(root)})
      visibility.includeStreet(root)
      artwork.bind(root)
    }
    if(work)work.run('buildings',attach)
    else attach()
  }
  // Link the actual relief, granite and sign materials with the street
  // even when the low-priority carving geometry is still in flight.
  const tiger=tigerMaterials(),incline=inclineMaterials()
  const monumentMaterials=[tiger.granite,tiger.earthMaterial,incline.material,incline.paint,incline.backing]
  streetResources.push(tiger,incline)
  const monuments=new Group()
  world.add(monuments)
  void carvings.then(prepared=>{
    if(lifetime.signal.aborted)return
    streetResources.push(addKuTigerSculpture(geo,monuments,tiger,prepared),addInclineLandmarks(geo,monuments,incline,prepared?.stone))
    visibility.includeCampus(monuments)
    artwork.bind(monuments,true,true)
  })
  const detail=new Group()
  world.add(detail)
  const bounds=new Box3(new Vector3(-405,0,-245),new Vector3(90,100,260))
  const frustum=new Frustum(),matrix=new Matrix4()
  let campus:ReturnType<typeof createCampusDetail>|undefined
  const rooms=campusRooms(detail,group=>{
    const detach=visibility.includeCampus(group)
    const unbind=artwork.bind(group,true,true)
    return ()=>{unbind();detach()}
  },work)
  const ensure=()=>{
    if(!campus){
      campus=createCampusDetail(geo,detail,rooms)
      visibility.includeCampus(detail)
      artwork.bind(detail,true,true)
      artwork.bind(campus.business.interior,false)
      artwork.bind(campus.business.elevator,false)
    }
    return campus
  }
  return {
    shops,visibility,artwork,rooms,monumentMaterials,
    prepareEntry([x,z]:readonly number[]){
      const eye=new Vector3(x,25,z)
      prepareStreet(eye,1)
      if(bounds.distanceToPoint(eye)<65)ensure()
    },
    prepareDetail(){ensure();return detail},
    get business(){return ensure().business},
    advanceEscalator(dt:number){ensure().advanceEscalator(dt)},
    update(camera:PerspectiveCamera,time:number,night:boolean,x:number,z:number,surfaces?:Group,compact=false){
      prepareStreet(camera.position,compact?camera.zoom:Infinity)
      visibility.update(camera,surfaces,compact)
      if(!campus) {
        frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
        if((!compact || bounds.distanceToPoint(camera.position)<130) && frustum.intersectsBox(bounds))ensure()
      }
      campus?.fountain.advance(time,night,x,z)
    },
    dispose(){
      lifetime.abort()
      rooms.dispose()
      artwork.reset()
      disposeFixtures()
      visibility.batches.dispose()
      campus?.dispose()
      for(const resource of streetResources)resource.dispose()
    },
  }
}

function createCampusDetail(geo:Geography,world:Group,rooms:ReturnType<typeof campusRooms>) {
  const campus = new Group()
  campus.name = 'Korea University campus'
  const [x,z] = campusWorld(0,0)
  campus.position.set(x,0,z)
  campus.rotation.y = campusYaw
  world.add(campus)
  const fixtures = new MetroFixtures(partitionFloorBoxes)
  const resources: {dispose(): void}[] = [
    fixtures,addHyundaiHall(campus),addKuMonumentInscription(geo,world),addPoemTitle(geo,world),addLibraryParkedBicycles(geo,world),addPoscoParkedBicycles(geo,world),
    addPoscoNameplate(world),
    addLawParkedBicycles(geo,world),
  ]
  const crestTexture=new TextureLoader().load(crestUrl)
  crestTexture.colorSpace=SRGBColorSpace
  const crestShape=new PlaneGeometry(.67,.82)
  const crestPaint=new MeshBasicMaterial({map:crestTexture,transparent:true,depthWrite:false})
  const crest=new Mesh(crestShape,crestPaint)
  crest.position.set(...kuLanguageTowerCrest)
  crest.rotation.y=.041
  const marker=newLawMarkerPose((x,z)=>geo.meshHeight(x,z))
  const lawCrest=new Mesh(crestShape,crestPaint)
  lawCrest.scale.set(.174/.67,.232/.82,1)
  lawCrest.position.set(marker.x,marker.centerY+.233,marker.z)
  lawCrest.rotation.y=marker.yaw
  world.add(crest,lawCrest)
  resources.push({dispose() {
    lawCrest.removeFromParent()
    crest.removeFromParent()
    crestShape.dispose()
    crestPaint.dispose()
    crestTexture.dispose()
  }})
  const standard = (color: string, roughness = .8, metalness = 0) => {
    const material = new MeshStandardMaterial({color,roughness,metalness})
    resources.push(material)
    return material
  }
  const basic = (color: string) => {
    const material = new MeshBasicMaterial({color})
    resources.push(material)
    return material
  }
  const stone = ['#96958a','#a09d92','#adab9f','#919189','#a7a498'].map(color => standard(color))
  const dressed = standard('#b9b3a4')
  const granite = tileTexture(192,'#b8b5aa','#9c998c',72)
  for (const surface of [...stone,dressed]) {
    surface.map = granite
    surface.bumpMap = granite
    surface.bumpScale = .032
  }
  resources.push(granite)
  const darkStone = standard('#807f74')
  const rail = standard('#a4aaa7',.31,.7)
  const charcoal = standard('#3c4345',.66)
  const wall = standard('#c4c1b3')
  const skirting = standard('#747373',.47)
  const frame = standard('#384b4d',.35,.48)
  const glazing = standard('#487477',.19,.28)
  const tintedGlass = standard('#748d82',.22,.25)
  const ceiling = standard('#d9d5ca')
  const panelLight = basic('#fff4db')
  const tactile = standard('#ba9e43')
  const paving = standard('#dfdbcf',.34)
  const border = standard('#6e6862',.35)
  const tile = tileTexture(128,'#b9b7b0','#85837b',24)
  const perforation = tileTexture(64,'#e4ded2','#b4af9c',22)
  paving.map = tile
  ceiling.map = perforation
  for (const material of [wall,skirting,frame,tintedGlass,ceiling,paving,border]) {
    material.emissive.set('#bdb7a9')
    material.emissiveIntensity = .09
  }
  resources.push(tile,perforation)
  const box = (m: MeshStandardMaterial | MeshBasicMaterial,u: number,y: number,v: number,w: number,h: number,d: number) =>
    fixtures.box(m,u,y,-v,w,h,d)
  const height = (u: number,v: number) => geo.meshHeight(...campusWorld(u,v))
  const gateY = height(0,0)

  function mesh(geometry: PlaneGeometry | ExtrudeGeometry | CylinderGeometry | TubeGeometry, material: MeshStandardMaterial,
    u: number,y: number,v: number) {
    const item = new Mesh(geometry,material)
    item.position.set(u,y,-v)
    campus.add(item)
    return item
  }

  resources.push(drawKuMainGate(campus,fixtures,granite,gateY))
  resources.push(addGateWarning(world,geo),addFutureBanner(world,geo))
  resources.push(addEastDirectory(campus,fixtures,geo,dressed))
  resources.push(addLawDirectory(world,geo))
  resources.push(addLawGarageLabels(world,geo))

  const lampBlack = standard('#292827',.56,.37)
  const frostedGlass = standard('#adada4',.29)
  // The poles sit on the granite return beside the south end of each crossing.
  for (const [u,v] of gatePairedLamps) {
    const level = height(u,v)+.29
    const cylinder = (top:number,bottom:number,h:number,center:number,offset=0,segments=12,material=lampBlack) =>
      mesh(new CylinderGeometry(top,bottom,h,segments),material,u+offset,level+center,v)
    cylinder(.19,.20,.075,.04,0,8)
    cylinder(.088,.135,.67,.40)
    cylinder(.046,.074,3.95,2.70)
    for (const [h,r] of [[.13,.147],[.28,.119],[.68,.112],[.79,.087],[4.52,.071]]) {
      cylinder(r,r,.065,h)
    }
    const arm = (points: [number,number][],radius:number) => {
      const curve = new CatmullRomCurve3(points.map(([x,y])=>new Vector3(x,y,0)))
      mesh(new TubeGeometry(curve,14,radius,6),lampBlack,u,level,v)
    }
    for (const side of [-1,1]) {
      arm([[0,4.72],[side*.18,4.77],[side*.37,4.77],[side*.59,4.85]],.035)
      arm([[0,4.38],[side*.19,4.52],[side*.32,4.69],[side*.34,4.77]],.021)
      const offset = side*.50
      cylinder(.038,.136,.15,4.86,offset,6)
      cylinder(.176,.179,.046,4.769,offset,6)
      cylinder(.149,.095,.32,4.59,offset,6,frostedGlass)
      cylinder(.109,.069,.071,4.405,offset,6)
      for (let index=0;index<6;index++) {
        const angle = index*Math.PI/3
        const x = Math.cos(angle), z = Math.sin(angle)
        const curve = new CatmullRomCurve3([
          new Vector3(x*.151,4.749,z*.151),
          new Vector3(x*.148,4.57,z*.148),
          new Vector3(x*.097,4.43,z*.097),
        ])
        mesh(new TubeGeometry(curve,7,.011,5),lampBlack,u+offset,level,v)
      }
    }
    cylinder(.016,.053,.17,4.805)
  }

  addPlazaSeats(fixtures,height,color=>{
    const matte=new MeshLambertMaterial({color})
    resources.push(matte)
    return matte
  })
  const fountain=addPlazaFountain(campus)
  resources.push(fountain)

  function sign(name: string, second: string, u: number,y: number,v: number, width: number,angle = 0, color = '#a51e32') {
    const label = metroSign(name,second,color,width,width/4)
    const panel = new Mesh(label.geometry,label.material)
    panel.position.set(u,y,-v)
    panel.rotation.y = angle
    campus.add(panel)
    resources.push(label)
  }
  function stairFlight(rect:CampusRect, top:number,bottom:number) {
    const [left,front,right,back]=rect
    const walks=Math.max(2,Math.ceil((top-bottom)/.157))
    const run=(back-front)/walks, center=(left+right)/2, width=right-left
    for(let i=0;i<walks;i++) {
      const y=top+(bottom-top)*(i+.5)/walks
      box(stone[i%5],center,(y+campusB1)/2-.06,front+run*(i+.5),width,y-campusB1+.12,run+.012)
      box(dressed,center,y+.014,front+run*i+.032,width,.026,.081)
    }
    for(const u of [left+.16,right-.16]) {
      const railRun=Math.hypot(top-bottom,back-front)
      const pipe=new Mesh(new CylinderGeometry(.034,.034,railRun,10),rail)
      pipe.position.set(u,(top+bottom)/2+.94,-(front+back)/2)
      pipe.rotation.x=Math.atan2(back-front,top-bottom)
      campus.add(pipe)
      for(let i=1;i<walks;i+=3) {
        const v=front+run*i,y=top+(bottom-top)*i/walks
        box(rail,u,y+.46,v,.045,.92,.045)
      }
    }
  }
  const courtStone = new Map<MeshStandardMaterial,BufferGeometry[]>()
  function stoneSlab(outline:readonly (readonly [number,number])[],bottom:number,top:number,material:MeshStandardMaterial) {
    const profile=new Shape(outline.map(([x,z])=>new Vector2(x,z)))
    const geometry=new ExtrudeGeometry(profile,{depth:top-bottom,bevelEnabled:false})
    geometry.rotateX(-Math.PI/2).translate(0,bottom,0)
    const batch=courtStone.get(material)
    if(batch) batch.push(geometry)
    else courtStone.set(material,[geometry])
  }

  for (const curve of plazaCurvedFlights) {
    const top=campusStairTop(curve.stair,(x,z)=>geo.meshHeight(x,z))
    const low=campusPatioHeight(top)
    const samples=plazaCurveSamples(curve)
    const ascending=(run:number)=>samples.map(v=>[plazaCurveU(curve,v,run),v] as const)
    const apron=samples.map(v=>[plazaCurveApron(curve,v),v] as const)
    stoneSlab([...apron,...ascending(0).reverse()],low-.14,low+.005,dressed)
    for(let i=1;i<plazaCurveRuns.length;i++) {
      const a=plazaCurveRuns[i-1], b=plazaCurveRuns[i]
      const tread=plazaCurveHeight((a+b)/2,top)
      stoneSlab([...ascending(a),...ascending(b).reverse()],low-.15,tread,stone[(i+2)%stone.length])
      stoneSlab([...ascending(a),...ascending(a+.043).reverse()],tread-.018,tread+.006,dressed)
      for(const v of [curve.front-.13,curve.back+.13]) {
        const lead=plazaCurveU(curve,v,a), end=plazaCurveU(curve,v,b)
        for(let y=tread+.09,row=0;y<top+.30;y+=.22,row++) {
          box(stone[(i+row)%stone.length],(lead+end)/2,y,v,b-a-.018,.207,.245)
        }
        box(dressed,(lead+end)/2,top+.352,v,b-a-.012,.105,.38)
      }
    }
  }

  for (const [material,parts] of courtStone) {
    const geometry=mergeGeometries(parts)
    if(geometry) campus.add(new Mesh(geometry,material))
    for(const part of parts) part.dispose()
  }

  {
    const {u,v,outer,inner}=eastCourtRing
    const top=campusStairTop(campusStairs[1],(x,z)=>geo.meshHeight(x,z))
    const base=campusStairHeight(campusStairs[1],v,top)
    const crest=base+1.04
    const ring=new Shape()
    ring.absarc(0,0,outer,0,Math.PI*2,false)
    const well=new Path()
    well.absarc(0,0,inner,0,Math.PI*2,true)
    ring.holes.push(well)
    for(let y=campusB1;y<crest-.14;y+=.238) {
      const course=new ExtrudeGeometry(ring,{depth:Math.min(.228,crest-.14-y),bevelEnabled:false,curveSegments:40})
      course.rotateX(-Math.PI/2)
      mesh(course,stone[Math.round(y*11)%stone.length],u,y,v)
    }
    const coping=new ExtrudeGeometry(ring,{depth:.18,bevelEnabled:false,curveSegments:48})
    coping.rotateX(-Math.PI/2)
    mesh(coping,dressed,u,crest-.14,v)
    mesh(new CylinderGeometry(inner-.012,inner-.012,.08,72),darkStone,u,base+.10,v)
    for(const offset of [-1.19,1.19]) {
      const length=2*Math.sqrt(inner**2-offset**2)+.24
      box(dressed,u+offset,crest-.15,v,.22,.18,length)
    }
  }

  for (const {stair,front:curveFront,back:curveBack,direction} of plazaCurvedFlights) {
    const top=campusStairTop(stair,(x,z)=>geo.meshHeight(x,z)), patioHeight=campusPatioHeight(top)
    stairFlight(stair.upper,top,patioHeight)
    stairFlight(stair.flight,patioHeight,campusB1)
    const [l,f,r,b]=stair.patio
    box(darkStone,(l+r)/2,patioHeight-.143,(f+b)/2,r-l,.11,b-f)
    const [left,front,right,back]=stair.court
    const side=direction===1?r:l, far=direction===1?l:r
    for(const [u,v0,v1,bottom] of [
      [far,f,b,patioHeight],[side,f,curveFront,patioHeight],[side,curveBack,b,patioHeight],
      [stair.flight[0],stair.flight[1],front,campusB1],
      [stair.flight[2],stair.flight[1],front,campusB1],[left,front,back,campusB1],[right,front,back,campusB1],
    ]) {
      const crest=Math.max(height(u,v0),height(u,v1))+.26
      for(let y=bottom+.11,row=0;y<crest;y+=.23,row++) {
        for(let start=v0-.35*(row%2);start<v1;start+=.70) {
          const a=Math.max(v0,start),b=Math.min(v1,start+.70)
          if(b-a>.024) box(stone[(Math.round(start*7)+row+1000)%stone.length],u,y,(a+b)/2,.28,.218,b-a-.009)
        }
      }
      box(dressed,u,crest+.034,(v0+v1)/2,.44,.094,v1-v0)
    }
    box(tactile,stair.center,top+.025,stair.start-.25,4.2,.03,.34)
    sign('중앙광장 지하','CENTRAL PLAZA · B1',stair.upper[2]+.50,top+1.64,stair.start-.07,1.5)
  }

  resources.push(addPlazaCourts(campus,fixtures,stone,dressed,height,campusStairs))

  const floors: BufferGeometry[] = [], ceilings: BufferGeometry[] = []
  function tiledSurface(l: number,f: number,r: number,b: number,downward = false) {
    const geometry = new PlaneGeometry(r-l,b-f)
    const positions = geometry.attributes.position
    const uv = geometry.attributes.uv
    for (let i = 0; i < uv.count; i++) {
      const u = l+uv.getX(i)*(r-l)
      const v = downward ? b-uv.getY(i)*(b-f) : f+uv.getY(i)*(b-f)
      const floor = campusInteriorHeight(u)
      uv.setXY(i,u/.6,v/.6)
      positions.setXYZ(i,u,floor+(downward ? campusCeiling : 0),-v)
    }
    geometry.computeVertexNormals()
    const surfaces = downward ? ceilings : floors
    surfaces.push(geometry)
  }

  // Subdivide the union at wall and opening boundaries so overlapping rooms
  // share one floor and have no invisible wall across their openings.
  const sorted = (values: number[]) => [...new Set(values)].sort((a,b) => a-b)
  const columns = sorted(campusFloor.flatMap(([l,,r]) => [l,r]).concat(
    [poscoEscalator.start,poscoEscalator.end,poscoSecondPlan.stair[0],poscoSecondPlan.stair[2]],
    campusOpenCeilings().flatMap(([l,,r])=>[l,r])))
  const rows = sorted(campusFloor.flatMap(([,f,,b]) => [f,b]).concat([lowerPassage.front,lowerPassage.back],campusOpenCeilings().flatMap(([,f,,b])=>[f,b])))
  const hasFloor = (u: number,v: number) => campusFloor.some(([l,f,r,b]) => u>l && u<r && v>f && v<b)
  const openCeilings = campusOpenCeilings()
  const stairVoid = (u: number,v: number) => openCeilings.some(([l,f,r,b]) =>
    u>l && u<r && v>f && v<b)
  const y = campusB1+campusCeiling/2
  for (let i = 1; i < columns.length; i++) {
    for (let j = 1; j < rows.length; j++) {
      const [l,r] = [columns[i-1],columns[i]], [f,b] = [rows[j-1],rows[j]]
      const u = (l+r)/2, v = (f+b)/2
      if (!hasFloor(u,v)) continue
      if (!inCentennialConference(u,v)) {
        tiledSurface(l,f,r,b)
        if (!stairVoid(u,v)) tiledSurface(l,f,r,b,true)
      }
      for (const [side,neighbor] of [[l,-.01],[r,.01]] as const) {
        if (hasFloor(side+neighbor,v) || stairVoid(side+neighbor,v)) continue
        if(side===190 && v>lowerPassage.front && v<lowerPassage.back)continue
        const dy = campusInteriorHeight(side)-campusB1
        box(wall,side,y+dy,v,.15,campusCeiling,b-f+.02)
        box(skirting,side,campusB1+dy+.12,v,.17,.24,b-f+.02)
      }
      for (const [side,neighbor] of [[f,-.01],[b,.01]] as const) {
        if (hasFloor(u,side+neighbor) || stairVoid(u,side+neighbor)) continue
        if(side===poscoSecondPlan.stair[3] && u>poscoSecondPlan.stair[0] && u<poscoSecondPlan.stair[2])continue
        const low = Math.min(campusInteriorHeight(l),campusInteriorHeight(r))
        const high = Math.max(campusInteriorHeight(l),campusInteriorHeight(r))
        box(wall,u,(low+high+campusCeiling)/2,side,r-l+.02,campusCeiling+high-low,.15)
        const roll = Math.atan2(high-low,r-l)
        fixtures.box(skirting,u,(low+high)/2+.12,-side,Math.hypot(r-l,high-low)+.02,.24,.17,0,roll)
      }
    }
  }
  for (const [parts,material] of [[floors,paving],[ceilings,ceiling]] as const) {
    const geometry = mergeGeometries(parts)
    if (geometry) campus.add(new Mesh(geometry,material))
    for (const part of parts) part.dispose()
  }
  for (const [u,v] of campusColumns) {
    box(wall,u,y,v,.68,campusCeiling,.68)
    box(skirting,u,campusB1+.23,v,.72,.46,.72)
  }
  for(const [l,f,r,b] of plazaShafts) {
    for(const u of [l,r]) box(wall,u,y,(f+b)/2,.16,campusCeiling,b-f)
    for(const v of [f,b]) box(wall,(l+r)/2,y,v,r-l,campusCeiling,.16)
  }
  const [,corridorFront,,corridorBack]=centralConcourse
  for (const v of [corridorFront+1.96,corridorBack-1.96,87,91,96,107.5,114]) {
    for (let u = -110; u < 190; u += 3.65) {
      if (!hasFloor(u,v) || stairVoid(u,v) || inBake(u,v) || inJuice(u,v) || inGraduateRoom(u,v) ||
        inPlazaStudyRoom(u,v) || inPlazaServiceRoom(u,v) || inCrimsonRoom(u,v) || inPlazaGs25(u,v) || inGongCha(u,v) ||
        inPlazaRestaurant(u,v) || inTigerOptical(u,v) || inFutureCafe(u,v) || inFutureTunnel(u,v) || inFutureDining(u,v) || inPoscoLowerHall(u,v) || inCdl(u,v) || inCentennialConference(u,v)) continue
      const ceilingY = campusInteriorHeight(u)+campusCeiling
      box(frame,u,ceilingY-.039,v,.88,.072,.54)
      box(panelLight,u,ceilingY-.078,v,.81,.022,.47)
    }
  }
  const corridorMid=(corridorFront+corridorBack)/2
  const servicesLeft=plazaServiceRooms[0].bounds[0], servicesRight=plazaServiceRooms[1].bounds[2]
  for (let u = -72; u < 76; u += 8.8) {
    if(u+2.05>servicesLeft && u-2.05<servicesRight) continue
    box(border,u,campusB1+.006,corridorMid-.975,4.1,.012,.11)
    box(border,u,campusB1+.006,corridorMid+.975,4.1,.012,.11)
    for (const side of [-2.05,2.05]) box(border,u+side,campusB1+.006,corridorMid,.11,.012,1.95)
  }

  rooms.add('central-plaza-b1',[-76,0,79,142],campusB1,campusB1+2,(campus,fixtures,resources)=>{
    function placeRoom(placement:PlazaTransform,build:(room:Group,batch:MetroFixtures)=>{dispose():void}[]) {
      const [a,b,c,d,u,v]=placement
      const room=new Group()
      room.matrixAutoUpdate=false
      room.matrix.copy(new Matrix4().set(a,0,-b,u, 0,1,0,0, -c,0,d,-v, 0,0,0,1))
      const batch=new MetroFixtures(partitionFloorBoxes)
      resources.push(batch,...build(room,batch))
      batch.attach(room)
      campus.add(room)
    }

    glazing.side = tintedGlass.side = DoubleSide
    for(const shop of campusShops) {
      placeRoom(shop.placement,(room,batch)=>{
        const {width,name,english,color}=shop
        const front=58.04
        const local=(mat:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number)=>
          batch.box(mat,u,campusB1+y,-v,w,h,d)
        local(frame,0,front,2.73,width,.53,.18)
        const label=metroSign(name,english,color,4,1)
        const sign=new Mesh(label.geometry,label.material)
        sign.rotation.y=Math.PI
        sign.position.set(0,campusB1+2.65,-front-.119)
        room.add(sign)
        for(const side of [-1,1]) {
          const bay=(width/2-.88)/3
          for(let i=0;i<3;i++) {
            const u=side*(.88+bay*(i+.5))
            local(glazing,u,front,1.28,bay-.052,2.45,.035)
            local(frame,u+bay/2,front,1.29,.065,2.51,.081)
          }
          local(frame,side*.895,front,1.22,.064,2.43,.087)
          local(tintedGlass,side*.93,front-.38,1.22,.052,2.39,.75)
          for(let v=52.0;v<56.5;v+=1.32) {
            const u=side*(width/2-.42)
            local(charcoal,u,v,.96,.49,1.92,.95)
            for(const y of [.40,.89,1.36]) local(dressed,u,v,y,.53,.12,.91)
          }
        }
        for(const side of [-1,1]) local(wall,side*(width/2-.026),54.53,1.66,.11,3.32,7.06)
        local(wall,0,51.026,1.66,width,3.31,.115)
        local(charcoal,0,52.20,.51,2.24,1.02,.82)
        return [label]
      })
    }
    placeRoom(uniPlacement,(room,batch)=>addUniStore(room,batch,-34,12))
    placeRoom(cclPlacement,addCampusCcl)
    placeRoom(bakePlacement,addCampusBake)
    placeRoom(juicePlacement,addCampusJuice)
    resources.push(addGraduateReadingRoom(campus,fixtures))
    resources.push(addPlazaStudyRooms(campus,fixtures))
    resources.push(addCrimsonCenter(campus,fixtures))
    resources.push(addPlazaServices(campus,fixtures))
    resources.push(addPlazaGs25(campus,fixtures))
    resources.push(addPlazaGongCha(campus,fixtures))
    resources.push(addPlazaRestaurant(campus,fixtures))
    resources.push(addTigerOptical(campus,fixtures))
  })
  rooms.add('sk-future-b1',[-126,78,-66,120],campusB1,campusB1+2,(campus,fixtures,resources)=>{
    resources.push(addFutureCafe(campus,fixtures))
    resources.push(addFutureTunnel(campus,fixtures))
    resources.push(addFutureDining(campus,fixtures))
  })
  const centennial=addCentennialConnection(campus,fixtures)
  resources.push(centennial)
  rooms.add('centennial-b1',[70,53,154,121],campusB1,campusB1+2,(campus,fixtures,resources)=>{
    resources.push(addCentennialConference(campus,fixtures),addCentennialLibrary(campus,fixtures))
  })
  rooms.add('business-reception',[184,60,265,141],23,38,(root,batch,items)=>{
    items.push(addBusinessReception(root,batch))
  })
  rooms.add('posco-2',[171,21,277,89],23,33,(root,batch,items)=>{
    items.push(addPoscoSecond(root,batch))
  })
  rooms.add('posco-6',[185,37,277,89],43,47,(root,batch,items)=>{
    items.push(addPoscoSixth(root,batch))
  })
  for(const [u,v] of [bakeSideDoor,juiceSideDoor]) {
    for(const offset of [-.65,.65]) box(frame,u,campusB1+1.28,v+offset,.094,2.58,.08)
    box(frame,u,campusB1+2.56,v,.097,.088,1.38)
  }
  sign('← SK미래관','SK FUTURE HALL · B1',-58.2,campusB1+2.77,corridorMid,3.9,Math.PI/2)
  sign('백주년기념삼성관 →','CENTENNIAL MEMORIAL SAMSUNG HALL · B1',61.2,campusB1+2.77,corridorMid,3.9,-Math.PI/2)
  for(const stair of campusStairs) {
    const u=stair.center+(stair.side==='west'?10:-10)
    sign('중앙광장 지하 1층','SK FUTURE HALL  ←     CENTENNIAL HALL  →',u,campusB1+2.60,corridorFront-.16,4.3)
  }
  const skLobbyPortal=-84.20, skLobbyAxis=88.90
  box(frame,skLobbyPortal,campusB1+3.133,skLobbyAxis,.19,.43,4.8)
  sign('SK미래관','SK FUTURE HALL · B1',skLobbyPortal+.104,campusB1+2.962,skLobbyAxis,2.18,Math.PI/2)
  sign('편의점','CONVENIENCE STORE',-100,campusB1+2.76,82.8,3.4,Math.PI,'#32869a')
  sign('LG-POSCO경영관','BUSINESS SCHOOL · 1F',189.88,campusInteriorHeight(189)+2.67,66.9,3.6,-Math.PI/2)
  sign('LG-POSCO경영관 →','BUSINESS SCHOOL CONNECTION',109.2,campusB1+2.98,66.9,2.15,-Math.PI/2)
  const business = createCampusBusinessInterior(world, fixtures)
  resources.push(business)
  fixtures.attach(campus)
  return {
    business,fountain,advanceEscalator:centennial.advance,
    dispose() {
      for (const resource of resources) resource.dispose()
    },
  }
}
