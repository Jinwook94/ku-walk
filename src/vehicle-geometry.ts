import {
  BoxGeometry, BufferGeometry, CylinderGeometry, Float32BufferAttribute, Quaternion,
  Vector3, type Vector3Tuple,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { vehicleSpecs, wheelPositions, type VehicleModel } from './vehicle-catalog'

export type VehicleSurface = 'paint' | 'satin' | 'trim' | 'glass' | 'rearGlass' | 'metal' | 'rubber' |
  'front' | 'rear' | 'stop' | 'reflector' | 'indicator' | 'reverse' | 'decals'

type Point = Vector3Tuple
export type VehicleEnd = -1 | 1
export type VehicleFascia = (end:VehicleEnd,x:number,y:number,offset:number)=>Point
type PanelPoint = (z:number,fraction:number,offset?:number)=>Point

function projectToFascia([ax,ay,az]:Point,[bx,by,bz]:Point,[cx,cy,cz]:Point) {
  const determinant=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
  if (Math.abs(determinant)<1e-7) return
  const left=Math.min(ax,bx,cx),right=Math.max(ax,bx,cx)
  const bottom=Math.min(ay,by,cy),top=Math.max(ay,by,cy)
  return (x:number,y:number)=>{
    if (x<left-1e-6||x>right+1e-6||y<bottom-1e-6||y>top+1e-6) return
    const u=((x-ax)*(cy-ay)-(y-ay)*(cx-ax))/determinant
    const v=((bx-ax)*(y-ay)-(by-ay)*(x-ax))/determinant
    if (u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6) return az+u*(bz-az)+v*(cz-az)
  }
}

export class VehicleGeometry {
  private readonly surfaces = new Map<VehicleSurface,BufferGeometry[]>()

  add(surface:VehicleSurface,geometry:BufferGeometry) {
    const mesh = geometry.index ? geometry.toNonIndexed() : geometry
    if (mesh !== geometry) geometry.dispose()
    if (surface !== 'decals') mesh.deleteAttribute('uv')
    const parts = this.surfaces.get(surface)
    if (parts) parts.push(mesh)
    else this.surfaces.set(surface,[mesh])
  }

  box(surface:VehicleSurface,center:Point,size:Point) {
    this.add(surface,new BoxGeometry(...size).translate(...center))
  }

  triangles(surface:VehicleSurface,points:Point[],uv?:number[]) {
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new Float32BufferAttribute(points.flat(),3))
    if (uv) geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
    geometry.computeVertexNormals()
    this.add(surface,geometry)
  }

  polygon(surface:VehicleSurface,points:Point[],reverse=false,uv?:number[]) {
    const indices:number[] = []
    for (let i=1;i<points.length-1;i++) indices.push(0,reverse ? i+1 : i,reverse ? i : i+1)
    this.add(surface,makeGeometry(points,indices,uv))
  }

  rows(surface:VehicleSurface,rows:Point[][],reverse=false) {
    if (rows.length < 2) return
    const indices:number[] = []
    const width = rows[0].length
    for (let r=0;r<rows.length-1;r++) for (let c=0;c<width-1;c++) {
      const a=r*width+c, b=a+1, d=a+width, e=d+1
      if (reverse) indices.push(a,b,d,b,e,d)
      else indices.push(a,d,b,b,d,e)
    }
    this.add(surface,makeGeometry(rows.flat(),indices))
  }

  line(surface:VehicleSurface,points:Point[],radius:number,sides=5) {
    const up=new Vector3(0,1,0), delta=new Vector3(), orientation=new Quaternion()
    const from=new Vector3(), to=new Vector3()
    for (let i=1;i<points.length;i++) {
      from.set(...points[i-1])
      to.set(...points[i])
      delta.subVectors(to,from)
      const length=delta.length()
      if (length < .0005) continue
      orientation.setFromUnitVectors(up,delta.divideScalar(length))
      const geometry=new CylinderGeometry(radius,radius,length+radius*.5,sides,1,true)
      from.lerp(to,.5)
      this.add(surface,geometry.applyQuaternion(orientation).translate(from.x,from.y,from.z))
    }
  }

  take() {
    const result = new Map<VehicleSurface,BufferGeometry>()
    for (const [surface,parts] of this.surfaces) {
      const geometry = parts.length === 1 ? parts[0] : mergeGeometries(parts)!
      if (parts.length > 1) for (const part of parts) part.dispose()
      geometry.computeBoundingSphere()
      result.set(surface,geometry)
    }
    this.surfaces.clear()
    return result
  }
}

