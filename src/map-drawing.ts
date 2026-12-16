import {scienceMapRoads} from './ku-sci-f-access'
import { boundsOf, type Bounds, type Ring, type WorldData } from './geo'
import { floorBadge, type MetroStairs, type StreetLevel } from './metro-layout'
import type { LiftRoute } from './metro-lift-layout'
import { naksStreetLift } from './naks-lift-layout'
import { direction, formatNumber, formatUnit, t } from './i18n'
import { localizePlace } from './i18n/places'

export type MapPosition = {x:number,z:number}
export type MapCamera = MapPosition & {scale:number}
export type MapPlayer = MapPosition & {heading:number}
export type MapLandmark = MapPosition & {name:string,bike?:true}
export type MapFloor = {floor:StreetLevel,outlines:number[][],routes:MetroStairs[],lifts?:LiftRoute[]}
type Marker = MapPosition & {name:string,kind:'station'|'exit'|'place'|'lift'|'stairs'|'bike',badge?:string}
type MapScene = {
  bounds:Bounds
  areas:Path2D[]
  buildings?:Path2D
  roads:Path2D[]
  roadLabels:(MapLandmark & {kind:number})[]
  markers:Marker[]
  floor?:string
}

const mapGround = '#20282a'
const areaColors = ['#224756','#2a3d35','#293b32','#324041','#304635','#46595b','#435452']
const roadColors = ['#c7b68e','#b2a785','#989b88','#7f918b','#596b68','#465958','#42605b','#577267']
const roadWidths = [21,16,12,9,6,4,2.2,2.4]
const markerColors = {station:'#9ed8c4',exit:'#e3c995',place:'#f0cf8e',lift:'#c5a7ed',stairs:'#9ed8c4',bike:'#8fddae'}

function trace(path:Path2D, ring:Ring, closed = false, reverse = false) {
  if (ring.length < 2) return
  const end=ring.length-2
  const first=reverse?end:0, step=reverse?-2:2
  path.moveTo(ring[first],ring[first+1])
  for (let i=first+step; i>=0 && i<=end; i+=step) path.lineTo(ring[i],ring[i+1])
  if (closed) path.closePath()
}

function traceArea(path:Path2D,shape:Ring[]) {
  for (const [index,ring] of shape.entries()) {
    let area=0
    for (let i=0,j=ring.length-2; i<ring.length; j=i,i+=2) area+=ring[j]*ring[i+1]-ring[i]*ring[j+1]
    trace(path,ring,true,(area<0)!==(index>0))
  }
}

export function worldMap(data:WorldData, landmarks:MapLandmark[]): MapScene {
  const areas = areaColors.map(() => new Path2D())
  const buildings = new Path2D()
  const roads = roadColors.map(() => new Path2D())
  const roadLabels: MapScene['roadLabels'] = []
  const labelCells = new Set<string>()
  const stations = new Map<string,{x:number,z:number,count:number,lines:Set<number>}>()
  const exits: Marker[] = []
  for (const [kind,shape] of data.areas) traceArea(areas[kind] ?? areas[3],shape)
  for (const building of data.buildings) trace(buildings,building[5][0],true)
  for (const [kind,,,,,name,points] of data.id==='korea-university'?scienceMapRoads(data.roads):data.roads) {
    trace(roads[kind],points)
    if (!name || kind > 4 || name.length > 18) continue
    for (let i=2; i<points.length; i+=2) {
      const dx=points[i]-points[i-2], dz=points[i+1]-points[i-1]
      const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/58))
      for (let j=0; j<count; j++) {
        const t=(j+.5)/count, x=points[i-2]+dx*t, z=points[i-1]+dz*t
        const cell=name+'/'+Math.floor(x/48)+'/'+Math.floor(z/48)
        if (labelCells.has(cell)) continue
        labelCells.add(cell)
        roadLabels.push({x,z,name,kind})
      }
    }
  }
  for (const [kind,x,z,label,,,line] of data.points) {
    if (kind !== 1 || !label.includes('|')) continue
    const [name,number] = label.split('|')
    const station = stations.get(name) ?? {x:0,z:0,count:0,lines:new Set<number>()}
    station.x += x
    station.z += z
    station.count++
    if (line) station.lines.add(line)
    stations.set(name,station)
    exits.push({kind:'exit',x,z,name:name+'역 '+number+'번 출구',badge:number})
  }
  const markers: Marker[] = Array.from(stations,([name,station])=>({
    kind:'station', name:name+'역', x:station.x/station.count, z:station.z/station.count,
    badge:Array.from(station.lines).sort().join('·'),
  }))
  markers.push(...landmarks.map(({bike,...place}) => ({...place,kind:bike?'bike':'place'} as const)))
  if (data.id==='nakseongdae') markers.push({kind:'lift',x:naksStreetLift.x,z:naksStreetLift.z,name:'엘리베이터'})
  markers.push(...exits)
  roadLabels.sort((a,b)=>a.kind-b.kind)
  return {bounds:data.bounds,areas,buildings,roads,roadLabels,markers}
}

