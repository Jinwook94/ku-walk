import type {Group} from 'three'
import {clawMachines} from './chamsari-claw'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {dollRow,dollShop,dollFloor as floor,outline,stair,start,end,count,run,cabinets,sushi,beds} from './chamsari-doll-layout'
import {dollFront} from './chamsari-doll-front'

const y=floor(0)
function shell(k:RowKit){
  const {box,wall,ivory,dark,grey,lamp,silver}=k
  slab(k,grey,outline,y-.454,y)
  slab(k,ivory,outline,floor(3),floor(3)+.176)
  slab(k,grey,[[0,3.1],[3.1,0],[8.66,0],[8.66,-.78],[2.81,-.78],[-.62,2.65],[-.62,12.55],[0,12.55]],y-.539,y-.132)
  box(wall,6.891,1.584,floor(3)+.783,3.124,2.628,1.562)
  box(grey,6.891,1.584,floor(3)+1.586,3.228,2.73,.11)
  box(dark,6.891,.247,floor(3)+.84,1.029,.059,.524)
  box(k.slate,6.891,.211,floor(3)+.84,.93,.023,.451)
  box(wall,8.59,6.275,y+5.184,.14,12.55,10.368)
  box(wall,4.33,12.483,y+5.184,8.66,.134,10.368)
  box(ivory,2.915,8.86,y+1.728,5.83,.154,3.456)
  for(const n of [1,2]){
    const b=floor(n)
    slab(k,n===1?k.wood:ivory,[[0,3.1],[3.1,0],[5.83,0],[5.83,12.55],[0,12.55]],b-.17,b)
  }
  box(grey,7.245,(12.55+end)/2,floor(1)-.094,2.83,12.55-end,.188)
  box(grey,7.245,start/2,floor(2)-.094,2.83,start,.188)
  box(ivory,5.83,6.275,y+1.728,.151,12.55,3.456)
  box(ivory,5.83,(end+.19)/2,floor(1)+1.728,.151,end+.19,3.456)
  box(ivory,5.83,(12.55+start)/2,floor(2)+1.728,.151,12.55-start,3.456)
  box(wall,7.245,4.421,y+3.455,.128,6.187,6.91)
  box(wall,6.546,1.487,y+1.654,1.369,.134,3.308)
  box(wall,7.942,start+.056,floor(2)+1.728,1.365,.112,3.456)
  for(const back of [true,false]){
    const u=back?6.536:7.922,rail=back?6.017:8.421
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,b=stair(d,back)
      box(grey,u,d,b-.121,1.295,run,.242)
      box(back?silver:k.red,u,d+(back?.118:-.118),b-.056,1.291,.035,.112)
      if(i%3===1)box(silver,rail,d,b+.408,.036,.038,.816)
    }
    k.f.box(silver,rail,floor(back?1.5:.5)+.84,-(start+end)/2,Math.hypot(end-start,3.456),.045,.043,
      Math.PI/2,Math.atan2(back?-3.456:3.456,end-start))
  }
  for(let n=0;n<3;n++){
    for(const d of [2.13,4.59,7.05,9.51,11.69])box(lamp,2.9,d,floor(n)+3.225,1.041,.112,.054)
    for(const d of [1.061,9.59])box(lamp,6.656,d,floor(n)+3.2,.094,.667,.047)
  }
}

function arcade(k:RowKit){
  const {box,ivory}=k,tile=k.paint('#b35b44')
  clawMachines(k,y,cabinets)
  // Clip the checkerboard at the entrance rather than letting the tiles overhang the bevel.
  for(let i=0;i<10;i++)for(let j=0;j<15;j++){
    const a=i*.577,b=j*.585
    if(a+b>=3.1)box((i+j)%2?tile:ivory,a+.2885,b+.2925,y+.005,.571,.579,.01)
    else if(a+b+1.162>3.1){
      const poly=[[a,b],[a+.577,b],[a+.577,b+.585],[a,b+.585]],points:number[][]=[]
      for(let p=0;p<4;p++){
        const [u,d]=poly[p],[v,t]=poly[(p+1)%4]
        if(u+d>=3.1)points.push([u,d])
        if((u+d>=3.1)!==(v+t>=3.1)){
          const m=(3.1-u-d)/(v+t-u-d)
          points.push([u+(v-u)*m,d+(t-d)*m])
        }
      }
      slab(k,(i+j)%2?tile:ivory,points,y,y+.01)
    }
  }
}

function rooms(k:RowKit){
  const {box,round,wood,ivory,dark,green,wall,red,silver}=k
  for(const d of [9.202,12.21]){
    box(green,2.553,d,y+1.109,4.422,.423,2.218)
    for(let i=0;i<5;i++)box(silver,2.55,d+(d<10?.223:-.223),y+.467+i*.342,4.26,.033,.037)
  }
  box(dark,5.193,10.7,y+1.108,.896,3.325,2.216)
  box(green,4.729,10.7,y+1.349,.04,2.968,1.496)
  for(const {u,d} of sushi){
    const b=floor(1)
    box(wood,u,d,b+.744,1.385,.864,.086)
    box(dark,u,d,b+.362,.384,.264,.724)
    for(const a of [-1,1]){
      box(wood,u,d+a*.689,b+.426,1.426,.404,.072)
      box(dark,u,d+a*.892,b+.58,1.42,.056,.49)
      box(dark,u,d+a*.709,b+.192,1.122,.113,.384)
      round(ivory,u+a*.487,d,b+.861,.066,.135)
    }
    box(dark,u,d,b+.813,.723,.329,.057)
    for(let i=0;i<4;i++){
      box(ivory,u-.237+i*.156,d,b+.876,.112,.172,.074)
      box(i%2?red:k.gold,u-.237+i*.156,d,b+.932,.121,.196,.042)
    }
    round(dark,u,d,b+2.741,.017,.927)
    round(k.lamp,u,d,b+2.266,.144,.184)
  }
  for(const {u,d} of beds){
    const b=floor(2),cloth=k.green
    box(wood,u,d,b+.204,1.294,2.131,.407)
    box(ivory,u,d,b+.509,1.352,2.186,.202)
    box(wall,u,d-.762,b+.672,.751,.426,.129)
    box(cloth,u,d+.643,b+.621,1.356,.549,.037)
    for(let j=0;j<12;j++)box(j%2?ivory:wall,u-.664+j*.12,d+1.167,b+1.614,.129,.079,3.218)
  }
}

export function addDoll(world:Group){
  const main=createRowKit(world,dollRow)
  const east=createRowKit(world,{...dollRow,z:dollRow.z+12.55,ax:0,az:-1})
  const corner=createRowKit(world,{...dollRow,z:dollRow.z+3.1,ax:-Math.SQRT1_2,az:-Math.SQRT1_2})
  shell(main)
  arcade(main)
  rooms(main)
  dollFront(main,corner,east)
  const kits=[main,corner,east]
  for(const k of kits){k.g.name=dollShop.name;k.f.attach(k.g)}
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
