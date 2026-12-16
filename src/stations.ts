import {zone as gateZone} from './ku-sci-a'
import { exitThree } from './ku-anam-exit3-layout'
import { exitSixDepth,exitSixDirection,exitSixLabel } from './ku-exit-six-layout'
import {
  BufferGeometry, CanvasTexture, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial, SRGBColorSpace,
} from 'three'
import { boundsOf, type Bounds, type Geography, type Point } from './geo'
import { exitOneLimit, exitOneMarker, exitOneTaxi, exitOneTaxiPoint } from './ku-exit-one-approach-layout'
import { kuStationOne, stationApronY } from './ku-station-court-layout'
import { kuAnamExit2 } from './ku-anam-exit2-layout'
import { sadangStopPanels } from './sadang-transit'
import { liftPoint } from './metro-lift-layout'
import { naksStreetLift } from './naks-lift-layout'
import { canopyDepth, canopyFront, canopyRiser, canopySidePlaque, canopySignAlong, canopySignHalfHeight, canopySignHeight, naksExit4Label, naksExit8Label, naksPoweredEntries, stationCanopies, type NaksPoweredEntrance } from './station-canopy-specs'

const names = {
  '서울대입구': 'Seoul Nat’l Univ.',
  '낙성대': 'Nakseongdae',
  '사당': 'Sadang',
  '안암': 'Anam',
  '고려대': 'Korea Univ.',
}

export function entranceFrame(geo: Geography, point: Point) {
  const [,x,z,label,width = 3.1,profile = 2,line = 2,canopyAxis] = point
  const [station,number] = label.split('|')
  const standard = stationCanopies[label]
  const powered = naksPoweredEntries[label]
  const anamExit = label === kuAnamExit2.label
  let [fx,fz] = powered?.direction ?? standard?.direction ?? (anamExit ? kuAnamExit2.direction : canopyAxis) ?? [1,0]
  if (label===kuStationOne.label) {
    fx=kuStationOne.fx
    fz=kuStationOne.fz
  } else if(label===exitSixLabel){
    fx=exitSixDirection[0]
    fz=exitSixDirection[1]
  } else if (powered) {
    const length = Math.hypot(fx,fz)
    fx /= length
    fz /= length
  } else if (!canopyAxis && !standard && !anamExit) {
    const link = geo.nearest(x,z,true)
    // Use the street direction and face away from the station group.
    const dx = link ? link.segment.dx/link.segment.length : 1
    const dz = link ? link.segment.dz/link.segment.length : 0
    const exits = geo.data.points.filter(p => p[0] === 1 && p[3].startsWith(station+'|'))
    const away = exits.reduce((dot,p) => dot + (x-p[1])*dx+(z-p[2])*dz,0) < 0 ? -1 : 1
    fx = dx*away
    fz = dz*away
    let best = -1
    for (const [f,g] of [[fx,fz],[-fz,fx],[fz,-fx],[-fx,-fz]]) {
      let clear = 0
      for (const depth of [1.5,3.5,5.5,7]) {
        for (const lateral of [-width*.35,0,width*.35]) {
          if (geo.walkable(x-f*depth+g*lateral,z-g*depth-f*lateral)) clear++
        }
      }
      if (clear > best) {
        fx = f
        fz = g
        best = clear
      }
    }
  }
  const ground = anamExit ? geo.meshHeight(x,z)+kuAnamExit2.apron : geo.rawHeight(x,z)
  const local = (u: number, h: number, v: number): [number,number,number] =>
    [x+u*fz+v*fx,ground+h,z-u*fx+v*fz]
  return { local, station, number, width, profile, line, fx, fz, standard, powered,
    depth: label===exitSixLabel?exitSixDepth:powered?.roofDepth ?? (standard ? canopyDepth(standard) : anamExit ? kuAnamExit2.depth : label===kuStationOne.label ? kuStationOne.depth : canopyAxis?.[2]) }
}