export function floorMap(room:MapFloor): MapScene {
  const floor = new Path2D()
  const bounds: Bounds = [Infinity,Infinity,-Infinity,-Infinity]
  for (const ring of room.outlines) {
    trace(floor,ring,true)
    const [x0,z0,x1,z1] = boundsOf(ring)
    bounds[0]=Math.min(bounds[0],x0)
    bounds[1]=Math.min(bounds[1],z0)
    bounds[2]=Math.max(bounds[2],x1)
    bounds[3]=Math.max(bounds[3],z1)
  }
  const markers: Marker[] = room.routes.map(route => ({
    kind:'stairs',x:route.x,z:route.z,name:route.label,
  }))
  for (const lift of room.lifts ?? []) markers.push({kind:'lift',x:lift.from.x,z:lift.from.z,name:'엘리베이터'})
  return {floor:floorBadge(room.floor), bounds, areas:[floor], roads:[], roadLabels:[], markers}
}

export function fitMap(bounds:Bounds,width:number,height:number,padding:number): MapCamera {
  const [x0,z0,x1,z1] = bounds
  return {x:(x0+x1)/2,z:(z0+z1)/2,scale:Math.max(.001,
    Math.min((width-padding*2)/Math.max(1,x1-x0),(height-padding*2)/Math.max(1,z1-z0)))}
}

export function sizeMap(canvas:HTMLCanvasElement, width:number,height:number) {
  const ratio=Math.min(devicePixelRatio || 1,2)
  const w=Math.round(width*ratio), h=Math.round(height*ratio)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width=w
    canvas.height=h
  }
  const context=canvas.getContext('2d')!
  context.setTransform(w/width,0,0,h/height,0,0)
  return context
}

function drawMarker(ctx:CanvasRenderingContext2D, marker:Marker,x:number,y:number) {
  const {kind,badge} = marker
  ctx.fillStyle=markerColors[kind]
  ctx.strokeStyle='#172322'
  ctx.lineWidth=1.3
  ctx.beginPath()
  if (kind === 'station' || kind === 'exit') {
    const width = kind === 'station' && (badge?.length ?? 0) > 1 ? 24 : kind === 'station' ? 17 : 14
    ctx.roundRect(x-width/2,y-7,width,14,kind==='station'?4:3)
  } else if (kind === 'lift') {
    ctx.moveTo(x,y-5); ctx.lineTo(x+5,y); ctx.lineTo(x,y+5); ctx.lineTo(x-5,y); ctx.closePath()
  } else if (kind === 'bike') {
    ctx.roundRect(x-8,y-6.5,16,13,4)
  } else {
    ctx.arc(x,y,kind==='place'?4:3.7,0,Math.PI*2)
  }
  ctx.fill()
  ctx.stroke()
  if(kind==='bike'){
    ctx.strokeStyle='#17352b'
    ctx.lineWidth=1
    ctx.beginPath()
    ctx.moveTo(x-1.65,y+1.75); ctx.arc(x-3.6,y+1.75,1.95,0,2*Math.PI)
    ctx.moveTo(x+5.55,y+1.75); ctx.arc(x+3.6,y+1.75,1.95,0,2*Math.PI)
    ctx.moveTo(x-3.6,y+1.75); ctx.lineTo(x-1,y-1.15); ctx.lineTo(x+1,y+1.75); ctx.lineTo(x-3.6,y+1.75)
    ctx.moveTo(x+1,y+1.75); ctx.lineTo(x+2.9,y-2.75); ctx.lineTo(x+1.3,y-2.75)
    ctx.moveTo(x+2.9,y-2.75); ctx.lineTo(x+3.6,y+1.75)
    ctx.stroke()
  }
  if (!badge) return
  ctx.fillStyle='#1c2b29'
  ctx.font='750 9px system-ui'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.fillText(badge.split('·').map(number=>formatNumber(Number(number))).join('·'),x,y+.3)
}

