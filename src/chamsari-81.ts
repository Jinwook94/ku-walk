import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {row81,shop81,point81,width,depth,core,mid,floor81 as floor,tread,start,end,count,run,back,tables,partition} from './chamsari-81-layout'
import {draw81} from './chamsari-81-front'

function shell(k:RowKit){
  const {box,grey,wall,silver,dark,lamp}=k
  const bottom=floor(-1),roof=floor(4),top=roof+1.052
  box(wall,width-.074,depth/2,(top+bottom)/2,.148,depth,top-bottom)
  box(wall,width/2,depth-.08,(top+bottom)/2,width,.16,top-bottom)
  k.underFloor(wall,width/2,.08,width,.16,bottom,floor(0),.182)
  k.underFloor(wall,.08,depth/2,.16,depth,bottom,floor(0),.182)
  box(wall,mid,back,(roof+2.43+bottom)/2,width-core,.162,roof+2.43-bottom)
  box(wall,width-.074,back/2,roof+1.217,.148,back,2.434)
  box(wall,mid,.08,roof+1.217,width-core,.16,2.434)
  box(grey,mid,back/2,roof+2.513,width-core+.24,back+.24,.158)
  for(let n=-1;n<=4;n++){
    const y=floor(n)
    box(n===4?grey:k.ivory,core/2,depth/2,y-.091,core,depth,.182)
    box(grey,mid,(back+depth)/2,y-.091,width-core,depth-back,.182)
    if(n>=0&&n<4)for(const u of [2.782,8.71,12.783])for(const d of [1.716,5.415,9.426])
      box(lamp,u,d,y+3.019,1.215,.236,.039)
    const a=n%2?end:0,b=n%2?back:start
    box(grey,mid,(a+b)/2,y-.091,width-core,b-a,.182)
    box(lamp,mid,(a+b)/2,y+(n===4?2.302:3.013),.665,.221,.048)
    const l=n>0&&n%2===0?start-.16:0,r=n%2?end+.16:back
    box(wall,core,(l+r)/2,.5*(n===4?2.43:3.29)+y,.162,r-l,n===4?2.43:3.29)
    box(wall,mid,(start+end)/2,.5*(n===4?2.43:3.29)+y,.16,end-start+.32,n===4?2.43:3.29)
    if(n===4)break
    const u=mid+(n%2?-.712:.712),rail=mid+(n%2?-1.303:1.303)
    for(let i=0;i<count;i++){
      const d=start+run*(i+.5),t=tread(n,d)
      box(grey,u,d,t-.108,1.331,run,.216)
      box(dark,u,d+(n%2?.108:-.108),t-.009,1.331,.026,.018)
      box(silver,rail,d,t+.915,.04,.264,.044)
      if(i%3===0)box(silver,rail,d,t+.455,.039,.039,.91)
    }
  }
  box(wall,mid+.712,start-.08,floor(4)+1.216,1.331,.16,2.432)
  box(wall,mid+.712,end+.08,bottom+1.645,1.331,.16,3.29)
}
function inside(k:RowKit){
  const {box,round,wall,wood,dark,silver}=k,y=floor(0)
  box(wall,partition,depth/2,y+1.645,.174,depth,3.29)
  for(const [u,d] of tables){
    box(wood,u,d,y+.719,1.423,.853,.084)
    round(dark,u,d,y+.763,.262,.027)
    round(silver,u,d,y+2.272,.073,1.58)
    round(dark,u,d,y+1.523,.184,.114)
    for(const s of [-1,1]){
      box(wood,u+s*.562,d,y+.351,.08,.619,.702)
      box(dark,u,d+s*.794,y+.232,1.395,.446,.464)
      box(wood,u,d+s*.981,y+.641,1.395,.078,.519)
    }
  }
  const leaf=k.paint('#336442'),pots=[k.ivory,k.grey,wood],petals=[k.red,k.ivory,k.gold,k.paint('#e298cd')]
  for(const d of [.564,depth-.459]){
    box(wood,2.701,d,y+.351,4.861,.675,.702)
    for(let i=0;i<14;i++){
      const u=.516+i*.335
      round(pots[i%3],u,d,y+.844,.138,.284)
      for(let j=0;j<5;j++){
        const a=u+.111*Math.sin(j*2.51),b=d+.11*Math.cos(j*2.51),h=.225+.354*k.random()
        round(leaf,a,b,y+.969+h/2,.048,h)
        round(petals[(i+j)%4],a,b,y+.97+h,.081,.094)
      }
    }
  }
  box(wood,5.067,depth/2,y+.503,.702,depth-.95,1.006)
}
export function add81(world:Group){
  const {ax,az}=row81
  function kit(u:number,d:number,ax:number,az:number){
    const [x,z]=point81(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=kit(0,0,ax,az),left=kit(0,depth,-az,ax)
  shell(k);inside(k);draw81(k,left)
  const kits=[k,left]
  for(const m of kits){m.g.name=shop81.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
