import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {cherryFront} from './chamsari-cherry-front'
import {point1,cherryRow,shop1,y,play,office,cafe,cut,core,mid,left,right,w,l,start,end,run,steps,rise,tables,seats,lounge,desks} from './chamsari-cherry-layout'

function stairs(k:RowKit){
 const {box,slate,silver,dark,ivory}=k
 for(const [i,u] of [left,right,left].entries()){
   for(let j=0;j<steps;j++){
     const d=start+(j+.5)*run,h=rise(d,i)
     box(j%2?slate:k.tile,u,d,h-.106,mid-core,run,.212)
     box(silver,u,d-run*.429,h+.003,mid-core,.029,.008)
     if(j%3===0)box(dark,mid,d,h+.48,.042,.047,.96)
   }
   const delta=[play-y,office-y,office-cafe][i]
   const length=end-start
   k.f.box(silver,mid,[y,y,cafe][i]+delta/2+.962,-(start+end)/2,Math.hypot(delta,length),.064,.062,Math.PI/2,Math.atan2(delta,length))
 }
 box(dark,mid,(start+end)/2,(play+cafe)/2,.086,end-start,cafe-play+.173)
 for(const h of [y,cafe])box(k.tile,mid,start/2,h-.111,w-core,start,.222)
 box(slate,right,(start+end)/2,cafe-.109,w-mid,end-start,.218)
 for(const h of [play,office])box(k.tile,mid,(end+l)/2,h-.109,w-core,l-end,.218)
 box(ivory,mid,8.985,(cafe+play)/2,w-core,.167,cafe-play+5.082)
 box(k.wall,mid,8.029,play+1.574,.14,2.101,3.148)
 for(const h of [play,office]){
   box(ivory,core,3.604,h+1.602,.154,7.208,3.204)
   box(ivory,core,10.245,h+1.602,.154,3.15,3.204)
   box(dark,core,7.935,h+2.723,.163,1.49,.98)
 }
 box(ivory,core,5.973,cafe+1.499,.151,8.535,2.998)
 box(dark,core,1.011,cafe+2.664,.164,1.41,.863)
 box(ivory,core,.151,cafe+1.499,.148,.302,2.998)
 box(k.wall,core,l/2,y+1.628,.151,l,3.256)
 for(const [h,t] of [[play,'B1   CHERRY ON PLAYGROUND'],[office,'2F   포유 부동산'],[cafe,'3F   Cherry on Rooftop']] as const){
   k.surface(left,8.887,h+1.613,1.286,.396,c=>{
     c.fillStyle=h===office?'#ffd646':'#392e40';c.fillRect(0,0,1.286,.396)
     k.lettering(c,t,.643,.198,.126,1.201,h===office?'#17151a':'white')
   })
 }
}
function rooms(k:RowKit){
 const {box,round,wood,slate,dark,silver,ivory,lamp}=k
 const floor=[[0,cut],[cut,0],[core,0],[core,l],[0,l]]
 for(const h of [y,office,cafe])slab(k,h===office?ivory:k.tile,floor,h-.211,h)
 box(dark,core/2,(cut+l)/2,play-.124,core,l-cut,.248)
 box(slate,core/2,cut,play+1.591,core,.189,3.182)
 box(dark,.066,(cut+l)/2,play+1.591,.132,l-cut,3.182)
 const top=cafe+3.688
 box(slate,w/2,l-.072,(play+top)/2,w,.144,top-play)
 box(k.wall,w-.07,l/2,(play+top)/2,.14,l,top-play)
 for(const [u,d] of tables){
   box(wood,u,d,y+.724,1.51,.886,.08)
   box(dark,u,d,y+.358,.257,.467,.716)
   round(dark,u,d,y+.781,.246,.061)
   for(const s of [-1,1]){
     box(wood,u,d+s*.714,y+.415,1.535,.389,.116)
     box(wood,u,d+s*.901,y+.641,1.535,.068,.52)
     for(const a of [-1,1]){
       box(dark,u+a*.619,d+s*.714,y+.201,.081,.218,.402)
       round(ivory,u+a*.48,d+s*.226,y+.801,.094,.085)
     }
   }
   round(lamp,u,d,y+2.423,.127,.181)
   round(slate,u,d,y+2.883,.012,.752)
 }
 box(wood,core/2,9.983,y+.514,core,1.4,1.028)
 box(silver,core/2,9.983,y+1.044,core,1.4,.054)
 k.surface(3.77,l-.167,y+2.132,5.647,1.422,c=>{
   k.gradient(c,5.647,1.422,'#332921','#1b1717')
   k.lettering(c,'돈가네 밥상',2.82,.351,.327,2.543,'#f7ebd7')
   for(const [i,t] of ['보쌈','족발','삼겹살'].entries()){
     c.fillStyle='#995432';c.fillRect(.19+i*1.856,.701,1.519,.036)
     k.lettering(c,t,.95+i*1.856,1.033,.221,1.351,'#f7ebd7')
   }
 })
 for(const [u,d,b] of desks){
   box(ivory,u,d,office+.741,b,.858,.096)
   for(const s of [-1,1])box(slate,u+s*(b/2-.11),d,office+.355,.069,.748,.71)
   box(silver,u,d,office+1.004,.114,.099,.433)
   box(dark,u,d,office+1.267,.734,.084,.463)
   k.surface(u,d-.052,office+1.267,.694,.418,c=>{
     k.gradient(c,.694,.418,'#c9e9ff','#659ecc')
     c.fillStyle='#f8fbfd';c.fillRect(.054,.029,.458,.344)
     for(let j=0;j<11;j++){c.fillStyle=j%2?'#c9d9cf':'#9ab2bc';c.fillRect(.066,.051+j*.027,.389,.014)}
   })
   box(dark,u,d-.285,office+.804,.523,.164,.023)
   box(k.slate,u,d+.671,office+.399,.629,.461,.79)
 }
 for(const [h,t] of [[office,'포유 부동산'],[cafe,'Cherry on Rooftop']] as const){
   k.surface(3.864,l-.167,h+1.983,5.637,1.367,c=>{
     k.gradient(c,5.637,1.367,h===office?'#ffde67':'#492d3d',h===office?'#dc9c35':'#221a2a')
     k.lettering(c,t,2.818,.618,.497,4.946,h===office?'#332618':'#ffc5db',h===cafe)
     k.lettering(c,h===office?'원룸   ·   상가':'COFFEE    &    COCKTAILS',2.818,1.109,.124,2.694,'white')
   })
 }
 const plum=k.paint('#713557'),rose=k.paint('#c66e90')
 for(const [u,d] of lounge){
   box(plum,u,d+.739,play+.255,2.113,.752,.51)
   box(plum,u,d+1.052,play+.737,2.113,.127,.653)
   box(dark,u,d-.951,play+.882,1.96,.226,1.764)
   k.surface(u,d-1.069,play+1.109,1.793,.982,c=>{
     k.gradient(c,1.793,.982,'#391d62','#ff7c91')
     k.lettering(c,'PLAYGROUND',.897,.49,.162,1.564,'white')
   })
   box(wood,u,d-.262,play+.383,1.449,.617,.105)
   box(k.tile,u,d-.262,play+.177,.661,.412,.354)
   for(const s of [-1,1])box(s<0?rose:k.green,u+s*.371,d-.297,play+.495,.272,.285,.113)
 }
 for(const [u,d] of seats){
   round(wood,u,d,cafe+.752,.557,.072);round(dark,u,d,cafe+.352,.093,.704)
   for(const s of [-1,1]){
     round(rose,u,d+s*.769,cafe+.375,.283,.133)
     round(slate,u,d+s*.769,cafe+.165,.069,.331)
     round(ivory,u,d+s*.329,cafe+.867,.089,.167)
   }
 }
 box(plum,core/2,9.482,cafe+.512,core,1.187,1.024)
 box(wood,core/2,9.482,cafe+1.067,core,1.187,.086)
 for(let i=0;i<21;i++){
   const u=.355+i*.324
   round(i%2?k.green:wood,u,9.744,cafe+1.244,.071,.274)
   round(i%2?k.green:wood,u,9.744,cafe+1.417,.032,.107)
 }
 for(const h of [play,office,cafe])for(const u of [2.322,5.491,8.824])for(const d of [4.827,7.953]){
   if(u>core&&d<end)continue
   box(h===play?rose:lamp,u,d,h+2.88,1.094,.177,.053)
 }
}
export function addCherry(world:Group){
 const k=createRowKit(world,cherryRow)
 function face(u:number,d:number,ax:number,az:number){
   const [x,z]=point1(u,d)
   return createRowKit(world,{x,z,ax,az,width:1})
 }
 const corner=face(0,cut,Math.SQRT1_2,Math.SQRT1_2),west=face(0,l,0,1),east=face(w,0,0,-1)
 stairs(k);rooms(k);cherryFront(k,corner,west,east)
 const kits=[k,corner,west,east]
 for(const m of kits){m.g.name=shop1.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
