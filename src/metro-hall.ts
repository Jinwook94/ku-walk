import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, RepeatWrapping, Scene, SRGBColorSpace,
} from 'three'
import { polygonContains } from './geo'
import { liftLanding } from './metro-lift-landing'
import { insideLift } from './metro-lift-layout'
import { naksLiftRoutes } from './naks-lift-layout'
import { buildStairs, inStairwell, MetroFixtures, metroSign, metroSlab, type MetroBox } from './metro-fixtures'
import { stairsOn, streetEntries, type StationName } from './metro-layout'
import { buildNaksAccess } from './naks-access-mesh'
import { buildNaksConcourse } from './naks-concourse'
import { findNaksAccess, naksAccessHeight, naksBeltEnd, naksBeltMotion, naksHallEntry, naksHallOutline, naksHallWallSpans, type NaksAccess } from './naks-access-layout'

type XZ = [number,number]
type HallPlan = {
  outline: number[]
  entry: XZ
  columnRows: XZ[]
  spacing: number
  signage: string
}

// Public B1 survey drawings, 2022-07, pages 7–14. Simplified outlines in meters.
const plans = {
  '낙성대': {
    outline:[-62,-4,-46,-4,-46,-12,-39,-12,-39,-4,37,-4,37,-11,44,-11,44,-4,62,-4,62,4,45,4,45,12,38,12,38,4,-38,4,-38,11,-44,11,-44,4,-62,4],
    entry:[41,-8], columnRows:[[-56,0]], spacing:5, signage:'2호선   서울대입구 · 사당',
  },
  '서울대입구': {
    outline:[-51,-5,-12,-5,-26,-18,-21,-22,-5,-9,6,-9,22,-23,27,-18,13,-5,49,-5,49,6,13,6,8,14,-8,14,-13,6,-51,6],
    entry:[0,10], columnRows:[[-41,-1],[-41,2]], spacing:8, signage:'2호선   봉천 · 낙성대',
  },
  '사당': {
    outline:[-55,-5,-35,-5,-35,-9,5,-9,5,-28,15,-28,15,-9,40,-9,40,-5,55,-5,
      55,5,40,5,40,9,15,9,15,28,5,28,5,9,-35,9,-35,5,-55,5],
    entry:[10,13], columnRows:[[-49,-2.4],[-49,2.4]], spacing:7, signage:'2호선   낙성대 · 방배     4호선 환승',
  },
} satisfies Record<string,HallPlan>

