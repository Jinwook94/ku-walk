import {scienceFace} from './ku-sci-signs'
import {Color} from 'three'
import type {ScienceContext} from './ku-sci-types'
import {union,unionFloor,unionLevel,shopLevel} from './ku-sci-f-layout'
import {frame,lettering,stone,glass,silver,metal,red,black,white,cream,yellow} from './ku-sci-f-shapes'

export function drawUnion({geo,tile}:ScienceContext){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const batch=tile(...union.at(23,5)),base=unionLevel(ground)
  const f=frame(batch,union.at,base),{front,box,bar,vertex:v}=f
  const taupe=new Color('#ada49c'),lining=new Color('#474846')
  const end=48.2
  box(0,3.02,0,10.3,-3,3.36,taupe)
  box(3.02,12.7,1.55,10.3,-3,3.36,lining)
  box(12.7,end,0,10.3,-3,3.36,stone)
  box(14,18,10,18,-3,14.9,stone)
  box(18,31,10,15,-3,14.9,taupe)
  box(0,end,0,10.3,3.36,14.85,taupe)
  box(-.52,end+.52,-.75,10.5,2.61,3.16,silver)
  box(-.66,3.02,-1.21,0,2.45,3.16,silver)
  for(let j=0;j<4;j++)box(j*.88,j*.88+.018,-1.223,-1.21,2.45,3.16,metal)
  box(-.4,end+.4,-.48,10.5,14.83,15.13,white)
  box(12,35,2,7,15.14,16.25,metal)
  for(let j=0;j<3;j++){
    const low=4.12+j*3.61
    for(let i=0;i<12;i++){
      const u=i*4+.29
      front.glass(u,u+3.41,low,low+2.16,glass,2,.045,.24)
      if(i<2||i>7)f.face(end,10.3,0,10.3).glass(u,u+3.41,low,low+2.16,glass,2,.05,.23)
    }
    for(const side of [f.face(0,10.3,0,0),f.face(end,0,end,10.3)]){
      side.glass(.8,9.5,low,low+2.16,glass,2,.05,.2)
    }
  }
  for(let i=0;i<=116;i++){
    const u=i*end/116,foot=4.1+3.34*Math.max(0,1-u/16)
    box(u-.026,u+.026,-.63,-.36,3.17,15.67,silver)
    box(u-.043,u+.043,-.77,-.62,foot,12.48,red)
    box(u-.043,u+.043,-.77,-.62,13.66,14.97,red)
  }
  for(const a of [0,end])for(let i=0;i<=24;i++){
    const d=i*.43,l=a?end:-.5
    box(l,l+.5,d-.03,d+.03,3.55,15.45,silver)
    box(a?end+.5:-.65,a?end+.65:-.5,d-.05,d+.05,4.5,14.95,red)
  }
  for(let i=1;i<32;i++)box(1.5*i,1.5*i+.018,-.764,-.75,2.61,3.16,metal)
  box(0,end,-.64,-.55,15.47,15.64,silver)
  for(let i=0;i<7;i++){
    const a=14+4*i
    front.surface(a,a+3.5,.77,2.39,metal,.014,6)
    front.glass(a+.065,a+3.435,.84,2.32,i<4?glass:black,1,.05,.37)
  }
  // F08: recessed aluminium sliders, projecting sill and awning brackets.
  for(let i=0;i<7;i++){
    const u=14+4*i
    for(const x of [u+.87,u+1.75,u+2.63])box(x-.024,x+.024,-.094,-.048,.81,2.35,silver)
    box(u-.04,u+3.54,-.18,0,.7,.78,taupe)
    box(u,u+3.5,-.14,0,2.39,2.45,metal)
    if(i%2===0){
      box(u-.43,u-.33,-.91,0,2.53,2.61,metal)
      box(u-.41,u-.35,-.87,-.14,2.48,2.53,white)
      const post=u-.38
      bar(v(post,0,2.26),v(post,-.54,2.54),.022,metal)
      // F081: perpendicular pennants read from either direction.
      box(post-.01,post+.01,-.83,-.23,.85,2.47,white)
      for(const h of [.85,2.3])box(post-.016,post+.016,-.83,-.23,h,h+.16,red)
      for(const side of [-1,1]){
        for(const [j,ch] of [...'주정차금지'].entries()){
          const bottom=2.04-j*.236,x=post+.019*side
          scienceFace(batch,ch,'#ab343b',v(x,-.53-.12*side,bottom),v(x,-.53+.12*side,bottom),.235)
        }
      }
    }
  }
  // Low planter between the stair return and first window.
  box(13.31,17.42,-.41,0,-1,.015,black)
  for(let i=0;i<17;i++){
    const u=13.35+i*.235
    bar(v(u,-.19,0),v(u+.09,-.22,.14+.07*Math.sin(i)),.089,i%2?new Color('#536037'):new Color('#445331'))
  }
  // Recessed glazing, landing, vending machine and tactile strips.
  box(3.02,12.7,-1.25,1.55,-2,0,cream)
  box(12.7,13.3,-1.25,.01,-2,3.3,metal)
  box(3.02,12.7,-1.22,1.55,2.43,2.57,metal)
  for(const u of [3.52,6,8.4,10.8]){
    box(u,u+.32,.15,.49,2.38,2.42,white,22)
  }
  for(const u of [3.4,5.25,7.2,9.15,11.1]){
    box(u,u+.05,1.39,1.55,0,2.58,metal)
  }
  front.glass(3.35,12.58,.04,2.42,black,1,-1.49,.36)
  box(2.86,2.96,-.39,0,2.34,2.43,metal)
  box(2.8,3.02,-.47,-.27,2.3,2.48,white)
  box(2.84,2.98,-.48,-.47,2.32,2.46,black)
  for(const a of [7.4,8.7,10]){
    front.surface(a,a+1.23,.08,2.46,new Color('#374748'),-1.45,22,.5)
    box(a+.09,a+.126,1.32,1.47,.75,1.4,silver)
  }
  box(11.52,12.52,.48,1.48,.02,1.99,new Color('#117043'))
  box(11.58,12.46,.45,.48,.92,1.87,white)
  for(let i=0;i<4;i++)box(11.58,12.46,.42,.45,1+i*.22,1.045+i*.22,red)
  for(let i=0;i<5;i++){
    const d=-1.25-.296*i
    box(7.25,13,d-.296,d,-1.65,-.115*(i+1),cream)
  }
  for(const d of [-1.18,.99])box(8.1,11,d,d+.27,.004,.018,yellow,59)
  const h=(u:number)=>unionFloor(u,-2,ground)!-base
  const point=(u:number,d:number,y:number)=>v(u,d,h(u)+y)
  batch.quad(point(0,-2.9,0),point(7,-2.9,0),point(7,-1.2,0),point(0,-1.2,0),cream,[0,1,0],21)
  box(7,7.25,-2.9,-1.2,-1.6,0,cream)
  for(const d of [-2.9,-1.2]){
    batch.quad(v(0,d,-1.8),v(7,d,-1.8),point(7,d,0),point(0,d,0),stone,front.normal,21)
    for(let i=0;i<=(d===-1.2?36:48);i++){
      const u=.15*i
      bar(point(u,d,0),point(u,d,.99),i%10?.011:.032,silver)
    }
    for(const y of [.1,.72,.99])bar(point(0,d,y),point(d===-1.2?5.4:7.25,d,y),.025,silver)
  }
  for(let i=0;i<=10;i++)bar(v(7.25,-2.9+i*.165,0),v(7.25,-2.9+i*.165,1),.016,silver)
  bar(v(7.25,-2.9,1),v(7.25,-1.25,1),.03,silver)
  lettering(f,'송현스퀘어',.57,-.055,1.99,.276,black)
  lettering(f,'Student Union',2.08,-.055,2.16,.067,black)
  lettering(f,'학생회관',2.08,-.055,2.01,.112,black)
  // West shop, photographed from the junction with the engineering road.
  const shop=frame(batch,union.at,shopLevel(ground))
  for(let i=0;i<4;i++)shop.box(42,47,-.65-i*.333,i?-.65-(i-1)*.333:.01,-1.6,-.13*i,stone)
  for(const u of [42.4,44.85])shop.box(u,u+.28,-.54,.01,.02,2.77,white)
  shop.front.glass(42.68,44.84,.02,2.48,black,1,.055,.48)
  shop.box(42.38,45.18,-.81,.02,2.43,2.94,white)
  lettering(shop,'DDORANG',42.71,-.835,2.53,.276,red)
  shop.box(45.25,48.2,-1,.03,2.25,2.39,red)
  shop.front.glass(45.3,48.1,.74,2.24,glass,1,.062,.6)
}
