import type { Material } from 'three'
import type { RowKit } from './ku-anam138'
import {
  row162 as r, posts162, salonBasement, salonEnd, salonSteps, salonFixtures,
  decorFixtures, dinerFixtures,
} from './ku-anam162-layout'

export function draw162(kit:RowKit,opaque:Material){
  const {box,paint,round,surface,lettering,gradient,slate,grey,silver,dark,ivory,lamp}=kit
  const {left:a,right:b,front:p,height:h,depth:l,salonLeft:left,salonRight:right}=r
  const w=b-a,x=(a+b)/2,white=paint('#e7e6e2'),purple=paint('#907d94'),red=paint('#912721')
  box(grey,x,p/2,-.102,w,p,.21)
  const brick=paint('#a18574')
  for(let i=0;i<7;i++)box(i%2?brick:slate,b-4.74,(i+.5)*p/7,.006,9.48,p/7-.022,.012)
  box(white,x,p+.047,(3.21+h)/2,w,.168,h-3.21)
  for(const [lo,hi,depth] of [[a,left,r.dinerDepth],[left,b,l]]){
    box(grey,(lo+hi)/2,p+depth/2,h,hi-lo,depth+.28,.118)
  }
  box(white,x,p+.81,h+.308,3.37,1.78,.68)
  // Horizontal siding and vertical seams continue up the raised central parapet.
  for(let i=0;i<53;i++){
    const y=3.361+i*.147,top=y>h
    box(silver,x,p-(top?.098:.058),y,top?3.348:w,.048,.016)
  }
  for(let u=a+.04;u<b;u+=1.48)box(silver,u,p-.084,(h+3.22)/2,.033,.051,h-3.22)
  function window(u:number,y:number,width:number,panes:number){
    box(silver,u,p-.119,y,width+.127,.152,1.406)
    box(opaque,u,p-.206,y,width,.037,1.291)
    for(let j=1;j<panes;j++)box(white,u-width/2+width*j/panes,p-.252,y,.046,.06,1.31)
    box(grey,u,p-.224,y-.676,width+.219,.188,.064)
  }
  for(const y of [4.963,8.053]){
    for(const u of [-135.77,-132.47,-128.91])window(u,y,1.324,2)
    if(y<6){
      window(-142.95,y,2.526,3)
      window(-139.59,y,2.447,1)
    }else{
      window(-142.68,y,1.374,2)
      window(-138.92,y,1.431,2)
    }
  }
  box(grey,-138.009,p-.31,4.504,.069,.073,2.353)
  box(grey,-137.73,p-.31,5.668,.613,.073,.067)
  const decor=(right+b)/2,dw=b-right
  box(purple,decor,p-.274,3.814,dw+.145,.543,.235)
  for(let i=0;i<6;i++)box(lamp,right+.39+i*1.325,p-.47,3.652,.221,.218,.078)
  surface(decor,p-.213,3.032,dw-.104,1.288,c=>{
    gradient(c,dw,1.29,'#dfd9c0','#ece7df')
    c.fillStyle='#c8ce78';c.fillRect(.322,.472,6.62,.216)
    lettering(c,'코오롱토탈',1.963,.526,.501,2.971,'#314f97')
    lettering(c,'인테리어',4.582,.526,.486,2.205,'#7f3a2c')
    c.fillStyle='#8e799b';c.fillRect(0,1.041,dw,.247)
    lettering(c,'토탈 방화문대리점',5.892,1.17,.173,2.411,'#242134')
  })
  box(silver,-130.75,p-.107,1.166,.434,.265,2.33)
  surface(-130.75,p-.247,2.163,.419,.29,c=>{
    c.fillStyle='#272e4f';c.fillRect(0,0,.419,.29)
    lettering(c,'162',.211,.153,.163,.377,'white')
  })
  const sx=(left+right)/2
  for(const u of [left+.204,right-.204])box(red,u,p-.133,1.204,.378,.347,2.41)
  box(red,sx,p-.242,3.421,3.295,.474,2.073)
  surface(sx,p-.489,3.437,3.248,2.024,c=>{
    gradient(c,3.248,2.024,'#87231f','#b42d26')
    c.strokeStyle='#ead6b5';c.lineWidth=.014
    for(const y of [.161,1.032])c.strokeRect(.088,y,3.071,.738)
    for(const [i,s] of ['BEAUTY','SALON','STUDIO'].entries())
      lettering(c,s,i===1?1.626:1.199,[.299,.673,1.346][i],i===1?.276:.384,2.039,'#f5f1ed')
    for(const [i,s] of ['더예쁨 for you','on & for you'].entries()){
      c.fillStyle='#f8f5ed';c.fillRect(2.276,.592+i*.944,.811,.196)
      lettering(c,s,2.683,.692+i*.944,.092,.745,'#2f363e')
    }
  })
  const rw=left-a
  surface((a+left)/2,p-.282,2.849,rw-.076,.922,c=>{
    gradient(c,rw,.922,'#713832','#4c2b2a')
    c.save();c.translate(1.581,.465);c.rotate(-.292)
    c.fillStyle='#ad3b35';c.fillRect(-.35,-.35,.7,.7)
    lettering(c,'서울',0,-.126,.233,.551,'white')
    lettering(c,'식당',0,.136,.233,.551,'white');c.restore()
    lettering(c,'가정식 백반',3.694,.468,.484,3.078,'white')
    c.fillStyle='#df7436';c.beginPath();c.arc(5.741,.467,.334,0,2*Math.PI);c.fill()
    c.fillStyle='#fff6dd';c.beginPath();c.ellipse(5.741,.474,.254,.114,0,0,2*Math.PI);c.fill()
  })
  box(white,-141.1,p-.057,1.19,.427,.237,2.381)
  const [ac,board,post]=posts162
  for(const y of [.39,1.16]){
    box(ivory,ac.u,ac.d,y,.926,.664,.713)
    for(let i=0;i<10;i++)box(slate,ac.u,ac.d-.342,y-.269+i*.059,.796,.018,.019)
  }
  for(const side of [-1,1]){
    const u=board.u+side*.314
    box(dark,u,board.d,1.042,.627,.058,2.021)
    surface(u,board.d-.036,1.048,.582,1.961,c=>{
      gradient(c,.582,1.961,'#fffefe','#e9e6dd')
      const lines=side<0?['사진','프로필','on&foryou','STUDIO']:['더예쁨','for you','메이크업','헤어 · 네일']
      lines.forEach((s,i)=>lettering(c,s,.291,.32+i*.261,i<2?.176:.102,.522,'#262435'))
      c.fillStyle='#b77466';c.fillRect(.083,1.598,.416,.019)
    })
  }
  round(dark,post.u,post.d,1.41,.043,2.82)
  round(dark,post.u,post.d,.226,.107,.452)
  round(lamp,post.u,post.d,2.916,.126,.279)
  round(dark,post.u,post.d,3.081,.157,.071)
}

