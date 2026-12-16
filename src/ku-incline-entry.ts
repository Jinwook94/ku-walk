import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { exitOneIncline, inclineGlobes, inclinePines, plantedBankY, inclinePoint, inclineY } from './ku-exit-one-approach-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { drawPineStand } from './ku-law-pines'
import { tube } from './traffic-fixtures'

const iron=new Color('#50555d'),stone=new Color('#626461'),trim=new Color('#929388')
const metal=new Color('#666766'),red=new Color('#aa3036')
const grey=new Color('#a8a89c')

export function drawInclineEntry(batch:GeometryBatch,geo:Geography) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const at=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=inclinePoint(s,d)
    return [x,inclineY(s,d,ground)+y,z]
  }
  const [x,z]=inclinePoint(0,0),[a,b]=inclinePoint(-1,0)
  const normal:Normal=[a-x,0,b-z]
  const facing=(s:number,d:number)=>new Wall(batch,at(s,d,0),at(s,d+1,0),normal,2)
  const {start,end,divider,stops,half}=exitOneIncline
  const count=Math.ceil((end-start)/1.52)
  for(let i=0;i<=count;i++) {
    const s=start+i*(end-start)/count,next=s+(end-start)/count
    tube(batch,at(s,divider,0),at(s,divider,.93),.031,metal)
    tube(batch,at(s,divider,0),at(s,divider,.055),.065,stone)
    for(const [d,h] of [[divider,.93],[divider-.079,.66],[half-.235,.79]]) {
      if(i<count) tube(batch,at(s,d,h),at(next,d,h),.027,metal)
      if(d!==divider) {
        const mount=d<divider ? divider : half-.135
        tube(batch,at(s,d,h),at(s,d,h-.17),.014,metal)
        tube(batch,at(s,d,h-.17),at(s,mount,h-.17),.014,metal)
      }
      if(!i || i===count) {
        // The tube returns to the post in a half circle.
        const r=d===divider?.135:.078
        const bend=(step:number)=>at(s+(i?1:-1)*r*Math.sin(step*Math.PI/8),d,h-r+r*Math.cos(step*Math.PI/8))
        for(let j=0;j<8;j++)tube(batch,bend(j),bend(j+1),.026,metal)
      }
    }
  }
  // Two opal globes above the planting on the left of the incline.
  const opal=new Color('#e9e6d8')
  for(const [s,d] of inclineGlobes){
    const [x,z]=inclinePoint(s,d)
    const y=inclineY(s,-half,ground)
    const post=(h:number):Vertex=>[x,y+h,z]
    tube(batch,post(Math.min(-.2,ground(x,z)-y-.1)),post(1.12),.055,iron)
    tube(batch,post(1.07),post(1.16),.061,metal,.109)
    for(let i=0;i<10;i++){
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10
      tube(batch,post(1.28-.17*Math.cos(a)),post(1.28-.17*Math.cos(b)),.17*Math.sin(a),opal,.17*Math.sin(b),16)
    }
  }
  for(const d of stops) {
    // A low battered stone with clipped corners and a small bevel at the crown.
    const base=at(3.33,d,0)
    const rim=(w:number,l:number,y:number)=>{
      const c=.054
      return [[-w+c,l],[w-c,l],[w,l-c],[w,-l+c],[w-c,-l],[-w+c,-l],[-w,-l+c],[-w,l-c]]
        .map(([u,v]):Vertex=>[base[0]+normal[2]*u+normal[0]*v,base[1]+y,base[2]-normal[0]*u+normal[2]*v])
    }
    const rings=[rim(.35,.19,-.065),rim(.35,.19,.064),rim(.308,.152,.352),rim(.291,.138,.365)]
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      for(let k=1;k<rings.length;k++){
        const lo=rings[k-1],hi=rings[k]
        const dx=lo[j][0]-lo[i][0],dz=lo[j][2]-lo[i][2],len=Math.hypot(dx,dz)
        const tilt=[0,0,.14,.82][k],scale=Math.sqrt(1-tilt*tilt)/len
        batch.quad(lo[i],lo[j],hi[j],hi[i],iron,[-dz*scale,tilt,dx*scale],21)
      }
      batch.tri([base[0],base[1]+.365,base[2]],rings[3][i],rings[3][j],iron,[0,1,0],21)
    }
  }
  const wall=facing(3.31,half)
  wall.fixture(0,1.11,-.14,.74,-1.64,0,stone,21,8)
  wall.fixture(-.015,1.13,.74,.817,-1.65,.02,trim,21)
  wall.fixture(1.11,2.18,-.12,.65,-1.64,0,stone,21,8)
  const sign=facing(3.04,4.18)
  for(const side of [-.46,.46]) {
    for(const offset of [-.11,.235])tube(batch,at(3.04+offset,4.18+side,0),at(3.105,4.18+side,1.12),.018,iron)
    sign.fixture(side-.036,side+.036,-.035,.027,-.26,.14,iron)
  }
  sign.fixture(-.247,.247,0,.083,-.115,.115,red)
  sign.fixture(-.17,.17,.083,.129,-.087,.087,red)
  sign.fixture(-.225,-.177,.026,.065,.115,.118,new Color('#e9b547'))
  const pines=inclinePines.map(([s,d,height],i)=>({
    point:inclinePoint(s,d),height,radius:.145+.01*(i%3),lean:.45*Math.sin(i*2+.6),
    reach:i===0?3.05:2.14+.055*height,
    baseY:d>half ? plantedBankY(s,d,ground)-.06 : ground(...inclinePoint(s,d)),
  }))
  drawPineStand(batch,geo,pines,pines.length,'incline')

  wall.fixture(.29,.82,.817,.899,-1.04,-.08,grey,21)
  wall.fixture(.283,.827,.893,.91,-1.047,-.073,trim,21)
}
