import type {RowKit} from './ku-anam138'
import {base as y,depth as l,core,estate,ads,truckU,truckD,roadY} from './chamsari-hub-layout'
const wine='#991f24',ink='#26212a',gold='#ffb957',white='#fff4ec',pink='#f2ad97'
function pork(k:RowKit,a:number,b:number){
  const {box,dark,surface,lettering:t}=k,w=b-a,u=(a+b)/2
  box(dark,u,-.196,y+3.097,w,.351,1.101)
  surface(u,-.382,y+3.097,w,1.091,c=>{
    k.gradient(c,w,1.091,'#493033','#251824')
    c.fillStyle='#ab373e';c.fillRect(0,1.016,w,.055);c.fillRect(0,.947,w,.036)
    const mid=w/2
    c.fillStyle='#ba4245';c.beginPath();c.roundRect(mid-1.851,.03,3.702,1.016,.482);c.fill()
    c.fillStyle=white;c.beginPath();c.roundRect(mid-1.816,.071,3.632,.938,.45);c.fill()
    for(const s of [-1,1]){
      t(c,s<0?'삼겹 8,900₩':'목살 8,900₩',mid+s*w*.38,.41,.212,w*.205,gold)
      t(c,s<0?'#단백질  #채우는날':'숙성삼겹전문점 · 본점',mid+s*w*.38,.745,.102,w*.209,gold)
      t(c,s<0?'이룬':'삼겹',mid+s*.985,.541,.526,1.079,ink)
      t(c,s<0?'이룬':'삼겹',mid+s*.985,.53,.468,1.024,'#e88734')
    }
    c.fillStyle='#e88a83';c.strokeStyle=ink;c.lineWidth=.024
    c.beginPath();c.ellipse(mid,.631,.411,.334,0,0,7);c.fill();c.stroke()
    for(const s of [-1,1]){
      c.fillStyle=ink;c.beginPath();c.arc(mid+s*.167,.554,.135,0,7);c.fill()
      c.fillStyle=white;c.beginPath();c.arc(mid+s*.147,.199,.139,0,7);c.fill();c.stroke()
    }
    c.fillStyle=white;c.beginPath();c.arc(mid,.156,.146,0,7);c.fill()
    t(c,'••',mid,.754,.172,.222,ink)
  })
  const awning=1.47
  k.f.box(dark,u,y+2.351,awning/2,.999*awning+.066,.049,w-.074,Math.PI/2,.213)
  box(dark,u,-awning,y+2.099,w,.05,.202)
  box(k.silver,u,-awning-.021,y+2.204,w+.04,.042,.037)
  for(let i=.263;i<w;i+=.641){
    k.round(dark,a+i,-1.114,y+2.166,.029,.162)
    k.round(k.lamp,a+i,-1.114,y+2.05,.041,.077)
  }
}
function lobby(k:RowKit){
  const {box,dark,surface,lettering:t}=k
  box(k.ivory,8.863,-.534,y+3.056,3.529,1.104,1.466)
  surface(8.863,-1.095,y+3.056,3.519,1.459,c=>{
    k.gradient(c,3.519,1.459,'#dfd7d0','#ad9f92')
    for(let i=0;i<51;i++){c.fillStyle='#957e6921';c.fillRect(i*.071,0,.012,1.459)}
    t(c,'T h e',1.756,.363,.39,1.548,ink)
    for(const [i,v] of [...'HUB'].entries()){
      const x=.691+i*1.057
      t(c,v,x+.048,.987,.943,.951,'#2a2825');t(c,v,x,.952,.917,.937,'#938b85')
    }
  })
  for(const [a,b,label] of [[7.227,.309,'맥주창고'],[10.342,.51,'HUB']] as const){
    box(dark,a,-.414,y+1.154,b,.834,2.309)
    surface(a,-.839,y+1.154,b,2.302,c=>{
      c.fillStyle=label==='HUB'?'#22171f':'#604d39';c.fillRect(0,0,b,2.302)
      if(label==='HUB'){
        t(c,'The',b/2,.126,.084,.29,pink);t(c,'HUB',b/2,.248,.163,.448,pink)
        t(c,'CASUAL COCKTAIL BAR',b/2,.409,.037,.457,pink)
        c.fillStyle=pink;c.fillRect(.03,.616,.45,.267)
        t(c,'The HUB',b/2,.752,.069,.381,ink)
        for(const [j,v] of ['INFORMATION','COCKTAIL','HIGHBALL','WHISKY','OPEN    19:00','LAST ORDER','담배 NO!','LOCATION'].entries())
          t(c,v,b/2,1.036+j*.156,.049,.464,pink)
      }else for(const [i,v] of ['맥','주','창','고','2F'].entries())t(c,v,b/2,.412+i*.397,.239,.291,'#ec7363')
    },1,1,528)
  }
  surface(8.677,-.027,y+2.392,2.329,.193,c=>{
    c.fillStyle=white;c.fillRect(0,0,2.329,.193);t(c,'맥 주 창 고       Beer Warehouse     2F',1.165,.097,.117,2.039,wine)
  })
  box(dark,8.526,-.513,y+4.264,.101,1.074,.367)
}
function office(e:RowKit){
  const {box,surface,lettering:t}=e,w=l-estate
  box(e.ivory,w/2,-.157,y+3.106,w,.284,1.136)
  surface(w/2,-.308,y+3.106,w,1.125,c=>{
    e.gradient(c,w,1.125,'#f9f2df','#e9cb61')
    t(c,'고',.389,.265,.389,.464,ink);t(c,'대',.389,.684,.392,.464,ink)
    t(c,'부     동     산',3.902,.51,.812,5.782,ink)
    t(c,'공인중개사 사무소    927-0123   928-8245',3.504,.984,.186,6.526,'#9a5546')
  })
  box(e.ivory,w/2,-.591,y+2.468,w,1.25,.091)
  for(let i=0;i<21;i++)box(i%2?e.gold:e.ivory,(i+.5)*w/21,-1.185,y+2.365,w/21,.069,.151)
  const panels=[['전월세상담','학생환영'],['하숙  사무실','아파트  상가','원룸  주택'],['재개발 입주권·분양권','급매물 상시 매매','단지·급매물 다량보유']]
  for(const [i,a] of [1.169,3.311,5.649].entries()){
    const width=i===0?.699:2.103
    surface(i===0?.534:a,i===0?.46:-.013,y+.862,width,.963,c=>{
      c.fillStyle='#f1ce53';c.fillRect(0,0,width,.963)
      for(const [j,v] of panels[i].entries())t(c,v,width/2,.225+j*.274,.155,width*.909,ink)
    }).rotation.y=i===0?-Math.PI/2:0
  }
  surface(4.532,-.017,y+1.754,3.036,.492,c=>{
    t(c,'고대 부동산',1.518,.136,.239,2.774,wine);t(c,'010-XXXX-XXXX',1.518,.378,.198,2.917,wine)
  },.999)
  box(e.red,w+.307,-.472,y+.386,.354,.352,.766)
  box(e.silver,w+.307,-.472,y+.686,.405,.403,.13)
}
function curb(k:RowKit){
  const {box,silver,slate,ivory,dark,surface,lettering:t}=k
  for(const [i,[u,d,w,b]] of ads.entries()){
    const span=Math.max(w,b),n=i===1?3:2
    box(slate,u,d,y+.042,w,b,.084)
    for(let j=0;j<n;j++){
      const offset=span*((j+.5)/n-.5),a=i===2?u:u+offset,z=i===2?d+offset:d
      box(ivory,a,z,y+.769,i===2?.057:span/n,i===2?span/n:.057,1.418)
      surface(a-(i===2?.034:0),z-(i===2?0:.034),y+.769,span/n-.009,1.418,c=>{
        const v=span/n-.009
        c.fillStyle=white;c.fillRect(0,0,v,1.418)
        t(c,'이룬삼겹',v/2,.123,.119,v*.982,'#bd6328')
        c.fillStyle='#57934e';c.beginPath();c.arc(v/2,.423,v*.451,0,7);c.fill()
        const head=(x:number,y:number,r:number,color:string)=>{
          c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()
        }
        head(v/2,.367,.131,'#302126');head(v/2,.412,.102,'#f8bc92')
        for(const s of [-1,1])head(v/2+s*.047,.387,.011,ink)
        t(c,'⌣',v/2,.454,.084,.098,ink)
        c.fillStyle='#e1e5da';c.fillRect(v/2-.114,.512,.228,.112)
        for(const s of [-1,1])head(v/2+s*.114,.51,.036,'#f8bc92')
        t(c,'삼겹살',v/2,.732,.118,v*.941,ink)
        t(c,'8,900원',v/2,.857,.106,v*.931,wine)
        c.fillStyle=ink;c.fillRect(0,.955,v,.463)
        c.fillStyle='#c67854';for(let q=0;q<6;q++)c.fillRect(.032+q%3*.156,.999+Math.floor(q/3)*.179,.127,.148)
      }).rotation.y=i===2?-Math.PI/2:0
    }
  }
  for(const h of [.381,1.164]){
    box(ivory,-.411,.982,y+h,.653,.942,.759)
    surface(-.746,.982,y+h,.911,.732,c=>{
      c.fillStyle='#dad1bf';c.fillRect(0,0,.911,.732)
      for(let i=0;i<18;i++){c.strokeStyle=ink;c.lineWidth=.011;c.beginPath();c.arc(.341,.359,.017*i,0,7);c.stroke()}
    }).rotation.y=-Math.PI/2
  }
  box(k.red,-.398,1.992,y+.498,.117,.659,.797)
  for(const d of [1.802,2.182])box(silver,-.455,d,y+.235,.045,.038,.47)
  k.round(k.grey,-1.615,.658,y+5.605,.127,11.337)
  for(const h of [.664,1.242,3.143,6.938,8.042])k.round(dark,-1.615,.658,y+h,.141,.062)
  box(slate,-1.771,8.961,y+.336,.053,.659,.662)
  surface(-1.807,8.961,y+.336,.65,.643,c=>{
    c.fillStyle='#ffc82c';c.fillRect(0,0,.65,.643);t(c,'주차',.325,.194,.192,.53,ink);t(c,'금지',.325,.427,.192,.53,ink)
  }).rotation.y=-Math.PI/2
  k.round(dark,-.408,-.852,y+.139,.331,.276)
  k.round(slate,-.408,-.852,y+.295,.303,.044)
  box(silver,-2.597,.658,y+4.441,2.036,.052,.058)
  box(silver,-2.598,.658,y+4.097,1.958,.064,.592)
  surface(-2.598,.621,y+4.097,1.951,.586,c=>{
    c.fillStyle='#173c88';c.fillRect(0,0,1.951,.586)
    t(c,'고려대로24가길',.977,.171,.166,1.426,white)
    t(c,'12',.148,.303,.119,.157,white);t(c,'8',1.809,.303,.119,.157,white)
    t(c,'Goryeodae-ro 24ga-gil',.974,.344,.101,1.439,white)
    t(c,'高麗大路24가街',.973,.509,.067,1.313,white)
  })
  // Enclosed cargo box over the parked Porter's bed, facing the station.
  const a=truckU-1.067
  box(ivory,a,truckD,roadY+1.675,2.934,1.759,1.785)
  for(const s of [-1,1]){
    for(const b of [.794,2.564])box(silver,a,truckD+s*.887,roadY+b,2.974,.047,.051)
    box(silver,a+s*1.467,truckD,roadY+2.563,.054,1.797,.054)
    box(slate,a-1.493,truckD+s*.428,roadY+1.671,.026,.037,1.754)
    for(const h of [1.123,2.243])box(slate,a-1.495,truckD+s*.798,roadY+h,.046,.183,.096)
  }
}
export function hubStreet(k:RowKit,e:RowKit){
  pork(k,-.369,core-.141);pork(e,l-estate+.069,l+.373)
  office(e);lobby(k);curb(k)
  for(let i=0;i<14;i++){
    const v=(i+.5)/14,u=-1.615+v*9.011,d=.658-v*2.223,h=y+5.336-.921*Math.sin(v*Math.PI)
    k.f.box(k.dark,u,h,-d,.678,.017,.017,-.242,-.31*Math.cos(v*Math.PI))
    if(i%2===1){
      k.round(k.dark,u,d,h-.081,.021,.162)
      k.round(k.lamp,u,d,h-.204,.054,.091)
    }
  }
}
