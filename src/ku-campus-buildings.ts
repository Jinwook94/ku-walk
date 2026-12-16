import { pavePlazaGarden } from './ku-plaza-garden'
import { drawFutureEast } from './ku-future-east'
import { drawPoscoFront } from './ku-posco-front'
import { businessEntry } from './ku-business-court-layout'
import { lyceumThird } from './ku-station-court-layout'
import { linkPortal } from './ku-lyceum-lobby'
import { drawFuturePlaza } from './ku-future-plaza'
import { stationPoscoEnd } from './ku-station-court'
import { drawKuFutureFront } from './ku-future-front'
import { drawFutureBikes } from './ku-future-bikes'
import { isFutureBikeCourt, isKuFutureFront, kuFutureEntranceGrade, kuFutureHallName } from './ku-future-front-layout'
import { drawSpreadingPine } from './pruned-pines'
import { businessBridgeDoor, businessY } from './ku-business-route'
import { campusLocal, campusWorld } from './ku-campus-layout'
import { drawCentennialHall } from './ku-centennial'
import { centennialName } from './ku-centennial-layout'
import { Color, ShapeUtils, Vector2 } from 'three'
import { boundsOf, type Building, type Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { poscoWestFacade } from './ku-posco-west-layout'
import { anamSign, centennialSignIndex, poscoWestSignIndex } from './anam-signs'
import { kuBusinessMainHall, kuBusinessMainWall, kuBusinessMainWallRing, kuPoscoWall, kuPoscoWestWall, kuStoneHall } from './ku-business-facades'

const palettes: Record<string, {storeys: number; facade: string; roof: string; type: 'gothic'|'future'|'modern'}> = {
  [kuFutureHallName]: {storeys:4,facade:'#b3aca0',roof:'#66686a',type:'future'},
  [kuBusinessMainHall]: {storeys:5,facade:'#a7a69e',roof:'#555c5f',type:'modern'},
  'LG-POSCO경영관': {storeys:6,facade:'#a7a599',roof:'#565954',type:'gothic'},
}
const color = (hex: string) => new Color(hex)
const trim = color('#bdb6a4')
const pane = color('#344e63')
const metal = color('#414d55')
const up: Normal = [0,1,0]

export function kuCampusBuilding(batch: GeometryBatch, geo: Geography, building: Building) {
  const [height,,,,name,[ring,...holes]] = building
  if(!name && isFutureBikeCourt(ring)) {
    drawFutureBikes(batch,(x,z)=>geo.meshHeight(x,z))
    return true
  }
  // The dedicated LG-POSCO–Hyundai crossing replaces the solid mapped connector.
  if(!name && ring.length===8 && ring[0]===-3.8 && ring[1]===-76.2 && ring[4]===3.4 && ring[5]===-72.4)return true
  const plan = palettes[name]
  if (!plan && name!==centennialName) return false
  const [left,front,right,back] = boundsOf(ring)
  const base = geo.rawHeight((left+right)/2,(front+back)/2)-.18
  if(name===centennialName) {
    drawCentennialHall(batch,geo,ring,holes,base,height,centennialSignIndex(geo.data.storefronts?.length ?? 0))
    return true
  }
  if (!plan) return false
  const businessMain = name === kuBusinessMainHall
  if (businessMain) {
    for(const [index,[u,v,h]] of [[251.85,147.25,6.46],[245.11,145.58,6.77],[245.68,152.22,4.4]].entries()) {
      const [x,z]=campusWorld(u,v)
      drawSpreadingPine(batch,[x,geo.meshHeight(x,z),z],h,index)
    }
  }
  const gothic = plan.type === 'gothic' || plan.type === 'future'
  const stone = color(plan.facade), roof = color(plan.roof)
  // Preserve headroom below the 0.98 m parapet on the top transfer floor.
  const eaves = businessMain ? Math.max(height,businessY.fifth+3.86-base) :
    name===kuStoneHall ? Math.max(height,businessY.fifth+3.34-base) : height
  const windowsTop = eaves-.51
  const story = windowsTop/plan.storeys
  const vectors = (path: number[]) => Array.from({length:path.length/2},(_,i)=>new Vector2(path[2*i],path[2*i+1]))
  const shell = vectors(ring)
  const inner = holes.map(vectors)
  const vertices = shell.concat(...inner)
  for (const [a,b,c] of ShapeUtils.triangulateShape(shell,inner)) {
    const vertex = ({x,y}:Vector2):Vertex => [x,base+eaves,y]
    batch.tri(vertex(vertices[a]),vertex(vertices[b]),vertex(vertices[c]),roof,up,21)
  }
  const wallShell = businessMain ? vectors(kuBusinessMainWallRing(ring)) : shell
  for (const outline of [wallShell,...inner]) {
    const sign = Math.sign(ShapeUtils.area(outline))
    for (const [i,a] of outline.entries()) {
      const b = outline[(i+1)%outline.length]
      const width = a.distanceTo(b)
      if (width<.2) continue
      const dx = (b.x-a.x)/width, dz = (b.y-a.y)/width
      const normal: Normal = [dz*sign,0,-dx*sign]
      const point = (u: number,y: number,d: number):Vertex =>
        [a.x+dx*u+normal[0]*d,base+y,a.y+dz*u+normal[2]*d]
      const panel = (lo: number,hi: number,from: number,to: number,d: number,tint: Color,kind = 6) => {
        if (hi<=lo || to<=from) return
        batch.quad(point(lo,from,d),point(hi,from,d),point(hi,to,d),point(lo,to,d),
          tint,normal,kind,0,hi-lo,to-from)
      }
      const band = (from: number,to: number,d: number,tint: Color) => panel(0,width,from,to,d,tint,21)
      if (name===kuFutureHallName && Math.hypot(a.x+278.9,a.y-241.5)<.2 && Math.hypot(b.x+251.6,b.y-264.5)<.2) {
        const count=geo.data.storefronts?.length ?? 0
        drawFuturePlaza(batch,(x,z)=>geo.meshHeight(x,z),base+eaves,
          anamSign('futureHallLetters',count),anamSign('futureHallPlaque',count))
        continue
      }
      if (name === kuFutureHallName && isKuFutureFront(a.x,a.y,b.x,b.y)) {
        const ground = kuFutureEntranceGrade((x,z)=>geo.meshHeight(x,z))
        const signCount = geo.data.storefronts?.length ?? 0
        drawKuFutureFront(batch,base,eaves,ground,anamSign('futureHallPlaque',signCount),anamSign('futureHallLetters',signCount))
        continue
      }
      if (name===kuFutureHallName && b.x<a.x && Math.abs(campusLocal(a.x,a.y)[0]+76.5)<1.6 &&
          Math.abs(campusLocal(b.x,b.y)[0]+76.5)<1.6) {
        drawFutureEast(new Wall(batch,point(0,0,0),point(width,0,0),normal,eaves),Math.abs(a.x+197.1)<.2)
        continue
      }
      if (businessMain) {
        const [au,av]=campusLocal(a.x,a.y),[bu,bv]=campusLocal(b.x,b.y)
        const bridge=Math.min(av,bv)>138 && Math.min(au,bu)<businessBridgeDoor.center && Math.max(au,bu)>businessBridgeDoor.center
          ? {center:width*(businessBridgeDoor.center-au)/(bu-au),floor:businessY.lower-base}
          : Math.min(au,bu)>258 && Math.min(av,bv)<96 && Math.max(av,bv)>99
            ? {center:width*(97.5-av)/(bv-av),floor:businessY.upper-base,rear:true}
            : undefined
        kuBusinessMainWall(new Wall(batch,point(0,0,0),point(width,0,0),normal,eaves),businessEntry.floor-base,
          anamSign('businessHallLetters',geo.data.storefronts?.length ?? 0),bridge)
        continue
      }
      if (name === kuStoneHall) {
        if(Math.hypot(a.x+6.1,a.y+78.4)<.12 && Math.hypot(b.x+65.3,b.y+17.8)<.12){
          drawPoscoFront(batch)
          continue
        }
        if(poscoWestFacade(a.x,a.y,b.x,b.y)==='tower')continue
        if(Math.hypot(a.x-1.7,a.y+70.9)<.12 && Math.hypot(b.x+3.8,b.y+76.2)<.12){
          const wall=new Wall(batch,point(0,0,0),point(width,0,0),normal,eaves)
          const sill=32.55-base
          wall.surface(0,width,Math.min(0,30-base),sill,stone,0,21,1)
          const upperSill=businessY.fifth-base
          wall.surface(0,width,sill+2.86,upperSill,stone,0,21,1)
          wall.surface(0,width,upperSill+2.95,eaves,stone,0,21,1)
          for(const [l,r] of [[0,1.93],[5.63,width]]){
            wall.surface(l,r,sill,sill+2.86,stone,0,21,1)
            wall.surface(l,r,upperSill,upperSill+2.95,stone,0,21,1)
          }
          for(let level=0;level<4;level++){
            const y=sill+3.3+level*3.02
            if(y+2>upperSill)break
            for(const u of [1.85,5.73])wall.glass(u-.92,u+.92,y,y+2,pane,2,.041,.42)
          }
          continue
        }
        const link=Math.hypot(a.x+6.2,a.y-4.9)<.12 && Math.hypot(b.x+20.2,b.y+8.7)<.12
        const westWing=poscoWestFacade(a.x,a.y,b.x,b.y)
        const groundA = Math.min(base,geo.meshHeight(a.x,a.y)-.3)
        const groundB = Math.min(base,geo.meshHeight(b.x,b.y)-.3)
        if (!westWing && (groundA<base || groundB<base)) {
          const foot=(u:number)=>groundA+(groundB-groundA)*u/width-base
          const panels=link ? [[0,3.12,0],[3.12,6.92,Math.min(0,lyceumThird-base)],[6.92,width,0]] : [[0,width,0]]
          for(const [l,r,top] of panels) {
            batch.quad(point(l,foot(l),0),point(r,foot(r),0),point(r,top,0),point(l,top,0),
              stone,normal,21,0,r-l,top-Math.min(foot(l),foot(r)))
          }
        }
        const wall=new Wall(batch,point(0,0,0),point(width,0,0),normal,eaves)
        if (westWing) kuPoscoWestWall(wall,base,geo.meshHeight(a.x,a.y),geo.meshHeight(b.x,b.y),
          westWing,poscoWestSignIndex(geo.data.storefronts?.length ?? 0))
        else if (Math.hypot(a.x+23.6,a.y-22.7)<.12 && Math.hypot(b.x+6.2,b.y-4.9)<.12) stationPoscoEnd(wall)
        else if(link) {
          linkPortal(wall,base,3.12,6.92)
          for(const [l,r] of [[0,3.12],[6.92,width]]) {
            kuPoscoWall(new Wall(batch,point(l,0,0),point(r,0,0),normal,eaves),plan.storeys)
          }
        } else kuPoscoWall(wall,plan.storeys)
        continue
      }
      band(-3,eaves,0,stone)
      band(-.2,.47,.16,trim)
      band(.49,.62,.18,trim)
      band(windowsTop-.2,windowsTop,.18,trim)
      band(eaves-.23,eaves-.07,.15,trim)
      if (width<1.8) continue
      const bays = Math.max(1,Math.round(width/3.15))
      const bay = width/bays
      for (let slot = 0; slot < bays; slot++) {
        const u = bay*(slot+.5)
        const half = Math.min(bay*.30,.91)
        panel(slot*bay+.09,slot*bay+.28,.48,windowsTop-.18,.105,trim,21)
        for (let floor = 0; floor < plan.storeys; floor++) {
          const lo = floor*story + .82, hi = (floor+1)*story-.47
          const arched = gothic && floor > 0 && floor === plan.storeys-2
          panel(u-half-.135,u+half+.135,lo-.09,arched ? hi-.36 : hi+.14,.065,trim,21)
          panel(u-half,u+half,lo,arched ? hi-.55 : hi,.078,pane)
          panel(u-half-.18,u+half+.18,lo-.13,lo-.045,.18,trim)
          if (arched) {
            for (let side = -1; side <= 1; side += 2) {
              for (let step = 0; step < 7; step++) {
                const x = step/7*half, X = (step+1)/7*half
                const y = hi-.58+.58*Math.sqrt(1-(x/half)**1.55)
                const Y = hi-.58+.58*Math.sqrt(1-(X/half)**1.55)
                batch.quad(point(u+side*x,y,.082),point(u+side*X,Y,.082),
                  point(u+side*X,Y+.14,.084),point(u+side*x,y+.14,.084),trim,normal,21)
                batch.quad(point(u+side*x,hi-.58,.078),point(u+side*X,hi-.58,.078),
                  point(u+side*X,Y,.078),point(u+side*x,y,.078),pane,normal,17)
              }
            }
          }
          panel(u-.031,u+.031,lo,hi-(arched ? .27 : 0),.109,metal)
          panel(u-half,u+half,lo+(hi-lo)*.48,lo+(hi-lo)*.48+.044,.107,metal)
        }
        if (gothic && slot%2===0) panel(u-.24,u+.24,eaves-.10,eaves+.34,.14,trim,21)
      }
    }
  }

  return true
}

export function kuCampusPaving(pave: (outline:[number,number][],lift:number,pigment:Color,kind:number)=>void) {
  const patch = (u0: number,v0: number,u1: number,v1: number,lift: number,paint: string,kind = 8) =>
    pave([campusWorld(u0,v0),campusWorld(u1,v0),campusWorld(u1,v1),campusWorld(u0,v1)],lift,color(paint),kind)
  pavePlazaGarden(pave)
  patch(-17,14,17,32,.115,'#a7a59b')
  patch(-54,31,54,56,.103,'#9f9d94')
  // Rectangular apron and the gate-axis paving around the circular jets.
  patch(-12.6,31.2,11.4,55.2,.184,'#a59886')
  patch(-10.7,33.1,9.5,53.3,.193,'#bfb8aa')
  patch(-4.55,16,3.35,33.1,.19,'#c3beb3')
  patch(-4.55,53.3,3.35,56.9,.19,'#c3beb3')
  patch(-43,57,43,145,.118,'#788b4d',0)
  patch(-54,56,-44,149,.137,'#a6a291')
  patch(44,56,54,149,.138,'#a8a497')
  patch(-55,145,54,152,.136,'#937665')
  patch(-16,152,16,185,.123,'#a6a397')
  for (const side of [-1,1]) {
    const u = 48*side
    for (let v = 61; v < 143; v += 2.45) {
      patch(u-2.7,v,u+2.7,v+2.24,.152,'#b6b1a2')
    }
  }
}
