import {InstancedMesh,Matrix4,TorusGeometry} from 'three'
import type {RowKit} from './ku-anam138'
type Stair={w:number,l:number,core:number,mid:number,up:number,down:number,y:number,
 basement:number,dining:number,studio:number,start:number,end:number,run:number,steps:number,
 stair:(d:number,flight:number)=>number}
export function stairShell(k:RowKit,{w,l,core,mid,up,down,y,basement,dining,studio,start,end,run,steps,stair}:Stair,roof:number,openFront=false){
 const {box,slate,ivory,dark}=k
 const landing=end+.948
 for(const u of [.069,w-.069])box(ivory,u,l/2,(roof+basement)/2,.138,l,roof-basement)
 box(k.wall,w/2,l-.074,(roof+basement)/2,w,.148,roof-basement)
 box(k.wall,w/2,.071,basement+1.56,w,.142,3.12)
 if(!openFront)box(k.wall,w/2,.071,(roof+dining)/2,w,.142,roof-dining)
 for(const h of [basement,y,dining,studio,y+10.496])box(h===basement?k.wood:k.tile,core/2,l/2,h-.107,core,l,.214)
 for(const h of [y,studio])box(k.tile,mid,start/2,h-.108,w-core,start,.216)
 for(const h of [basement,dining])box(k.tile,mid,(l+end)/2,h-.108,w-core,l-end,.216)
 box(k.wall,core,l/2,y+1.79,.145,l,3.58)
 box(k.wall,mid,9.032,dining,w-core,.176,13.762)
 for(const h of [basement,dining,studio]){
   const d=h===studio?.918:landing
   box(ivory,core,(d-.714)/2,h+1.616,.141,d-.714,3.232)
   box(ivory,core,(l+d+.714)/2,h+1.616,.141,l-d-.714,3.232)
   box(dark,core,d,h+2.759,.162,1.429,1.029)
 }
 box(dark,mid,(start+end)/2,(studio+basement)/2,.094,end-start,studio-basement)
 for(const [i,u] of [down,up,down].entries()){
   for(let j=0;j<steps;j++){
     const d=start+run*(j+.5),h=stair(d,i)
     box(j%2?slate:k.tile,u,d,h-.104,mid-core,run,.208)
     box(k.silver,u,d-.098,h+.002,mid-core,.027,.005)
   }
   const delta=[basement-y,dining-y,dining-studio][i]
   k.f.box(k.silver,mid+(i===1?-.101:.101),[y,y,studio][i]+delta/2+.921,-(start+end)/2,Math.hypot(delta,end-start),.056,.058,Math.PI/2,Math.atan2(delta,end-start))
 }
}
export function displays(k:RowKit,cases:number[][],y:number){
 const {box,dark,wood,slate,ivory}=k
 const frames=[dark,k.gold,slate,wood].map(material=>({material,rims:[] as Matrix4[]}))
 for(const [u,d,a,b] of cases){
   box(wood,u,d,y+.408,a,b,.816)
   box(k.glass,u,d,y+.988,a,b,.019)
   box(ivory,u,d,y+.837,a,.916*b,.047)
   for(let x=u-a/2+.194;x<u+a/2-.112;x+=.399)for(let z=d-b/2+.149;z<d+b/2;z+=.329){
     const {material,rims}=frames[Math.floor(k.random()*frames.length)]
     const ratio=.625+k.random()*.27
     box(material,x,z,y+.922,.05,.009,.009)
     for(const s of [-1,1]){
       rims.push(new Matrix4().makeScale(1,ratio,1).setPosition(x+s*.059,y+.912,-z))
       box(material,x+s*.103,z+.065,y+.925,.009,.134,.009)
       box(material,x+s*.103,z+.142,y+.913,.011,.038,.01,-s*.35)
     }
   }
 }
 const rim=new TorusGeometry(.047,.004,5,16)
 k.resources.push(rim)
 for(const {material,rims} of frames){
   const mesh=new InstancedMesh(rim,material,rims.length)
   rims.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
   k.g.add(mesh);k.resources.push(mesh)
 }
}
