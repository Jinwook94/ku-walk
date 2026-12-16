import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {squidRow,point6,shop6,width as w,depth as l,base as y,upper,core,entry,door,
  run,count,start,end,stair,squidSeats,noodleSeats,prep,till} from './chamsari-squid-layout'
import {squidStreet} from './chamsari-squid-street'

function shell(k:RowKit,side:RowKit){
  const {box,slate,dark,silver,ivory,wall,lamp}=k
  const cream=k.paint('#d9d6ca')
  box(slate,w/2,l/2,y-.204,w,l,.408)
  box(wall,(w+core)/2,l/2,upper-.105,w-core,l,.21)
  box(slate,entry,(l+end)/2,upper-.104,core+.035,l-end,.208)
  box(cream,w/2,l/2,y+10.248,w,l,6.362)
  box(slate,w/2,l/2,y+13.458,w+.087,l+.082,.084)
  box(k.grey,1.23,l-1.531,y+14.147,2.419,3.025,1.324)
  box(cream,.072,l/2,y+3.539,.144,l,7.078)
  box(cream,w/2,l-.072,y+3.539,w,.144,7.078)
  box(cream,core,(end+.175)/2,y+3.539,.162,end+.175,7.078)
  box(slate,core,(l+end)/2,y+1.799,.162,l-end,3.598)
  box(cream,entry,.069,y+3.026,core,.137,1.498)
  for(const a of [.264,core-.264])box(dark,a,.121,y+1.155,.504,.239,2.31)
  for(let i=0;i<count;i++){
    const d=start+(i+.5)*run,h=stair(d)
    box(slate,entry,d,h-.13,1.872,run,.26)
    box(silver,entry,d-run/2+.019,h-.011,1.882,.038,.022)
    k.surface(entry,d-run/2-.006,h-.087,1.781,.141,c=>{
      c.fillStyle='#903429';c.fillRect(0,0,1.781,.141)
      k.lettering(c,'홍콩반점0410    2F',.89,.069,.076,1.054,'#ffedd9')
    })
    for(const a of [entry-.849,entry+.849]){
      if(i%3===0)box(dark,a,d,h+.449,.038,.038,.898)
      if(i%4===1)box(lamp,a,d,h+.319,.049,.062,.044)
    }
  }
  for(const a of [entry-.849,entry+.849])
    k.f.box(silver,a,(upper+y)/2+.972,-(start+end)/2,Math.hypot(upper-y,end-start),.056,.056,Math.PI/2,Math.atan2(upper-y,end-start))
  frontage({...k,silver:dark},core,w,door,y,y+2.584)
  frontage({...side,silver:side.dark},0,6.443,0,y,y+2.624)
  for(let a=.08;a<6.4;a+=.644)side.box(side.dark,a,.028,y+1.29,.053,.094,2.58)
  side.box(cream,(l+6.443)/2,.071,y+1.82,l-6.443,.142,3.64)
  for(const [m,a,b] of [[k,core,w],[side,0,4.95]] as const){
    frontage({...m,silver:m.dark},a,b,0,upper,upper+2.517)
    m.box(m.slate,(a+b)/2,.076,y+3.109,b-a,.141,1.139)
    m.box(m.slate,(a+b)/2,.076,upper+2.966,b-a,.141,1.079)
    m.box(m.dark,(a+b)/2,.016,upper+.34,b-a,.051,.042)
  }
  side.box(cream,(l+4.95)/2,.071,upper+1.698,l-4.95,.142,3.396)
  box(cream,entry,.071,upper+1.698,core,.142,3.396)
  box(dark,w-.066,.067,y+3.54,.132,.134,7.08)
}
function windows(k:RowKit,a:number,b:number,bottom:number,h:number,panes:number,rail=false){
  const {box,surface,dark,silver}=k,w=b-a,u=(a+b)/2
  box(dark,u,-.029,bottom+h/2,w+.115,.097,h+.115)
  surface(u,-.084,bottom+h/2,w,h,c=>{
    k.gradient(c,w,h,'#22364f','#7a8c9d')
    for(let i=0;i<panes;i++){
      const x=i*w/panes
      c.fillStyle=i%2?'#e2e8ff11':'#12162230';c.fillRect(x,0,w/panes,h)
      c.fillStyle='#171e25aa';c.fillRect(x,h*.464,w/panes,.036)
      for(let j=0;j<19;j++){
        c.fillStyle='#e0d3b612';c.fillRect(x+j*w/panes/19,h*.49,.019,h*.51)
      }
    }
  })
  for(let i=0;i<=panes;i++)box(dark,a+i*w/panes,-.103,bottom+h/2,.048,.055,h)
  box(silver,u,-.098,bottom-.064,w+.199,.234,.065)
  if(rail)for(let j=0;j<6;j++)box(dark,u,-.219,bottom+.121+j*.139,w+.131,.034,.029)
}
function upperFloors(k:RowKit,side:RowKit,rear:RowKit){
  const {box,dark,slate}=k
  box(slate,1.193,-.095,y+8.715,2.386,.196,9.945)
  for(const [i,b] of [4.126,7.664,10.958,12.541].entries())
    windows(k,.416,1.915,y+b,i===3?.728:1.291,2)
  windows(k,3.134,w,y+7.244,2.43,5)
  windows(side,0,4.946,y+7.244,2.43,5)
  for(const a of [3.337,5.981])windows(k,a,a+1.434,y+10.876,1.51,2,true)
  for(const a of [5.756,8.093])for(const b of [4.355,7.669,10.84])windows(side,a,a+1.287,y+b,1.643,2)
  windows(side,.719,4.116,y+10.598,2.119,3)
  side.box(slate,2.414,-.486,y+10.449,3.688,1.031,.191)
  side.box(slate,2.414,-.936,y+10.963,3.688,.142,.895)
  for(const a of [.635,4.193])side.box(slate,a,-.514,y+10.954,.138,.967,.895)
  side.box(dark,2.414,-.941,y+11.456,3.702,.098,.056)
  for(const a of [1.064,3.123,5.198])for(const b of [7.76,10.848])windows(rear,a,a+1.386,y+b,1.347,2)
  for(const [m,b] of [[side,l],[k,w]] as const){
    m.round(m.silver,b-.075,-.137,y+6.669,.051,13.346)
    for(const h of [7.048,10.168,13.269])m.box(m.grey,b/2,-.016,y+h,b,.034,.029)
    for(let i=1;i<6;i++)m.box(m.grey,i*b/6,-.014,y+10.226,.009,.031,6.32)
  }
}
function dining(k:RowKit,high:boolean){
  const {box,round,dark,red,wood,silver,lamp,ivory}=k,b=high?upper:y
  const finish=high?dark:wood
  for(const [a,d] of high?noodleSeats:squidSeats){
    box(finish,a,d,b+.745,1.469,.822,.078)
    box(dark,a,d,b+.346,.124,.157,.699)
    box(dark,a,d,b+.04,.881,.556,.08)
    for(const s of [-1,1])for(const v of [-1,1]){
      const u=a+s*.373,z=d+v*.658
      box(high?red:dark,u,z,b+.454,.448,.444,.08)
      box(finish,u,z+v*.213,b+.667,.443,.057,.432)
      for(const j of [-1,1])box(dark,u+j*.175,z,b+.202,.043,.342,.405)
      round(high?ivory:silver,u,d+v*.223,b+.829,.123,.089)
      round(high?k.red:k.green,u,d+v*.223,b+.877,.098,.011)
    }
    round(dark,a,d,b+2.951,.017,.952)
    for(const s of [-1,1])for(const v of [-1,1]){
      round(dark,a+s*.168,d+v*.132,b+2.542,.043,.141)
      round(lamp,a+s*.168,d+v*.132,b+2.431,.077,.106)
    }
  }
  for(const [u,d,a,l] of high?till:prep){
    box(wood,u,d,b+.502,a,l,1.004);box(silver,u,d,b+1.037,a,l,.068)
    for(let j=0;j<6;j++)round(j%2?k.green:ivory,u-.624+j*.241,d,b+1.176,.077,.21)
  }
  if(!high){
    k.surface(5.161,9.762,b+1.936,5.074,1.31,c=>{
      k.gradient(c,5.074,1.31,'#eadfca','#b7a68f')
      c.fillStyle='#673c28';c.fillRect(0,0,5.074,.109);c.fillRect(0,1.221,5.074,.089)
      for(const [j,item] of ['오징어회','광어회','산낙지','멍게','가리비','새우구이','물회','매운탕'].entries()){
        const x=.342+j*.626
        c.fillStyle='#fff7e8';c.fillRect(x-.24,.152,.48,1.031)
        for(const [i,char] of [...item].entries())k.lettering(c,char,x,.331+i*.218,.171,.364,i?'#272420':'#9f3026')
      }
    })
    for(let j=0;j<11;j++)box(wood,core+.092,1.19+j*.781,b+.532,.057,.758,1.064)
    for(let j=0;j<3;j++){
      const d=3.127+j*1.798
      k.surface(core+.101,d,b+1.882,1.046,1.233,c=>{
        k.gradient(c,1.046,1.233,'#d3e0df','#357598')
        k.lettering(c,['오징어나라','테라 라이트','시원한 물회'][j],.521,.224,.156,.933,'#fff7e7')
        c.fillStyle='#193e30';c.fillRect(.381,.588,.284,.522);c.fillRect(.446,.441,.153,.197)
        c.fillStyle='#faf2d9';c.fillRect(.379,.707,.289,.217)
      }).rotation.y=Math.PI/2
    }
  }
  if(high){
    box(dark,3.308,8.463,b+1.286,.618,.122,.43)
    k.surface(3.564,9.761,b+2.044,5.737,.756,c=>{
      c.fillStyle='#86251c';c.fillRect(0,0,5.737,.756)
      k.lettering(c,'홍콩반점0410    짜장면  ·  짬뽕  ·  탕수육',2.868,.381,.227,5.325,'#fff6dc')
    })
  }
}
export function addSquid(world:Group){
  const k=createRowKit(world,squidRow)
  const [x,z]=point6(w,0)
  const side=createRowKit(world,{x,z,ax:0,az:1,width:1})
  const rear=createRowKit(world,{x,z:z+l,ax:1,az:0,width:1})
  shell(k,side);upperFloors(k,side,rear);dining(k,false);dining(k,true);squidStreet(k,side)
  for(const m of [k,side,rear]){m.g.name=shop6.name;m.f.attach(m.g)}
  return {dispose(){for(const m of [k,side,rear]){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
