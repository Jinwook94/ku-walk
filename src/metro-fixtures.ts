import {
  BoxGeometry, CanvasTexture, type Color, Group, InstancedMesh, Material, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Path, PlaneGeometry, Shape, ShapeGeometry, SRGBColorSpace, Vector3,
} from 'three'
import type { MetroStairs } from './metro-layout'

export type MetroBox = [x:number,y:number,z:number,w:number,h:number,d:number,angle?:number,roll?:number]

export class MetroFixtures {
  constructor(private readonly prepare?:(batches:Map<Material,MetroBox[]>)=>void | Map<MetroBox,Color>) {}

  private readonly cube = new BoxGeometry()
  private readonly batches = new Map<Material,MetroBox[]>()
  private readonly meshes: InstancedMesh[] = []

  box(material: Material, ...shape: MetroBox) {
    const batch = this.batches.get(material)
    if (batch) batch.push(shape)
    else this.batches.set(material,[shape])
  }

  attach(group: Group) {
    const colors = this.prepare?.(this.batches)
    const matrix = new Matrix4()
    const tilt = new Matrix4()
    const scale = new Vector3()
    for (const [material,items] of this.batches) {
      const mesh = new InstancedMesh(this.cube,material,items.length)
      for (const [index,[x,y,z,w,h,d,angle = 0,roll = 0]] of items.entries()) {
        matrix.makeRotationY(angle)
        if (roll) matrix.multiply(tilt.makeRotationZ(roll))
        matrix.scale(scale.set(w,h,d)).setPosition(x,y,z)
        mesh.setMatrixAt(index,matrix)
        const tint=colors?.get(items[index])
        if(tint) mesh.setColorAt(index,tint)
      }
      mesh.computeBoundingSphere()
      this.meshes.push(mesh)
      group.add(mesh)
    }
    this.batches.clear()
  }

  dispose() {
    for (const mesh of this.meshes) mesh.dispose()
    this.cube.dispose()
  }
}

function stairPosition(stair: MetroStairs,forward: number,side: number) {
  const dx = Math.sin(stair.angle)
  const dz = Math.cos(stair.angle)
  return {x:stair.x+forward*dx+side*dz,z:stair.z+forward*dz-side*dx}
}

export function inStairwell(stairs: MetroStairs[],x: number,z: number) {
  return stairs.some(stair => {
    if (stair.passage) return false
    const dx = Math.sin(stair.angle)
    const dz = Math.cos(stair.angle)
    const forward = (x-stair.x)*dx+(z-stair.z)*dz
    return forward > .45 && forward < 5.1 && Math.abs((x-stair.x)*dz-(z-stair.z)*dx) < 1.18
  })
}

export function metroSlab(outline: number[],stairs: MetroStairs[] = []) {
  const shape = new Shape()
  shape.moveTo(outline[0],-outline[1])
  for (let i = 2; i < outline.length; i += 2) shape.lineTo(outline[i],-outline[i+1])
  shape.closePath()
  for (const stair of stairs) {
    if (!stair.down || stair.passage) continue
    const opening = new Path()
    const corners = [stairPosition(stair,.47,-1.01),stairPosition(stair,4.92,-1.01),
                     stairPosition(stair,4.92,1.01),stairPosition(stair,.47,1.01)]
    opening.moveTo(corners[0].x,-corners[0].z)
    for (const {x,z} of corners.slice(1)) opening.lineTo(x,-z)
    opening.closePath()
    shape.holes.push(opening)
  }
  return new ShapeGeometry(shape).rotateX(-Math.PI/2)
}

export function metroSign(text: string,secondary: string,accent: string,width: number,height: number) {
  const image = document.createElement('canvas')
  image.width = 768
  image.height = 192
  const ctx = image.getContext('2d')!
  ctx.fillStyle = '#192626'
  ctx.fillRect(0,0,image.width,image.height)
  ctx.fillStyle = accent
  ctx.fillRect(25,24,12,144)
  ctx.fillStyle = '#fff'
  ctx.font = 'bold 68px system-ui, sans-serif'
  ctx.fillText(text,59,104,684)
  ctx.font = '500 31px system-ui, sans-serif'
  ctx.fillStyle = '#d5e2df'
  ctx.fillText(secondary,61,153,685)
  const texture = new CanvasTexture(image)
  texture.colorSpace = SRGBColorSpace
  const material = new MeshBasicMaterial({map:texture})
  const geometry = new PlaneGeometry(width,height)
  return {
    geometry,material,
    dispose() { geometry.dispose(); material.dispose(); texture.dispose() },
  }
}

export function buildStairs(group: Group,batch: MetroFixtures,stairs: MetroStairs[]) {
  const tread = new MeshStandardMaterial({color:'#8e8e83',roughness:.86})
  const rail = new MeshStandardMaterial({color:'#949d9f',roughness:.31,metalness:.62})
  const wall = new MeshStandardMaterial({color:'#b7b9b3',roughness:.8})
  const strip = new MeshBasicMaterial({color:'#d0ae40'})
  const railGeometry = new BoxGeometry(.055,.05,4.82)
  const signs: ReturnType<typeof metroSign>[] = []
  for (const stair of stairs) {
    const accent = stair.label.includes('4호선') ? '#1495be' : '#31a962'
    const sign = metroSign(stair.label,stair.passage ? '→  Pedestrian link' : stair.down ? '↓  Stairs' : '↑  Stairs',
      accent,stair.passage ? 3.4 : 2.75,.64)
    const board = new Mesh(sign.geometry,sign.material)
    board.position.set(stair.x,2.72,stair.z)
    board.rotation.y = stair.angle+Math.PI
    group.add(board)
    signs.push(sign)
    if (stair.passage) continue
    const slope = stair.down ? -1 : 1
    for (let i = 0; i < 14; i++) {
      const {x,z} = stairPosition(stair,.63+i*.30,0)
      batch.box(tread,x,slope*(i+.5)*.157-.09,z,1.99,.18,.31,stair.angle)
    }
    for (const side of [-1,1]) {
      const {x,z} = stairPosition(stair,2.71,side*1.085)
      batch.box(wall,x,stair.down ? -1.11 : .99,z,.16,2.26,4.34,stair.angle)
      for (const f of [.5,2.5,4.9]) {
        const edge = stairPosition(stair,f,side*1.05)
        batch.box(rail,edge.x,.53+Math.max(0,f-.5)*.46*slope,edge.z,.047,1.05,.047)
      }
      const handrailFrame = new Group()
      const handrail = new Mesh(railGeometry,rail)
      handrail.rotation.x = -.46*slope
      handrailFrame.rotation.y = stair.angle
      handrailFrame.position.set(x,1.05+1.02*slope,z)
      handrailFrame.add(handrail)
      group.add(handrailFrame)
    }
    const threshold = stairPosition(stair,.16,0)
    batch.box(strip,threshold.x,.008,threshold.z,2.07,.016,.25,stair.angle)

  }
  return () => {
    for (const material of [tread,rail,wall,strip]) material.dispose()
    for (const sign of signs) sign.dispose()
    railGeometry.dispose()
  }
}
