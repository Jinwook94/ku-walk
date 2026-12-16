import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Ground = [number,number]
type Pave = (batch:GeometryBatch,outline:Ground[],lift:number,pigment:Color,kind:number)=>void

const pavers = new Color('#a6a396')
const tactile = new Color('#b89a51')
const asphalt = new Color('#676764')
const concrete = new Color('#9c998e')
const planting = new Color('#555c3e')

// The coordinates follow the kerbs in the aerial images. The break by 2039 is paved.
const medianSections = [
  [977,90.39],[992,88.22],[1016,83.58],[1032,80.51],[1043.7,78.26],
  [1053.1,76.47],[1072,72.91],[1096,68.25],[1113,66.33],[1137,63.39],
  [1153,61.37],[1177,58.56],[1184,57.72],
] as const

export function sadangDownhillMedianPlant(x:number,z:number,species:string) {
  if(!['무궁화','라일락','선주목','산수유'].includes(species) || z<54 || z>94)return false
  for(let i=1;i<medianSections.length;i++){
    const [ax,az]=medianSections[i-1],[bx,bz]=medianSections[i]
    if(x<ax||x>bx)continue
    const center=az+(bz-az)*(x-ax)/(bx-ax)
    return Math.abs(z-center)<2.72
  }
  return false
}

// Break the sidewalk at real side streets and around the tyre workshop apron.
const sidewalkSections = [
  [976.9,79.3,60.6],[1001,74.4,56.4],[1006.5,73.1,57.0],[1033.5,67.6,54.8],
  [1055.4,63.25,50.8],[1061.2,62.2,50.1],[1077.0,59.65,46.4],[1082.1,58.82,45.7],
  [1108.9,54.30,43.15],[1125.1,52.21,39.41],[1131.4,51.14,38.67],
  [1157.45,47.88,36.42],[1181.28,45.22,33.45],
] as const

export function sadangSchoolNorthStreet(geo:Geography,tile:(x:number,z:number)=>GeometryBatch,pave:Pave) {
  for(let i=1;i<sidewalkSections.length;i++) {
    const [ax,az,an]=sidewalkSections[i-1],[bx,bz,bn]=sidewalkSections[i]
    const batch=tile(ax,az)
    const alley=ax===1001||ax===1055.4||ax===1077.0||ax===1125.1
    pave(batch,[[ax,az],[bx,bz],[bx,bn],[ax,an]],alley?.156:.205,alley?asphalt:pavers,alley?4:36)
    if(alley)continue
    pave(batch,[[ax,az-.72],[bx,bz-.72],[bx,bz-.96],[ax,az-.96]],.224,tactile,9)
    pave(batch,[[ax,az],[bx,bz],[bx,bz-.18],[ax,az-.18]],.243,concrete,20)
  }
  // The narrow branches continue beyond the sidewalk before reaching local courts.
  pave(tile(1080,47),[[1077.0,59.65],[1082.1,58.82],[1080.77,47.68],[1088.24,35.46],
    [1086.35,34.39],[1077.65,46.86]],.174,asphalt,4)
  pave(tile(1129,43),[[1125.1,52.21],[1131.4,51.14],[1129.84,24.12],[1127.35,24.52]],.172,asphalt,4)
  for(let i=1;i<medianSections.length;i++) {
    const [ax,az]=medianSections[i-1],[bx,bz]=medianSections[i]
    const batch=tile(ax,az),half=1.43
    const gap=ax===1043.7
    pave(batch,[[ax,az-half],[bx,bz-half],[bx,bz+half],[ax,az+half]],gap?.171:.217,gap?pavers:planting,gap?36:3)
    if(gap)continue
    const length=Math.hypot(bx-ax,bz-az)
    for(const side of [-1,1]) {
      const d=half*side, inset=d-side*.155
      pave(batch,[[ax,az+d],[bx,bz+d],[bx,bz+inset],[ax,az+inset]],.242,concrete,20)
      const point=(x:number,z:number,lift:number):Vertex=>[x,geo.meshHeight(x,z)+lift,z]
      const normal:Normal=[(az-bz)/length*side,0,(bx-ax)/length*side]
      batch.quad(point(ax,az+d,.112),point(bx,bz+d,.112),point(bx,bz+d,.242),point(ax,az+d,.242),concrete,normal,20)
    }
  }
}
