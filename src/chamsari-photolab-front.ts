import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {width as w,depth as l,cut,base as y,upper,core,door,landing,split,stand,pole,street23} from './chamsari-photolab-layout'

const white='#fffaf2',ink='#18191d',purple='#8d6fde'
const bevel=cut*Math.SQRT2
function facade(k:RowKit,left:number,right:number,windows:number[],side=false){
  const {box,dark,slate,surface,silver}=k
  const a=right-left,b=y+6.608
  surface((left+right)/2,-.013,b+3.127,a,6.254,c=>{
    c.fillStyle='#ad9183';c.fillRect(0,0,a,6.254)
    const tones=['#754130','#834735','#723c30','#92523d','#7a4131','#935d47']
    for(let j=0;j<77;j++)for(let i=-.11*(j%2);i<a;i+=.221){
      c.fillStyle=tones[Math.floor(k.random()*tones.length)]
      c.fillRect(i,j*.083,.215,.076)
      c.fillStyle='#3017104a';c.fillRect(i,j*.083+.065,.214,.01)
    }
    for(let i=0;i<a*26;i++){
      c.fillStyle='#381c1412';c.fillRect(k.random()*a,k.random()*5.92,k.random()*.052,k.random()*.451)
    }
  },1,1,145)
  for(const [i,u] of windows.entries())for(const floor of [0,1]){
    const width=side?1.496:2.143,h=side?.763:1.512,bottom=b+floor*3.06+(side?1.168:.706)
    box(dark,u,-.054,bottom+h/2,width+.166,.097,h+.167)
    surface(u,-.111,bottom+h/2,width,h,c=>{
      const curtain=i===floor||!floor
      k.gradient(c,width,h,curtain?'#443c41':'#30485a',curtain?'#8e8687':'#779eaa')
      c.fillStyle='#090a1635';c.fillRect(0,0,width*.5,h)
      if(curtain)for(let x=0;x<width;x+=.045){
        c.fillStyle=k.random()>.55?'#e1cec51a':'#29151620';c.fillRect(x,0,.034,h)
      }
      c.fillStyle='#bedcff18';c.beginPath();c.moveTo(0,.28*h);c.lineTo(width,.65*h)
      c.lineTo(width,.98*h);c.lineTo(0,h*.64);c.fill()
    })
    box(slate,u,-.14,bottom+h/2,.061,.062,h+.083)
    box(silver,u,-.122,bottom-.045,width+.181,.186,.058)
    for(let i=0;i<Math.floor(width/.09);i++)box(k.wood,u-width/2+i*.09,-.054,bottom+h+.095,.077,.084,.153)
  }
  box(slate,(left+right)/2,-.034,b+.045,a,.088,.087)
}
function portrait(k:RowKit,u:number,d:number,b:number,a:number,h:number){
  // Draw anonymous studio sample silhouettes in the side lightboxes.
  k.surface(u,d,b,a,h,c=>{
    for(const j of [0,1]){
      c.save();c.translate(0,j*h*.5)
      k.gradient(c,a,h*.5,j?'#302633':'#eadcd6',j?'#83839b':'#d8c8bd')
      c.fillStyle=j?'#ddd6d0':'#212132'
      c.beginPath();c.ellipse(.51*a,.392*h,.32*a,h*.119,0,0,7);c.fill()
      c.beginPath();c.ellipse(.496*a,.232*h,.238*a,h*.123,.16,0,7);c.fill()
      c.fillStyle='#edc6b6';c.beginPath();c.ellipse(.518*a,.239*h,.149*a,h*.079,-.26,0,7);c.fill()
      c.fillStyle='#292029';c.beginPath();c.ellipse(.453*a,.181*h,.185*a,h*.035,-.25,0,7);c.fill()
      for(const x of [.47,.581])c.fillRect(x*a,.232*h,.037*a,.009*h)
      c.restore()
    }
    k.lettering(c,'HIGHANGLE',a/2,h*.512,.092,a*.94,white)
  })
}
function photo(k:RowKit,a:number,b:number,corner=false){
  const {box,surface}=k
  const center=(a+b)/2,span=b-a,cream=k.paint('#eeeae3')
  if(corner)frontage(k,.365,span-.365,span/2,y,y+2.303)
  else frontage(k,a+.443,b-.421,0,y,y+2.303)
  for(const x of [a+.201,b-.202])box(cream,x,.036,y+1.171,.463,.203,2.342)
  box(cream,center,-.074,y+2.988,span+.115,.457,1.437)
  box(k.silver,center,-.179,y+3.709,span+.128,.291,.057)
  surface(center,-.314,y+2.984,span+.084,1.407,c=>{
    k.gradient(c,span+.084,1.407,'#f9f6f4','#e2dbd6')
    c.fillStyle='#705f5918'
    for(let j=0;j<span;j+=1.077)c.fillRect(j,0,.006,1.407)
    k.lettering(c,'PHOTO LAB ＋',span/2+.042,.734,.438,span*.821,ink)
  })
  if(!corner)portrait(k,a+.332,-.079,y+1.139,.63,1.778)
}
function riceShop(k:RowKit){
  const {box,glass,surface,silver,dark,lettering:t}=k
  const a=core-split,u=(core+split)/2,orange=k.paint('#fda423')
  box(orange,split+.095,.043,y+1.113,.19,.217,2.226)
  box(orange,core-.074,.043,y+1.113,.148,.217,2.226)
  box(glass,8.488,.046,y+1.146,1.712,.033,2.244)
  for(const x of [door-.583,door+.583,core-.184])box(silver,x,.036,y+1.111,.054,.144,2.222)
  for(const h of [.057,2.196])box(silver,8.488,.031,y+h,1.684,.121,.061)
  k.f.box(glass,door-.55,y+1.101,.541,1.061,2.174,.028,1.52)
  for(const b of [.056,2.149])box(silver,door-.55,-.541,y+b,.065,1.074,.065)
  box(silver,door-.571,-1.042,y+1.104,.056,.042,2.132)
  box(dark,door-.513,-.899,y+1.123,.049,.045,.445)
  box(k.ivory,u,-.041,y+2.899,a,.331,1.429)
  surface(u,-.213,y+2.901,a,1.412,c=>{
    k.gradient(c,a,1.412,'#e4dfd6','#fffdf5')
    t(c,'고대점',.282,.136,.079,.354,ink)
    t(c,'가맹문의',a-.318,.114,.069,.48,ink);t(c,'1600-0498',a-.318,.209,.073,.48,ink)
    c.lineJoin='round';c.lineWidth=.083;c.strokeStyle='#d67b47';c.fillStyle='#6792c3'
    c.beginPath();c.moveTo(.763,.426);c.lineTo(.446,.951);c.lineTo(1.042,.951);c.closePath();c.stroke();c.fill()
    t(c,'강다짐',1.78,.741,.471,1.329,'#6086ab');t(c,'김밥전문점',2.711,.847,.102,.56,ink)
  })
  surface(6.146,-.124,y+1.884,.251,.206,c=>{
    c.fillStyle='#152139';c.fillRect(0,0,.251,.206);t(c,'23',.125,.113,.119,.221,white)
  })
  surface(8.478,.003,y+1.041,1.638,.503,c=>{
    t(c,'Seeking Difference?',.819,.153,.106,1.518,ink)
    t(c,"We’re Different!",.819,.353,.157,1.533,'#edb532')
  },.999)
  surface(8.485,.001,y+.458,1.624,.549,c=>{
    k.gradient(c,1.624,.549,'#fff9eb','#d5e9d5')
    t(c,'열무맛집',.829,.264,.157,1.31,'#d65b31')
  })
  box(dark,8.456,.277,y+1.721,1.289,.108,.69)
  surface(8.456,.213,y+1.721,1.247,.634,c=>{
    c.fillStyle='#21212d';c.fillRect(0,0,1.247,.634)
    for(let i=0;i<4;i++)t(c,['강다짐','참치마요','강비빔','삼각김밥'][i],.624,.13+i*.127,.078,1.129,white)
  })
  for(const s of [-1,1])k.surface(core-.062+s*.071,-.297,y+1.993,.527,.558,c=>{
    c.lineJoin='round';c.lineWidth=.073;c.strokeStyle=white;c.fillStyle='#e28921'
    c.beginPath();c.moveTo(.263,.057);c.lineTo(.063,.482);c.lineTo(.465,.482);c.closePath();c.stroke();c.fill()
  },.999).rotation.y=s*Math.PI/2
}
function poster(k:RowKit,u:number,b:number,a:number,h:number,label:string,food:boolean){
  k.surface(u,-.085,b,a,h,c=>{
    k.gradient(c,a,h,'#283173','#7165a5')
    k.lettering(c,label,a/2,h*(food?.196:.402),food?.124:.206,a*.897,white)
    if(!food){k.lettering(c,'니뽕내뽕',a/2,h*.636,.129,a*.733,white);return}
    c.fillStyle='#f8f4ed';c.beginPath();c.ellipse(a*.501,h*.844,a*.484,h*.285,0,0,7);c.fill()
    for(let j=0;j<96;j++){
      const t=k.random()*6.283,r=k.random()
      c.fillStyle=['#c64928','#f7ba4a','#73381b','#e89741','#8f3928'][j%5]
      c.beginPath();c.arc(a*(.5+.401*r*Math.cos(t)),h*(.768+.167*r*Math.sin(t)),.067,0,7);c.fill()
    }
  })
}
function restaurant(k:RowKit,corner:RowKit,north:RowKit){
  const {box,dark,slate,lamp,surface,lettering:t}=k
  const violet=k.paint('#503883'),b=upper+1.149
  for(const [m,a,r] of [[k,cut,w],[corner,0,bevel],[north,0,l-cut]] as const){
    if(m!==k)m.box(m.dark,(a+r)/2,.021,b,r-a,.112,1.873)
    else for(const [x,span] of [[cut+.659,1.318],[10.263,1.82]])box(dark,x,.021,b,span,.112,1.873)
    m.box(m.dark,(a+r)/2,-.057,upper+2.587,r-a,.241,1.036)
    m.box(violet,(a+r)/2,-.211,upper+2.314,r-a,.192,.313)
    for(let x=a+.38;x<r;x+=.866)m.box(lamp,x,-.291,upper+2.127,.157,.097,.036)
  }
  for(let i=0;i<3;i++)poster(north,1.587+i*1.822,b,1.79,1.797,['TOMATO','PEPPERONI','NEW PLATE'][i],true)
  for(const s of [-1,1])poster(corner,bevel/2+s*1.029,b,1.133,1.816,s===1?'NOW PLACE':'NEW PLATE',false)
  for(let j=0;j<17;j++)corner.box(slate,bevel/2,-.081,b-.791+j*.097,.883,.042,.027)
  poster(k,cut+.625,b,1.237,1.826,'TOMATO',true)
  // Two transparent dining bays replace the dark sign backing here.
  for(const x of [4.981,8.031]){
    box(k.glass,x,-.108,b,2.68,.029,1.813)
    for(let i=0;i<=3;i++)box(slate,x-1.341+i*.894,-.159,b,.044,.076,1.819)
    for(const s of [-1,1])surface(x+s*.546,-.202,b,1.038,.384,c=>t(c,'니뽕내뽕',.519,.199,.193,1.003,purple),.999)
  }
  box(violet,6.502,-.111,b,.337,.237,1.839)
  surface(6.575,-.349,upper+2.621,7.938,.726,c=>{
    t(c,'퓨전짬뽕&피자',.793,.525,.125,1.428,white)
    t(c,'니뽕   내뽕',3.927,.384,.51,3.161,'#dcd5cb')
    t(c,'고려대점',7.254,.526,.128,1.197,white)
  },.999)
  surface(10.271,-.152,b,1.322,1.686,c=>{
    c.fillStyle='#21202a';c.fillRect(0,0,1.322,1.686)
    t(c,'♨',.661,.629,.535,1.01,purple);t(c,'니뽕내뽕',.661,1.126,.224,1.229,purple)
  })
  box(violet,w-.154,-.662,upper+2.833,.12,1.354,2.582)
  for(const s of [-1,1])surface(w-.154+s*.067,-.662,upper+2.833,1.326,2.551,c=>{
    k.gradient(c,1.326,2.551,'#34265e','#29203e')
    t(c,'퓨전짬뽕&피자',.663,.184,.123,1.219,white)
    for(const [i,label] of ['니뽕','내뽕','2F'].entries())t(c,label,.663,.748+i*.679,.541,1.21,white)
  }).rotation.y=s*Math.PI/2
  for(const u of [core+.12,w-.12])box(slate,u,.026,y+1.201,.241,.173,2.402)
  box(violet,landing,-.241,y+2.284,1.679,.541,.128)
  surface(landing,-.518,y+2.245,1.676,.184,c=>{
    c.fillStyle='#583783';c.fillRect(0,0,1.676,.184);t(c,'PONG & PIZZA & RICE',.838,.095,.111,1.605,white)
  })
  const [u,d]=stand
  box(dark,u,d,y+.502,.039,.044,1.043)
  box(slate,u,d,y+.014,.473,.384,.081)
  box(k.ivory,u,d,y+1.058,.471,.037,.341)
  surface(u,d-.025,y+1.058,.462,.336,c=>{
    c.fillStyle=white;c.fillRect(0,0,.462,.336)
    for(let i=0;i<12;i++){c.fillStyle=i%3?'#bb7433':'#674830';c.beginPath();c.arc(.056+i%4*.113,.065+Math.floor(i/4)*.106,.041,0,7);c.fill()}
  })
}
export function front23(k:RowKit,[corner,north,south,rear]:RowKit[]){
  photo(k,cut,split);photo(corner,0,bevel,true);photo(north,0,l-cut)
  roadside(k);riceShop(k);restaurant(k,corner,north)
  facade(k,cut,w,[4.392,8.303]);facade(corner,0,bevel,[bevel/2])
  facade(north,0,l-cut,[3.373],true);facade(south,0,l,[2.348,5.892],true);rear23(rear)
  for(const m of [k,north,south])m.round(m.grey,m===k?w-.072:.17,-.089,y+6.457,.048,12.863)
}

