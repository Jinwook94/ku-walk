import {CylinderGeometry,InstancedMesh,Matrix4,MeshLambertMaterial} from 'three'
import type {RowKit} from './ku-anam138'

export function stockShelves(k:RowKit,shelves:number[][],base:number){
  const {box,dark,silver,ivory,paint}=k
  const stock=['#bd2439','#376738','#eabf58','#ec652c','#2470a3','#cae2e8'].map(c=>paint(c))
  const cans:{x:number,y:number,z:number,h:number,r:number,material:typeof ivory}[]=[]
  for(const [a,b,l,r] of shelves){
    const m=(a+b)/2,d=(l+r)/2,w=b-a,t=r-l,along=t>w
    const span=Math.max(w,t),n=Math.floor(span/.208),levels=a<1||l>10?6:4
    box(dark,m,d,base+.096,w,t,.192)
    for(let j=0;j<levels;j++){
      const y=base+.214+j*.33
      box(silver,m,d,y,w,t,.043)
      for(let i=0;i<n;i++){
        const x=along?m:a+w*(i+.5)/n,z=along?l+t*(i+.5)/n:d
        const h=.164+.12*k.random(),material=stock[Math.floor(k.random()*stock.length)]
        if((j+Math.floor(i/4))%3===1){
          for(const dir of [-1,1]){
            const u=x+(along?dir*(w/2-.101):0),v=z+(along?0:dir*(t/2-.101))
            const part=(dy:number,radius:number,height:number,tone:typeof ivory)=>{
              cans.push({x:u,y:y+dy,z:v,h:height,r:radius,material:tone})
            }
            part(.022+h/2,.073,h,material)
            part(.022+h*.54,.074,.061,ivory)
            part(.027+h,.07,.01,silver)
            if(h<.222)part(.046+h,.034,.038,material)
          }
        }else{
          const size=span/n*.796
          box(material,x,z,y+.021+h/2,along?w-.091:size,along?size:t-.088,h)
          box(ivory,x,z,y+.084,along?w-.077:size*.88,along?size*.88:t-.068,.034)
          box(material,x,z,y+.022+h,along?w-.115:size*.65,along?size*.65:t-.12,.009)
        }
      }
    }
    for(const sign of [-1,1]){
      const tag=k.surface(m+(along?sign*(w/2+.005):0),d+(along?0:sign*(t/2+.005)),
        base+.214+(levels-1)*.165,span,(levels-1)*.33+.049,c=>{
          for(let j=0;j<levels;j++){
            c.fillStyle='#4b4945';c.fillRect(0,j*.33,span,.048)
            for(let i=0;i<n;i++){
              const x=i*span/n+.023,top=j*.33+.003
              c.fillStyle=i%4?'#f8f2d7':'#fccb33';c.fillRect(x,top,.117,.041)
              c.fillStyle='#202024';c.font='bold .026px sans-serif'
              c.fillText(['1,500','2,000','1,800','2+1'][i%4],x+.011,top+.032,.093)
            }
          }
        },.995,1,280)
      tag.rotation.y=along?sign*Math.PI/2:sign<0?0:Math.PI
    }
  }
  if(!cans.length)return
  const geometry=new CylinderGeometry(1,1,1,10),material=new MeshLambertMaterial()
  const rack=new InstancedMesh(geometry,material,cans.length),matrix=new Matrix4()
  for(const [i,c] of cans.entries()){
    rack.setMatrixAt(i,matrix.makeScale(c.r,c.h,c.r).setPosition(c.x,c.y,-c.z))
    rack.setColorAt(i,c.material.color)
  }
  rack.computeBoundingSphere()
  k.g.add(rack)
  k.resources.push(rack,geometry,material)
}
