import {CatmullRomCurve3,Mesh,TubeGeometry,Vector3,type Group} from 'three'
import type {Geography} from './geo'
import {createRowKit,type RowKit} from './ku-anam138'
import {hillPoint,poles} from './chamsari-hill'

function retainingWall(k:RowKit,geo:Geography){
 const {box,surface,silver,grey}=k
 const rails=k.paint('#266047')
 const depth=47.122
 const ground=(u:number)=>geo.meshHeight(-594.222,495.36-u)
 for(let j=0;j<16;j++){
   const u=(j-7.5)*2.607,y=ground(u)
   const slope=Math.atan2(ground(u+1.303)-ground(u-1.303),2.606)
   box(grey,u,depth,y+.91,2.637,.401,2.424,slope)
   box(silver,u,depth,y+2.149,2.647,.457,.112,slope)
   surface(u,depth-.208,y+.984,2.636,2.273,c=>{
     k.gradient(c,2.636,2.273,'#a09c97','#747473')
     for(let n=0;n<2400;n++){
       c.fillStyle=k.random()<.5?'#27263231':'#efeae72e'
       c.fillRect(k.random()*2.636,k.random()*2.273,k.random()*.077,k.random()*.047)
     }
     for(let n=0;n<59;n++){
       c.fillStyle='#3b373515';c.fillRect(k.random()*2.636,0,.084*k.random(),.938*k.random())
     }
     for(let i=0;i<5;i++){
       c.fillStyle='#dddddf64';c.fillRect(0,.11+i*.491,2.636,.016)
       c.fillStyle='#37363e66';c.fillRect(0,.13+i*.491,2.636,.023)
     }
     for(let n=0;n<4;n++){
       c.fillStyle='#36363b';c.beginPath();c.arc(n%2?2.019:.616,n<2?.622:1.683,.018,0,7);c.fill()
     }
   },1,1,92).rotation.z=slope
   box(rails,u-1.303,depth,ground(u-1.303)+3.175,.067,.074,2.046)
   for(const h of [2.291,3.933,4.122])box(rails,u,depth,y+h,2.654,.046,.049,slope)
   for(let j=1;j<=19;j++){
     const a=u-1.303+j*.131
     box(rails,a,depth,ground(a)+3.157,.014,.014,1.887)
   }
   for(let i=0;i<24;i++){
     const a=u-1.213+k.random()*2.42
     box(i%2?k.leaf:k.green,a,depth+.428+k.random()*.461,ground(a)+2.348+k.random()*.319,.411,.494,.466,k.random()*2)
   }
 }
}
export function hillFixtures(world:Group,geo:Geography){
 const [x,z]=hillPoint(0),k=createRowKit(world,{x,z,ax:0,az:-1,width:1})
 const {round,box,silver,dark,gold,grey,surface,lettering:txt}=k
 retainingWall(k,geo)
 const anchors=poles.map(([px,pz],i)=>{
   const u=z-pz,d=x-px,y=geo.meshHeight(px,pz)+.184
   round(grey,u,d,y+5.036,.153,10.153)
   for(let j=0;j<9;j++)round(j%2?gold:dark,u,d,y+.174+j*.118,.163,.118)
   for(const h of [2.631,5.436,6.173,8.219,9.544])round(dark,u,d,y+h,.159,.082)
   for(const h of [8.32,9.595]){
     box(grey,u,d,y+h,1.594,.117,.089)
     for(const a of [-.689,0,.689])round(k.ivory,u+a,d,y+h+.154,.072,.236)
   }
   box(k.slate,u+.158,d,y+5.433,.293,.448,.746)
   if(i===2){
     box(dark,u+.314,d-.346,y+.704,.642,.553,1.406)
     surface(u+.314,d-.637,y+.822,.59,1.024,c=>{
       c.fillStyle='#303437';c.fillRect(0,0,.59,1.024)
       txt(c,'고려대로22길',.295,.284,.079,.555,'#f3dfbf')
       for(let j=0;j<4;j++){c.fillStyle='#87847d';c.fillRect(.07,.471+j*.102,.451,.024)}
     })
     box(silver,u+.537,d,y+4.699,1.344,.058,.066)
     surface(u+.912,d-.099,y+4.699,1.728,.487,c=>{
       c.fillStyle='#144497';c.fillRect(0,0,1.728,.487);c.strokeStyle='#fff';c.lineWidth=.016;c.strokeRect(.018,.019,1.69,.445)
       txt(c,'고려대로22길',.864,.174,.189,1.606,'white')
       txt(c,'Goryeodae-ro 22-gil',.864,.37,.099,1.596,'white')
     })
     surface(u+.241,d-.212,y+3.197,.874,.874,c=>{
       c.beginPath();c.arc(.437,.437,.421,0,7);c.clip()
       k.gradient(c,.874,.874,'#94caeb','#dfeae8')
       c.fillStyle='#636268';c.fillRect(0,.434,.874,.445)
       c.fillStyle='#384940';c.beginPath();c.moveTo(0,.19);c.lineTo(.418,.436);c.lineTo(0,.731);c.fill()
       c.strokeStyle='#ed8538';c.lineWidth=.046;c.beginPath();c.arc(.437,.437,.403,0,7);c.stroke()
     },.997).rotation.z=.403
   }
   return new Vector3(u,y,-d)
 })
 for(let i=1;i<anchors.length;i++)for(const [off,h,sag] of [[-.689,9.749,.526],[0,9.749,.519],[.689,9.749,.499],[.151,6.157,.873],[.289,6.086,1.068],[0,8.478,.701]]){
   const points=Array.from({length:5},(_,j)=>anchors[i-1].clone().lerp(anchors[i],j/4).add(new Vector3(off,h-sag*Math.sin(j*Math.PI/4),0)))
   const wire=new TubeGeometry(new CatmullRomCurve3(points),12,h<7?.026:.013,5,false)
   k.g.add(new Mesh(wire,dark));k.resources.push(wire)
 }
 return k
}