function roadside(k:RowKit){
  const {box,round,silver,dark,ivory,slate,lettering:t}=k
  const [u,d]=pole
  round(slate,u,d,y+3.264,.073,6.583)
  for(const h of [.16,.412,2.934,3.851,4.683,4.977,5.629])round(silver,u,d,y+h,.079,.058)
  for(let j=0;j<4;j++)round(j%2?k.gold:dark,u,d,y+.496+j*.086,.078,.086)
  round(dark,u-.105,d,y+3.17,.012,6.375)
  box(silver,u-.927,d,y+4.988,1.859,.045,.056)
  k.surface(u-.953,d-.048,y+4.671,1.828,.609,c=>{
    c.beginPath()
    for(const [x,z] of [[0,.304],[.142,0],[1.686,0],[1.828,.304],[1.686,.609],[.142,.609]])c.lineTo(x,z)
    c.closePath();c.fillStyle='#183778';c.fill();c.lineWidth=.033;c.strokeStyle=white;c.stroke()
    t(c,'고려대로24길',.914,.154,.179,1.217,white)
    t(c,'19',.17,.314,.116,.161,white);t(c,'23',1.65,.314,.116,.161,white)
    t(c,'Goryeodae-ro 24-gil',.914,.342,.106,1.167,white)
    t(c,'高麗大路24街   コリョデロ24ギル',.914,.506,.066,1.233,white)
  },.998)
  const [a,b]=street23[2],[v,f]=street23[3],orange=k.paint('#ea5720')
  box(dark,a,b,y,.338,.344,.053)
  for(let j=0;j<9;j++)round(j===5||j===6?ivory:orange,a,b,y+.056+j*.056,.139-.013*j,.057)
  round(slate,v,f,y+.275,.287,.608);round(dark,v,f,y+.602,.32,.082)
  round(slate,v,f,y+.656,.283,.037)
}