export function drawRoom162(kit:RowKit,use:string,floor:Material){
  const {box,round,paint,surface,lettering,lamp}=kit
  const {silver,dark,slate,wood,ivory}=kit
  const {front:p,depth:l,salonLeft:a,salonRight:b}=r
  const white=paint('#f4f1eb')
  if(use!=='shop'){
    for(const d of [1.7,4.95,8.22])box(lamp,use==='office'?-130.56:-141.16,p+d,3.179,4.775,.128,.049)
    if(use==='office'){
      const swatches=['#c7bba6','#cecac4','#b4b4a2','#b9a697','#898989','#e7dcca'].map(s=>paint(s))
      for(const [i,o] of decorFixtures.entries()){
        const w=o.right-o.left,z=o.far-o.near,u=o.left+w/2,d=p+o.near+z/2
        box(ivory,u,d,.167,w,z,.334)
        if(i===3){
          box(wood,u,d,.595,w,z,.546)
          box(slate,u,d,1.174,.792,.139,.525)
        }else{
          const count=Math.floor((i?z:w)/.183)
          for(let j=0;j<count;j++){
            const offset=(j+.5-count/2)*.183,h=(i?1.45:.98)+j%4*.073
            round(swatches[j%swatches.length],u+(i?0:offset),d+(i?offset:0),.33+h/2,.089,h)
          }
        }
      }
    }else{
      for(const [i,o] of dinerFixtures.entries()){
        const u=(o.left+o.right)/2,d=p+(o.near+o.far)/2
        if(i===0){
          box(silver,u,d,.471,o.right-o.left,o.far-o.near,.942)
          surface(u,d-.19,2.18,4.292,.617,c=>{
            c.fillStyle='#5c2d23';c.fillRect(0,0,4.292,.617)
            lettering(c,'서울식당    가정식 백반',2.146,.318,.287,3.97,'white')
          })
          continue
        }
        box(wood,u,d,.751,1.43,.793,.069)
        for(const s of [-1,1]){
          box(slate,u+s*.542,d,.357,.064,.551,.711)
          box(wood,u,d+s*.645,.437,1.365,.382,.079)
          box(dark,u,d+s*.645,.194,1.324,.236,.388)
          round(white,u+s*.32,d,.813,.118,.054)
        }
      }
    }
    return
  }
  const {start,rise,tread,count}=salonSteps,base=salonBasement.bottom,x=(a+b)/2
  const split=salonFixtures[0].left,center=(split+a)/2
  box(floor,x,p+l/2,base-.062,b-a,l,.124)
  box(white,x,p+.069,base/2,b-a,.138,-base)
  for(const u of [a+.059,b-.059])box(white,u,p+l/2,base/2,.119,l,-base)
  box(white,x,p+l-.068,base/2,b-a,.136,-base)
  box(white,(split+b)/2,p+salonEnd/2,(base+2.464)/2,b-split,salonEnd,2.464-base)
  box(floor,center,p+start/2,-.08,split-a,start,.16)
  box(white,x,p+(salonEnd+l)/2,-.081,b-a,l-salonEnd,.162)
  for(let i=0;i<count;i++){
    const z=p+start+(i+.5)*tread
    box(slate,center,z,-(i+1)*rise-.092,split-a,tread+.003,.184)
    box(silver,center,z-tread/2+.017,-(i+1)*rise,split-a,.031,.014)
  }
  box(slate,center,p+salonEnd+.07,1.605,split-a,.143,3.21)
  surface(center,p+salonEnd-.011,.976,1.68,.642,c=>{
    c.fillStyle='#552326';c.fillRect(0,0,1.68,.642)
    lettering(c,'더예쁨 for you',.84,.21,.154,1.521,'white')
    lettering(c,'on & for you   B1 ↓',.84,.449,.114,1.446,'white')
  })
  for(const u of [a+.193,split-.114])
    kit.f.box(dark,u,.842+base/2,-p-(start+salonEnd)/2,count*Math.hypot(tread,rise),.056,.046,-Math.PI/2,Math.atan2(rise,tread))
  for(const d of [6.47,8.59,9.91])box(lamp,x,p+d,-.191,2.251,.126,.052)
  const blush=paint('#d3a6a0'),mirror=paint('#9faeb6')
  for(const [i,o] of salonFixtures.entries()){
    const u=(o.left+o.right)/2,z=p+(o.near+o.far)/2
    if(i===1||i===2){
      const side=i===1?1:-1
      box(white,u+side*.17,z,base+.762,.604,o.far-o.near,.097)
      box(blush,u+side*.311,z,base+.359,.275,o.far-o.near,.718)
      box(blush,u-side*.278,z,base+.433,.392,.566,.119)
      box(slate,u-side*.278,z,base+.191,.069,.074,.382)
      if(i===1){
        box(mirror,u+.467,z,base+1.519,.054,1.487,1.287)
        for(const s of [-1,1])box(lamp,u+.402,z+s*.756,base+1.519,.067,.051,1.283)
      }else for(let j=0;j<12;j++)round(j%2?blush:slate,u-.223,z-.54+j*.097,base+.887,.042,.149)
    }else if(i>2){
      round(slate,u,z,base+.769,.043,1.538)
      box(dark,u,z,base+1.718,.514,.348,.575)
      box(lamp,u,z+.186,base+1.718,.467,.022,.537)
    }
  }
  box(blush,x,p+l-.192,base+1.211,2.584,.067,2.422)
}