function makeGeometry(points:Point[],indices:number[],uv?:number[]) {
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(points.flat(),3))
  if (uv) geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export const lerp = (a:number,b:number,t:number) => a+(b-a)*t
const clamp = (value:number,min=0,max=1) => Math.max(min,Math.min(max,value))

function sample<T extends readonly [number,...number[]]>(stations:readonly T[], z:number):T {
  const j=stations.findIndex(row=>row[0]>=z)
  if (j===0) return stations[0]
  if (j<0) return stations[stations.length-1]
  const previous=stations[j-1],next=stations[j]
  const span=next[0]-previous[0]
  const t=(z-previous[0])/span,t2=t*t,t3=t2*t
  function tangent(index:number,axis:number) {
    const before=stations[Math.max(index-1,0)],at=stations[index],after=stations[Math.min(index+1,stations.length-1)]
    const beforeSpan=at[0]-before[0],afterSpan=after[0]-at[0]
    if (!beforeSpan) return (after[axis]-at[axis])/afterSpan
    if (!afterSpan) return (at[axis]-before[axis])/beforeSpan
    const left=(at[axis]-before[axis])/beforeSpan,right=(after[axis]-at[axis])/afterSpan
    return left*right>0 ? 2*left*right/(left+right) : 0
  }
  const values=previous.slice(1).map((value,i)=>
    value+(next[i+1]-value)*(3*t2-2*t3)+span*((t3-2*t2+t)*tangent(j-1,i+1)+(t3-t2)*tangent(j,i+1)),
  )
  return [z,...values] as unknown as T
}

function stationsBetween(start:number,end:number,step:number,features:readonly number[]) {
  const count=Math.ceil((end-start)/step)
  const grid=Array.from({length:count+1},(_,i)=>lerp(start,end,i/count))
  return [...new Set([...grid,...features.filter(z=>z>start&&z<end)])].sort((a,b)=>a-b)
}