type OpeningPlane = [nx: number, nz: number, distance: number]
export interface EntranceStairs {
  x: number
  z: number
  y: number
  fx: number
  fz: number
  halfWidth: number
  depth: number
  steps: number
  tread: number
  rest?: {after:number; length:number}
  landingFront: number
  landingY: number
  shellHalfWidth: number
  powered?: NaksPoweredEntrance
  bounds: Bounds
  planes: OpeningPlane[]
}

const entryDepths: Record<string,number> = {
  '안암|4':6.6, // open stair, same depth as the profile 0 side walls
  [exitSixLabel]:exitSixDepth,[exitThree.label]:exitThree.depth,
  '서울대입구|3':7.7,'사당|3':14.8,[kuAnamExit2.label]:kuAnamExit2.depth,[kuStationOne.label]:kuStationOne.depth,
}
const openedEntrances = new WeakMap<Geography,Map<Point,EntranceStairs>>()
export const stairFront = .27
export const stairTread = .29
export const stairRise = .165

export function entranceStairs(geo: Geography) {
  let stairs = openedEntrances.get(geo)
  if (stairs) return stairs
  stairs = new Map()
  openedEntrances.set(geo,stairs)
  for (const point of geo.data.points) {
    const [,x,z,label] = point
    const visibleDepth = entryDepths[label]
    if (point[0] !== 1 || (visibleDepth === undefined && !stationCanopies[label] && !naksPoweredEntries[label])) continue
    const {width,fx,fz,local,standard,powered,depth = visibleDepth ?? 8.8} = entranceFrame(geo,point)
    const halfWidth = width*.5-.12
    const rim = label===kuStationOne.label ? kuStationOne.apron : powered ? -.33 : stairFront
    const bounds = boundsOf(
      [[-halfWidth,-depth],[halfWidth,-depth],[halfWidth,rim],[-halfWidth,rim]]
        .flatMap(([u,v]) => {
          const [px,,pz] = local(u,0,v)
          return [px,pz]
        }),
    )
    const across = x*fz-z*fx, along = x*fx+z*fz
    const tread=standard ? .325 : stairTread
    const rest=standard?.stairLanding
    stairs.set(point,{
      x,z,y:local(0,0,0)[1], fx,fz, halfWidth,depth, bounds,
      steps:powered ? 0 : Math.min(30,Math.floor((depth-.76-(rest?.length ?? 0))/tread)),
      tread,rest,
      landingFront:powered ? powered.front+(powered.raisedThreshold ? .68 : .20) : standard ? canopyFront+.32 : stairFront+.13,
      landingY:powered?.approachY ?? (standard ? standard.steps*canopyRiser : .13),
      shellHalfWidth:powered ? width*.5+.08 : standard ? standard.width*.5 : 0,
      powered,
      planes:[[fz,-fx,across-halfWidth],[-fz,fx,-across-halfWidth],[fx,fz,along-depth],[-fx,-fz,-along-rim]],
    })
  }
  return stairs
}

export function streetStepDepth(stairs: EntranceStairs,step: number) {
  return step*stairs.tread+(stairs.rest && step>=stairs.rest.after ? stairs.rest.length : 0)
}

export function streetStairDrop(stairs: EntranceStairs,depth: number) {
  let run=depth
  if (stairs.rest) {
    const restStart=stairs.rest.after*stairs.tread
    run-=Math.max(0,Math.min(stairs.rest.length,run-restStart))
  }
  return Math.min(stairs.steps,Math.max(0,run/stairs.tread+.5))*stairRise
}

