import {
  BoxGeometry, Color, Fog, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Scene, type Material,
} from 'three'
import { limit, polygonContains } from './geo'
import { MetroFixtures, metroSign } from './metro-fixtures'
import { sadangPassages, stairsOn, type SadangPassage } from './metro-layout'

const stairRise = .157
const treadDepth = .304
const firstTreads = 15
const secondTreads = 14
const stairStartX = 2.3
const firstEndX = stairStartX+firstTreads*treadDepth
const secondStartZ = -3.9
const secondEndZ = secondStartZ-secondTreads*treadDepth

export function createSadangPassage(floor: SadangPassage) {
  const station = '사당' as const
  const {turnX,endZ,halfWidth,direction} = sadangPassages[floor]
  const inner = floor === 'sadang-inner'
  const firstDrop = firstTreads*stairRise
  const drop = firstDrop+secondTreads*stairRise
  const x0 = -1.35, x1 = turnX+halfWidth, z0 = endZ-1.25
  const outline = [x0,-halfWidth,turnX-halfWidth,-halfWidth,turnX-halfWidth,z0,
    x1,z0,x1,halfWidth,x0,halfWidth]
  const routes = stairsOn(station,floor)
  const scene = new Scene()
  scene.background = new Color('#4d5250')
  scene.fog = new Fog('#6d716d',22,66)
  const room = new Group()
  scene.add(room,new HemisphereLight('#fffbef','#a8b4b7',2.1))
  const fixtures = new MetroFixtures()
  const pool: Material[] = []
  function surface(color: string,roughness = .64,metalness = 0) {
    const material = new MeshStandardMaterial({color,roughness,metalness})
    pool.push(material)
    return material
  }
  const stone = surface('#96948a',.58)
  const ceramic = surface('#d0d2cc',.44)
  const base = surface('#535b5a')
  const ceiling = surface('#b9beb9')
  const steel = surface('#9ca7a7',.31,.61)
  const nosing = surface('#454b49',.75)
  const blue = surface('#829eac',.46)
  const guide = surface('#d5b54f',.74)
  const light = new MeshBasicMaterial({color:'#f6fbff'})
  pool.push(light)
  ceramic.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 tileWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      tileWorld = (modelMatrix * instanceMatrix * vec4(position,1.0)).xyz;
    `)
    shader.fragmentShader = 'varying vec3 tileWorld;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 q = vec2((tileWorld.x + tileWorld.z)/.30,tileWorld.y/.155);
      vec2 seams = abs(fract(q+.5)-.5);
      float grout = smoothstep(.015,.073,min(seams.x,seams.y));
      diffuseColor.rgb *= .70 + grout*.30;
    `)
  }
  stone.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 stoneWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      stoneWorld = (modelMatrix * instanceMatrix * vec4(position,1.0)).xyz;
    `)
    shader.fragmentShader = 'varying vec3 stoneWorld;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 coord = stoneWorld.xz/.6;
      vec2 seams = abs(fract(coord+.5)-.5);
      float joint = smoothstep(.011,.040,min(seams.x,seams.y));
      float grain = fract(sin(dot(floor(stoneWorld.xz*114.0),vec2(9.231,37.07)))*1829.11);
      diffuseColor.rgb *= (.80 + .17*joint) * (.91 + .15*grain);
    `)
  }
  const groundHeight = (x: number,z: number) => {
    const first = limit((x-stairStartX)/treadDepth,0,firstTreads)
    const second = limit((secondStartZ-z)/treadDepth,0,secondTreads)
    return -stairRise*(first+second)
  }
  const shape = new BoxGeometry()
  function inclinedSurface(material: Material,x: number,y: number,z: number,length: number,width: number,height: number,angle: number,alongX: boolean) {
    const panel = new Mesh(shape,material)
    panel.position.set(x,y,z)
    panel.scale.set(alongX ? length : width,height,alongX ? width : length)
    if (alongX) panel.rotation.z = angle
    else panel.rotation.x = angle
    room.add(panel)
  }
  const width = halfWidth*2
  function section(start: number,end: number,center: number,top: number,alongX: boolean,openSide = 0,flatCeiling = true) {
    const span = end-start
    const mid = (start+end)*.5
    const box = (material: Material,y: number,offset: number,tall: number,wide: number) => {
      if (alongX) fixtures.box(material,mid,y,center+offset,span,tall,wide)
      else fixtures.box(material,center+offset,y,mid,wide,tall,span)
    }
    box(stone,top-.082,0,.164,width)
    if (flatCeiling) box(ceiling,top+3.02,0,.16,width+.12)
    for (const side of [-1,1]) {
      if (side === openSide) continue
      box(base,top+.085,side*(halfWidth-.029),.17,.064)
      box(ceramic,top+1.61,side*(halfWidth+.068),2.88,.18)
    }
  }
  section(x0,stairStartX,0,0,true)
  for (let i=0;i<firstTreads;i++) {
    const start = stairStartX+i*treadDepth
    const top = -(i+1)*stairRise
    section(start,start+treadDepth,0,top,true,0,false)
    fixtures.box(nosing,start+.027,top+.004,0,.053,.012,width-.05)
  }
  const northOpening = turnX-halfWidth
  section(firstEndX,northOpening,0,-firstDrop,true)
  section(northOpening,x1,0,-firstDrop,true,-1)
  section(secondStartZ,-halfWidth,turnX,-firstDrop,false)
  for (let i=0;i<secondTreads;i++) {
    const end = secondStartZ-i*treadDepth
    const top = -firstDrop-(i+1)*stairRise
    section(end-treadDepth,end,turnX,top,false,0,false)
    fixtures.box(nosing,turnX,top+.004,end-.027,width-.05,.012,.053)
  }
  section(z0,secondEndZ,turnX,-drop,false)
  const center = (x1+northOpening)*.5
  fixtures.box(ceramic,x0,1.52,0,.18,3.02,width)
  fixtures.box(ceramic,x1,-firstDrop+1.52,0,.18,3.02,width)
  fixtures.box(ceramic,turnX,-drop+1.52,z0,width,3.02,.18)
  fixtures.box(ceiling,center,-firstDrop+3.01,-halfWidth,width,.18,.3)

  const angle = Math.atan2(stairRise,treadDepth)
  const length1 = Math.hypot(firstEndX-stairStartX,firstDrop)
  const length2 = Math.hypot(secondStartZ-secondEndZ,drop-firstDrop)
  const midX = (stairStartX+firstEndX)*.5, midZ = (secondStartZ+secondEndZ)*.5
  inclinedSurface(ceiling,midX,3.02-firstDrop*.5,0,length1+.054,width+.12,.16,-angle,true)
  inclinedSurface(ceiling,turnX,3.02-(firstDrop+drop)*.5,midZ,length2+.054,width+.12,.16,-angle,false)
  for (const side of [-1,1]) {
    const edge = side*(halfWidth-.18)
    inclinedSurface(steel,midX,.94-firstDrop*.5,edge,length1,.055,.059,-angle,true)
    inclinedSurface(steel,turnX+edge,.94-(firstDrop+drop)*.5,midZ,length2,.055,.059,-angle,false)
    for (let x=7.8;x<northOpening-1;x+=2.6) {
      fixtures.box(blue,x,-firstDrop+1.56,side*(halfWidth-.027),1.07,.155,.032)
      fixtures.box(blue,x+.36,-firstDrop+1.715,side*(halfWidth-.027),.29,.155,.032)
    }
  }
  for (const x of [stairStartX-.25,firstEndX+.16]) {
    fixtures.box(guide,x,groundHeight(x,0)+.011,0,.28,.022,width-.25)
  }
  for (const z of [secondStartZ+.18,secondEndZ-.18]) {
    fixtures.box(guide,turnX,groundHeight(turnX,z)+.011,z,width-.25,.022,.28)
  }
  for (let x=.85;x<x1-.3;x+=2.4) {
    const slope = x > stairStartX && x < firstEndX ? -angle : 0
    inclinedSurface(light,x,groundHeight(x,0)+2.91,0,1.4,.195,.035,slope,true)
  }
  for (let z=-3.1;z>z0+.3;z-=2.0) {
    const slope = z < secondStartZ && z > secondEndZ ? -angle : 0
    inclinedSurface(light,turnX,groundHeight(turnX,z)+2.91,z,1.36,.195,.035,slope,false)
  }
  const partition = !inner ? [8.1,10.45] : undefined
  if (partition) {
    const length = partition[1]-partition[0]
    const center = (partition[0]+partition[1])*.5
    for (const x of partition) fixtures.box(steel,x,-firstDrop+.52,0,.069,1.04,.069)
    fixtures.box(steel,center,-firstDrop+1.01,0,length,.06,.065)
    for (let x=partition[0]+.13;x<partition[1];x+=.16) fixtures.box(steel,x,-firstDrop+.52,0,.023,.84,.023)
  }
  const signs: ReturnType<typeof metroSign>[] = []
  function sign(x: number,y: number,z: number,angle: number,text: string,english: string,accent: string) {
    const label = metroSign(text,english,accent,3.2,.58)
    const panel = new Mesh(label.geometry,label.material)
    panel.position.set(x,y,z)
    panel.rotation.y = angle
    room.add(panel)
    signs.push(label)
  }
  sign(1.18,2.44,0,-Math.PI/2,'4호선 환승','Line 4  ·  B3','#1ba5d0')
  sign(firstEndX+1.36,-firstDrop+2.43,0,Math.PI/2,'2호선 '+direction+' 방면','Line 2  ·  B2','#27a664')
  sign(turnX,-drop+2.42,endZ+.38,0,'4호선 사당','Line 4  ·  Sadang','#1ba5d0')
  fixtures.attach(room)
  return {
    scene,station,floor,routes,outlines:[outline],groundHeight,
    walkable(x: number,z: number) {
      return polygonContains([outline],x,z) && (!partition || Math.abs(z)>.19 || x<partition[0]-.12 || x>partition[1]+.12)
    },
    dispose() {
      fixtures.dispose()
      for (const material of pool) material.dispose()
      for (const label of signs) label.dispose()
      shape.dispose()
    },
  }
}
