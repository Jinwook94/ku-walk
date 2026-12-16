import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {draw49} from './chamsari-49-front'
import {row49,shop49,point49,floor49 as floor,width,depth,west,east,mid,start,end,count,run,
  step49,grill,pub,tables49} from './chamsari-49-layout'

function stairs(k:RowKit){
  const {box,wall,dark,grey,ivory,silver,lamp}=k
  const base=floor(-1),top=floor(8)
  for(const s of [-1,1])box(wall,mid+s*1.544,5.751,(base+top)/2,.168,11.33,top-base)
  box(wall,mid,11.41,(base+top)/2,3.14,.18,top-base)
  k.underFloor(grey,mid,1.495,3.06,2.99,base,floor(0),.184)
  for(let n=-1;n<=7;n++){
    const y=floor(n),h=floor(n+1)-y,up=n%2===0
    const a=up?.08:end,b=up?start:11.41
    box(ivory,mid,(a+b)/2,y-.092,3.08,b-a,.184)
    box(lamp,mid,(a+b)/2,y+h-.248,.772,.222,.047)
    if(n===7)break
    box(wall,mid,(start+end)/2,y+h/2,.156,end-start+.316,h)
    const x=mid+(up?.764:-.764),rail=mid+(up?1.341:-1.341)
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,t=step49(n,d)
      box(grey,x,d,t-.106,1.372,run,.212)
      box(dark,x,d+(up?-.116:.116),t-.012,1.372,.025,.024)
      if(i%3===0)box(silver,rail,d,t+.397,.031,.031,.794)
    }
    k.f.box(silver,rail,y+h/2+.826,-(start+end)/2,Math.hypot(end-start,h),.044,.044,Math.PI/2,Math.atan2(up?h:-h,end-start))
  }
  box(wall,mid-.764,end-.08,floor(7)+1.45,1.378,.16,2.9)
  for(let n=1;n<=7;n++){
    const front=n%2===0
    const sign=k.surface(mid,front?.181:11.309,floor(n)+1.55,.44,.49,c=>{
      k.gradient(c,.441,.49,'#333c43','#15212b')
      k.lettering(c,(n+1)+'F',.22,.247,.181,.402,'white')
    })
    if(front)sign.rotation.y=Math.PI
  }
}
function dining(k:RowKit){
  const {box,wood,silver,dark,ivory,lamp,grey}=k
  const leather=k.paint('#693428'),brass=k.paint('#9b7342'),timber=k.paint('#65402d')
  for(const [l,r,y] of [[0,west,pub],[east,width,grill]]){
    box(l===0?timber:grey,(l+r)/2,depth/2,y-.214,r-l,depth,.428)
    box(dark,(l+r)/2,depth/2,floor(1)-.126,r-l-.04,depth-.08,.252)
    for(let d=.82;d<10.1;d+=1.414){
      box(k.slate,(l+r)/2,d,y+3.512,r-l,.075,.128)
      box(lamp,(l+r)/2,d,y+3.433,1.444,.092,.052)
    }
    for(const x of [l+1.57,r-1.569]){
      box(grey,x,5.043,y+3.61,.142,9.968,.154)
      for(let d=1;d<10;d+=1.335)box(dark,x,d,y+3.61,.169,.054,.192)
    }
    for(let i=1;i<33;i++)box(dark,(l+r)/2,i*.31,y+.004,r-l,.008,.003)
    for(let i=1;i<8;i++)box(timber,l+(r-l)*i/8,5.024,y+.004,.008,9.95,.003)
    box(wood,(l+r)/2,10.343,y+.476,r-l,.79,.952)
    box(ivory,(l+r)/2,10.343,y+.988,r-l,.806,.072)
    box(timber,(l+r)/2,11.161,y+1.95,r-l,.146,3.9)
    for(let i=0;i<3;i++){
      box(wood,(l+r)/2,10.948,y+1.383+i*.576,r-l,.319,.08)
      for(let u=l+.4;u<r-.4;u+=.263)box(i===1?k.green:brass,u,10.903,y+1.554+i*.576,.121,.135,.284)
    }
  }
  for(const [u,d] of tables49){
    const san=u>east,y=san?grill:pub
    box(dark,u,d,y+.359,.186,.227,.718)
    box(san?silver:wood,u,d,y+.745,1.356,.812,.078)
    for(const a of [-1,1]){
      box(dark,u,d+a*.683,y+.193,1.342,.412,.386)
      box(leather,u,d+a*.683,y+.412,1.364,.423,.104)
      box(leather,u,d+a*.897,y+.659,1.36,.085,.637)
      k.round(ivory,u+a*.519,d,y+.822,.089,.076)
      k.round(a<0?k.red:k.leaf,u+a*.519,d,y+.864,.068,.014)
      const x=u+a*.482
      k.round(k.green,x,d+.212,y+.871,.041,.177)
      k.round(k.green,x,d+.212,y+1.01,.021,.112)
      k.round(ivory,x,d+.212,y+.87,.044,.091)
      k.round(silver,x,d+.212,y+1.066,.023,.02)
      for(const dz of [-.308,-.283])box(silver,u+a*.376,d+dz,y+.797,.257,.011,.009)
    }
    if(san){
      k.round(dark,u,d,y+.806,.283,.043)
      for(let i=-4;i<=4;i++)box(silver,u,d+i*.054,y+.832,2*Math.sqrt(.068-(i*.054)**2),.018,.016)
      k.round(silver,u,d,(floor(1)+y+1.414)/2,.083,floor(1)-y-1.77)
      k.round(brass,u,d,y+1.604,.178,.157)
    }else{
      box(dark,u,d,y+3.056,.028,.028,1.63)
      box(lamp,u,d,y+2.24,.437,.252,.092)
    }
  }
}
export function add49(world:Group){
  function kit(u:number,d:number,ax=row49.ax,az=row49.az){
    const [x,z]=point49(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=kit(0,0),left=kit(0,depth,-row49.az,row49.ax),right=kit(width,0,row49.az,-row49.ax)
  const back=kit(width,depth,-row49.ax,-row49.az),restaurant=kit(east,0)
  const {box,grey,wall}=k
  box(grey,width/2,depth/2,floor(8)+.175,width,depth,.35)
  box(wall,width/2,depth-.074,floor(0)+1.84,width,.184,4.22)
  for(const u of [west,east])box(wall,u,depth/2,floor(0)+1.85,.182,depth,4.267)
  for(const [l,r,y] of [[west,east,floor(0)-.074],[east,width,grill-.112]])
    box(grey,(l+r)/2,-.655,y-.185,r-l,1.31,.37)
  for(const u of [mid-2.57,mid+2.57])box(grey,u,depth/2,floor(0)-.233,2.042,depth,.466)
  for(let n=1;n<8;n++){
    for(const [l,r] of [[0,mid-1.54],[mid+1.54,width]])box(wall,(l+r)/2,depth/2,floor(n)-.112,r-l-.04,depth-.16,.224)
    box(wall,mid,12.938,floor(n)-.112,3.14,2.98,.224)
  }
  stairs(k)
  dining(k)
  draw49(k,left,right,back,restaurant)
  const kits=[k,left,right,back,restaurant]
  for(const m of kits){m.g.name=shop49.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