export function streetStairHeight(geo: Geography,x: number,z: number,previousX: number,previousZ: number) {
  for (const [point,s] of entranceStairs(geo)) {
    const depth = (x-s.x)*s.fx+(z-s.z)*s.fz
    const side = (x-s.x)*s.fz-(z-s.z)*s.fx
    if(point[3]===kuStationOne.label && depth>=0 && depth<=kuStationOne.apron && Math.abs(side)<=s.halfWidth) {
      return stationApronY(side,depth,s.y+s.landingY,(a,b)=>geo.meshHeight(a,b))
    }
    const inOpening = Math.abs(side) < s.halfWidth-.10 && depth > -s.depth+.32 && depth < s.landingFront
    const oldDepth = (previousX-s.x)*s.fx+(previousZ-s.z)*s.fz
    const oldSide = (previousX-s.x)*s.fz-(previousZ-s.z)*s.fx
    const wasInside = Math.abs(oldSide) < s.halfWidth-.09 && oldDepth > -s.depth && oldDepth < -.58
    const front=s.powered?.front ?? canopyFront
    if (s.shellHalfWidth && depth>-s.depth && depth<front+.06 &&
        Math.abs(side)>=s.halfWidth-.10 && Math.abs(side)<s.shellHalfWidth+.08) return null
    if (inOpening) {
      if (depth < -.48 && !wasInside && (Math.abs(oldSide) > s.halfWidth-.09 || oldDepth < -s.depth)) return null
      if(s.powered) {
        if (depth<-.12 && (Math.abs(side)<.135 || Math.abs(side)>s.powered.lane+s.powered.beltWidth*.5)) return null
        const step=s.powered.raisedThreshold && depth>s.powered.front+.38 ? .13 : 0
        return s.y+s.landingY-step-Math.max(0,-depth-s.powered.beltStart)*.40
      }
      const rise = s.shellHalfWidth && depth > canopyFront-.30 ? canopyRiser : s.landingY
      return s.y+rise-streetStairDrop(s,-depth)
    }
    if (wasInside && depth < -.38) return null
  }
}

export function streetStairAt(geo: Geography,x: number,z: number) {
  for (const [point,s] of entranceStairs(geo)) {
    const depth = (x-s.x)*s.fx+(z-s.z)*s.fz
    const side = (x-s.x)*s.fz-(z-s.z)*s.fx
    if (depth < .4 && depth > -s.depth && Math.abs(side) < s.halfWidth) return point
  }
}

type SignTile = {x:number,y:number,width:number,height:number}

function stationHeader(ctx:CanvasRenderingContext2D,tile:SignTile,station:string,number:string) {
  ctx.save()
  ctx.translate(tile.x,tile.y)
  const w=tile.width, h=tile.height
  ctx.fillStyle='#383d39'
  ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#505650'
  ctx.strokeRect(2,2,w-4,h-4)
  const badge=w*.113, exit=w*.887
  ctx.fillStyle='#008d59'
  ctx.beginPath()
  ctx.arc(badge,h*.5,h*.235,0,Math.PI*2)
  ctx.fill()
  ctx.fillStyle='#f4f7f0'
  ctx.font='700 '+h*.32+'px system-ui, sans-serif'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.fillText('2',badge,h*.51)
  ctx.textAlign='left'
  const nameLeft=w*.20
  ctx.font='750 '+h*.58+'px system-ui, sans-serif'
  ctx.fillText(station,nameLeft,h*.43)
  const englishLeft=nameLeft+ctx.measureText(station).width+h*.22
  ctx.font='650 '+h*.255+'px system-ui, sans-serif'
  const english=names[station as keyof typeof names] ?? ''
  ctx.fillText(station==='낙성대' ? english+' (Ganggamchan)' : english,englishLeft,h*.46,exit-h*.60-englishLeft)
  if (station==='낙성대') {
    ctx.font='650 '+h*.22+'px system-ui, sans-serif'
    ctx.fillText('(강감찬)   落星垈',nameLeft,h*.80)
  }
  ctx.fillStyle='#ffce4e'
  ctx.textAlign='center'
  ctx.font='800 '+h*.64+'px system-ui, sans-serif'
  ctx.fillText(number,exit,h*.45)
  ctx.font='700 '+h*.16+'px system-ui, sans-serif'
  ctx.fillText('EXIT',exit,h*.82)
  ctx.restore()
}

