import {Color,CylinderGeometry,IcosahedronGeometry,InstancedMesh,Matrix4,MeshLambertMaterial,Object3D} from 'three'
import type {RowKit} from './ku-anam138'

// One instance batch per shape. All coordinates use the florist's local frame.
export function flowerPots(k:RowKit,y:number){
  const pots:Matrix4[]=[],leaves:Matrix4[]=[],petals:Matrix4[]=[]
  const potColors:Color[]=[],greens:Color[]=[],flowers:Color[]=[]
  const {random}=k,part=new Object3D()
  function transform(x:number,d:number,h:number,sx:number,sy:number,sz:number,spin=0,bend=0){
    part.position.set(x,y+h,-d)
    part.rotation.set(0,spin,bend,'YXZ')
    part.scale.set(sx,sy,sz)
    part.updateMatrix()
    return part.matrix.clone()
  }
  const palette=['#fb7c5a','#fff6c9','#ffd74d','#cd3982','#f99ab9','#9565bc','#fcfcff']
  function pot(x:number,d:number,base:number,scale:number,variant:number){
    const r=.106*scale,h=.164*scale
    pots.push(transform(x,d,base+h/2,r,h,r))
    potColors.push(new Color(['#aa5942','#434642','#ddd6c3','#353535'][variant%4]))
    for(let j=0;j<13;j++){
      const a=j*2.4,spread=r*(.23+random()*.58)
      leaves.push(transform(x+Math.cos(a)*spread,d+Math.sin(a)*spread,base+h+r*(.43+random()*.82),
        r*.34,r*(.81+random()*.59),r*.236,-a,random()*1.64-.82))
      greens.push(new Color().setHSL(.19+random()*.13,.33+random()*.37,.17+random()*.19))
    }
    for(let j=0;j<4;j++){
      const a=j*2.4+variant,bx=x+Math.cos(a)*r*.62,bd=d+Math.sin(a)*r*.62
      const t=base+h+r*(1.43+random()*.72)
      leaves.push(transform(bx,bd,(base+h+t)/2,.007,(t-base-h)*.65,.007))
      greens.push(new Color('#386236'))
      for(let i=0;i<6;i++){
        const b=i*Math.PI*.4,offset=i===5?0:r*.238
        petals.push(transform(bx+offset*Math.cos(b),bd+offset*Math.sin(b),t+(i===5?.006:0),r*.204,r*.126,r*.238,b,b*.3))
        flowers.push(new Color(i===5?'#e4aa21':palette[variant%palette.length]))
      }
    }
  }
  for(let j=0;j<3;j++){
    for(let i=0;i<3;i++)pot(-.408+i*.26,-.99+j*.275,.008,.78+random()*.42,i+3*j)
    for(let i=0;i<4;i++)pot(1.736+i*.226,-1.104+j*.238,-.222+.067*j,.72+random()*.29,2*i+j)
  }
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)pot(1.75+i*.27,-.235,.21+j*.406,.91,j+i)
  for(const u of [.332,2.13])for(let j=0;j<2;j++)for(let i=0;i<7;i++)
    pot(u,1.58+i*.396,.47+j*.648,1.21,i+j)
  const mat=new MeshLambertMaterial({color:0xffffff})
  k.resources.push(mat)
  function install(shape:CylinderGeometry|IcosahedronGeometry,matrices:Matrix4[],colors:Color[]){
    const mesh=new InstancedMesh(shape,mat,matrices.length)
    matrices.forEach((matrix,i)=>{
      mesh.setMatrixAt(i,matrix)
      mesh.setColorAt(i,colors[i].multiplyScalar(.71))
    })
    k.g.add(mesh)
    k.resources.push(mesh,shape)
  }
  install(new CylinderGeometry(1,.71,1,9),pots,potColors)
  install(new IcosahedronGeometry(1,0),leaves,greens)
  install(new IcosahedronGeometry(1,0),petals,flowers)
}