// The alley face has continuous translucent panes and an exposed diagonal stair fascia.
function rear23(k:RowKit){
  const {surface,box,slate,silver,dark}=k
  const panel=k.paint('#b5bac5'),metal=k.paint('#9aabbc')
  box(panel,w/2,-.041,y+7.946,w,.086,10.013)
  for(const [j,b] of [3.552,6.844,10.024].entries()){
    const h=j===0?1.962:2.098
    surface(w/2,-.096,y+b+h/2,w-.332,h,c=>{
      for(let i=0;i<14;i++){
        const a=i*(w-.332)/14
        c.save();c.translate(a,0)
        k.gradient(c,.782,h,i%3?'#555e6a':'#605e61',i%2?'#858786':'#777978')
        for(let n=0;n<84;n++){
          c.fillStyle=k.random()>.46?'#ffffff11':'#25190910'
          c.fillRect(k.random()*.773,0,k.random()*.014,k.random()*h)
        }
        c.restore()
      }
    },1,1,122)
    for(let i=0;i<=14;i++)box(silver,.166+i*(w-.332)/14,-.127,y+b+h/2,.048,.084,h)
    for(const v of [b,b+h])box(slate,w/2,-.126,y+v,w-.276,.086,.052)
  }
  box(panel,3.437,-.173,y+6.242,5.913,.117,1.126,.764)
  box(panel,7.192,-.169,y+8.412,3.122,.111,1.096,.76)
  box(panel,5.741,-.171,y+6.213,9.558,.118,1.21)
  for(const i of [0,1]){
    const a=6.67+i*1.877
    box(dark,a,-.178,y+4.773,.295,.146,.298)
    box(silver,a,-.271,y+4.773,.234,.058,.229)
  }
  const bends=[[9.395,4.137],[8.577,6.469],[7.484,7.938],[7.484,13.203]]
  for(let j=1;j<bends.length;j++){
    const [u,b]=bends[j-1],[a,h]=bends[j],length=Math.hypot(a-u,h-b)
    const angle=Math.atan2(u-a,h-b),n=Math.ceil(length/.557)
    box(metal,(u+a)/2,-.469,y+(b+h)/2,.622,.446,length+.155,angle)
    for(let i=0;i<n;i++){
      box(silver,u+(a-u)*i/n,-.481,y+b+(h-b)*i/n,.648,.466,.043,angle)
    }
  }
}