function drawPlayer(ctx:CanvasRenderingContext2D,x:number,y:number,heading:number) {
  ctx.save()
  ctx.translate(x,y)
  ctx.fillStyle='#ddf58a25'
  ctx.beginPath()
  ctx.arc(0,0,13,0,Math.PI*2)
  ctx.fill()
  ctx.rotate(Math.PI-heading)
  ctx.beginPath()
  ctx.moveTo(0,-10)
  ctx.lineTo(7,6)
  ctx.lineTo(0,3)
  ctx.lineTo(-7,6)
  ctx.closePath()
  ctx.fillStyle='#dcf787'
  ctx.strokeStyle='#172322'
  ctx.lineJoin='round'
  ctx.lineWidth=2
  ctx.stroke()
  ctx.fill()
  ctx.restore()
}

function drawScale(ctx:CanvasRenderingContext2D,height:number,scale:number,full:boolean) {
  const max=(full?86:56)/scale
  const magnitude=10**Math.floor(Math.log10(max))
  const distance=(max>=5*magnitude?5:max>=2*magnitude?2:1)*magnitude
  const x=12, y=height-12, width=distance*scale
  ctx.fillStyle='#e1ebe5'
  ctx.strokeStyle='#e1ebe5'
  ctx.lineWidth=1
  ctx.beginPath()
  ctx.moveTo(x,y-4); ctx.lineTo(x,y); ctx.lineTo(x+width,y); ctx.lineTo(x+width,y-4)
  ctx.stroke()
  ctx.font='600 10px system-ui'
  ctx.textAlign='left'
  ctx.textBaseline='bottom'
  const value = distance>=1000 ? distance/1000 : distance
  ctx.fillText(formatUnit(value,distance>=1000 ? 'kilometer' : 'meter',Number.isInteger(value) ? 0 : 1),x,y-5)
}

