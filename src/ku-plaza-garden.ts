import type { GeometryBatch } from './meshes'
import type { Geography } from './geo'
import { drawClippedCrown } from './ku-library-walk'
import { Color, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusWorld } from './ku-campus-layout'
import { plazaBenches, plazaSaplings } from './ku-plaza-garden-layout'
import { kuCampusBlockPavers, kuGateHerringbone } from './ku-street-materials'

export function pavePlazaGarden(pave:(ring:[number,number][],lift:number,c:Color,kind:number)=>void){
  const clay=new Color('#886453'), edging=new Color('#c1b9a8'), path=new Color('#998e7c')
  const turf=new Color('#697a38'), soil=new Color('#766347')
  const patch=(a:number,b:number,c:number,d:number,color:Color,k=kuGateHerringbone,h=.242)=>
    pave([campusWorld(a,b),campusWorld(c,b),campusWorld(c,d),campusWorld(a,d)],h,color,k)
  patch(-17,14.15,-4.56,31.3,clay)
  patch(3.36,14.15,16.6,31.3,clay)
  patch(16.6,28.13,30,31.3,clay)
  patch(-39,58,39,65,clay)
  for(const side of [-1,1]){
    const strip=(a:number,b:number,c:number,d:number,color:Color,k=kuGateHerringbone,h=.242)=>
      patch(side<0?-c:a,b,side<0?-a:c,d,color,k,h)
    strip(12.65,31.3,31,58,clay)
    strip(31,34.7,33.2,58,path,kuCampusBlockPavers)
    strip(12.65,31.3,13,58,edging,6,.254)
    strip(20.3,65,44,115.5,turf,0,.231)
    strip(20.3,65,23,115.5,path,kuCampusBlockPavers)
    strip(20.3,65,20.6,115.5,edging,6,.254)
    strip(30,34,30.35,57.98,edging,6,.254)
    strip(23.2,45,28.94,59.1,turf,0,.256)
    strip(23.2,43,30,45,path,kuCampusBlockPavers,.265)
  }
  // Long paths either side of the bench bays and short paved landings.
  patch(-37,65,-33,115.5,clay)
  patch(29.6,65,31.56,115.5,clay)
  patch(36.55,65,39.26,115.5,clay)
  for(const {u,v,width} of plazaBenches){
    patch(u-width*.5-.1,v-.99,u+width*.5+.1,v+.99,path,kuCampusBlockPavers,.267)
  }
  for(const [u,v] of plazaSaplings){
    patch(u-.61,v-.61,u+.61,v+.61,soil,0,.269)
  }
}

export function addPlazaSeats(fixtures:MetroFixtures,height:(u:number,v:number)=>number,
  matte:(color:string)=>Material){
  const wood=['#65361e','#723e25','#794629','#6b381e'].map(c=>matte(c))
  const granite=matte('#b4afa2'),metal=matte('#55514a'),oak=matte('#967450')
  for(const {u,v,width} of plazaBenches){
    const y=height(u,v)+.267
    const part=(m:Material,x:number,z:number,h:number,w:number,d:number,t:number)=>
      fixtures.box(m,u+x,y+h,-v-z,w,t,d)
    part(metal,0,0,.29,width-.75,.76,.12)
    for(let i=0;i<8;i++)part(wood[i%4],0,(i-3.5)*.117,.397,width-.8,.109,.12)
    for(const side of [-1,1]){
      const x=side*(width/2-.205)
      part(granite,x,0,.19,.41,.97,.54)
      part(metal,x+side*.207,0,.245,.013,.45,.14)
    }
  }
  for(const [x,v] of plazaSaplings){
    const y=height(x,v)+.27
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3
      fixtures.box(oak,x+.49*Math.cos(a),y+.73,-v-.49*Math.sin(a),.067,1.69,.067,a,.46)
    }
  }
}

// Low planting behind the outer seats. Keep the ventilation shafts and the
// paved access between the beds clear.
export function plantPlazaEdges(batch:GeometryBatch,geo:Geography){
  const colors=['#425526','#59602b','#8c2e39','#a43647','#6c3430','#4b592a'].map(c=>new Color(c))
  for(const side of [-1,1]){
    for(const [a,b] of [[69,79],[83,94],[98,112]]){
      for(let v=a;v<b;v+=1.24){
        const [x,z]=campusWorld(side*44.34,v)
        const i=Math.floor(v)
        drawClippedCrown(batch,[x,geo.meshHeight(x,z)+.58,z],.89,.57+.12*Math.cos(i),i,true,colors,1.23)
      }
    }
  }
}
