import type {Material} from 'three'
import type {RowKit} from './ku-anam138'
import type {roadUnits} from './ku-anam-station-road-layout'
import {binaDoor,binaFixtures,corner24} from './ku-anam24-layout'

export function drawCorner24(kit:RowKit,{door,obstacles}:typeof roadUnits[number],glass:Material,opaque:Material,floor:Material){
  const {left:a,right:b,front:p,partition:q,rear:r,height:h}=corner24
  const w=b-a,x=(a+b)/2,l=r-p,d=(p+r)/2
  const {box,paint,surface,lettering,gradient,random,slate,grey,dark,silver,ivory,wood,lamp,wall}=kit
  const stone=paint('#ab9993'),green=paint('#14523f'),cream=paint('#ede8dd')
  const side=(z:number,y:number,width:number,height:number,draw:(c:CanvasRenderingContext2D)=>void,offset=.19)=>{
    const mesh=surface(a-offset,z,y,width,height,draw)
    mesh.rotation.y=-Math.PI/2
  }
  box(paint('#426031'),x,p/2,-.081,w,p,.176)
  box(grey,a-.265,r/2,-.091,.53,r,.186)
  box(floor,x,d,-.147,w,l,.294)
  box(stone,b-.063,d,h/2,.126,l,h)
  box(stone,x,r-.068,h/2,w,.136,h)
  box(wall,x,q,1.59,w,.147,3.18)
  box(cream,x,d,3.242,w,l,.159)
  box(stone,x,p+.057,(h+3.18)/2,w,.114,h-3.18)
  box(stone,a+.057,d,(h+3.18)/2,.114,l,h-3.18)
  box(slate,x,d,h,w+.12,l+.14,.169)
  for(let y=3.32;y<h;y+=.724){
    box(grey,x,p-.009,y,w,.023,.019)
    box(grey,a-.009,d,y,.023,l,.019)
  }
  for(let u=a+.27;u<b;u+=1.076)box(grey,u,p-.016,(h+3.2)/2,.015,.03,h-3.2)
  for(let z=p+.22;z<r;z+=1.09)box(grey,a-.016,z,(h+3.2)/2,.03,.015,h-3.2)
  for(const y of [4.82,8.026,11.24,14.61]){
    const height=y<6?2.25:1.538
    box(slate,x,p-.064,y,w-.237,.113,height+.124)
    box(opaque,x,p-.139,y,w-.394,.052,height)
    box(slate,a-.069,d,y,.129,l-.31,height+.12)
    box(opaque,a-.148,d,y,.046,l-.49,height)
    for(let i=0;i<=4;i++)box(y<6?cream:slate,a+.187+i*(w-.374)/4,p-.196,y,.053,.056,height)
    for(let i=0;i<=8;i++)box(slate,a-.182,p+.246+i*(l-.492)/8,y,.052,.05,height)
  }
  box(cream,a+1.326,p-.226,4.59,2.35,.067,.071)
  for(let i=0;i<7;i++)box(cream,a+.236+i*.357,p-.214,4.119,.03,.04,.85)
  surface(b-1.339,p-.231,4.843,2.174,2.221,c=>{
    gradient(c,2.174,2.221,'#244839','#16362b')
    for(const u of [.756,1.443]){
      c.fillStyle='#e9a242';c.fillRect(u-.25,.479,.495,.665)
      c.strokeStyle='#efb557';c.lineWidth=.064;c.strokeRect(u<1?u-.43:u+.2,.626,.222,.347)
      c.fillStyle='#fff0ba'
      for(let j=0;j<4;j++){c.beginPath();c.arc(u-.219+j*.143,.464,.119,0,Math.PI*2);c.fill()}
    }
    lettering(c,'수유리닭집',1.087,1.546,.333,1.993,'#ea8062')
    lettering(c,'SOOYOU DAKJIP  1/2층',1.087,1.929,.153,1.97,'#fff')
  })
  for(const [u,t] of [[a+1.282,'속눈썹'],[b-1.125,'왁 싱']] as const){
    surface(u,p-.22,11.24,1.813,1.425,c=>{
      c.fillStyle='#eeeae7';c.fillRect(0,0,1.813,1.425)
      lettering(c,t,.909,t==='왁 싱'?.728:.43,.328,1.571,'#352d30')
      if(t==='속눈썹')lettering(c,'연장·펌',.909,.968,.314,1.51,'#352d30')
    })
  }
  surface(x,p-.119,12.79,4.26,.672,c=>lettering(c,'비비라운지',2.13,.361,.544,4.02,'#dbd7d3'),.996)
  side(d,11.24,6.91,1.423,c=>{
    c.fillStyle='#e9e8e6';c.fillRect(0,0,6.91,1.423)
    lettering(c,'속눈썹 연장·펌     100% 예약제',3.455,.744,.385,6.615,'#37343a')
  },.233)
  side(d,4.82,l-.622,2.23,c=>{
    c.fillStyle='#312624';c.fillRect(0,0,l,2.23)
    for(let j=0;j<4;j++){
      const u=1.396+j*2.822
      c.fillStyle='#f0ece1';c.beginPath();c.ellipse(u,1.116,1.34,1.067,0,0,Math.PI*2);c.fill()
      for(let i=0;i<250;i++){
        const t=random()*Math.PI*2,radius=Math.sqrt(random())*.894
        c.fillStyle=['#82391e','#e59043','#c94e2c','#553022','#e1bf80','#738044'][(i+j)%6]
        c.beginPath();c.arc(u+1.266*radius*Math.cos(t),1.115+radius*Math.sin(t),.115,0,2*Math.PI);c.fill()
      }
    }
  },.216)
  side(d,2.966,l-.32,.951,c=>{
    gradient(c,l,.951,'#edd178','#e8b848')
    lettering(c,'BINA RESTAURANT',(l-.32)/2,.367,.59,l*.717,'#322c2c')
    lettering(c,'인도 전통음식전문점   INDIAN & TANDOORI CUISINE',(l-.32)/2,.769,.231,l-.61,'#352817')
  })
  box(cream,x,p-.143,2.954,w,.373,1.011)
  surface(x,p-.341,2.957,w-.073,.953,c=>{
    gradient(c,w,.953,'#f8f4e8','#e6e7ea')
    lettering(c,'옛날',.496,.299,.174,.499,'#1c5943')
    lettering(c,'통닭',.496,.535,.174,.499,'#1c5943')
    lettering(c,'수유리닭집',2.744,.422,.574,3.641,'#9f302c')
    lettering(c,'SOOYOU DAKJIP',2.595,.818,.148,2.819,'#782929')
  })
  for(let i=0;i<40;i++)kit.f.box(i%2?green:cream,a+(i+.5)*w/40,2.39,-p+.851,1.949,.051,w/40,-Math.PI/2,-.188)
  for(const [left,right] of [[a,door-.64],[door+.64,b]]){
    box(glass,(left+right)/2,p,1.225,right-left,.036,2.45)
    for(const u of [left,right])box(cream,u,p-.067,1.23,.106,.165,2.46)
  }
  box(green,a+1.394,p-.096,.48,2.691,.089,.96)
  surface(a+1.394,p-.148,.48,2.633,.9,c=>{
    c.fillStyle='#23533e';c.fillRect(0,0,2.633,.9)
    lettering(c,'수유리닭집',1.318,.228,.199,2.43,'#fff')
    lettering(c,'옛날통닭     닭강정',1.318,.634,.167,2.471,'#fff')
  })
  box(cream,a+.103,p-.102,1.207,.394,.3,2.414)
  surface(a+.103,p-.268,1.21,.386,2.355,c=>{
    c.fillStyle='#fcf8ee';c.fillRect(0,0,.386,2.355)
    Array.from('제주하이볼').forEach((t,i)=>lettering(c,t,.193,.29+.415*i,.282,.322,'#225940'))
  })
  for(const [u,z] of [[door+.614,p+.556],[a+.556,binaDoor-.614]]){
    const front=u>a+1
    box(glass,u,z,1.162,front?.042:1.11,front?1.11:.042,2.324)
    box(silver,u+(front?0:.548),z+(front?.548:0),1.164,.066,.066,2.328)
  }
  for(const [near,far] of [[p,q],[q,binaDoor-.64],[binaDoor+.64,r]]){
    const mid=(near+far)/2
    box(green,a+.056,mid,.412,.119,far-near,.824)
    box(glass,a+.041,mid,1.616,.04,far-near,1.584)
    for(const z of [near,far])box(ivory,a,z,1.239,.144,.116,2.478)
  }
  side((r+q)/2,2.233,r-q,.393,c=>{
    c.fillStyle='#eacc68';c.fillRect(0,0,r-q,.393)
    lettering(c,'BINA RESTAURANT',(r-q)/2,.21,.265,r-q-.3,'#201c1d')
  })
  for(const z of [p+1.5,q-1.337])box(lamp,x,z,3.094,w*.581,.148,.068)
  for(const [i,o] of obstacles.entries()){
    const u=(o.left+o.right)/2,z=p+(o.near+o.far)/2
    box(wood,u,z,.413,o.right-o.left,o.far-o.near,.826)
    box(silver,u,z,.854,o.right-o.left,o.far-o.near,.063)
    if(!i)for(let j=0;j<3;j++)box(slate,u,z+(j-1)*.838,1.057,.68,.66,.341)
  }
  // Suyuri service wall and illuminated menu above the stainless worktop.
  box(green,x,q-.104,2.079,w-.4,.06,1.119)
  surface(x,q-.144,2.079,w-.52,1.01,c=>{
    gradient(c,w,1.01,'#f6e6cc','#eddbb6')
    lettering(c,'수유리닭집',(w-.52)/2,.249,.263,3.8,'#ab3026')
    for(const [i,t] of ['옛날통닭','닭강정','생맥주'].entries())lettering(c,t,.755+i*1.46,.648,.16,1.33,'#234531')
  })
  for(let j=0;j<5;j++){
    box(cream,b-.138,p+1.812+j*.754,1.67,.031,.651,.965)
    box(green,b-.161,p+1.812+j*.754,1.701,.025,.574,.882)
    for(let k=0;k<5;k++)box(cream,b-.182,p+1.812+j*.754,1.981-k*.125,.014,.357,.025)
  }

  // Bina's published dining room photo shows orange cloths, ladder backs,
  // framed red hangings, dark timber flooring and a lit dropped ceiling.
  const saffron=paint('#d5682d'),umber=paint('#503024'),buff=paint('#e0bb76')
  const bd=(q+r)/2
  box(umber,x,bd,.003,w-.211,r-q-.18,.011)
  for(let i=0;i<24;i++)box(i%3?wood:umber,a+.213+i*.196,bd,.011,.191,r-q-.229,.011)
  box(buff,x,bd,3.109,w-.146,r-q-.2,.088)
  box(cream,b-.153,bd,1.55,.047,r-q-.184,3.06)
  for(const z of [q+.126,r-.16]){
    box(cream,x,z,1.55,w-.199,.037,3.06)
    box(umber,x,z+(z>bd?-.036:.036),.47,w-.199,.052,.908)
  }
  for(const z of [q+.536,bd,r-.565]){
    box(ivory,x,z,2.983,w-.145,.205,.235)
    for(let j=0;j<4;j++)kit.round(lamp,a+.797+1.112*j,z,2.856,.058,.024)
  }
  for(const z of [q+1.32,r-1.32]){
    kit.round(lamp,x,z,3.004,.476,.099)
    kit.round(cream,x,z,3.041,.521,.051)
  }
  for(let j=0;j<3;j++){
    const z=q+.913+j*1.523
    box(umber,b-.201,z,1.976,.041,.795,1.396)
    const panel=surface(b-.23,z,1.976,.704,1.297,c=>{
      gradient(c,.704,1.297,'#581c1a','#a92e17')
      c.strokeStyle='#deab54';c.lineWidth=.016;c.strokeRect(.05,.05,.604,1.197)
      c.translate(.352,.647)
      for(let i=0;i<12;i++){
        c.rotate(Math.PI/6);c.beginPath();c.ellipse(.126,0,.132,.047,0,0,2*Math.PI);c.stroke()
      }
      c.fillStyle='#efc884';c.fillRect(-.246,-.479,.492,.032);c.fillRect(-.246,.452,.492,.032)
    })
    panel.rotation.y=-Math.PI/2
  }
  for(const [i,o] of binaFixtures.entries()){
    const u=a+(o.near+o.far)/2,z=-(o.left+o.right)/2
    if(i===0||i===3){
      box(umber,u,z,.243,o.far-o.near,o.right-o.left,.486)
      box(dark,u+(i?.317:0),z+(i?0:.218),.789,i?.157:o.far-o.near,i?o.right-o.left:.158,.581)
      continue
    }
    box(saffron,u,z,.763,.879,1.108,.061)
    box(dark,u,z,.375,.164,.164,.75)
    for(const s of [-1,1]){
      box(saffron,u+s*.429,z,.612,.023,1.108,.311)
      box(saffron,u,z+s*.543,.612,.879,.023,.311)
      for(const k of [-1,1]){
        const seat=u+s*.676,cz=z+k*.269
        box(dark,seat,cz,.455,.407,.437,.067)
        for(const m of [-1,1]){
          box(dark,seat+s*.174,cz+m*.184,.506,.037,.041,.996)
          box(dark,seat-s*.174,cz+m*.184,.236,.036,.041,.438)
        }
        for(let j=0;j<3;j++)box(dark,seat+s*.174,cz,.684+j*.147,.037,.414,.088)
        kit.round(cream,u+s*.242,cz,.811,.138,.027)
      }
    }
    box(umber,u,z,.868,.158,.171,.146)
    box(ivory,u,z,.972,.128,.016,.079)
  }
}
