import {Color,InstancedMesh,Matrix4,MeshBasicMaterial,MeshLambertMaterial,SphereGeometry} from 'three'
import type {RowKit} from './ku-anam138'

export function clawMachines(k:RowKit,y:number,cabinets:readonly {u:number,d:number,face:number}[]){
  const {box,silver,dark,ivory}=k
  const glass=k.paint("#b5eaff",.089)
  const led=['#ff72d9','#63efff','#a982ff','#fff9ed'].map(color=>new MeshBasicMaterial({color}))
  const pink=k.paint('#e48dad')
  k.resources.push(...led)
  const geo=new SphereGeometry(1,9,7),mat=new MeshLambertMaterial()
  // Each cabinet has one control ball and nine seven-part plush figures.
  const toys=new InstancedMesh(geo,mat,cabinets.length*(1+9*7))
  const transform=new Matrix4(),tint=new Color()
  let index=0
  function oval(x:number,b:number,d:number,w:number,h:number,l:number,color:string){
    transform.makeScale(w,h,l).setPosition(x,b,-d)
    toys.setMatrixAt(index,transform);toys.setColorAt(index++,tint.set(color).multiplyScalar(.58))
  }
  for(const [i,{u,d,face:s}] of cabinets.entries()){
    const edge=led[i%3],front=u+s*.366
    box(i%3?ivory:pink,u,d,y+.373,.748,.9,.717)
    box(led[3],u,d,y+.75,.746,.907,.053)
    box(glass,u-s*.363,d,y+1.328,.025,.909,1.129)
    box(glass,front,d,y+1.338,.014,.857,1.104)
    box(ivory,u,d,y+1.962,.761,.921,.157)
    box(edge,front+s*.025,d,y+1.947,.024,.821,.067)
    box(dark,front+s*.017,d,y+.336,.034,.378,.276)
    box(edge,front+s*.037,d,y+.493,.013,.409,.023)
    box(led[(i+1)%3],u+s*.41,d,y+.768,.108,.606,.054)
    box(dark,u+s*.418,d-.163,y+.846,.022,.024,.131)
    oval(u+s*.418,y+.924,d-.163,.046,.047,.046,'#e44968')
    for(const a of [-1,1]){
      box(glass,u,d+a*.439,y+1.328,.727,.014,1.111)
      box(edge,front,d+a*.431,y+1.324,.036,.035,1.121)
      box(led[(i+2)%3],u-s*.365,d+a*.432,y+1.324,.037,.035,1.121)
    }
    for(const a of [-1,1]){
      box(edge,u,d+a*.46,y+1.962,.691,.019,.061)
      box(edge,u,d+a*.46,y+.713,.716,.019,.041)
      box(led[3],u,d+a*.46,y+.163,.702,.019,.041)
    }
    box(led[3],u,d,y+1.874,.517,.699,.029)
    const hook=d+.18*Math.cos(i),b=y+1.583+.092*Math.sin(i)
    box(dark,u,hook,(b+y+1.91)/2,.018,.018,y+1.91-b)
    box(silver,u,hook,b,.107,.086,.089)
    for(const a of [-1,1]){
      box(silver,u+a*.066,hook,b-.075,.026,.025,.16,a*.59)
      box(silver,u+a*.078,hook,b-.176,.024,.025,.107,-a*.612)
    }
    for(let j=0;j<9;j++){
      const x=u+s*((j%3)-1)*.202,z=d+(Math.floor(j/3)-1)*.254
      const v=y+.949+.068*Math.cos(i*3+j),color=['#ffa6c4','#fff4c3','#98d0fa','#b5ecd4','#d7aff5'][(i+j)%5]
      oval(x,v-.092,z,.095,.111,.098,color)
      oval(x,v+.054,z,.101,.094,.111,color)
      for(const a of [-1,1]){
        oval(x,v+.137,z+a*.068,.034,.045,.039,color)
        oval(x+s*.093,v+.063,z+a*.041,.011,.013,.011,'#322c33')
      }
      oval(x+s*.101,v+.027,z,.012,.01,.016,'#a0615d')
    }
  }
  if(index!==toys.count)throw new Error('Unexpected claw cabinet instance count '+index+' / '+toys.count)
  toys.computeBoundingSphere();k.g.add(toys);k.resources.push(toys,geo,mat)
}