export function vehicleBody(model:VehicleModel,detail:boolean,mesh:VehicleGeometry,far=false) {
  const spec=vehicleSpecs[model]
  const axles=wheelPositions(model).filter(wheel=>wheel.side===1)
  const archHeight=(z:number)=>{
    const axle=axles.find(wheel=>Math.abs(z-wheel.z)<spec.arch)
    return axle ? axle.y+Math.sqrt(spec.arch**2-(z-axle.z)**2) : 0
  }
  const half=spec.length*.5
  const sideAt=(z:number,y:number,side:number,offset=0):Point=>{
    const [,width,crown,shoulder,sill]=sample(spec.body,z)
    const t=clamp((y-sill)/(shoulder-sill))
    let wall=width*(.925+.092*t-.018*t**5)
    if (y>shoulder) wall=lerp(wall,width*.78,clamp((y-shoulder)/(crown-shoulder)))
    if (model==='ioniq-5') {
      const crease=clamp(.53+(.94-z)*.156,.57,.94)
      const inset=clamp((1.30-Math.abs(z-.04))/.3)
      wall-=inset*.030*Math.max(0,1-Math.abs(y-crease)/.16)
    }
    return [side*(wall+offset),y,z]
  }
  const bodyZ=stationsBetween(-half,half,detail ? .068 : far ? .48 : .22,[
    ...spec.body.map(row=>row[0]),
    ...axles.flatMap(({z,y})=>{
      const [, , , ,sill]=sample(spec.body,z)
      const opening=Math.sqrt(spec.arch**2-(y-sill)**2)
      const count=detail ? 22 : far ? 4 : 8
      return Array.from({length:count+1},(_,i)=>z+opening*Math.cos(i*Math.PI/count))
    }),
  ])
  const top:Point[][]=[]
  const wings:Point[][][]=[[],[]]
  for (const z of bodyZ) {
    const [,w,crown,shoulder,sill]=sample(spec.body,z)
    const verticalCurve=model==='ioniq-5' ? .016 : .031
    top.push([
      sideAt(z,shoulder,-1),[-w*.962,lerp(crown,shoulder,.77),z],[-w*.88,lerp(crown,shoulder,.36),z],
      [-w*.61,crown-verticalCurve,z],[-w*.30,crown-verticalCurve*.35,z],[0,crown,z],
      [w*.30,crown-verticalCurve*.35,z],[w*.61,crown-verticalCurve,z],
      [w*.88,lerp(crown,shoulder,.36),z],[w*.962,lerp(crown,shoulder,.77),z],sideAt(z,shoulder,1),
    ])
    const lower=Math.max(sill,archHeight(z))
    const ys=[lower,lerp(lower,shoulder,.26),lerp(lower,shoulder,.54),lerp(lower,shoulder,.76),shoulder]
    for (const [i,s] of [-1,1].entries()) {
      const row=ys.map(y=>sideAt(z,y,s))
      wings[i].push(s<0 ? row : row.reverse())
    }
  }
  const shell=[top,...wings]
  const faces=new Map<VehicleEnd,NonNullable<ReturnType<typeof projectToFascia>>[]>()
  for (const strip of shell) for (const row of strip) for (const point of row) {
    const [x,y,z]=point
    const blend=clamp((Math.abs(z)-half+.48)/.48)**2
    const corner=.105*(Math.abs(x)/(spec.width*.5))**2.7
    const lower=.079*clamp((.48-y)/.24)**2
    point[2]-=Math.sign(z)*blend*(corner+lower)
  }
  for (const strip of shell) mesh.rows('paint',strip)
  for (const end of [-1,1] as const) {
    const index=end>0 ? bodyZ.length-1 : 0
    const path=[...wings[0][index].slice(0,-1),...top[index],...wings[1][index].slice(1)]
    // Triangulate between a curved bumper perimeter and a centre point in the plane of the face.
    const hub:Point=[0,(path[0][1]+top[index][5][1])*.5,end*half]
    const samples:NonNullable<ReturnType<typeof projectToFascia>>[]=[]
    function triangle(a:Point,b:Point,c:Point) {
      const sample=projectToFascia(a,b,c)
      if (sample) samples.push(sample)
    }
    for (let i=0;i<path.length;i++) {
      const next=path[(i+1)%path.length]
      mesh.polygon('paint',[hub,path[i],next],end>0)
      triangle(hub,path[i],next)
    }
    for (const strip of shell) for (let i=0;i<strip.length-1;i++) {
      if (Math.max(end*bodyZ[i],end*bodyZ[i+1])<half-.65) continue
      const a=strip[i],b=strip[i+1]
      for (let j=0;j<a.length-1;j++) {
        triangle(a[j],b[j],a[j+1])
        triangle(a[j+1],b[j],b[j+1])
      }
    }
    faces.set(end,samples)
  }
  mesh.box('trim',[0,.235,0],[spec.width*.64,.15,spec.length-.55])

  for (const {z:axle,y} of axles) for (const side of [-1,1]) {
    const [, , , ,sill]=sample(spec.body,axle)
    const minAngle=Math.asin((sill-y)/spec.arch)
    const points=detail?22:10
    const rows=Array.from({length:points+1},(_,i)=>{
      const angle=lerp(Math.PI-minAngle,minAngle,i/points)
      const heights=[spec.arch,spec.arch+.038].map(radius=>[
        axle+radius*Math.cos(angle),Math.max(sill,y+radius*Math.sin(angle)),
      ])
      return heights.map(([z,h])=>sideAt(z,h,side,.008))
    })
    mesh.rows(model==='ioniq-5'?'trim':'paint',rows,side>0)
  }
  for (const side of [-1,1]) {
    const rear=axles[0].z+spec.arch-.038,front=axles[1].z-spec.arch+.041
    const z=stationsBetween(rear,front,detail ? .12 : .28,[])
    mesh.rows('trim',z.map(at=>[sideAt(at,.245,side,.009),sideAt(at,.298,side,.008)]),side>0)
  }
  const endAt:VehicleFascia=(end,x,y,offset)=>{
    const wrap=.11*(Math.abs(x)/(spec.width*.5))**2.6
    let outer=half-.235-wrap
    for (const project of faces.get(end)!) {
      const depth=project(end*x,y)
      if (depth!==undefined) outer=Math.max(outer,end*depth)
    }
    return [end*x,y,end*(outer+offset)]
  }
  const panelAt:PanelPoint=(z,fraction,offset=.002)=>{
    const index=bodyZ.findIndex(station=>station>=z)
    const left=Math.max(index-1,0),right=Math.max(index,0)
    const progress=left===right ? 0 : (z-bodyZ[left])/(bodyZ[right]-bodyZ[left])
    const position=(fraction+1)*(top[0].length-1)*.5
    const a=Math.floor(position),b=Math.ceil(position)
    const point:[number,number,number]=[0,0,0]
    for (const axis of [0,1,2] as const) point[axis]=lerp(
      lerp(top[left][a][axis],top[left][b][axis],position-a),
      lerp(top[right][a][axis],top[right][b][axis],position-a),progress,
    )
    point[1]+=offset
    return point
  }
  return {sideAt,endAt,panelAt}
}

