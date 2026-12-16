import {InstancedMesh,Matrix4,SphereGeometry,type Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {stairShell} from './chamsari-stair'
import {bakeryFront} from './chamsari-baguette-front'
import {bakeryAlley} from './chamsari-baguette-alley'
import * as plan from './chamsari-baguette-layout'
import {baguetteRow,shop9,w,l,core,mid,point9,y,basement,dining,studio,cases,tables,dance} from './chamsari-baguette-layout'

function bakery(k:RowKit){
 const {box,wood,dark,lamp,ivory}=k
 const batches=['#d78a37','#9d4c21','#ffd389','#742d14'].map(color=>({material:k.paint(color),parts:[] as Matrix4[]}))
 for(const [i,[u,d,a,b]] of cases.entries()){
   box(i===1?wood:dark,u,d,y+.385,a,b,.77)
   box(wood,u,d,y+.791,a+.014,b+.023,.058)
   if(i===3){
     box(k.glass,u,d-.396,y+1.097,a,.019,.564)
     box(k.silver,u,d,y+1.379,a,.801,.036)
     box(dark,u+1.339,d,y+1.59,.471,.144,.384)
     continue
   }
   for(let j=0;j<(i===1?1:4);j++){
     const h=y+.847+j*.371
     box(wood,u,d,h,a,b,.043)
     if(i!==1)box(lamp,u,d,h-.034,.033,b,.016)
     const n=Math.floor(b/.622),step=b/n
     for(let t=0;t<n;t++){
       const z=d-b/2+(t+.5)*step,style=(t+j+i)%4
       box(ivory,u,z,h+.038,a-.05,step-.04,.029)
       for(const s of [-1,1])box(dark,u,z+s*(step/2-.022),h+.067,a-.03,.015,.062)
       const cols=i===1?4:2,rows=style===1?1:3
       for(let p=0;p<cols;p++)for(let r=0;r<rows;r++){
         const x=u+(p+.5-cols/2)*(a-.061)/cols,v=z+(r+.5-rows/2)*(step-.06)/rows
         batches[style].parts.push(new Matrix4().makeScale(.098,.064,style===1?.259:.086).setPosition(x,h+.097,-v))
         if(style===1)for(let m=-2;m<=2;m++)box(ivory,x,v+m*.079,h+.159-.005*m*m,.115,.012,.009)
         if(style===3)for(let m=0;m<4;m++)box(wood,x+k.random()*.071-.036,v+k.random()*.072-.036,h+.157,.016,.014,.011)
       }
       box(ivory,u,z-step*.46,h+.124,.117,.013,.067)
     }
   }
 }
 const bun=new SphereGeometry(1,12,7)
 k.resources.push(bun)
 for(const {material,parts} of batches){
   const mesh=new InstancedMesh(bun,material,parts.length)
   parts.forEach((m,i)=>mesh.setMatrixAt(i,m))
   k.g.add(mesh);k.resources.push(mesh)
 }
 k.surface(core/2,l-.165,y+2.136,3.552,.783,c=>{
   k.gradient(c,3.552,.783,'#183662','#0d1c39')
   k.lettering(c,'PARIS BAGUETTE',1.776,.394,.313,3.171,'#fff9ed')
 })
}

function restaurants(k:RowKit){
 const {box,round,dark,wood,ivory,red,silver,lamp}=k
 for(const [h,items] of [[dining,tables],[basement,dance.slice(1)]] as const){
   for(const [u,d] of items){
     box(h===dining?ivory:wood,u,d,h+.768,1.247,.761,.078)
     box(dark,u,d,h+.354,.235,.328,.713)
     for(const s of [-1,1]){
       box(h===dining?red:dark,u,d+s*.709,h+.241,1.212,.448,.482)
       box(wood,u,d+s*.921,h+.623,1.212,.102,.523)
       round(h===dining?ivory:k.glass,u+s*.296,d,h+.894,h===dining?.139:.051,.174)
       round(h===dining?red:k.gold,u+s*.296,d,h+.974,h===dining?.127:.043,.016)
     }
     round(dark,u,d,h+2.83,.012,.762)
     round(h===dining?k.gold:red,u,d,h+2.449,.13,.158)
     round(lamp,u,d,h+2.352,.077,.045)
   }
 }
 box(silver,2.312,8.886,dining+.497,4.273,.754,.994)
 for(let j=0;j<3;j++)for(let i=0;i<9;i++){
   const x=.435+i*.469,h=dining+1.017+j*.274
   box(silver,x,8.874,h,.447,.609,.095)
   for(let t=0;t<9;t++)box([k.leaf,red,ivory,wood][(i+j)%4],x+.114*(t%3-1),8.874+.16*(Math.floor(t/3)-1),h+.068,.103,.147,.074,k.random()*.36)
 }
 box(wood,.827,4.585,basement+.534,1.254,7.424,1.068)
 for(let i=0;i<4;i++)for(let j=0;j<20;j++){
   const h=basement+1.156+i*.362,d=1.184+.351*j
   box(wood,.43,d,h,.471,.35,.041)
   round(j%3?k.green:k.gold,.47,d,h+.135,.072,.231)
   round(j%3?k.green:k.gold,.47,d,h+.293,.035,.098)
   round(ivory,.47,d,h+.127,.074,.097)
 }
 for(const [h,label] of [[dining,'탕화쿵푸    麻辣烫'],[basement,'언더   HIGHBALL']] as const){
   k.surface(core/2,.163,h+1.888,3.532,.792,c=>{
     k.gradient(c,3.532,.792,'#3c2222','#191a21')
     k.lettering(c,label,1.766,.411,.329,3.131,'#ffdfad')
   }).rotation.y=Math.PI
 }
 for(const h of [basement,dining,studio,y])for(const u of [1.19,3.596])for(let i=0;i<5;i++){
   const a=h+(h===y?3.421:h===basement?3.005:3.135)
   box(dark,u,.874+i*1.778,a,.082,1.779,.062)
   box(lamp,u,.874+i*1.778,a-.081,.112,.214,.111)
 }
}
export function addBaguette(world:Group){
 const k=createRowKit(world,baguetteRow)
 function side(u:number,d:number,ax:number){
   const [x,z]=point9(u,d)
   return createRowKit(world,{x,z,ax,az:0,width:1})
 }
 const north=side(0,l,-1),south=side(w,0,1),blade=side(w,-.736,1)
 stairShell(k,plan,y+16.933,true)
 k.box(k.slate,w/2,l/2,y+16.933,w+.11,l+.14,.172)
 k.box(k.tile,core/2,l/2,y+13.622,core,l,.214)
 k.box(k.wall,mid,l/2,y+13.616,w-core,l,6.521)
 bakery(k);restaurants(k);bakeryFront(k,blade);bakeryAlley(k,north,south)
 const kits=[k,north,south,blade]
 for(const m of kits){m.g.name=shop9.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
