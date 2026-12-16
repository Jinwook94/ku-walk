import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {frontage} from './chamsari-glazing'
import {isaacRow,isaacShop,outline,base as y,upper,lower,stair,start,run,count,rooms,tables,counterItems,outsideItems} from './chamsari-isaac-layout'
import {isaacFront} from './chamsari-isaac-front'

function stairs(k:RowKit,u:number,w:number,up:boolean,north=false){
  const {box,slate,silver,grey,lamp}=k
  box(grey,u,start/2,stair(0,up,north)-.143,w,start,.286)
  const a=u+w/2-.071
  for(let j=0;j<count;j++){
    const d=start+(j+.5)*run,b=stair(d,up,north)
    box(j%2?slate:grey,u,d,b-.126,w,run,.252)
    box(silver,u,d-run/2+.014,b-.006,w,.029,.012)
    if(j%3===0)box(silver,a,d,b+.413,.04,.041,.826)
    if(j%4===1)box(lamp,a,d,b+.17,.052,.081,.034)
  }
  const rise=stair(8,up,north)-stair(0,up,north)
  k.f.box(silver,a,stair(0,up,north)+rise/2+.849,-start-count*run/2,Math.hypot(rise,count*run),.046,.044,Math.PI/2,Math.atan2(rise,count*run))
}
function structure(k:RowKit,s:RowKit,b:RowKit){
  const {box,wall,ivory,grey,slate,wood,dark,lamp}=k
  const top=upper+3.411
  const main=[[2.75,0],...outline.slice(1,3),[11.84,9.66],[2.75,9.66]]
  slab(k,slate,outline,lower-.25,lower)
  slab(k,wood,[[5.04,0],...main.slice(1,4),[5.04,9.66]],y-.247,y)
  slab(k,ivory,[[5.04,0],...main.slice(1),[2.75,6.426],[5.04,6.426]],upper-.208,upper)
  slab(k,wall,main,top-.194,top)
  for(const [u,d,w,l,h] of [[.074,5.79,.148,11.58,y+3.16],[5.92,11.506,11.84,.148,y+3.14],
    [2.75,3.329,.15,6.658,top],[8.491,9.66,6.698,.146,top],[5.04,3.329,.155,6.658,top]])
    box(wall,u,d,(h+lower)/2,w,l,h-lower)
  box(wall,(2.75+5.04)/2,8.11,y-.105,5.04-2.75,3.103,.21)
  box(wall,2.75,8.148,y+3.42,.15,2.962,6.84)
  box(wall,3.94,9.66,y+3.42,2.46,.146,6.84)
  box(wall,1.375,5.79,y+3.241,2.75,11.58,.162)
  box(grey,7.295,10.62,y+3.209,9.09,1.92,.134)
  box(wall,1.375,6.927,y+1.561,2.75,.151,3.12)
  box(slate,2.052,11.46,y+1.609,4.104,.135,3.22)
  box(wall,4.621,10.66,y+1.561,.14,1.69,3.124)
  box(slate,5.996,.067,lower+1.599,6.491,.134,3.198)
  box(slate,11.775,6.127,lower+1.599,.13,7.054,3.198)
  b.box(slate,1.838,.074,lower+1.599,3.677,.148,3.198)
  for(const [u,w] of [[.533,1.066],[2.87,.52],[4.861,.362]])box(slate,u,.079,y+1.514,w,.159,3.028)
  for(const [u,w] of [[9.791,.273],[11.41,.34]])s.box(slate,u,.077,y+1.503,w,.154,3.006)
  stairs(k,1.38,2.71,false,true);stairs(k,3.895,2.15,true);stairs(s,10.615,1.77,false)
  for(const d of [1.431,3.733,6.09,8.347]){
    for(const u of [5.96,8.87,10.719]){
      if(u-d>8.65)continue
      box(lamp,u,d,top-.268,.064,1.352,.048)
      box(lamp,u,d,upper-.26,.081,1.065,.05)
    }
    box(lamp,3.57,d,top-.27,.23,.33,.051)
  }
  frontage(k,5.04,8.244,6.995,y,y+2.471)
  box(wall,8.739,.079,y+1.233,1,.157,2.466)
  frontage(s,2.6,6.39,4.188,y,y+2.478)
  frontage(s,6.39,9.66,8.015,y,y+2.478)
  box(wall,9.24,3.193,y+1.68,.16,6.39,3.36)
  box(ivory,7.131,6.39,y+1.68,4.23,.14,3.36)
  box(wall,10.54,6.39,y+1.68,2.6,.14,3.36)
  box(wall,7.183,9.595,y+1.68,4.29,.13,3.36)
  b.box(b.ivory,1.839,.083,y+.491,3.678,.167,.982)
  b.box(b.silver,1.838,-.092,y+.987,3.677,.416,.042)
  for(const u of [.056,.884,2.86,3.623])b.box(b.silver,u,.047,y+1.721,.071,.093,1.463)
  for(const u of [.46,3.237])b.box(b.glass,u,.059,y+1.721,.77,.029,1.46)
  for(let i=0;i<5;i++){
    b.box(b.paint(i%2?'#66422c':'#755239'),1.843,-.091-i*.129,y-.074,3.688,.124,.027)
    s.box(wood,7.088,-.064-i*.119,y-.073,8.981,.115,.023)
  }
  slab(k,wood,[[9.24,0],[11.84,2.6],[11.84,11.57],[12.45,11.57],[12.45,2.347],[9.53,-.573]],y-.393,y-.082)
}
function furnishing(k:RowKit){
  const {box,round,wood,ivory,glass,slate,dark,gold,lamp,silver,red}=k
  for(const [i,[u,d,w,l]] of counterItems.entries()){
    const high=i===1
    box(i<2?dark:i<4?ivory:wood,u,d,y+.468,w,l,.936)
    box(i<2?slate:silver,u,d,y+.96,w+.035,l+.026,.054)
    if(high){
      box(wood,u,d,y+1.619,w,l,1.324)
      for(let n=0;n<8;n++){
        box(ivory,u+.43,d-2.04+n*.581,y+1.65,.048,.497,.651)
        box(n%2?gold:red,u+.46,d-2.04+n*.581,y+1.692,.016,.412,.47)
      }
    }else if(i===5){
      box(glass,u,d,y+1.384,w,.995,.799)
      for(const h of [1.041,1.369,1.699]){
        box(silver,u,d,y+h,w,1.023,.03)
        for(let j=0;j<5;j++)round(j%2?red:gold,u+.36,d-.39+j*.197,y+h+.084,.085,.144)
      }
    }else for(let n=0;n<5;n++)round(n%2?ivory:gold,u,d-l*.34+n*l*.164,y+1.095,.074,.188)
  }
  for(const [u,d] of [[9.563,1.672],[9.563,2.741],[9.563,3.824]]){
    box(red,u,d,y+2.057,.369,1.049,.812)
    box(ivory,u+.191,d,y+2.067,.036,.984,.678)
    for(let j=0;j<5;j++){
      box(slate,u+.214,d+.123,y+1.836+j*.115,.013,.581,.023)
      box(gold,u+.216,d-.326,y+1.836+j*.115,.013,.139,.077)
    }
  }
  box(silver,9.81,2.415,y+1.062,.504,1.723,.121)
  box(dark,9.886,2.432,y+1.129,.324,1.486,.026)
  for(let j=0;j<8;j++){
    box(ivory,9.61,2.93,y+1.261+j*.087,.169,.208,.084)
    box(j%2?gold:ivory,9.865,1.898+j*.127,y+1.156,.198,.106,.034)
  }
  for(const [u,d] of tables){
    box(wood,u,d,upper+.745,1.738,.787,.092)
    box(dark,u,d,upper+.361,.321,.435,.722)
    for(const sign of [-1,1]){
      box(slate,u,d+sign*.667,upper+.224,1.715,.431,.448)
      box(wood,u,d+sign*.888,upper+.478,1.742,.061,.956)
      round(ivory,u+sign*.48,d,upper+.84,.142,.084)
      round(dark,u+sign*.48,d,upper+.884,.125,.009)
    }
    round(gold,u,d,upper+2.767,.023,.849)
    round(lamp,u,d,upper+2.295,.142,.096)
  }
  for(const [i,u] of rooms.entries()){
    k.surface(u+.836,6.265,lower+1.827,.448,.341,c=>{
      k.gradient(c,.448,.341,'#552737','#231735')
      k.lettering(c,'0'+(i+1),.224,.17,.158,.354,'#ffdb9f')
    })
    for(const sign of [-1,1]){
      box(slate,u+sign*1.17,3.71,lower+1.53,.12,5.11,3.06)
      box(dark,u+sign*.8305,6.196,lower+1.53,.559,.111,3.06)
      box(lamp,u+sign*.557,6.261,lower+1.133,.039,.028,2.242)
    }
    box(slate,u,1.184,lower+1.53,2.43,.158,3.06)
    box(red,u,1.727,lower+.387,2.211,.798,.774)
    box(dark,u+.972,4.183,lower+1.562,.178,1.671,1.117)
    box(k.paint('#394681'),u+.871,4.183,lower+1.562,.045,1.584,1.042)
    box(lamp,u,4.51,lower+2.927,.471,.471,.068)
  }
  for(const u of [1.494,4.321,7.612,10.317])box(lamp,u,7.659,lower+2.993,.36,.36,.06)
  for(const [i,[u,d,w,l]] of outsideItems.entries()){
    if(i<2){
      box(dark,u,d,y+.223,w,l,.435)
      box(dark,u,d+.202,y+.673,w,.048,.487)
    }else if(i<4){
      box(ivory,u,d,y+.393,w,l,1.108)
      for(let j=0;j<13;j++)box(slate,u+w/2,d,y+.326+j*.042,.028,l*.882,.023)
    }else{
      box(red,u,d,y-.038,w,l,.064)
      round(red,u,d,y+.213,.062,.602)
      round(ivory,u,d,y+.388,.129,.176)
    }
  }
}
export function addIsaac(world:Group){
  const k=createRowKit(world,isaacRow)
  const s=createRowKit(world,{...isaacRow,z:isaacRow.z+11.84,ax:1,az:0})
  const b=createRowKit(world,{...isaacRow,z:isaacRow.z+9.24,ax:Math.SQRT1_2,az:Math.SQRT1_2})
  const n=createRowKit(world,{...isaacRow,z:isaacRow.z+2.75,x:isaacRow.x+9.66,ax:-1,az:0})
  n.box(n.wall,4.83,.078,y+5.12,9.66,.156,3.35)
  structure(k,s,b);furnishing(k);isaacFront(k,s,b,n)
  const kits=[k,s,b,n]
  for(const m of kits){m.g.name=isaacShop.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