export function vehicleCabin(model:VehicleModel,detail:boolean,mesh:VehicleGeometry,far=false) {
  const spec=vehicleSpecs[model], levels=spec.cabin
  const [windshieldStart,windshieldEnd]=spec.frontWindow ?? [model==='carnival' ? .51 : model==='ioniq-5' ? .53 : .47,levels.at(-1)![0]-.023]
  const [rearStart,rearEnd]=spec.rearWindow ?? [levels[0][0]+.04,model==='carnival' ? -2.19 : model==='ioniq-5' ? -1.805 : -.85]
  const breaks=[rearStart,rearEnd,windshieldStart,windshieldEnd]
  const zs=stationsBetween(levels[0][0],levels.at(-1)![0],detail ? .075 : far ? .39 : .23,[
    ...levels.map(row=>row[0]),...breaks,
  ])
  const tile=(z:number,side:number,t:number,offset=0):Point=>{
    const [,base,y,rail,roof]=sample(levels,z)
    return [side*(lerp(base,rail,t)+offset),lerp(y,roof-.026,t)+offset*.22,z]
  }
  const roof=(z:number,u:number):Point=>{
    const [, , ,rail,high]=sample(levels,z)
    const taper=Math.abs(u)**3
    return [u*rail,high-taper*.026,z]
  }
  const spans=(first:number,last:number) => [first,...zs.filter(z=>z>first&&z<last),last]
  for (const [i,start] of [levels[0][0],...breaks].entries()) {
    const end=[...breaks,levels.at(-1)![0]][i]
    const glass=i===1||i===3
    const range=spans(start,end)
    if (glass) {
      mesh.rows('paint',range.map(z=>[-1,-.92].map(u=>roof(z,u))))
      mesh.rows(i===1 ? 'rearGlass' : 'glass',range.map(z=>[-.92,-.6,0,.6,.92].map(u=>roof(z,u))))
      mesh.rows('paint',range.map(z=>[.92,1].map(u=>roof(z,u))))
    } else mesh.rows('paint',range.map(z=>[-1,-.65,0,.65,1].map(u=>roof(z,u))))
  }
  for (const side of [-1,1]) {
    const gaps=[levels[0][0],...spec.glass.flat(),levels.at(-1)![0]]
    for (let i=0;i<gaps.length-1;i++) {
      const range=spans(gaps[i],gaps[i+1])
      const reverse=side>0
      if (i%2===0) {
        const surface=model==='carnival'&&i===2?'satin':i>2&&i<gaps.length-2?'trim':'paint'
        mesh.rows(surface,range.map(z=>[tile(z,side,0),tile(z,side,1)]),reverse)
      } else {
        mesh.rows('paint',range.map(z=>[tile(z,side,0),tile(z,side,.115)]),reverse)
        mesh.rows('glass',range.map(z=>[tile(z,side,.115),tile(z,side,.865)]),reverse)
        mesh.rows('paint',range.map(z=>[tile(z,side,.865),tile(z,side,1)]),reverse)
      }
    }
    if (detail) for (const t of [.113,.87]) {
      const windows=spans(spec.glass[0][0],spec.glass.at(-1)![1])
      mesh.line(model==='sonata-the-edge'&&t<.5?'metal':'trim',windows.map(z=>tile(z,side,t,.006)),.008)
    }
  }
  return tile
}
