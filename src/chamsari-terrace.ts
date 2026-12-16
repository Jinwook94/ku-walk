import {ExtrudeGeometry,Mesh,Shape,type Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {drawWing} from './chamsari-terrace-front'
import {terraceRow,terracePoint,terraceShop,wingPoint,wings,floor as y,outline,tables,lip,door,depth,backLeft,right} from './chamsari-terrace-layout'

function gable(k:RowKit){
  const {box,dark,surface,lettering}=k
  box(dark,0,.018,y+3.479,2.849,1.556,2.128)
  for(let i=-9;i<=9;i++){
    const h=.915-.094*Math.abs(i)
    box(k.tile,i*.148,.04,y+4.53+h/2,.144,1.534,h)
  }
  for(const s of [-1,1]){
    box(dark,s*.779,-.011,y+5.048,1.898,1.897,.136,-s*.56)
    box(k.slate,s*.786,-.984,y+5.082,1.879,.112,.087,-s*.56)
    box(dark,s*1.456,-.977,y+4.722,.482,.121,.111,s*.26)
  }
  box(dark,0,.012,y+5.561,.172,2.228,.204)
  surface(0,-.779,y+3.481,2.8,2.082,c=>{
    k.gradient(c,2.8,2.082,'#cfafb1','#ebd2d4')
    c.fillStyle='#4b444c';c.fillRect(0,1.681,2.8,.401)
    lettering(c,'술과 안주가 맛있는 퓨전감성술집',1.4,.398,.132,2.349,'#504248')
    // Broad vertical strokes and the clipped corners on the pink sign.
    c.save();c.translate(.214,.676);c.scale(.006,.00428);c.fillStyle='#403941'
    const stroke=(x:number,z:number,w:number,h:number)=>c.fillRect(x,z,w,h)
    const wedge=(x:number,z:number,w:number,h:number)=>{
      c.beginPath();c.moveTo(x,z);c.lineTo(x+w,z);c.lineTo(x,z+h);c.fill()
    }
    stroke(0,0,21,97);stroke(39,0,19,97);stroke(20,29,21,17);stroke(20,81,21,16)
    stroke(66,0,23,100);wedge(39,78,-14,19)
    c.translate(101,0)
    stroke(0,0,43,16);stroke(0,0,18,97);stroke(0,39,39,16);stroke(0,81,44,16)
    stroke(49,0,16,98);stroke(40,39,14,16);stroke(72,0,19,100)
    c.translate(103,0)
    stroke(0,0,56,16);stroke(36,0,20,55);stroke(0,39,56,16)
    stroke(0,39,20,58);stroke(0,81,57,16);stroke(63,0,21,100);stroke(82,39,13,16)
    c.translate(103,0)
    c.beginPath();c.moveTo(33,0);c.lineTo(68,0);c.lineTo(56,16);c.lineTo(91,69)
    c.lineTo(65,69);c.lineTo(45,39);c.lineTo(25,69);c.lineTo(-1,69);c.closePath();c.fill()
    stroke(-2,81,94,17);c.restore()
    lettering(c,'B E T E R R A C E',1.4,1.348,.116,1.968,'#52464b')
    lettering(c,'SOJU · BEER · HIGHBALL · MAKGEOLLI',1.4,1.888,.131,2.694,'#fff3ee')
  })
}
function shell(k:RowKit){
  const {box,dark,wood}=k
  const plan=new Shape()
  for(const [i,[u,d]] of outline.entries()){
    if(i===0)plan.moveTo(u,d)
    else plan.lineTo(u,d)
  }
  plan.closePath()
  const slab=new ExtrudeGeometry(plan,{depth:.788,bevelEnabled:false})
  k.resources.push(slab)
  for(const [h,m] of [[0,wood],[3.496,k.tile],[4.225,dark]] as const){
    const mesh=new Mesh(slab,m)
    mesh.rotation.x=-Math.PI/2;mesh.position.y=y+h-.788;k.g.add(mesh)
  }
  box(wood,(backLeft+right)/2,depth-.076,y+1.606,right-backLeft,.152,3.212)
  for(const i of [3,5]){
    const [a,b]=outline[i],[u,d]=outline[(i+1)%outline.length]
    k.f.box(wood,(a+u)/2,y+1.482,-(b+d)/2,Math.hypot(u-a,d-b),2.964,.144,Math.atan2(d-b,u-a))
  }
  const panel=k.paint('#372a26')
  box(panel,.117,depth-.174,y+1.339,2.189,.066,2.681)
  for(let i=-6;i<=6;i++)box(dark,.117+.168*i,depth-.227,y+1.332,.017,.054,2.662)
  for(let i=0;i<4;i++)box(dark,0,1.272+i*1.075,y+2.598,7.971,.124,.211)
  box(wood,0,lip-.295,y-.511,door*2,.591,.74)
  for(const s of [-1,1])box(dark,s*door,lip,y+1.234,.132,.241,2.468)
  for(const [a,b] of tables){
    box(dark,a,b,y+.361,.223,.249,.722)
    box(wood,a,b,y+.749,1.241,.656,.073)
    for(const s of [-1,1]){
      box(dark,a,b+s*.517,y+.214,1.165,.313,.428)
      box(wood,a,b+s*.643,y+.573,1.188,.067,.339)
    }
    k.round(dark,a,b,y+2.403,.017,.627)
    k.round(k.lamp,a,b,y+2.087,.126,.176)
    for(const s of [-1,1])k.round(k.ivory,a+.423*s,b,y+.869,.053,.159)
  }
  box(k.grey,-2.739,2.586,y+.493,3.468,.449,.986)
  box(k.silver,-2.739,2.586,y+1.012,3.525,.483,.052)
  for(let i=0;i<14;i++){
    const a=-3.978+i*.156
    k.round(k.green,a,2.536,y+1.121,.052,.182)
    k.round(k.green,a,2.536,y+1.239,.028,.083)
  }
}
export function addTerrace(world:Group){
  const k=createRowKit(world,terraceRow),kits=[k]
  shell(k);gable(k)
  const [x,z]=terracePoint(0,lip)
  const entry=createRowKit(world,{...terraceRow,x,z})
  frontage(entry,-door,door,0.001,y,y+2.424)
  kits.push(entry)
  for(const {side,length} of wings){
    const [a,b]=terracePoint(...wingPoint(side,side,0))
    const wing=createRowKit(world,{...terraceRow,ax:a-terraceRow.x,az:b-terraceRow.z})
    drawWing(wing,side,length);kits.push(wing)
  }
  for(const m of kits){m.g.name=terraceShop.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