function stationPylon(ctx:CanvasRenderingContext2D,tile:SignTile,station:string,number:string) {
  ctx.save()
  ctx.translate(tile.x,tile.y)
  const {width:w,height:h}=tile
  ctx.fillStyle='#424945'
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle='#f4c448'
  ctx.fillRect(4,5,w-8,36)
  const center=w/2
  ctx.fillStyle='#303a34'
  ctx.beginPath()
  ctx.roundRect(center-11,10,22,20,[4,4,2,2])
  ctx.fill()
  ctx.fillRect(center-10,30,3,4)
  ctx.fillRect(center+7,30,3,4)
  ctx.fillStyle='#f4c448'
  ctx.fillRect(center-8,14,16,7)
  ctx.fillRect(center-8,24,4,3)
  ctx.fillRect(center+4,24,4,3)
  ctx.textAlign='center'
  ctx.font='750 48px system-ui, sans-serif'
  ctx.fillText(number,center,91)
  ctx.fillStyle='#f5f5ea'
  ctx.font='700 9px system-ui, sans-serif'
  ctx.fillText('출입구',center,105)
  ctx.font='650 7px system-ui, sans-serif'
  ctx.fillText('Entrance',center,116)
  ctx.fillRect(7,124,w-14,1)
  ctx.font='700 18px system-ui, sans-serif'
  for (const [i,letter] of [...station].entries()) ctx.fillText(letter,center,145+22*i)
  ctx.restore()
}

