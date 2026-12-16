import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Anchor = readonly [x:number,z:number]
type Banner = {
  west:Anchor
  east:Anchor
  clearance:number
  height:number
  back?:Parameters<typeof anamSign>[0]
  key:Parameters<typeof anamSign>[0]
}

// The north faces are visible in the September 2026 panorama looking south.
// Use a separate set of tie points for each cloth so the street stays open underneath.
export const chamsariBanners:readonly Banner[] = [
  {west:[-551.5,424.6],east:[-539.5,423.2],clearance:4.42,height:.86,key:'chamsariSecondPlace'},
  {west:[-549.9,445.0],east:[-537.0,440.7],clearance:4.57,height:.86,key:'chamsariEncore'},
  {west:[-549.5,453.2],east:[-537.1,450.0],clearance:4.57,height:.83,key:'chamsariGonggal'},
  {west:[-550.3,465.6],east:[-536.2,467.3],clearance:4.71,height:.82,key:'chamsariKickoff'},
  {west:[-549.0,487.7],east:[-536.5,491.2],clearance:4.65,height:.82,key:'chamsariHomeCrowd'},
  {west:[-549.7,499.7],east:[-534.3,499.0],clearance:4.69,height:.81,key:'chamsariScoreboard'},
  {west:[-540.97,688.36],east:[-529.42,687.92],clearance:4.35,height:1.01,key:'chamsariExam',back:'chamsariReturn'},
]

const cloth=new Color('#fff9ef')
const cord=new Color('#60514e')
const clip=new Color('#ab9a86')

function rope(batch:GeometryBatch,a:Vertex,b:Vertex,width:number,tint:Color) {
  const half=width*.5
  batch.quad([a[0],a[1]-half,a[2]],[b[0],b[1]-half,b[2]],
    [b[0],b[1]+half,b[2]],[a[0],a[1]+half,a[2]],tint,[0,0,1],6)
  batch.quad([a[0],a[1],a[2]+half],[b[0],b[1],b[2]+half],
    [b[0],b[1],b[2]-half],[a[0],a[1],a[2]-half],tint,[0,1,0],6)
}

export function chamsariBannerMesh(batch:GeometryBatch,geo:Geography,banner:Banner,storefrontCount:number) {
  const {west,east,height,clearance,key}=banner
  const dx=east[0]-west[0],dz=east[1]-west[1]
  const span=Math.hypot(dx,dz)
  const base=geo.meshHeight(west[0]+dx*.5,west[1]+dz*.5)
  const clothStart=1.55/span,clothEnd=1-1.28/span
  const normal:Normal=[dz/span,0,-dx/span]
  const inverse:Normal=[-normal[0],0,-normal[2]]
  const label=anamSign(key,storefrontCount)
  const back=banner.back?anamSign(banner.back,storefrontCount):label
  const reverse=(u:number)=>banner.back?u:1-u
  const point=(u:number,v:number,offset:number):Vertex=>{
    const t=clothStart+(clothEnd-clothStart)*u
    const curve=Math.sin(Math.PI*u)
    const ripple=Math.sin(u*Math.PI*4.9+v*.6)*.036
    return [west[0]+dx*t+offset*normal[0],
      base+clearance+height*v-.12*curve+.22*(u-.5)+.021*curve*Math.cos(u*8),
      west[1]+dz*t+offset*normal[2]+curve*(.095+ripple)]
  }

  // UVs extend across the full cloth. Keeping one strip per fold allows the
  // far face to carry separate artwork or show the print through the cloth.
  const strips=12
  for(let i=0;i<strips;i++){
    const a=i/strips,b=(i+1)/strips
    const nw=point(a,0,.006),ne=point(b,0,.006),se=point(b,1,.006),sw=point(a,1,.006)
    batch.tri(ne,nw,sw,cloth,normal,37,label,[[1-b,0],[1-a,0],[1-a,1]])
    batch.tri(ne,sw,se,cloth,normal,37,label,[[1-b,0],[1-a,1],[1-b,1]])
    const bnw=point(a,0,-.008),bne=point(b,0,-.008),bse=point(b,1,-.008),bsw=point(a,1,-.008)
    batch.tri(bnw,bne,bse,cloth,inverse,37,back,[[reverse(a),0],[reverse(b),0],[reverse(b),1]])
    batch.tri(bnw,bse,bsw,cloth,inverse,37,back,[[reverse(a),0],[reverse(b),1],[reverse(a),1]])
  }

  for(const [u,anchor] of [[0,west],[1,east]] as const){
    const top=point(u,1,0),bottom=point(u,0,0)
    const tie:Vertex=[anchor[0],top[1]+.28,anchor[1]]
    const lowTie:Vertex=[anchor[0],bottom[1]+.14,anchor[1]]
    rope(batch,tie,top,.027,cord)
    rope(batch,lowTie,bottom,.019,cord)
    rope(batch,top,[top[0],top[1]-.10,top[2]],.068,clip)
    rope(batch,bottom,[bottom[0],bottom[1]+.09,bottom[2]],.067,clip)
  }
}
