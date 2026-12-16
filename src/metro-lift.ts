import { liftPhaseAt, liftTiming } from './transit-phases'
import {
  BoxGeometry, CanvasTexture, Color, Fog, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, PointLight, Scene, SRGBColorSpace, type Material,
} from 'three'
import { limit } from './geo'
import { MetroFixtures, metroSign } from './metro-fixtures'
import { liftFloors, type LiftRoute } from './metro-lift-layout'

const doorWidth = 1.34
const doorHeight = 2.12

export function createMetroLift(route: LiftRoute,fromY: number,toY: number) {
  const scene = new Scene()
  scene.background = new Color('#363d40')
  scene.fog = new Fog('#363d40',9,37)
  scene.add(new HemisphereLight('#f8fcff','#878985',1.98))
  const shaft = new Group(), cab = new Group()
  scene.add(shaft,cab)
  const structure = new MetroFixtures(), interior = new MetroFixtures()
  const materials: Material[] = []
  const standard = (color: string,roughness = .65,metalness = 0) => {
    const material = new MeshStandardMaterial({color,roughness,metalness})
    materials.push(material)
    return material
  }
  const lit = (color: string) => {
    const material = new MeshBasicMaterial({color})
    materials.push(material)
    return material
  }
  const brushed = standard('#a5aeab',.34,.43)
  brushed.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 liftPanel;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nliftPanel = position;')
    shader.fragmentShader = 'varying vec3 liftPanel;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float brushedGrain = fract(sin(dot(floor(liftPanel.xy*vec2(685.0,23.0)),vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb *= .86+.13*brushedGrain+.07*sin(liftPanel.y*8.4);
    `)
  }
  const frame = standard('#454f50',.43,.31)
  const concrete = standard('#969e99',.77)
  const tread = standard('#535d5f',.71)
  const ceramic = standard('#c0c7c1',.62)
  const rubber = standard('#252a2b',.93)
  const white = lit('#e6f4f7')
  const green = lit('#8aebc2')
  const rise = toY-fromY
  const minY = Math.min(fromY,toY)
  const maxY = Math.max(fromY,toY)
  const height = maxY-minY+5
  for (const x of [-1.46,1.46]) {
    structure.box(concrete,x,minY+height*.5-1.2,0,.23,height,2.97)
    structure.box(brushed,x*.88,minY+height*.5-1.2,-.24,.11,height,.085)
  }
  structure.box(concrete,0,minY+height*.5-1.2,-1.5,3,height,.23)
  const front = 1.43
  structure.box(concrete,0,(minY+2.29+maxY)*.5,front,2.95,maxY-minY-2.29,.21)
  for (let y=minY+2.6;y<maxY-.12;y+=2.08) structure.box(frame,0,y,front-.13,2.75,.11,.17)
  for (const y of [fromY,toY]) {
    const x=0
    structure.box(ceramic,x,y-.13,2.72,3.8,.26,3.56)
    structure.box(concrete,x,y+1.44,4.47,3.8,3.02,.16)
    structure.box(concrete,x,y+2.9,2.57,3.8,.15,3.6)
    structure.box(white,x,y+2.81,2.5,1.97,.04,.11)
    for (const side of [-1,1]) structure.box(ceramic,x+side*1.69,y+1.28,2.55,.16,2.56,3.58)
  }
  structure.attach(shaft)

  interior.box(tread,0,-.078,0,2.31,.156,2.15)
  interior.box(brushed,0,.008,1.035,1.59,.015,.145)
  interior.box(frame,0,2.41,0,2.31,.144,2.16)
  interior.box(white,0,2.315,-.04,1.62,.023,1.46)
  interior.box(brushed,0,1.20,-1.04,2.30,2.40,.095)
  for (const side of [-1,1]) {
    const x = side*1.124
    interior.box(brushed,x,.49,0,.104,.98,2.18)
    interior.box(brushed,x,2.23,0,.104,.34,2.18)
    interior.box(brushed,x,1.523,0,.048,1.14,2.08)
    interior.box(frame,x,1.53,0,.112,1.17,.054)
    interior.box(brushed,x*.923,.92,-.06,.064,.056,1.67)
    interior.box(brushed,side*.90,1.22,1.036,.46,2.44,.109)
    interior.box(rubber,side*.69,1.055,1.002,.061,2.1,.093)
  }
  interior.box(brushed,0,2.27,1.036,1.38,.29,.109)
  interior.box(brushed,0,.92,-.956,1.87,.056,.075)
  interior.box(frame,-.85,1.22,.959,.217,.56,.049)
  for (const y of [.99,1.12,1.31,1.44]) interior.box(y===1.31 ? green : brushed,-.85,y,.928,.09,.064,.03)
  for (const x of [-.99,.99]) {
    interior.box(frame,x,.12,.957,.21,.095,.025)
    interior.box(brushed,x,1.935,.965,.12,.18,.063)
  }
  for (const x of [-.34,-.28,-.22,.22,.28,.34]) {
    interior.box(rubber,x,2.21,-.987,.016,.085,.008)
  }
  interior.attach(cab)

  const door = new BoxGeometry(doorWidth*.5-.007,doorHeight,.061)
  const doors = [-1,1].map(side => {
    const leaf = new Group()
    leaf.add(new Mesh(door,brushed))
    cab.add(leaf)
    return {side,leaf}
  })

  const display = document.createElement('canvas')
  display.width = 256
  display.height = 64
  const ctx = display.getContext('2d')!
  const texture = new CanvasTexture(display)
  texture.colorSpace = SRGBColorSpace
  const screen = new Mesh(new PlaneGeometry(.55,.1375),new MeshBasicMaterial({map:texture}))
  screen.rotation.y = Math.PI
  screen.position.set(0,2.26,.974)
  cab.add(screen)
  const plate = metroSign(route.lift.id,route.lift.capacity ?? '비상통화 · Emergency call',
    '#289956',.32,.10)
  const alarm = new MetroFixtures()
  alarm.box(brushed,-.86,1.84,.947,.175,.126,.024)
  alarm.box(lit('#e0a741'),-.86,1.839,.932,.042,.038,.011)
  for (const z of [-.22,.14,.50]) alarm.box(rubber,1.066,1.18,z,.014,.012,.13)
  alarm.attach(cab)
  const notice = new Mesh(plate.geometry,plate.material)
  notice.rotation.y = Math.PI
  notice.position.set(-.90,1.68,.967)
  cab.add(notice)
  const light = new PointLight('#e3f3fc',6.7,5.5,2)
  light.position.set(0,2.18,.21)
  cab.add(light)
  const boardSeconds = liftTiming.departure
  const moveSeconds = Math.max(4.2,Math.abs(rise)/1.82+.95)
  const arriveAt = boardSeconds+moveSeconds
  const duration = arriveAt+liftTiming.arrivalDuration
  let lastDisplay = ''
  const ease = (t:number) => t*t*(3-2*t)
  const mix = (a:number,b:number,t:number) => a+(b-a)*t
  function update(elapsed: number) {
    const phase = liftPhaseAt(elapsed,arriveAt)
    const t = limit((elapsed-boardSeconds)/moveSeconds,0,1)
    const ramp = Math.min(.22,1.10/moveSeconds)
    const progress = t<ramp ? t*t/(2*ramp*(1-ramp)) : t>1-ramp
      ? 1-(1-t)*(1-t)/(2*ramp*(1-ramp)) : (t-ramp*.5)/(1-ramp)
    const opening = elapsed<boardSeconds
      ? 1-ease(limit((elapsed-liftTiming.boarding)/.96,0,1)) : ease(limit((elapsed-arriveAt)/liftTiming.doorsOpen,0,1))
    for (const {side,leaf} of doors) leaf.position.set(side*(doorWidth*.25+opening*.66),doorHeight*.5,1.018)
    cab.position.set(0,mix(fromY,toY,progress),0)
    const entry = ease(limit(elapsed/liftTiming.boarding,0,1))
    const exit = ease(limit((elapsed-arriveAt-liftTiming.exitBegins)/liftTiming.exitDuration,0,1))
    const floor = liftFloors[progress<.57 ? route.from.floor : route.to.floor]
    const reading = (t>0 && t<1 ? (rise>0 ? '↑ ' : '↓ ') : '')+floor
    if (reading!==lastDisplay) {
      lastDisplay = reading
      ctx.fillStyle = '#142320'
      ctx.fillRect(0,0,256,64)
      ctx.fillStyle = '#f2f1ec'
      ctx.font = 'bold 48px monospace'
      ctx.textAlign = 'center'
      ctx.fillText(reading,128,49)
      texture.needsUpdate = true
    }
    return {
      x:cab.position.x,y:cab.position.y,z:mix(1.47,-.52,entry)+2.08*exit,
      motor:Math.min(t/ramp,(1-t)/ramp,1),
      phase,
      doors: phase === 'closing' && elapsed>liftTiming.boarding ||
        (phase === 'opening' || phase === 'exiting') && elapsed<arriveAt+liftTiming.doorsOpen,
    }
  }
  return {scene,duration,arriveAt,update,dispose() {
    structure.dispose()
    interior.dispose()
    alarm.dispose()
    door.dispose()
    screen.geometry.dispose()
    screen.material.dispose()
    texture.dispose()
    plate.dispose()
    for (const material of materials) material.dispose()
  }}
}