export function drawMap(ctx:CanvasRenderingContext2D,width:number,height:number,scene:MapScene,camera:MapCamera,player:MapPlayer,full=false) {
  ctx.direction=direction()
  const {scale}=camera
  const ox=width/2-camera.x*scale, oz=height/2-camera.z*scale
  ctx.fillStyle=mapGround
  ctx.fillRect(0,0,width,height)
  ctx.save()
  ctx.transform(scale,0,0,scale,ox,oz)
  if (scene.floor) {
    ctx.fillStyle='#3b504c'
    ctx.fill(scene.areas[0])
    ctx.strokeStyle='#829d91'
    ctx.lineWidth=1/scale
    ctx.stroke(scene.areas[0])
  } else {
    for (const [kind,path] of scene.areas.entries()) {
      ctx.fillStyle=areaColors[kind]
      ctx.fill(path)
    }
    if (scene.buildings && scale>.36) {
      ctx.fillStyle='#303b3e'
      ctx.fill(scene.buildings)
    }
    ctx.lineCap='round'
    ctx.lineJoin='round'
    for (let kind=scale<.28?5:7; kind>=0; kind--) {
      const roadWidth=Math.max(kind<=2?1.25:.55,Math.min(kind<=2?12:5,roadWidths[kind]*scale*.74))
      ctx.lineWidth=roadWidth/scale
      ctx.strokeStyle=roadColors[kind]
      ctx.stroke(scene.roads[kind])
    }
  }
  ctx.restore()
  const px=ox+player.x*scale, py=oz+player.z*scale
  const caption = scene.floor ?? (full ? '↑ '+t('north') : undefined)
  const occupied:Bounds[] = [[px-9,py-10,px+9,py+10],[0,height-34,full?105:76,height]]
  if (caption) occupied.push([0,0,50,29])
  occupied.push([width-(full?61:48),0,width,full?202:48])
  const fits = (box:Bounds) => box[0]>=4 && box[1]>=4 && box[2]<=width-4 && box[3]<=height-4 &&
    !occupied.some(other=>box[0]<other[2] && box[2]>other[0] && box[1]<other[3] && box[3]>other[1])
  ctx.textAlign='left'
  ctx.textBaseline='middle'
  ctx.lineJoin='round'
  const textLabel = (text:string,x:number,y:number,color:string) => {
    const box:Bounds=[x-3,y-7,x+ctx.measureText(text).width+3,y+7]
    if (!fits(box)) return false
    ctx.lineWidth=3.4
    ctx.strokeStyle=mapGround
    ctx.strokeText(text,x,y)
    ctx.fillStyle=color
    ctx.fillText(text,x,y)
    occupied.push(box)
    return true
  }
  const floorLabels: MapLandmark[] = []
  const placeMarker = (marker:Marker) => {
    const x=ox+marker.x*scale, y=oz+marker.z*scale
    if (x<8 || y<8 || x>width-8 || y>height-8) return
    const r=marker.kind==='station'?13:marker.kind==='exit'||marker.kind==='bike'?8:6
    const box:Bounds=[x-r,y-8,x+r,y+8]
    const symbolVisible=fits(box)
    if (symbolVisible) {
      drawMarker(ctx,marker,x,y)
      occupied.push(box)
    } else if (marker.kind==='exit') {
      const distance=Math.hypot(x-px,y-py)
      if (distance<1 || distance>26) return
      const dx=(x-px)/distance*9, dy=(y-py)/distance*9
      const shifted:Bounds=[box[0]+dx,box[1]+dy,box[2]+dx,box[3]+dy]
      if (!fits(shifted)) return
      ctx.strokeStyle=markerColors.exit
      ctx.lineWidth=1
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+dx,y+dy)
      ctx.stroke()
      drawMarker(ctx,marker,x+dx,y+dy)
      occupied.push(shifted)
    }
    if (scene.floor && (!symbolVisible || floorLabels.some(label=>
      label.name===marker.name && Math.hypot(x-label.x,y-label.z)<70))) return
    if (marker.kind!=='station' && marker.kind!=='place' && !(full && scene.floor)) return
    ctx.textAlign='left'
    ctx.font=marker.kind==='station'?'720 12px system-ui':'650 11px system-ui'
    const name=localizePlace(marker.name)
    const w=ctx.measureText(name).width
    const gap=marker.kind==='station'?15:10
    const positions=[[x+gap,y],[x-w-gap,y],[x-w/2,y-18],[x-w/2,y+18],[x-w/2,y-28],[x-w/2,y+28]]
    for (const [lx,ly] of positions) {
      if (textLabel(name,lx,ly,markerColors[marker.kind])) {
        if (scene.floor) floorLabels.push({name:marker.name,x,z:y})
        return
      }
    }
  }
  for (const marker of scene.markers) if (marker.kind==='station') placeMarker(marker)
  const exits = scale>=.49 ? scene.markers.filter(marker=>marker.kind==='exit').sort((a,b)=>
    Math.hypot(a.x-player.x,a.z-player.z)-Math.hypot(b.x-player.x,b.z-player.z)) : []
  for (const exit of exits.slice(0,2)) placeMarker(exit)
  const bikes=scene.markers.filter(marker=>marker.kind==='bike')
  for(const bike of bikes) placeMarker(bike)
  const roadNames = new Set<string>()
  const maxRoads=full?Math.max(5,Math.floor(width*height/26000)):3
  ctx.textAlign='left'
  ctx.font=full?'600 11px system-ui':'600 10px system-ui'
  for (const {name:source,x,z} of scene.roadLabels) {
    if (roadNames.size >= maxRoads) break
    const name=localizePlace(source)
    if (roadNames.has(name)) continue
    const tx=ox+x*scale, ty=oz+z*scale
    if (tx<16 || tx>width-16 || ty<18 || ty>height-18) continue
    const lx=tx-ctx.measureText(name).width/2
    if (textLabel(name,lx,ty-10,'#d0dcd4') || textLabel(name,lx,ty+10,'#d0dcd4')) roadNames.add(name)
  }
  for (const exit of exits.slice(2)) placeMarker(exit)
  for (const marker of scene.markers) {
    if (marker.kind!=='station' && marker.kind!=='exit' && marker.kind!=='bike') placeMarker(marker)
  }
  if (px>=0 && py>=0 && px<=width && py<=height) drawPlayer(ctx,px,py,player.heading)
  if (caption) {
    ctx.textAlign='left'
    ctx.fillStyle='#edf4ed'
    ctx.font='750 11px system-ui'
    ctx.fillText(caption,12,15)
  }
  drawScale(ctx,height,scale,full)
}
