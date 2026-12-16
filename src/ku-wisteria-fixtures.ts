import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { blueBin, plazaBin, plazaCabinet, wisteriaPoint } from './ku-wisteria-layout'

const shell=new Color('#84282f'),red=new Color('#ad3942'),steel=new Color('#b5b3a7')
const edge=new Color('#848887'),rubber=new Color('#22252a'),black=new Color('#141a1b')
const glass=new Color('#34424c'),light=new Color('#ccdadc'),blue=new Color('#216488')
const products=['#853735','#33536b','#668674','#dad2ba','#aa6933','#527696'].map(hex=>new Color(hex))

// The face in H4wgoQcVuohyvV6lyL2haw, -77 degrees, has two dark displays
// and a common projecting red hood. The products cannot be read at this range.
function twinCabinet(w:Wall) {
  w.fixture(0,2.04,-.115,.09,-.44,.435,edge)
  w.fixture(0,2.04,.09,2.14,-.48,.45,shell)
  w.fixture(-.075,2.115,2.095,2.22,-.54,.63,red)
  w.fixture(-.03,2.07,2.209,2.248,-.51,.58,shell)
  for(const x of [0,1.01]) {
    const l=x+.04,r=x+1
    w.fixture(l,r,.13,2.08,.45,.49,rubber)
    w.surface(l+.022,r-.022,.18,2.06,edge,.501,6)
    w.surface(l+.042,r-.042,1.13,2.04,glass,.509,22,1.66)
    for(let row=0;row<3;row++) {
      const y=1.17+row*.282
      w.fixture(l+.045,r-.045,y,y+.028,.51,.535,light)
      for(let k=0;k<7;k++) {
        const a=l+.067+k*.121,b=a+.081
        const tint=products[(row*5+Math.floor(x)*2+Math.floor(k/2))%products.length]
        w.surface(a,b,y+.055,y+.217,tint,.521,6)
        w.surface(a+.006,b-.006,y+.124,y+.162,light,.531,6)
        w.surface(a+.018,b-.018,y+.217,y+.241,steel,.524,6)
        w.surface(a+.015,b-.015,y+.032,y+.052,rubber,.524,6)
      }
    }
    w.surface(l+.04,r-.04,.59,1.102,glass,.514,6)
    w.fixture(r-.26,r-.07,.672,1.046,.515,.562,rubber)
    w.surface(r-.235,r-.095,.948,1.01,blue,.568,22)
    w.surface(r-.214,r-.117,.875,.891,steel,.569,6)
    w.fixture(l+.115,r-.115,.297,.546,.502,.56,black)
    w.surface(l+.139,r-.139,.335,.456,glass,.57,6)
    w.fixture(l+.1,r-.1,.281,.309,.54,.60,steel)
    for(let i=0;i<4;i++) w.surface(l+.084,r-.084,.184+i*.022,.194+i*.022,rubber,.512,6)
  }
  for(const s of [-1,1]) {
    const p=s===1?2.04:0
    w.side(p+s*.006,.22,2.07,-.395,.435,s,glass,6)
    for(let i=0;i<6;i++) w.side(p+s*.012,.33+i*.035,.344+i*.035,-.29,.29,s,rubber,6)
  }
}

// Two rounded waste openings opposite the cabinet in the February 2024 view.
function twinBin(batch:GeometryBatch,y:number) {
  const {u,d}=plazaBin
  const xyz=(a:number,b:number,h:number):Vertex=>{
    const [x,z]=wisteriaPoint(u+a,d+b)
    return [x,y+h,z]
  }
  const [x,z]=wisteriaPoint(u,d),[qx,qz]=wisteriaPoint(u+1,d)
  const axisX=qx-x,axisZ=qz-z
  const normal=(s:number,c:number):Normal=>[-axisZ*s,c,axisX*s]
  for(const center of [-.26,.26]) {
    const l=center-.253,r=center+.253
    for(let j=0;j<16;j++) {
      const a=j*Math.PI/16,b=a+Math.PI/16
      const point=(across:number,t:number)=>xyz(across,.28*Math.cos(t),.857+.253*Math.sin(t))
      const lip=j===2||j===6||j===9||j===13
      const open=(j>2&&j<6)||(j>9&&j<13)
      const n=normal(Math.cos((a+b)/2),Math.sin((a+b)/2))
      const strip=(left:number,right:number,tint:Color)=>
        batch.quad(point(left,a),point(right,a),point(right,b),point(left,b),tint,n,6)
      if(open) {
        strip(l,l+.076,edge)
        strip(l+.076,r-.076,black)
        strip(r-.076,r,edge)
      } else strip(l,r,lip?edge:steel)
      for(const side of [-1,1]) {
        const p=side>0?r:l
        batch.tri(xyz(p,0,.855),point(p,a),point(p,b),shell,[side*axisX,0,side*axisZ],6)
      }
    }
  }
}

export function wisteriaFixtures(batch:GeometryBatch,wall:Wall,floor:(u:number,d:number)=>number) {
  const {u,d}=plazaCabinet
  const base=floor(u,d)
  twinCabinet(wall.segment([u,d-1.02],[u,d+1.02],base))
  const [x,z]=wisteriaPoint(blueBin.u,blueBin.d)
  const binBase=floor(blueBin.u,blueBin.d)
  const at=(h:number):Vertex=>[x,binBase+h,z]
  tube(batch,at(-.09),at(.58),.218,blue,.272,16)
  tube(batch,at(.57),at(.634),.283,edge,.283,16)
  for(let i=0;i<16;i++) {
    const p=(a:number):Vertex=>[x+.27*Math.cos(a),binBase+.623,z+.27*Math.sin(a)]
    batch.tri(at(.623),p((i+1)*Math.PI/8),p(i*Math.PI/8),rubber,[0,1,0],6)
  }
  const y=floor(plazaBin.u,plazaBin.d)
  const bin=wall.segment([plazaBin.u-.52,plazaBin.d],[plazaBin.u+.52,plazaBin.d],y)
  for(const a of [0,.52]) {
    bin.fixture(a,a+.513,-.10,.18,-.28,.28,edge)
    bin.fixture(a,a+.513,.18,.85,-.28,.28,shell)
    bin.fixture(a,a+.513,.827,.862,-.29,.29,steel)
    bin.surface(a+.026,a+.489,.22,.785,red,.284,6)
    bin.surface(a+.141,a+.374,.658,.69,steel,.29,6)
  }
  twinBin(batch,y)
}
