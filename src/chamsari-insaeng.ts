import {yard24} from './chamsari-yard24'
import {east,north,yardRow} from './chamsari-yard24-layout'
import type {Geography} from './geo'
import {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {front24} from './chamsari-insaeng-front'
import {alley24} from './chamsari-insaeng-alley'
import {insaengRow,shop24,point24,w,back,l,stair,split,base,jeon,study,reading,roof,lobby,flights,lower,upper,mid,head,tail,tread,frontFlight,soupTables,tavern,counter,desks,stalls} from './chamsari-insaeng-layout'

function steps(k:RowKit,f:typeof frontFlight,width:number,rail:number){
 const {box,silver,dark,tile}=k
 const span=f.b-f.a,run=span/f.n
 for(let i=0;i<f.n;i++){
   const d=f.a+run*(i+.5),h=tread(f,d)
   box(i%2?dark:tile,f.c,d,h-.116,width,run,.232)
   box(silver,f.c,d+(f.to>f.from?-1:1)*(run/2-.02),h+.002,width,.031,.004)
   if(i%4===0)box(silver,rail,d,h+.424,.04,.042,.848)
 }
 k.f.box(silver,rail,(f.to+f.from)/2+.934,-(f.a+f.b)/2,Math.hypot(span,f.to-f.from),.048,.055,Math.PI/2,Math.atan2(f.to-f.from,span))
}
function shell(k:RowKit,side:RowKit){
 const {box,wall,ivory,dark,tile}=k
 const end=w-1.823
 steps(k,frontFlight,2.099,1.159)
 for(const [i,f] of flights.entries())steps(side,f,1.876,mid+(i?.103:-.103))
 box(tile,frontFlight.c,.186,base-.238,2.182,.397,.232)
 box(tile,stair/2,(frontFlight.b+back)/2,jeon-.111,stair,back-frontFlight.b,.222)
 box(wall,.515,back/2,(study+base)/2,1.03,back,study-base)
 box(wall,3.378,3.469,(study+base)/2,.424,6.938,study-base)
 box(wall,stair,9.651,(study+base)/2,.156,1.728,study-base)
 box(wall,stair,7.847,(jeon+base)/2,.155,1.895,jeon-base)
 box(wall,stair,7.847,study-.572,.155,1.895,1.144)
 box(wall,split,back/2,(base+jeon)/2,.16,back,jeon-base)
 box(wall,mid,0,base-.256,1,.182,.212)
 box(wall,end,5.701,(base+study)/2,.156,9.638,study-base)
 box(tile,(end+w)/2,back/2,base-.154,w-end,back,.308)
 for(const y of [base,jeon,study,reading,roof]){
   const right=y<study?end:w
   box(y===jeon?k.wood:ivory,(stair+right)/2,back/2,y-.112,right-stair,back,.224)
 }
 box(tile,stair/2,back/2,study-.117,stair,back,.234)
 box(wall,stair,back/2,(study+roof)/2,.177,back,roof-study)
 box(wall,w-.068,back/2,(study+roof)/2,.136,back,roof-study)
 box(wall,w-.068,.445,(base+study)/2,.136,.903,study-base)
 // The uphill stair faces north. The floor numbers on its door start higher than the street shops.
 box(wall,w/2,back,(base+study)/2,w,.171,study-base)
 for(const [y,v] of [[study,tail],[reading,head]]){
   const u=w-v
   box(wall,(u-.855)/2,back,y+1.786,u-.855,.161,3.583)
   box(wall,(w+u+.855)/2,back,y+1.786,w-u-.855,.161,3.583)
   box(wall,u,back,y+2.967,1.712,.162,1.23)
 }
 side.box(wall,l-.088,w/2,(base+roof)/2,.176,w,roof-base)
 side.box(wall,mid,12.662,(base+roof)/2,l-back,.174,roof-base)
 side.box(wall,mid,(w+12.741)/2,(base+roof)/2,l-back,w-12.741,roof-base)
 side.box(dark,mid,(lower+upper)/2,(reading+lobby)/2,.094,upper-lower,reading-lobby)
 for(const y of [lobby,reading])side.box(tile,mid,lower/2,y-.119,l-back,lower,.238)
 side.box(tile,mid,(12.632+upper)/2,study-.119,l-back,12.632-upper,.238)
 side.box(tile,mid,w/2,roof-.11,l-back,w,.22)
 for(const [h,d] of [[lobby,head],[study,tail],[reading,head]])side.box(k.lamp,mid,d,h+2.821,1.275,.299,.054)
 box(tile,(stair+w)/2,back/2,roof+.055,w-stair+.449,back+.412,.148)
 for(let i=0;i<75;i++)box(dark,stair-.165+i*.197,-.133,roof+.146,.12,.466,.104)
}
function interiors(k:RowKit){
 const {box,wood,dark,ivory,red,green,lamp,round}=k
 const oak=k.paint('#b7875a'),soup=k.paint('#faf4ce'),cream=k.paint('#f4efdf')
 for(const [i,y] of [base,jeon,study,reading].entries()){
   const a=i?stair:split,b=i<2?w-1.823:w,span=b-a-.161
   k.surface((a+b)/2,back/2,y+.006,span,back-.19,c=>{
     c.fillStyle='#665448';c.fillRect(0,0,span,back)
     const h=i?.214:.522,p=i?1.653:h
     for(let j=0;j<back/h;j++)for(let x=i&&j%2?-p/2:0;x<span;x+=p){
       const n=Math.floor(24*k.random())+(i===1?119:174)
       c.fillStyle=i?'rgb('+n+','+(n-37)+','+(n-63)+')':'rgb('+n+','+(n-5)+','+(n-18)+')'
       c.fillRect(x,j*h,p-.012,h-.012)
     }
   },1,1,91).rotation.x=-Math.PI/2
   for(let j=0;j<4;j++)for(let t=0;t<3;t++){
     const x=a+(j+.5)*span/4,d=1.481+t*3.641
     if(i===1){
       box(dark,x,d,y+3.135,.031,.031,.548)
       round(wood,x,d,y+2.773,.216,.198)
       round(lamp,x,d,y+2.668,.195,.024)
     }else box(lamp,x,d,y+3.116,1.297,.213,.044)
   }
 }
 for(const [i,places] of [soupTables,tavern].entries()){
   const y=i?jeon:base
   for(const [u,d] of places){
     box(i?wood:oak,u,d,y+.763,1.46,.786,.083)
     for(const a of [-1,1]){
       box(dark,u+a*.564,d,y+.36,.058,.667,.72)
       for(const s of [-1,1]){
         const x=u+a*.387
         box(dark,x,d+s*.778,y+.213,.127,.142,.426)
         box(i?dark:oak,x,d+s*.778,y+.437,.49,.452,.067)
         box(i?wood:oak,x,d+s*.969,y+.651,.49,.053,.467)
       }
       round(dark,u+a*.341,d,y+.874,.169,.124)
       round(i?k.gold:soup,u+a*.341,d,y+.941,.155,.017)
       for(let j=0;j<4;j++)box(j%2?green:ivory,u+a*.352+j*.027,d+.048*Math.sin(j),y+.958,.039,.018,.021,j)
     }
     for(const s of [-1,1]){round(cream,u,d+s*.148,y+.832,.109,.042);round(s>0?red:green,u,d+s*.148,y+.858,.086,.027)}
   }
   const [u,d,b,t]=counter
   box(wood,u,d,y+.486,b,t,.972)
   box(ivory,u,d,y+.997,b+.054,t+.039,.05)
   box(dark,u,d,y+1.278,.558,.096,.489)
   k.surface(12.329,back-.117,y+2.052,6.47,1.187,c=>{
     k.gradient(c,6.47,1.187,i?'#342319':'#68432d','#241c18')
     k.lettering(c,i?'땡전집':'인생설렁탕',3.235,.339,.394,3.813,'#f8dcaa')
     k.lettering(c,i?'해물파전     모둠전     김치전':'설렁탕     사골칼국수     육개장     우거지해장국',3.235,.842,.236,5.962,'#fff5da')
   })
 }
 for(const [u,d,b,t] of stalls){
   box(k.gold,u,d,base+.527,b,t,1.053)
   box(cream,u,d,base+1.083,b+.046,t+.038,.054)
   if(t>2)for(let j=0;j<4;j++){
     box(k.gold,u,d,base+1.419+j*.301,b,t,.043)
     for(let n=0;n<32;n++)box([ivory,k.slate,wood,red,green][n%5],u,d-3.218+n*.203,base+1.553+j*.301,.243,.166,.216)
   }
 }
 for(const y of [study,reading])for(const [u,d] of desks){
   box(oak,u,d,y+.753,1.268,.752,.071)
   box(wood,u,d-.387,y+.756,1.268,.05,1.511)
   for(const s of [-1,1])box(oak,u+s*.626,d,y+.757,.047,.771,1.514)
   box(wood,u,d-.241,y+1.459,1.272,.279,.078)
   box(lamp,u,d-.187,y+1.408,.914,.074,.032)
   box(cream,u,d,y+.801,.398,.295,.017)
   box(dark,u,d+.557,y+.228,.077,.105,.456)
   box(green,u,d+.557,y+.493,.531,.506,.078)
   box(dark,u,d+.793,y+.773,.516,.069,.562)
 }
}
export function addInsaeng(world:Group,geo:Geography){
 const k=createRowKit(world,insaengRow)
 const [x,z]=point24(w,0)
 const side=createRowKit(world,{x,z,ax:-1,az:0,width:1})
 shell(k,side);interiors(k);front24(k);alley24(k,side)
 const yard=createRowKit(world,yardRow),rear=createRowKit(world,{x:east,z:north,ax:0,az:1,width:1})
 yard24(yard,rear,geo)
 const kits=[k,side,yard,rear]
 const group=new Group();group.name=shop24.name;world.add(group)
 for(const kit of kits){group.add(kit.g);kit.f.attach(kit.g)}
 return {dispose(){world.remove(group);for(const kit of kits){for(const item of kit.resources)item.dispose()}}}
}
