import {Color} from 'three'
import type {GeometryBatch,Vertex} from './meshes'
import {sections,type Print} from './ku-sci-banners'
import {printStyle} from './ku-sci-signs'
import {tube} from './traffic-fixtures'

const thread=new Color('#b9b7ac'), steel=new Color('#858789'), paper=new Color('#ffffff')

// Points run left to right as seen from the walkway. Keep the anchors
// vertical while the printed cloth follows the sag between the ties.
export function rack(batch:GeometryBatch,a:Vertex,b:Vertex,rows:readonly Print[],gap=false){
  const height=rows.length===4?5.38:4.68
  const dx=b[0]-a[0],dz=b[2]-a[2],length=Math.hypot(dx,dz)
  const point=(t:number,h:number):Vertex=>[a[0]+dx*t,a[1]+(b[1]-a[1])*t+h,a[2]+dz*t]
  const line=(p:Vertex,q:Vertex,r:number)=>tube(batch,p,q,r,steel,r,5)
  for(const end of [0,1]){
    const inner=end+(end?-.31:.31)/length
    for(const t of [end,inner])line(point(t,-.42),point(t,height),.043)
    for(let h=.6;h<height;h+=.73)line(point(end,h),point(inner,h),.019)
  }
  if(rows.length===3)line(point(0,height),point(1,height),.04)
  rows.forEach((name,i)=>{
    const inset=({notice:.018,prize:.126,eastContact:.064,startup:.104,summit:.046,slopeTop:.18,slopeContact:.19} as Partial<Record<Print,number>>)[name]??.068
    const sag=name==='summit'?.29:name==='startup'?.14:.06
    const top=height-.08-i*1.055-((gap&&i===3||rows.length===3&&i===2)?.62:0)
    const bottom=top-.93
    const edge=(t:number,h:number)=>point(inset+(1-2*inset)*t,h-4*t*(1-t)*sag)
    for(const t of [0,1])for(const y of [bottom,top])
      tube(batch,point(t,y),edge(t,y),.012,thread,.012,3)
    for(let j=0;j<sections;j++){
      const u=j/sections,v=(j+1)/sections
      batch.quad(edge(u,bottom),edge(v,bottom),edge(v,top),edge(u,top),paper,
        [-dz/length,0,dx/length],15,printStyle(batch.scienceSignBase,name,j),1,1)
    }
  })
}
