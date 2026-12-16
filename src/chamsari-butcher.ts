import {ExtrudeGeometry,Mesh,Shape,type Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {butcherRow,butcherPoint,butcherShop,butcherFloor as floor,cut,core,mid,width,depth,start,end,back,
  count,run,tread,dining,salon,ping,patio} from './chamsari-butcher-layout'
import {drawButcher} from './chamsari-butcher-front'

function shell(k:RowKit){
  const {box,grey,wall,silver,dark,lamp}=k
  const shape=new Shape()
  shape.moveTo(cut,0);shape.lineTo(core,0);shape.lineTo(core,back)
  shape.lineTo(width,back);shape.lineTo(width,depth);shape.lineTo(0,depth);shape.lineTo(0,cut);shape.closePath()
  const slab=new ExtrudeGeometry(shape,{depth:.182,bevelEnabled:false})
  k.resources.push(slab)
  const bottom=floor(-1),top=floor(5)
  box(wall,width-.074,depth/2,(top+bottom)/2,.148,depth,top-bottom)
  box(wall,width/2,depth-.08,(top+bottom)/2,width,.16,top-bottom)
  k.underFloor(wall,(cut+width)/2,.08,width-cut,.16,bottom,floor(0),.182)
  k.underFloor(wall,.08,(depth+cut)/2,.16,depth-cut,bottom,floor(0),.182)
  box(wall,mid,back,(top+bottom)/2,width-core,.162,top-bottom)
  for(let n=-1;n<=5;n++){
    const y=floor(n),mesh=new Mesh(slab,n===-1?k.wood:k.ivory)
    mesh.rotation.x=-Math.PI/2;mesh.position.y=y-.182;k.g.add(mesh)
    if(n===5){box(grey,mid,back/2,y-.091,width-core,back,.182);break}
    const a=n%2?end:0,b=n%2?back:start
    box(grey,mid,(a+b)/2,y-.091,width-core,b-a,.182)
    box(lamp,mid,(a+b)/2,y+3.013,.665,.221,.048)
    const l=n>0&&n%2===0?start-.16:0,r=n%2?end+.16:back
    k.underFloor(wall,core,(l+r)/2,.162,r-l,y,floor(n+1),.182)
    box(wall,mid,(start+end)/2,y+1.645,.16,end-start+.32,3.29)
    if(n===4)break
    const u=mid+(n%2?-.843:.843),rail=mid+(n%2?-1.552:1.552)
    for(let i=0;i<count;i++){
      const d=start+run*(i+.5),t=tread(n,d)
      box(grey,u,d,t-.108,1.598,run,.216)
      box(dark,u,d+(n%2?.108:-.108),t-.009,1.598,.026,.018)
      box(silver,rail,d,t+.915,.04,.264,.044)
      if(i%3===0)box(silver,rail,d,t+.455,.039,.039,.91)
    }
  }
  box(wall,mid+.843,start-.08,floor(4)+1.645,1.598,.16,3.29)
  box(wall,mid+.843,end+.08,bottom+1.645,1.598,.16,3.29)
}
function rooms(k:RowKit){
  const {box,round,silver,dark,lamp,red,wood,glass}=k
  const velvet=k.paint('#873126'),blue=k.paint('#153899'),felt=k.paint('#17558a')
  for(const n of [-1,0]){
    const y=floor(n)
    box(wood,width/2,16.75,y+.491,width,1.012,.982)
    box(silver,width/2,16.75,y+1.004,width,1.012,.044)
    for(const [u,d] of dining){
      round(dark,u,d,y+.35,.142,.7)
      if(n===0){
        round(silver,u,d,y+.724,.673,.05)
        round(dark,u,d,y+.76,.289,.033)
        round(silver,u,d,y+2.292,.087,1.571)
        round(dark,u,d,y+1.491,.198,.094)
      }else{
        box(wood,u,d,y+.74,1.39,.804,.085)
        box(velvet,u,d,y+.79,.378,.815,.015)
        round(k.gold,u,d,y+2.497,.256,.292)
      }
      for(const s of [-1,1])for(const t of [-1,1]){
        round(dark,u+s*.361,d+t*.718,y+.202,.138,.404)
        round(n?velvet:s>0?blue:red,u+s*.361,d+t*.718,y+.438,.217,.068)
      }
      box(lamp,u,d+.53,y+3.031,.763,.196,.041)
    }
  }
  for(const d of salon){
    const y=floor(1)
    box(wood,.56,d,y+.487,.765,1.469,.974)
    box(silver,.357,d,y+1.738,.122,1.219,1.439)
    box(glass,.435,d,y+1.738,.034,1.16,1.38)
    for(const s of [-1,1])box(lamp,.454,d+s*.615,y+1.738,.068,.05,1.45)
    round(silver,1.599,d,y+.231,.14,.462)
    box(dark,1.599,d,y+.531,.78,.714,.171)
    box(dark,1.972,d,y+.872,.147,.714,.705)
  }
  for(const d of ping){
    const y=floor(2)
    box(felt,3.302,d,y+.731,1.524,2.74,.058)
    box(k.ivory,3.302,d,y+.763,.014,2.74,.006)
    box(dark,3.302,d,y+.839,1.697,.025,.152)
    for(const s of [-1,1])for(const t of [-1,1])box(dark,3.302+s*.647,d+t*1.19,y+.351,.06,.06,.702)
    box(lamp,3.302,d,y+3.018,1.525,.18,.06)
  }
  for(const d of patio){
    round(dark,-.777,d,25.378,.234,.706)
    round(silver,-.777,d,25.762,.526,.051)
    round(dark,-.777,d,25.794,.265,.026)
    for(const s of [-1,1])for(const t of [-1,1]){
      const u=-.777+s*.409
      round(t===1?blue:red,u,d+t*.512,25.224,.152,.396)
      round(dark,u,d+t*.512,25.441,.161,.042)
    }
  }
}
export function addButcher(world:Group){
  const {ax,az}=butcherRow
  function kit(u:number,d:number,ax:number,az:number){
    const [x,z]=butcherPoint(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=kit(0,0,ax,az),left=kit(0,depth,-az,ax),right=kit(width,0,az,-ax)
  const bevel=kit(0,cut,(ax-az)/Math.SQRT2,(az+ax)/Math.SQRT2)
  const rear=kit(width,depth,-ax,-az)
  shell(k);rooms(k)
  bevel.underFloor(k.wall,cut/Math.SQRT2,.08,cut*Math.SQRT2,.16,floor(-1),floor(0),.182)
  k.box(k.wood,-.765,(cut+12)/2,24.905,1.53,12-cut,.24)
  k.box(k.grey,-.5,14.7,24.88,1,5.4,.234)
  k.box(k.grey,(width+cut)/2,-.28,24.88,width-cut,.56,.234)
  bevel.box(k.tile,cut/Math.SQRT2,-.417,24.88,cut*Math.SQRT2,.834,.234)
  drawButcher(k,left,bevel,right,rear)
  const kits=[k,left,bevel,right,rear]
  for(const m of kits){m.g.name=butcherShop.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
