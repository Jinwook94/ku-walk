import {
  CanvasTexture, Color, CylinderGeometry, DirectionalLight, DoubleSide, Fog, Group, HemisphereLight,
  InstancedMesh, Matrix4, Material, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry,
  RepeatWrapping, Scene, SRGBColorSpace,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { limit, polygonContains } from './geo'
import { buildStairs, inStairwell, MetroFixtures, metroSign, metroSlab } from './metro-fixtures'
import { stairsOn, type SadangPassage, type StationName, type StreetLevel } from './metro-layout'
import type { TrainSound } from './ride-audio'
import { platformTrain, trainPhaseAt, type TrainPhase } from './transit-phases'
import { liftLanding } from './metro-lift-landing'
import { insideLift } from './metro-lift-layout'
import { buildNaksPlatform, naksPlatformFinish } from './naks-platform'
import { naksLiftRoutes } from './naks-lift-layout'

type PlatformFloor = Exclude<StreetLevel,'hall' | SadangPassage>
type Span = [number,number]
const green = '#21a55e'
const blue = '#139fcc'
const stationNumbers: Record<StationName,number> = {'낙성대':227,'서울대입구':228,'사당':226}
const captions: Record<StationName,string> = {
  '낙성대':'Nakseongdae (Ganggamchan)',
  '서울대입구':"Seoul Nat’l Univ. (Gwanak-gu Office)",
  '사당':'Sadang',
}
const line2Neighbors: Record<StationName,[string,string]> = {
  '낙성대':['사당','서울대입구'],
  '서울대입구':['낙성대','봉천'],
  '사당':['방배','낙성대'],
}

function screenSign(station: StationName,number: number,accent: string,neighbors: [string,string],reverse: boolean) {
  const photo = document.createElement('canvas')
  photo.width = 1024
  photo.height = 128
  const ctx = photo.getContext('2d')!
  ctx.fillStyle = '#f4f1e8'
  ctx.fillRect(0,0,1024,128)
  ctx.fillStyle = accent
  ctx.fillRect(0,0,1024,12)
  ctx.beginPath()
  ctx.arc(350,67,34,0,Math.PI*2)
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.font = 'bold 28px system-ui'
  ctx.fillText(String(number),350,76)
  ctx.fillStyle = '#1b2525'
  ctx.font = 'bold 51px system-ui'
  ctx.fillText(station,512,72)
  ctx.font = '600 24px system-ui'
  ctx.fillText(captions[station],512,105,320)
  const [a,b] = neighbors
  ctx.font = 'bold 32px system-ui'
  ctx.fillText('← '+(reverse ? b : a),139,77,241)
  ctx.fillText((reverse ? a : b)+' →',882,77,241)
  const map = new CanvasTexture(photo)
  map.colorSpace = SRGBColorSpace
  return new MeshBasicMaterial({map})
}

function tileTexture(joints=true) {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 128
  const ctx = tile.getContext('2d')!
  ctx.fillStyle = '#b5afa3'
  ctx.fillRect(0,0,128,128)
  ctx.fillStyle = joints ? '#dbd5c8' : '#babcb7'
  if(joints) ctx.fillRect(1,1,126,126)
  else ctx.fillRect(0,0,128,128)
  for (let i = 0; i < 2400; i++) {
    const x = Math.sin(i*84.39)*43758.5453
    const z = Math.sin(i*31.12)*28715.6751
    ctx.fillStyle = i%3 ? 'rgba(71,63,53,.12)' : 'rgba(255,255,255,.40)'
    ctx.fillRect((x-Math.floor(x))*126+1,(z-Math.floor(z))*126+1,i%2+1,1)
  }
  const texture = new CanvasTexture(tile)
  texture.colorSpace = SRGBColorSpace
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.repeat.set(1.7,1.7)
  texture.anisotropy = 4
  return texture
}

export function createMetroPlatform(station: StationName,floor: PlatformFloor) {
  const transfer = floor === 'transfer'
  const line4 = floor === 'platform4' || floor === 'transfer'
  const sadang = station === '사당' && !transfer
  const naks = station === '낙성대' && floor === 'platform2'
  const island = !transfer && (line4 || station === '서울대입구')
  const bent = station === '서울대입구'
  const accent = line4 ? blue : green
  const number = line4 ? 433 : stationNumbers[station]
  const neighbors: [string,string] = line4 ? ['총신대입구','남태령'] : line2Neighbors[station]
  const routes = stairsOn(station,floor)
  const ends = transfer ? 52 : 101
  // Seoul Nat’l Univ. drawing M-12 shows 5 m column bays and a bowed island edge.
  const bend = (x: number) => bent ? .88*Math.pow(x/ends,2) : 0
  const profile = !bent ? [-ends,ends] : [-ends,-78,-58,-33,0,33,58,78,ends]
  const width = line4 ? 5.9 : 5.45
  const edge: Span[] = transfer ? [[-5.1,5.1]] : island ? [[-width,width]] : [[-10,-4.1],[4.1,10]]
  const outline = (lo: number,hi: number) => [
    ...profile.flatMap(x => [x,lo+bend(x)]),
    ...[...profile].reverse().flatMap(x => [x,hi+bend(x)]),
  ]
  const ceilingWidth = transfer ? 5.1 : island ? width+4.65 : 10
  const ceilingY = naks ? 2.97 : sadang ? 3.28 : 3.92
  const scene = new Scene()
  scene.background = new Color('#32393b')
  scene.fog = naks ? new Fog('#777d79',76,230) : new Fog('#6d7471',58,180)
  const downlight = new DirectionalLight('#edf5f4',naks ? .85 : 1.0)
  downlight.position.set(12,15,4)
  scene.add(new HemisphereLight('#fff9f2','#aeb6ad',1.91),downlight)
  const room = new Group()
  scene.add(room)
  const box = new MetroFixtures()
  const materialPool: Material[] = []
  const standard = (color: string,roughness = .77,metalness = 0) => {
    const material = new MeshStandardMaterial({color,roughness,metalness})
    materialPool.push(material)
    return material
  }
  const flat = (color: string) => {
    const material = new MeshBasicMaterial({color})
    materialPool.push(material)
    return material
  }
  const texture = tileTexture(!naks)
  const flooring = standard(naks ? '#b3b5b0' : sadang ? '#bcb9b0' : '#ebe2cf',naks ? .39 : .57)
  flooring.map = texture
  const tileWall = standard(station === '낙성대' ? '#e7ebe5' : line4 ? '#dce0db' : '#e9e5db')
  tileWall.map = naks ? null : texture
  tileWall.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 tileWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 tilePoint = vec4(position,1.0);
      #ifdef USE_INSTANCING
        tilePoint = instanceMatrix * tilePoint;
      #endif
      tileWorld = (modelMatrix * tilePoint).xyz;
    `)
    shader.fragmentShader = 'varying vec3 tileWorld;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 tileUV = vec2(tileWorld.x + tileWorld.z, tileWorld.y) * 1.48;
      diffuseColor *= texture2D(map,tileUV);
    `)
  }
  const ceiling = standard(naks ? '#bfc0b8' : sadang ? '#a3a49e' : '#d5d7d1')
  if(naks) {
    naksPlatformFinish(flooring,'floor')
    naksPlatformFinish(tileWall,'wall')
    naksPlatformFinish(ceiling,'ceiling')
  }
  ceiling.side = DoubleSide
  const base = standard('#616762')
  const liner = standard('#343d3f')
  const trim = standard('#88928e',.38,.32)
  const screenHeader = sadang ? standard('#bcc4c1',.42,.24) : trim
  const fascia = standard(accent,.62)
  const light = flat('#f4f6ea')
  const guide = standard('#d3a834',.69)
  const rail = standard('#8c9497',.36,.68)
  const track = standard('#52524f',.98)
  const sleeper = standard('#79776b')
  const glazing = new MeshStandardMaterial({color:naks ? '#89968b' : '#80908f',transparent:true,opacity:naks ? .16 : .37,depthWrite:false,roughness:.27,metalness:.2})
  materialPool.push(glazing)

  const slabGeometries: ReturnType<typeof metroSlab>[] = []
  const floorLoops: number[][] = []
  for (const [lo,hi] of edge) {
    const loop = outline(lo,hi)
    const stairOpenings = routes.filter(stair => stair.z > lo && stair.z < hi)
    const slab = metroSlab(loop,stairOpenings)
    slabGeometries.push(slab)
    room.add(new Mesh(slab,flooring))
    floorLoops.push(outline(lo+.24,hi-.24))
  }
  const roof = metroSlab(outline(-ceilingWidth,ceilingWidth))
  slabGeometries.push(roof)
  const cover = new Mesh(roof,ceiling)
  cover.position.y = ceilingY
  room.add(cover)

  function runs(material: Material,z: number,y: number,height: number,depth: number) {
    for (let i = 1; i < profile.length; i++) {
      const a = profile[i-1], b = profile[i]
      const za = z+bend(a), zb = z+bend(b)
      box.box(material,(a+b)/2,y,(za+zb)/2,Math.hypot(b-a,zb-za)+.03,height,depth,Math.atan2(za-zb,b-a))
    }
  }
  for (const side of [-1,1]) {
    runs(tileWall,side*ceilingWidth,ceilingY*.5,ceilingY+.48,.21)
    runs(base,side*(ceilingWidth-.11),.095,.19,.18)
    if(!naks) runs(fascia,side*(ceilingWidth-.11),2.68,.16,.08)
  }
  for (const x of [-ends,ends]) {
    box.box(liner,x,1.91,bend(x),.25,4,2*ceilingWidth+.3)
  }

  const columns: {x:number,z:number}[] = []
  const columnRows = sadang ? (line4 ? [-1.52,1.52] : [-7.35,7.35]) :
    naks ? [] : transfer || island ? [0] : [-9,9]
  const spacing = bent ? 5 : transfer ? 8.4 : 7.4
  const signs: ReturnType<typeof metroSign>[] = []
  const screenSigns: MeshBasicMaterial[] = []
  const screenSignPlane = new PlaneGeometry(6.45,.52)
  for (const z of columnRows) {
    for (let x = -ends+spacing*2; x < ends-spacing; x += spacing) {
      const actual = z+bend(x)
      if (routes.some(stair => Math.abs(x-stair.x)<6 && Math.abs(actual-stair.z)<1.7) || inStairwell(routes,x,actual)) continue
      columns.push({x,z:actual})
      if (!bent && !sadang) box.box(tileWall,x,1.96,actual,.67,3.92,.72)
      if (sadang) {
        box.box(ceiling,x,ceilingY-.16,actual,1.25,.22,1.28)
      } else box.box(base,x,.075,actual,.77,.15,.83)
    }
    if (sadang) continue
    for (let x = -ends+8; x < ends-3; x += 10) {
      for (const side of [-1,1]) {
        const zz = z+side*(island ? 2.95 : transfer ? 2.2 : 1.9)+bend(x)
        box.box(trim,x,3.87,zz,6.75,.12,.31)
        box.box(light,x,3.79,zz,6.45,.03,.18)
      }
    }
  }
  const pillar = sadang ? new RoundedBoxGeometry(line4 ? .94 : .99,ceilingY-.19,line4 ? .94 : .99,2,.25) :
    bent ? new CylinderGeometry(.42,.46,3.92,14,1) : undefined
  const cladding = sadang ? standard('#e3e3df',line4 ? .62 : .31) : tileWall
  if (sadang) {
    cladding.onBeforeCompile = shader => {
      shader.vertexShader = 'varying vec3 finishPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        finishPoint = position;
      `)
      shader.fragmentShader = 'varying vec3 finishPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float y = finishPoint.y + ${(ceilingY*.5).toFixed(4)};
        vec2 repeat = vec2((finishPoint.x+finishPoint.z)*${line4 ? '7.3' : '2.1'},y*${line4 ? '6.2' : '2.65'});
        vec2 joint = abs(fract(repeat+.5)-.5);
        float facing = smoothstep(.013,.045,min(joint.x,joint.y));
        diffuseColor.rgb *= (.61 + .39*facing) * mix(.25,1.0,smoothstep(.095,.116,y));
      `)
    }
    // These cladding variants share one render path and use different tile pitches.
    cladding.customProgramCacheKey = () => line4 ? 'sadang-small-tiles' : 'sadang-large-panels'
    const seams = standard('#626762')
    for (const z of line4 ? [0,-2.9,2.9,-5.18,5.18] : [-9,-6.35,-4.64,4.64,6.35,9]) {
      runs(seams,z,ceilingY-.032,.047,.039)
      for (let x=-ends+1.2;x<ends-1;x+=2.4) {
        box.box(seams,x,ceilingY-.025,z,.022,.03,1.82)
        if (Math.round((x+ends-1.2)/2.4)%3!==0) {
          box.box(trim,x,ceilingY-.093,z,1.78,.109,.205)
          box.box(light,x,ceilingY-.149,z,1.68,.02,.145)
        }
      }
    }
  }
  const pillars = pillar ? new InstancedMesh(pillar,cladding,columns.length) : undefined
  if (pillars) {
    const matrix = new Matrix4()
    columns.forEach(({x,z},index) => pillars.setMatrixAt(index,matrix.makeTranslation(x,ceilingY*.5,z)))
    pillars.computeBoundingSphere()
    room.add(pillars)
  }

  const train = new Group()
  const trainBoxes = new MetroFixtures()
  const trainZ = island ? width+1.86 : -(4.1-1.88)
  const carCount = 10
  const naksPlatform=naks ? buildNaksPlatform(room,box,{light,tileWall,base,glass:glazing,edgeStrip:guide,rail}) : undefined
  const trainSound: TrainSound | undefined = naksPlatform?.trainSound ?? (transfer ? undefined : {
    x:0, z:trainZ, speed:0, departing:false, phase:'stopped',
  })
  let trainClock = 0
  if (!transfer) {
    for (const side of [-1,1]) {
      const screen = side*(island ? width : 4.1)
      const center = screen+side*(island ? 1.86 : -1.88)
      runs(track,center,-1.14,.19,3.5)
      for (const gauge of [-.7175,.7175]) runs(rail,center+gauge,-.96,.13,.09)
      for (let x = -ends+.5; x < ends; x += .65) box.box(sleeper,x,-1.033,center+bend(x),.225,.105,2.33)
      if(naks) continue
      runs(guide,screen+side*(island ? -.48 : .48),.009,.017,.32)
      runs(liner,screen,.13,.26,.19)
      runs(trim,screen,2.9,.2,.19)
      runs(fascia,screen,2.76,.082,.2)
      if (sadang) {
        runs(screenHeader,screen,2.99,.30,.23)
        runs(liner,screen,2.65,.19,.21)
      }
      const towardPlatform = side*(island ? -1 : 1)
      const panel = screenSign(station,number,accent,neighbors,towardPlatform < 0)
      screenSigns.push(panel)
      for (let x = -ends+12; x < ends-3; x += 24) {
        const board = new Mesh(screenSignPlane,panel)
        board.position.set(x,2.81,screen+bend(x)+towardPlatform*.13)
        board.rotation.y = towardPlatform > 0 ? 0 : Math.PI
        room.add(board)
      }
      for (let x = -ends+2.5; x < ends-1.5; x += 5) {
        const z = screen+bend(x)
        box.box(trim,x-2.44,1.5,z,.075,2.72,.18)
        box.box(trim,x-.84,1.5,z,.07,2.72,.18)
        box.box(trim,x+.84,1.5,z,.07,2.72,.18)
        box.box(trim,x,1.5,z,.052,2.68,.135)
        box.box(glazing,x,1.52,z,4.86,2.44,.048)
        box.box(liner,x,1.08,z,1.56,.088,.108)
        if (sadang) {
          const markingZ = z+towardPlatform*.10
          box.box(guide,x,2.43,markingZ,1.46,.028,.027)
          box.box(liner,x,2.545,markingZ,1.30,.115,.024)
          box.box(fascia,x,2.547,markingZ+towardPlatform*.016,.28,.041,.022)
        }
      }
    }
    if(!naks) {
      const carriage = standard('#c9cfcb',.38,.38)
      const windows = standard('#4d615e',.31,.37)
      const joins = standard('#272f31',.92)
      for (let car = 0; car < carCount; car++) {
        const x = (car-(carCount-1)*.5)*20
        const z = trainZ+bend(x)
        trainBoxes.box(carriage,x,1.06,z,19.62,2.82,2.89)
        trainBoxes.box(trim,x,2.54,z,19.6,.2,2.68)
        trainBoxes.box(joins,x-9.91,.93,z,.41,2.58,2.15)
        for (const face of [-1,1]) {
          trainBoxes.box(fascia,x,.53,z+face*1.448,19.6,.25,.03)
          for (let door = -7.5; door <= 7.5; door += 5) {
            trainBoxes.box(trim,x+door,1.1,z+face*1.457,1.7,2.14,.035)
            trainBoxes.box(windows,x+door,1.63,z+face*1.48,1.26,.78,.034)
            trainBoxes.box(joins,x+door,.98,z+face*1.489,.032,2.05,.032)
            trainBoxes.box(windows,x+door+2.45,1.63,z+face*1.46,2.6,.82,.03)
          }
        }
      }
      trainBoxes.attach(train)
      room.add(train)
    }
  }
  const heading = transfer ? '4호선 환승' : `${number}  ${station}`
  for (const x of naks ? [] : [-ends*.72,0,ends*.72]) {
    const sign = metroSign(heading,transfer ? 'Line 4 Concourse' : captions[station],accent,4.9,.76)
    signs.push(sign)
    for (const z of columnRows) {
      for (const face of [-1,1]) {
        const board = new Mesh(sign.geometry,sign.material)
        board.position.set(x,2.82,z+bend(x)+face*.11)
        board.rotation.y = face > 0 ? 0 : Math.PI
        room.add(board)
      }
    }
  }
  if (sadang) {
    const monitors = (line4 ? ['진접 · 불암산 방면','남태령 · 오이도 방면'] :
      ['방배 · 신도림 방면','낙성대 · 강남 방면']).map(text =>
      metroSign(text,'열차 도착안내   ·   Train information',accent,3.15,.59))
    signs.push(...monitors)
    for (const x of [-65,-17,21,67]) {
      for (const [index,z] of (line4 ? [-3.4,3.4] : [-7.10,7.10]).entries()) {
        box.box(liner,x,2.74,z,.16,.66,3.28)
        box.box(liner,x,3.13,z-.8,.07,.20,.07)
        box.box(liner,x,3.13,z+.8,.07,.20,.07)
        for (const face of [-1,1]) {
          const panel = new Mesh(monitors[index].geometry,monitors[index].material)
          panel.position.set(x+face*.087,2.74,z)
          panel.rotation.y = face*Math.PI/2
          room.add(panel)
        }
      }
    }
  }
  const seats = standard('#a8afaa',.44,.31)
  for (const z of columnRows) {
    for (const x of [-ends*.58,ends*.61]) {
      const offset = z+bend(x)
      box.box(seats,x,.49,offset,2.9,.10,.51)
      box.box(trim,x-.82,.24,offset,.09,.51,.09)
      box.box(trim,x+.82,.24,offset,.09,.51,.09)
    }
  }
  const disposeStairs = buildStairs(room,box,routes)
  const lifts = naks ? naksLiftRoutes(floor) : []
  if (lifts.length) {
    const steel = standard('#a0a9a9',.34,.38)
    const wall = standard(naks ? '#c0c1b9' : '#b3cbca')
    const dark = standard('#293235')
    const indicator = flat(naks ? '#edefe7' : '#65deb2')
    for (const lift of lifts) signs.push(liftLanding(room,box,lift,steel,wall,dark,indicator))
  }
  box.attach(room)
  const travel = ends+carCount*10+28
  function animateTrain(group: Group,clock: number,phase: TrainPhase) {
    const approaching = phase === 'arriving'
    const fraction = approaching ? 1-limit((clock-platformTrain.arrival)/19,0,1) : limit((clock-platformTrain.departure)/19,0,1)
    group.visible = phase !== 'away'
    group.position.x = (approaching ? -1 : 1)*travel*fraction**2
    return group.visible ? 2*travel/19*fraction : 0
  }
  return {
    scene, station, floor, routes, lifts, outlines:floorLoops, trainSound,
    doorOpenings:naksPlatform?.doorOpenings,
    groundHeight: () => 0,
    advanceTrain(dt: number, listenerX: number,listenerZ: number) {
      if(naksPlatform) {
        naksPlatform.advance(dt,listenerX,listenerZ)
        return
      }
      if (!trainSound) return
      trainClock = (trainClock+dt)%67
      const outgoingPhase = trainPhaseAt(trainClock,platformTrain)
      const outgoing = animateTrain(train,trainClock,outgoingPhase)
      trainSound.x = limit(listenerX,train.position.x-carCount*10,train.position.x+carCount*10)
      trainSound.z = trainZ+bend(limit(trainSound.x,-ends,ends))
      trainSound.speed = outgoing
      trainSound.phase = outgoingPhase
      trainSound.departing = trainSound.phase === 'announcing'
    },
    walkable: (x: number,z: number) =>
      floorLoops.some(loop => polygonContains([loop],x,z)) && !inStairwell(routes,x,z) &&
      !lifts.some(lift=>insideLift(lift.from,x,z)) &&
      !columns.some(column => Math.abs(column.x-x)<.52 && Math.abs(column.z-z)<.54),
    dispose() {
      disposeStairs()
      naksPlatform?.dispose()
      box.dispose()
      trainBoxes.dispose()
      pillars?.dispose()
      pillar?.dispose()
      for (const slab of slabGeometries) slab.dispose()
      for (const sign of signs) sign.dispose()
      screenSignPlane.dispose()
      for (const panel of screenSigns) {
        panel.map?.dispose()
        panel.dispose()
      }
      for (const material of materialPool) material.dispose()
      texture.dispose()
    },
  }
}
