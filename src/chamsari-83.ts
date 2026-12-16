import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {draw83} from './chamsari-83-front'
import {row83,shop83,point83,width,depth,core,mid,floor83 as floor,step83,start,end,count,run} from './chamsari-83-layout'

function stairwell(k:RowKit){
  const {box,ivory,wall,grey,lamp,dark,silver}=k
  const span=width-core
  for(let n=0;n<=5;n++){
    const y=floor(n),up=n%2===0
    const a=up?0:end,b=up?start:depth,h=n===5?2.428:3.241
    box(ivory,mid,(a+b)/2,y-.105,span,b-a,.21)
    box(lamp,mid,(a+b)/2,y+h-.203,.635,.254,.059)
    const l=n>0&&up?start-.129:0,r=up?depth:end+.129
    box(wall,core,(l+r)/2,y+h/2,.142,r-l,h)
    const panel=k.surface(n===0?mid-.988:mid,up?.228:depth-.178,y+1.608,.29,.308,c=>{
      k.gradient(c,.29,.31,'#242536','#3a384c')
      k.lettering(c,(n+1)+'F',.145,.154,.119,.251,'#f6eacd')
    })
    if(up)panel.rotation.y=Math.PI
    if(n===5)break
    box(wall,mid,(start+end)/2,y+h/2,.128,end-start+.256,h)
    const u=mid+(up?.606:-.606),rail=mid+(up?1.061:-1.061)
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,t=step83(n,d)
      box(grey,u,d,t-.093,1.09,run,.186)
      box(dark,u,d+(up?-.101:.101),t-.008,1.09,.029,.016)
      if(i%3===0)box(silver,rail,d,t+.413,.034,.04,.826)
    }
    k.f.box(silver,rail,y+h/2+.902,-(start+end)/2,Math.hypot(end-start,h),.052,.053,Math.PI/2,Math.atan2(up?h:-h,end-start))
  }
  box(wall,mid-.606,start-.054,floor(0)+1.616,1.125,.126,3.232)
  box(wall,mid-.606,end+.046,floor(5)+1.212,1.133,.162,2.424)
  box(wall,mid-.606,(start+end)/2,floor(1)-.106,1.12,end-start,.212)
}
function inside(k:RowKit){
  const {box,grey,dark,ivory,lamp,silver,wall}=k
  const y=floor(0)
  box(grey,core/2,depth/2,y-.181,core,depth,.362)
  for(const d of [1.036,3.825,6.491])box(k.gold,2.79,d,y+.004,5.237,.063,.008)
  for(const d of [1.237,3.895,6.271])box(lamp,2.657,d,y+2.943,1.215,.129,.044)
  for(const x of [.549,1.277,2.059]){
    box(k.wood,x,depth-.441,y+.387,.686,.554,.774)
    box(k.tile,x,depth-.441,y+.951,.632,.487,.354)
  }
  for(let n=1;n<=5;n++){
    const t=floor(n)
    box(ivory,core/2,depth/2,t-.096,core,depth,.192)
    box(wall,4.991,3.795,t+1.216,1.65,1.936,2.432)
    for(const s of [-1,1]){
      box(silver,4.14,3.795+s*.318,t+1.053,.052,.612,2.106)
      box(dark,4.097,3.795+s*.662,t+1.073,.066,.066,2.146)
    }
    if(n===5)break
    for(const d of [1.447,3.924,6.323])box(lamp,2.452,d,t+2.976,1.286,.329,.034)
  }
}
export function add83(world:Group){
  const {ax,az}=row83
  function kit(u:number,d:number,ax:number,az:number){
    const [x,z]=point83(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=kit(0,0,ax,az),left=kit(0,depth,-az,ax),right=kit(width,0,az,-ax),rear=kit(width,depth,-ax,-az)
  const {box,grey,wall}=k
  box(grey,width/2,-.409,floor(0)-.264,width,.818,.258)
  box(grey,-.582,depth/2,floor(0)-.299,1.164,depth,.328)
  box(wall,core+.175,.081,floor(5)+1.21,.351,.162,2.42)
  box(wall,mid,depth-.073,floor(5)+1.214,width-core,.146,2.428)
  box(grey,mid,depth/2,floor(5)+2.501,width-core+.19,depth+.18,.146)
  box(wall,.08,depth/2,floor(5)+.57,.16,depth,1.14)
  box(wall,core/2,.08,floor(5)+.57,core,.16,1.14)
  box(wall,core/2,depth-.08,floor(5)+.57,core,.16,1.14)
  stairwell(k);inside(k);draw83(k,left,right,rear)
  const kits=[k,left,right,rear]
  for(const m of kits){m.g.name=shop83.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
