import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const bark = new Color('#625f4d')
const leaves = ['#365128','#416333','#527337','#638043'].map(hex=>new Color(hex))

export function drawPrunedPine(batch:GeometryBatch,origin:Vertex,height:number,variation:number) {
  const at=(x:number,z:number,y:number):Vertex=>[origin[0]+x,origin[1]+y,origin[2]+z]
  tube(batch,at(0,0,0),at(.14,-.09,height*.86),.13,bark,.052,7)
  const crown=(x:number,z:number,y:number,radius:number,thickness:number)=>{
    const sample=(turn:number,pitch:number)=>at(x+Math.cos(turn)*Math.cos(pitch)*radius,z+Math.sin(turn)*Math.cos(pitch)*radius,y+Math.sin(pitch)*thickness)
    const normal=(turn:number,pitch:number):Normal=>[Math.cos(turn)*Math.cos(pitch),Math.sin(pitch),Math.sin(turn)*Math.cos(pitch)]
    for(let row=0;row<5;row++) for(let col=0;col<14;col++) {
      const p=-Math.PI*.5+Math.PI*row/5,q=p+Math.PI/5,a=col*Math.PI/7,b=a+Math.PI/7
      const tint=leaves[Math.min(3,Math.floor((row+variation%2)*.64))]
      batch.quad(sample(a,p),sample(b,p),sample(b,q),sample(a,q),tint,
        [normal(a,p),normal(b,p),normal(b,q),normal(a,q)],20)
    }
  }
  for(const [a,b,y,r] of [[-.51,-.17,.43,.64],[.39,.11,.60,.56],[-.26,.21,.75,.51],[.13,-.08,.93,.45]]) {
    tube(batch,at(.07,-.039,height*y-.22),at(a,b,height*y),.053,bark,.026,6)
    crown(a,b,height*y,r*(height*.21+.47),height*.125)
  }
}

// Broad forked pines trained along the building, with a shallow crown over the walk.
export function drawSpreadingPine(batch:GeometryBatch,origin:Vertex,height:number,variation:number,form:'single'|'multi'='single') {
  const scale=height/5.4
  const at=(u:number,v:number,y:number):Vertex=>[
    origin[0]+(.717*u-.697*v)*scale,origin[1]+y*scale,origin[2]+(.697*u+.717*v)*scale,
  ]
  const trunk=at(.08,0,1.25),fork=at(-.17,.09,2.11)
  if(form==='single') {
    tube(batch,origin,trunk,.156*scale,bark,.132*scale,9)
    tube(batch,trunk,fork,.133*scale,bark,.109*scale,8)
  }
  const foliage=['#253b22','#354a24','#415d2d','#557335'].map(value=>new Color(value))
  const cluster=(u:number,v:number,y:number,r:number,seed:number)=>{
    const rim=(i:number,lift:number,ratio:number)=>{
      const a=i*Math.PI/5
      const spread=r*ratio*(1+.15*Math.sin(3*a+seed)+.108*Math.sin(4*a-seed))
      return at(u+spread*Math.cos(a),v+spread*.78*Math.sin(a),y+lift*r+.074*Math.cos(3*a+seed))
    }
    for(let i=0;i<10;i++) {
      const a=rim(i,0,1),b=rim(i+1,0,1),c=rim(i+1,.27,.63),d=rim(i,.27,.63)
      const angle=(i+.5)*Math.PI/5+.771
      const n:Normal=[Math.cos(angle)*.69,.72,Math.sin(angle)*.69]
      batch.tri(b,a,at(u,v,y-.23*r),foliage[0],[0,-1,0],29)
      batch.quad(a,b,c,d,foliage[1+(i+seed)%2],n,29)
      batch.tri(d,c,at(u,v,y+.42*r),foliage[2+(i+seed)%2],[0,1,0],29)
      const tip=rim(i+.42,.01,1.22)
      batch.tri(a,tip,d,foliage[1+(i+seed)%3],n,29)
    }
  }
  for(const [i,[u,v,y]] of [[-1.91,.08,3.75],[1.78,.31,3.92],[-.92,-.57,4.50],[.73,-.39,4.79],[.10,.67,4.34]].entries()) {
    const elbow=at(u*.61,v*.47,y-.87)
    if(form==='multi') {
      // Each main stem rises from the root flare into its own branch pad.
      const low=at(u*.235+.047*Math.sin(i),v*.53,1.52+.16*Math.sin(i+variation))
      tube(batch,at(u*.066,v*.118,-.045),low,.113*scale,bark,.081*scale,8)
      tube(batch,low,elbow,.081*scale,bark,.049*scale,7)
      for(let k=0;k<4;k++) {
        const angle=k*1.57+i
        const x=u*.84+.53*Math.cos(angle),z=v+.61*Math.sin(angle),h=y-.57+.21*Math.cos(i+k)
        tube(batch,elbow,at(x,z,h),.027*scale,bark,.011*scale,5)
        cluster(x,z,h,.57+.12*Math.sin(i+k),variation+25+i*4+k)
      }
    } else tube(batch,fork,elbow,(i<2?.079:.065)*scale,bark,.044*scale,6)
    for(let j=0;j<5;j++) {
      const angle=j*2.4+variation*1.13+i
      const x=u+Math.cos(angle)*.72,z=v+Math.sin(angle)*.59,h=y+.16*Math.cos(j*3+i)
      tube(batch,elbow,at(x,z,h),.038*scale,bark,.013*scale,5)
      cluster(x,z,h,.77+.14*Math.sin(i+j),i*5+j+variation)
    }
  }
}