export function createMetroHall(station: StationName,number: number,access:readonly NaksAccess[] = []) {
  const plan: HallPlan = plans[station]
  const surveyed=station==='낙성대'
  const outline=surveyed ? naksHallOutline : plan.outline
  const routes = stairsOn(station,'hall')
  const scene = new Scene()
  scene.background = new Color('#343c40')
  const room = new Group()
  scene.add(room,new HemisphereLight('#eef3f8','#b6b3a8',1.34))
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = 256
  const ctx = sheet.getContext('2d')!
  ctx.fillStyle = '#b5b4ad'
  ctx.fillRect(0,0,256,256)
  for (let iy = 0; iy < 4; iy++) {
    for (let ix = 0; ix < 4; ix++) {
      ctx.fillStyle = ['#dedbd2','#d2d0c9','#d0cfc5','#d7d3cb'][(ix*7+iy*3)%4]
      ctx.fillRect(ix*64+1,iy*64+1,62,62)
      ctx.fillStyle = 'rgba(255,255,246,.27)'
      ctx.fillRect(ix*64+1,iy*64+1,62,1)
    }
  }
  const floorMap = new CanvasTexture(sheet)
  floorMap.colorSpace = SRGBColorSpace
  floorMap.wrapS = floorMap.wrapT = RepeatWrapping
  floorMap.repeat.set(.37,.37)
  const floorMat = new MeshStandardMaterial({map:floorMap,roughness:.46})
  floorMat.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>',`
      // Analytic light pools aligned to the ceiling fixture grid.
      vec2 repeating = vec2(fract((vMapUv.x/.37+46.0)/4.0+.5)-.5,
                            abs(abs(vMapUv.y/.37)-2.8));
      float stripLight = exp(-repeating.x*repeating.x*15.0-repeating.y*repeating.y*.12);
      gl_FragColor.rgb *= .84+stripLight*.31;
      #include <dithering_fragment>
    `)
  }
  const paint = new MeshStandardMaterial({color:'#e4e2d3',roughness:.63})
  paint.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 wallWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      wallWorld = (modelMatrix*instanceMatrix*vec4(position,1.0)).xyz;
    `)
    shader.fragmentShader = 'varying vec3 wallWorld;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float horizontal = min(fract(wallWorld.y*1.93),1.0-fract(wallWorld.y*1.93));
      float acrossWall = wallWorld.x+wallWorld.z;
      float vertical = min(fract(acrossWall*1.28),1.0-fract(acrossWall*1.28));
      float grout = smoothstep(.014,.04+fwidth(acrossWall)*.35,min(horizontal,vertical));
      diffuseColor.rgb *= (.72+.28*grout)*(.79+.21*smoothstep(.0,1.7,wallWorld.y));
    `)
  }
  const stone = new MeshStandardMaterial({color:'#b4afa2',roughness:.77})
  const dark = new MeshStandardMaterial({color:'#434b4c',roughness:.33,metalness:.12})
  const ceiling = new MeshStandardMaterial({color:'#b8b9b6',roughness:.91,map:floorMap})
  const casing = new MeshStandardMaterial({color:'#b9c0c4',roughness:.4})
  const strip = new MeshBasicMaterial({color:'#f0faff'})
  const tile = new MeshStandardMaterial({color:'#cba749',roughness:.84})
  const signBack = new MeshBasicMaterial({color:'#273132'})
  const accent = new MeshStandardMaterial({color:station === '사당' ? '#537f83' : '#6d8773',roughness:.69})
  const slab = metroSlab(outline,routes)
  const floor = new Mesh(slab,floorMat)
  room.add(floor)
  ceiling.side = DoubleSide
  const roof = new Mesh(metroSlab(outline),ceiling)
  roof.position.y = 3.45
  room.add(roof)

  const fixtures = new MetroFixtures()
  const place = (material: MeshStandardMaterial | MeshBasicMaterial, box: MetroBox) => fixtures.box(material,...box)
  const polys = [outline]
  for (let i = 0; i < outline.length; i += 2) {
    const j = (i+2)%outline.length
    const spans=naksHallWallSpans(outline[i],outline[i+1],outline[j],outline[j+1],access)
    for(const [ax,az,bx,bz] of spans) {
      const x = (ax+bx)/2, z = (az+bz)/2, width = Math.hypot(bx-ax,bz-az)+.13
      const angle = Math.atan2(az-bz,bx-ax)
      place(paint,[x,1.78,z,width,3.35,.25,angle])
      place(stone,[x,.19,z,width,.38,.29,angle])
      place(accent,[x,2.93,z,width,.105,.263,angle])
    }
  }
  if(access.length) for (const x of [-52.8,52.8]) {
    place(tile,[x,.012,0,.26,.023,38])
    for(const z of [-16,-12,-8,-4,4,8,12,16]) {
      place(casing,[x,3.34,z,.34,.13,2.4])
      place(strip,[x,3.27,z,.14,.024,2.25])
    }
  }
  const columns: XZ[] = []
  const columnRows=surveyed ? [[-61.2,0]] : plan.columnRows
  for (const [start,z] of columnRows) {
    for (let x = start; x < (surveyed ? 95 : -start); x += plan.spacing) {
      if (!polygonContains(polys,x,z) || inStairwell(routes,x,z)) continue
      columns.push([x,z])
      if (!surveyed) {
        place(stone,[x,1.72,z,.81,3.45,.81])
        place(dark,[x,.063,z,.87,.126,.87])
      }
    }
  }
  const roundColumn=surveyed ? new CylinderGeometry(.45,.45,3.45,12) : undefined
  const columnMeshes=roundColumn ? new InstancedMesh(roundColumn,stone,columns.length) : undefined
  if (columnMeshes) {
    const transform=new Matrix4()
    for(const [i,[x,z]] of columns.entries()) columnMeshes.setMatrixAt(i,transform.makeTranslation(x,1.725,z))
    columnMeshes.computeBoundingSphere()
    room.add(columnMeshes)
  }
  const lightRows=surveyed ? [-2.8,2.8,-6.55,6.55] : [-2.8,2.8]
  for (let x = surveyed ? -58 : -46; x <= (surveyed ? 94 : 46); x += 4) {
    for (const z of lightRows) {
      if (!polygonContains(polys,x,z)) continue
      place(casing,[x,3.36,z,2.9,.12,.46])
      place(strip,[x,3.29,z,2.52,.025,.14])
    }
  }
  const tactileZ = station === '낙성대' ? -1.55 : 0
  place(tile,[surveyed ? 14 : 0,.012,tactileZ,surveyed ? 131 : 78,.023,.27])
  place(signBack,[8,2.82,0,4.6,.64,.18])
  if(!surveyed) for (const z of [-.77,0,.77]) {
    place(dark,[-18,.50,z,1.08,.98,.36])
    place(strip,[-17.5,1.0,z,.08,.03,.22])
  }
  const lifts = surveyed ? naksLiftRoutes('hall') : []
  const liftSigns = lifts.map(lift=>liftLanding(room,fixtures,lift,casing,paint,dark,strip))
  if(surveyed) {
    for(const [x,z,w,d] of [[52.55,21.85,.26,4.1],[48.01,24.72,9.2,.26]]) {
      place(tile,[x,.012,z,w,.023,d])
      place(strip,[x,3.29,z,Math.max(.14,w),.025,Math.max(.14,d)])
    }
    for (const [x,z,angle] of [[52.8,17.95,Math.PI],[48.9,24.64,Math.PI/2]]) {
      const label=metroSign('엘리베이터  ·  6번 출구','Elevator  ·  Exit 6','#289956',2.56,.44)
      const panel=new Mesh(label.geometry,label.material)
      panel.position.set(x,2.74,z)
      panel.rotation.y=angle
      room.add(panel)
      liftSigns.push(label)
    }
  }
  const concourseFixtures=surveyed ? buildNaksConcourse(room,fixtures,paint,stone,tile) : undefined
  const accessMesh=access.length ? buildNaksAccess(scene,access) : undefined
  const disposeStairs = buildStairs(room,fixtures,routes)
  fixtures.attach(room)
  const signPixels = document.createElement('canvas')
  signPixels.width = 768
  signPixels.height = 96
  const letters = signPixels.getContext('2d')!
  letters.fillStyle = '#253235'
  letters.fillRect(0,0,768,96)
  letters.fillStyle = '#67b667'
  letters.fillRect(14,15,10,66)
  letters.fillStyle = '#fff'
  letters.font = 'bold 43px system-ui, sans-serif'
  letters.fillText(plan.signage,46,64,698)
  const signMap = new CanvasTexture(signPixels)
  signMap.colorSpace = SRGBColorSpace
  const signMaterial = new MeshBasicMaterial({map:signMap,side:DoubleSide})
  const front = new BoxGeometry(4.5,.56,.01)
  for (const z of [-.097,.097]) {
    const sign = new Mesh(front,signMaterial)
    sign.position.set(8,2.82,z)
    sign.rotation.y = z < 0 ? Math.PI : 0
    room.add(sign)
  }
  const [x,z,angle] = access.length && number>0 ? naksHallEntry(access,number)
    : streetEntries[station][number-1] ?? [...plan.entry,0]
  const outlines=[...polys,...access.map(link=>[
    link.x,link.z-link.width*.5,link.join,link.z-link.width*.5,
    link.join,link.z+link.width*.5,link.x,link.z+link.width*.5,
  ])]
  const conveyor=(x:number,z:number)=>{
    const approach=findNaksAccess(access,x,z)
    return approach ? naksBeltMotion(approach.link,approach.run,z) : 0
  }
  return {
    scene, station, routes, lifts, outlines, floor:'hall' as const, accessMesh, concourse:room,
    entry: {x,z,angle},
    conveyor,
    canUseStairs:concourseFixtures?.canUseStairs, passedGate:concourseFixtures?.passedGate,
    walkwayLevel:(x:number,z:number)=>conveyor(x,z) ? .68 : 0,
    advanceEscalator:(dt:number)=>accessMesh?.advanceEscalator(dt),
    groundHeight:(x:number,z:number)=>{
      const approach=findNaksAccess(access,x,z)
      return approach ? naksAccessHeight(approach.link,approach.run) : 0
    },
    walkable: (x: number,z: number) => {
      const approach=findNaksAccess(access,x,z)
      if(approach) {
        const {link,run}=approach
        const powered=link.stairs.powered
        const side=Math.abs(z-link.z)
        return !powered || run<.09 || run>naksBeltEnd(link)+.41 ||
          (side>.137 && side<powered.lane+powered.beltWidth*.5)
      }
      return (
        polygonContains(polys,x,z) && !inStairwell(routes,x,z) && !concourseFixtures?.blocked(x,z) &&
        !lifts.some(lift=>insideLift(lift.from,x,z)) &&
        !columns.some(([cx,cz]) => Math.abs(cx-x)<.58 && Math.abs(cz-z)<.58)
      )
    },
    dispose: () => {
      disposeStairs()
      accessMesh?.dispose()
      concourseFixtures?.dispose()
      for(const sign of liftSigns) sign.dispose()
      columnMeshes?.dispose()
      roundColumn?.dispose()
      fixtures.dispose()
      for (const geometry of [slab,roof.geometry,front]) geometry.dispose()
      for (const material of new Set([floorMat,paint,stone,dark,ceiling,casing,strip,tile,signBack,accent,signMaterial])) material.dispose()
      floorMap.dispose()
      signMap.dispose()
    },
  }
}