export function stationSigns(geo: Geography) {
  const entries = geo.data.points.filter(p => p[0] === 1 && p[3].includes('|'))
  if (!entries.length) return
  const atlas = document.createElement('canvas')
  atlas.width = geo.data.id === 'nakseongdae' ? 2048 : 1024
  atlas.height = 1024
  const ctx = atlas.getContext('2d')!
  const xyz: number[] = [], uv: number[] = []
  let standardSigns = 0, poweredSigns = 0
  const panel = (a:number[],b:number[],c:number[],d:number[],tile:SignTile,flip=false) => {
    xyz.push(...a,...b,...c,...a,...c,...d)
    const left=(tile.x+1)/atlas.width,right=(tile.x+tile.width-1)/atlas.width
    const bottom=1-(tile.y+tile.height-1)/atlas.height,top=1-(tile.y+1)/atlas.height
    const [l,r]=flip ? [right,left] : [left,right]
    uv.push(l,bottom,r,bottom,r,top,l,bottom,r,top,l,top)
  }
  const atlasWidth = 256, atlasHeight = 96
  for (const [i,point] of entries.entries()) {
    // The A model includes its own pylon. Preserve all other atlas slots.
    if(point[3]==='안암|4' && gateZone.draw)continue
    const { local, station, number, width, profile, line, standard, powered } = entranceFrame(geo,point)
    const x = i%4*atlasWidth
    const y = Math.floor(i/4)*atlasHeight
    if (point[3]===kuAnamExit2.label || point[3]===exitThree.label) {
      const third=point[3]===exitThree.label
      const tile={x:third?512:0,y:350,width:52,height:195}
      const {postAcross:u,postAlong:v,postHalfWidth:a,postHalfDepth:b}=third?exitThree:kuAnamExit2
      const low=third?.88:.65, high=third?2.606:kuAnamExit2.postHeight-.045
      stationPylon(ctx,tile,station,number)
      for(const direction of [-1,1]) {
        const along=v+direction*(b+.005)
        panel(local(u-a,low,along),local(u+a,low,along),local(u+a,high,along),local(u-a,high,along),tile,direction<0)
        const across=u+direction*(a+.005)
        panel(local(across,low,v-b),local(across,low,v+b),local(across,high,v+b),local(across,high,v-b),tile,direction>0)
      }
      continue
    }
    if (powered) {
      const fourth=point[3]===naksExit4Label
      const {postAcross,postAlong,front}=powered
      const signProjection=fourth ? .123 : .133
      const pole:SignTile={x:1028+poweredSigns++*236,y:792,width:44,height:218}
      const sign=(u:number,v:number,half:number,low:number,high:number,tile:SignTile,flip=false,side=false)=>{
        const at=(across:number,y:number)=>side ? local(u,y,v+across) : local(u+across,y,v)
        panel(at(-half,low),at(half,low),at(half,high),at(-half,high),tile,flip)
      }
      stationPylon(ctx,pole,station,number)
      sign(postAcross,postAlong-signProjection,.158,.95,2.63,pole,true)
      sign(postAcross,postAlong+signProjection,.158,.95,2.63,pole)
      const halfPost=fourth ? .171 : .183
      sign(postAcross+halfPost,postAlong,.110,.95,2.63,pole,true,true)
      sign(postAcross-halfPost,postAlong,.110,.95,2.63,pole,false,true)
      if(fourth) {
        const header:SignTile={x:1028,y:714,width:543,height:72}
        stationHeader(ctx,header,station,number)
        sign(0,front-.058,1.26,2.371,2.705,header)
        continue
      }
      const label:SignTile={x:pole.x+54,y:pole.y,width:94,height:110}
      ctx.fillStyle='#303631'
      ctx.fillRect(label.x,label.y,label.width,label.height)
      ctx.fillStyle='#f1efe1'
      ctx.textAlign='center'
      ctx.font='750 58px system-ui, sans-serif'
      ctx.fillText(number,label.x+47,label.y+64)
      ctx.font='700 13px system-ui, sans-serif'
      ctx.fillText('출입구',label.x+47,label.y+85)
      ctx.font='11px system-ui, sans-serif'
      ctx.fillText('Entrance',label.x+47,label.y+100)
      if(point[3]===naksExit8Label) sign(-width*.5+.15,front+.04,.177,2.20,2.66,label)
      else sign(width*.5-.39,front-.34,.218,1.97,2.46,label)
      continue
    }
    if (standard) {
      const half=standard.width*.5-.18
      // The face keeps its physical aspect ratio, while side signs occupy their own atlas slots.
      const row=standardSigns++*100
      const header:SignTile={x:1028,y:row+3,width:Math.round(2*half*83/(2*canopySignHalfHeight)),height:83}
      stationHeader(ctx,header,station,number)
      const v=canopySignAlong+.027
      const low=canopySignHeight-canopySignHalfHeight, high=canopySignHeight+canopySignHalfHeight
      panel(local(-half,low,v),local(half,low,v),local(half,high,v),local(-half,high,v),header)
      const label:SignTile={x:1911,y:row+1,width:53,height:96}
      const center=label.x+label.width/2
      ctx.fillStyle='#363e37'
      ctx.fillRect(label.x,label.y,label.width,label.height)
      ctx.fillStyle='#f1f0e8'
      ctx.textAlign='center'
      ctx.font='700 11px system-ui, sans-serif'
      ctx.fillText(station,center,label.y+16,47)
      ctx.font='800 55px system-ui, sans-serif'
      ctx.fillText(number,center,label.y+64,44)
      ctx.font='700 11px system-ui, sans-serif'
      ctx.fillText('출입구',center,label.y+77)
      ctx.font='9px system-ui, sans-serif'
      ctx.fillText('Entrance',center,label.y+89)
      const {near,far,across,low:plaqueBottom,high:plaqueTop}=canopySidePlaque(standard)
      for(const side of [-1,1]) {
        const u=(across+.016)*side
        const a=side>0 ? near : far, b=side>0 ? far : near
        panel(local(u,plaqueBottom,a),local(u,plaqueBottom,b),local(u,plaqueTop,b),local(u,plaqueTop,a),label)
      }
      continue
    }
    const flatCanopy = station === '서울대입구' && number === '3'
    ctx.fillStyle = flatCanopy ? '#dedcd5' : '#1b2426'
    ctx.fillRect(x+2,y+2,252,92)
    ctx.fillStyle = line === 4 ? '#167fbb' : line === 6 ? '#a76129' : '#258344'
    ctx.fillRect(x+8,y+8,53,80)
    ctx.fillStyle = '#fff4b1'
    ctx.font = 'bold 43px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(number,x+34,y+61,50)
    ctx.fillStyle = flatCanopy ? '#252b2b' : '#ffffff'
    ctx.textAlign = 'left'
    ctx.font = 'bold 34px system-ui, sans-serif'
    ctx.fillText(station,x+73,y+48,170)
    ctx.font = '16px system-ui, sans-serif'
    ctx.fillText(names[station as keyof typeof names] ?? '',x+74,y+74,170)
    const left = (x+3)/atlas.width, right = (x+253)/atlas.width
    const top = 1-(y+3)/atlas.height, bottom = 1-(y+93)/atlas.height
    const h = profile === 1 ? 2.22 : profile === 0 ? 1.65 : 2.45
    const half = flatCanopy ? 1.05 : Math.min(width*.43,1.37)
    const v = .37
    const a = local(-half,h-.3,v), b = local(half,h-.3,v), c = local(half,h+.3,v), d = local(-half,h+.3,v)
    xyz.push(...a,...b,...c,...a,...c,...d)
    uv.push(left,bottom,right,bottom,right,top,left,bottom,right,top,left,top)
  }
  if (geo.data.id === 'nakseongdae') {
    const stop = naksStreetLift
    const col = 768, row = 928
    ctx.fillStyle = '#283331'
    ctx.fillRect(col,row,254,82)
    ctx.fillStyle = '#218851'
    ctx.fillRect(col+8,row+8,38,66)
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'center'
    ctx.font = 'bold 26px system-ui, sans-serif'
    ctx.fillText('2',col+27,row+51)
    ctx.textAlign = 'left'
    ctx.font = 'bold 26px system-ui, sans-serif'
    ctx.fillText('낙성대  엘리베이터',col+53,row+38,195)
    ctx.font = '16px system-ui, sans-serif'
    ctx.fillText('Nakseongdae · Exit 6',col+55,row+63,194)
    const base = geo.rawHeight(stop.x,stop.z)
    const vertex = (u:number,y:number) => {
      const {x,z} = liftPoint(stop,-.063,u)
      return [x,y+base,z]
    }
    const lo = 2.57, hi = 2.92
    const a = vertex(-1.09,lo), b = vertex(1.09,lo), c = vertex(1.09,hi), d = vertex(-1.09,hi)
    const u0 = (col+1)/atlas.width, u1 = (col+253)/atlas.width, v0 = 1-(row+81)/1024, v1 = 1-(row+1)/1024
    xyz.push(...a,...b,...c,...a,...c,...d)
    uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)
  }
  if (geo.data.id === 'nakseongdae') {
    const row = 800, col = 512
    ctx.fillStyle = '#262e2f'
    ctx.fillRect(col,row,504,64)
    ctx.fillStyle = '#eceee3'
    ctx.textAlign = 'left'
    ctx.font = 'bold 39px system-ui, sans-serif'
    ctx.fillText('사당역(중)',col+19,row+45)
    ctx.font = '29px system-ui, sans-serif'
    ctx.fillText('22028',col+370,row+45)
    const u0 = (col+1)/atlas.width, u1 = (col+503)/atlas.width
    const v0 = 1-(row+63)/1024, v1 = 1-(row+1)/1024
    for (const [a,b,c,d] of sadangStopPanels(geo)) {
      xyz.push(...a,...b,...c,...a,...c,...d)
      uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)
    }
    const mall = geo.data.buildings.find(building => building[4] === '에그옐로우')
    if (mall) {
      const ring = mall[5][0]
      const [x0,z0,x1,z1] = boundsOf(ring)
      const elevation = geo.rawHeight((x0+x1)*.5,(z0+z1)*.5)-.24+mall[0]
      let winding = 0
      for (let i = 0,j = ring.length-2; i < ring.length; j=i,i+=2) {
        winding += ring[j]*ring[i+1]-ring[i]*ring[j+1]
      }
      const orientation = Math.sign(winding)
      for (let i = 0,j = ring.length-2; i < ring.length; j=i,i+=2) {
        const ax = ring[j], az = ring[j+1], dx = ring[i]-ax, dz = ring[i+1]-az
        const width = Math.hypot(dx,dz)
        if (width < 26) continue
        const nx = dz/width*orientation, nz = -dx/width*orientation
        if (nx < .65 || nz > -.34) continue
        const at = (u: number,y: number) =>
          [ax+dx*u+nx*.27,elevation+y,az+dz*u+nz*.27]
        const left = orientation > 0 ? .30 : .73, right = orientation > 0 ? .73 : .30
        const a = at(left,-3.44), b = at(right,-3.44), c = at(right,-.83), d = at(left,-.83)
        ctx.fillStyle = '#d1a56b'
        ctx.font = 'bold 65px Georgia, serif'
        ctx.textAlign = 'center'
        ctx.fillText('egg yellow',256,963,491)
        xyz.push(...a,...b,...c,...a,...c,...d)
        const atlasRight=512/atlas.width
        uv.push(0,1-985/1024,atlasRight,1-985/1024,atlasRight,1-897/1024,0,1-985/1024,atlasRight,1-897/1024,0,1-897/1024)
        break
      }
    }
  }

  if (geo.data.id==='korea-university') {
    // Landmarks on the street side of Exit 1, aligned to the 2026 panorama views.
    const pylon={x:64,y:349,width:80,height:330}
    ctx.save()
    ctx.translate(pylon.x,pylon.y)
    ctx.fillStyle='#28616b'
    ctx.fillRect(0,0,80,330)
    ctx.fillStyle='#f0d27d'
    ctx.fillRect(1,1,78,55)
    ctx.strokeStyle='#384044'
    ctx.lineWidth=2.5
    ctx.beginPath()
    ctx.roundRect(25,10,30,26,[6,6,3,3])
    ctx.stroke()
    ctx.strokeRect(31,17,18,8)
    ctx.beginPath()
    ctx.moveTo(31,34);ctx.lineTo(23,44);ctx.moveTo(49,34);ctx.lineTo(57,44)
    ctx.moveTo(26,40);ctx.lineTo(54,40)
    ctx.stroke()
    ctx.fillStyle='#31383a'
    ctx.fillRect(30,29,5,3);ctx.fillRect(45,29,5,3)
    ctx.textAlign='center'
    ctx.fillStyle='#fff3bf'
    ctx.font='750 39px system-ui,sans-serif'
    ctx.fillText('1',40,92)
    ctx.font='650 10px system-ui,sans-serif'
    ctx.fillText('출입구',40,105)
    ctx.font='8px system-ui,sans-serif'
    ctx.fillText('Entrance',40,117)
    ctx.fillRect(15,125,50,.8)
    ctx.fillStyle='#f0f3e7'
    ctx.font='700 22px system-ui,sans-serif'
    for(const [i,letter] of [...'고려대'].entries()) ctx.fillText(letter,31,150+i*31)
    ctx.font='700 11px system-ui,sans-serif'
    ctx.fillText('종',57,155)
    ctx.fillText('암',57,185)
    ctx.font='700 10px system-ui,sans-serif'
    ctx.fillText('Korea Univ.',40,228)
    ctx.font='8px system-ui,sans-serif'
    ctx.fillText('(Jongam)',40,240)
    ctx.fillText('高麗大 (鍾岩)',40,253)
    ctx.fillStyle='#b78058'
    ctx.beginPath()
    ctx.arc(40,296,17,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#fff9e7'
    ctx.font='750 10px system-ui,sans-serif'
    ctx.fillText('6호선',40,295)
    ctx.font='8px system-ui,sans-serif'
    ctx.fillText('640',40,306)
    ctx.restore()
    const [x,z]=exitOneMarker.point
    const ground=geo.meshHeight(x,z)+.223
    const r=exitOneMarker.half+.006
    const low=ground+exitOneMarker.bottom,hi=ground+exitOneMarker.top
    const corners=[[x-r,z+r],[x+r,z+r],[x+r,z-r],[x-r,z-r]]
    for(const [i,[ax,az]] of corners.entries()) {
      const [bx,bz]=corners[(i+1)%corners.length]
      panel([ax,low,az],[bx,low,bz],[bx,hi,bz],[ax,hi,az],pylon)
    }

    const limit={x:148,y:349,width:112,height:112}
    ctx.save()
    ctx.translate(limit.x,limit.y)
    ctx.fillStyle='#e9e5d8'
    ctx.beginPath();ctx.arc(56,56,54,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle='#aa312e'
    ctx.lineWidth=10
    ctx.beginPath();ctx.arc(56,56,46,0,Math.PI*2);ctx.stroke()
    ctx.fillStyle='#292827'
    ctx.font='750 56px system-ui,sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText('50',56,58,82)
    ctx.restore()
    const [sx,sz]=exitOneLimit.point
    const y=geo.meshHeight(sx,sz)+exitOneLimit.center
    const {heading,radius}=exitOneLimit
    const nx=Math.sin(heading),nz=Math.cos(heading)
    const sign=(u:number,v:number,depth:number):number[]=>[sx+nx*depth+u*nz,y+v,sz+nz*depth-u*nx]
    panel(sign(-radius,-radius,.059),sign(radius,-radius,.059),sign(radius,radius,.059),sign(-radius,radius,.059),limit)
    const back={x:352,y:349,width:112,height:112}
    ctx.fillStyle='#90948d'
    ctx.beginPath();ctx.arc(back.x+56,back.y+56,54,0,Math.PI*2);ctx.fill()
    panel(sign(radius,-radius,.037),sign(-radius,-radius,.037),sign(-radius,radius,.037),sign(radius,radius,.037),back)

    const taxi={x:264,y:349,width:84,height:172}
    ctx.save()
    ctx.translate(taxi.x,taxi.y)
    ctx.fillStyle='#b9cfcd';ctx.fillRect(0,0,84,172)
    ctx.fillStyle='#ddaa44'
    ctx.fillRect(16,28,52,25)
    ctx.beginPath();ctx.moveTo(20,28);ctx.lineTo(28,15);ctx.lineTo(56,15);ctx.lineTo(65,28);ctx.fill()
    ctx.fillRect(19,49,7,12);ctx.fillRect(59,49,7,12)
    ctx.fillStyle='#dbe7de';ctx.fillRect(28,20,28,9)
    ctx.fillStyle='#526461';ctx.font='800 24px system-ui,sans-serif';ctx.textAlign='center'
    ctx.fillText('택시',42,96)
    ctx.font='800 14px system-ui,sans-serif';ctx.fillText('TAXI',42,122)
    ctx.restore()
    const taxiGround=geo.meshHeight(...exitOneTaxi.point)+.223
    const panelSpec=exitOneTaxi.taxiPanel
    const display=(u:number,h:number):number[]=>{
      const [px,pz]=exitOneTaxiPoint(-exitOneTaxi.length/2+u,panelSpec.face)
      return [px,taxiGround+h,pz]
    }
    panel(display(panelSpec.left+.007,2.36),display(panelSpec.right-.007,2.36),
      display(panelSpec.right-.007,3.18),display(panelSpec.left+.007,3.18),taxi)
  }
  const texture = new CanvasTexture(atlas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  const material = new MeshBasicMaterial({map:texture,side:DoubleSide,alphaTest:.24})
  const geometry = new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(xyz,3))
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  const mesh = new Mesh(geometry,material)
  mesh.name = 'Station and storefront signs'
  geometry.addEventListener('dispose',() => {
    texture.dispose()
    material.dispose()
  })
  return mesh
}
