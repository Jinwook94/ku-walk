import {drawKimchi} from './chamsari-kimchi'
import {slab} from './chamsari-slab'
import type {Group,Material} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {coffeeStreetPosts,bevel,coffeeDiagonal,coffeeFrame,coffeeNorth,diagWidth,espresso,hair,hairStairs,redCups,salonChairs,salonY,solid} from './chamsari-coffee-layout'

function awning(k:RowKit,l:number,r:number,y:number,material:Material,stripes=1){
  const step=(r-l)/stripes
  for(let i=0;i<stripes;i++){
    const u=l+step*(i+.5)
    k.box(i%2?k.ivory:material,u,-.55,y,step,1.1,.085)
    k.box(i%2?k.ivory:material,u,-1.07,y-.084,step,.06,.17)
  }
  for(const u of [l+.1,r-.1])k.box(k.silver,u,-.56,y-.074,.041,1.1,.052)
}

function espressoCounter(k:RowKit,n:RowKit,diag:RowKit){
  const y=espresso.base
  const outline=[[0,bevel],[bevel,0],[6.1,0],[6.1,7.5],[0,7.5]]
  slab(k,k.wall,outline,y-.61,y)
  slab(k,k.ivory,outline,27.81,28.23)
  k.box(k.wood,4.87,7.4,26.12,2.46,.19,3.37)
  k.box(k.ivory,6.04,3.75,26.12,.12,7.5,3.38)
  const {box,wood,dark,silver,lamp}=diag
  frontage(diag,.03,diagWidth-.03,2.19,y,27.12)
  {
    const a=.26,b=4.06
    box(wood,(a+b)/2,3.56,y+.49,b-a,.84,.98)
    box(dark,(a+b)/2,3.56,y+1.015,b-a,.88,.055)
    for(const u of [.76,1.26,1.76,2.26]){
      diag.round(silver,u,3.52,y+1.23,.141,.38)
      for(let j=0;j<3;j++)diag.round(diag.ivory,u,3.24,y+1.09+j*.061,.058,.113)
    }
  }
  box(silver,.55,1.42,y+.96,.68,1.94,1.92)
  for(let i=0;i<5;i++){
    box(wood,.56,1.42,y+.25+i*.37,.74,1.96,.032)
    for(let j=0;j<6;j++)box(j%2?diag.red:diag.gold,.79,.65+j*.302,y+.376+i*.37,.13,.14,.21)
  }
  for(const u of [.53,1.63,2.73,3.83])box(lamp,u,1.98,27.77,.23,.23,.08)
  diag.surface(2.16,4.05,26.77,3.7,.81,c=>{
    diag.gradient(c,3.7,.81,'#241b1b','#564130')
    for(let i=0;i<4;i++){
      diag.lettering(c,['COFFEE','LATTE','TEA','ADE'][i],.465+i*.92,.15,.139,.79,'#fff2ca')
      for(let j=0;j<5;j++){c.fillStyle='#c8b39c';c.fillRect(.13+i*.92,.32+j*.091,.61,.021)}
    }
  })
  for(const [face,l,r] of [[diag,0,diagWidth],[n,9.6,14],[k,bevel,6.1]] as const){
    const mid=(l+r)/2,w=r-l,coral=face.paint('#ee8368')
    if(face!==diag){
      frontage(face,l,r,0,y,27.04)
      face.box(face.wood,mid,.087,y+.55,w,.19,1.1)
      face.box(face.dark,mid,.054,y+1.13,w,.37,.082)
    }
    for(const a of [l+.14,r-.14]){
      face.box(coral,a,.02,y+1.56,.28,.32,1.98)
      face.box(face.dark,a,.02,y+.32,.28,.32,.64)
    }
    face.box(coral,mid,.02,27.66,w,.35,1.26)
    face.surface(mid,-.169,27.65,w,1.21,c=>{
      face.gradient(c,w,1.21,'#eb937c','#ba594b')
      face.lettering(c,face===n?'b':'banapresso',w/2,.492,.605,w*.91,'#ffefe8')
      face.lettering(c,'BIG SIZE COFFEE',w*.63,.935,.109,w*.6,'#ffddd0')
    })
    if(face!==n)awning(face,l+.1,r-.1,26.96,face.paint('#925641'))
  }
  n.surface(11.57,-.136,y+.89,2.75,1.53,c=>{
    n.gradient(c,2.75,1.53,'#eb9a81','#b96050')
    for(const [i,v] of ['BIG SIZE','COFFEE','TAKE OUT'].entries())n.lettering(c,v,.73,.31+.389*i,.31,1.36,'#fae7d0')
    for(let i=0;i<2;i++){
      c.fillStyle=i?'#b32238':'#4d2b1d';c.fillRect(1.61+i*.53,.4,.43,.96)
      c.fillStyle='#f3eee5';c.fillRect(1.56+i*.53,.36,.52,.083)
    }
  })
}

function cups(k:RowKit){
  const {box,wood,ivory,dark,red,glass,silver,surface,lettering,gradient}=k
  const y=redCups.base,rose=k.paint('#b06c5a')
  box(ivory,8.9,3.05,y-.34,5.6,6.1,.68)
  box(wood,8.9,6,y+1.86,5.6,.2,3.72)
  box(wood,11.62,3,y+1.86,.16,6,3.72)
  box(k.wall,8.9,11.59,25.68,5.6,11.02,4.28)
  box(dark,8.9,3.05,27.94,5.6,6.1,.34)
  box(rose,8,.078,y+.49,3.8,.18,.98)
  box(glass,8,.055,y+1.82,3.8,.04,1.66)
  for(let j=0;j<5;j++)box(rose,6.19+j*.924,.02,y+1.83,.075,.11,1.77)
  surface(7.92,-.065,y+1.72,1.5,1.34,c=>{
    gradient(c,1.5,1.34,'#322a26','#423a2d')
    lettering(c,'레드컵스',.75,.23,.24,1.29,'#f0ac96')
    lettering(c,'컵밥 · 떡볶이',.75,.54,.143,1.27,'#f9e6d7')
    for(let j=0;j<6;j++){c.fillStyle='#c2af9c';c.fillRect(.18,.708+j*.093,1.11,.013)}
  },.83)
  for(const u of [10.04,11.46]){
    box(silver,u,.41,y+1.3,.055,.055,2.6)
    box(glass,u,.57,y+1.29,.028,1.08,2.58)
    box(silver,u,.94,y+1.12,.077,.078,.54)
  }
  box(wood,8,.62,y+.54,3.51,1.15,1.08)
  box(silver,8,.51,y+1.11,3.6,1.27,.07)
  box(wood,6.84,3.78,y+.55,.94,3.8,1.1)
  box(dark,9.74,1.68,y+1.32,.25,3.36,2.64)
  box(wood,8.55,4.37,y+.42,1.13,1.18,.84)
  for(const u of [7.45,10.77])box(k.lamp,u,3,y+3.62,1.38,.26,.054)
  for(let i=0;i<9;i++){
    k.round(i%2?red:ivory,6.55+i*.36,.24,y+1.264,.104,.231)
    k.round(ivory,6.55+i*.36,.24,y+1.389,.115,.027)
  }
  box(dark,8.9,-.038,y+3.17,5.6,.21,1.17)
  surface(8.9,-.158,y+3.17,5.59,1.16,c=>{
    gradient(c,5.59,1.16,'#1a1516','#392e28')
    for(let i=0;i<46;i++){c.fillStyle='#0e0c0c66';c.fillRect(.123*i,0,.022,1.16)}
    lettering(c,'RedCups',1.89,.6,.66,3.5,'#eacdc1')
    c.fillStyle='#c26132';c.fillRect(4.01,.08,1.31,1.01)
    lettering(c,'솥뚜껑',4.68,.41,.26,1.13,'#fff')
    lettering(c,'삼겹살',4.68,.79,.26,1.13,'#fff')
  })
  awning(k,6.12,9.87,y+2.51,dark,29)
  for(const u of [6.61,9.47])surface(u,-.096,y+1.39,.68,1.63,c=>{
    gradient(c,.68,1.63,'#ecb38d','#c55337')
    for(let j=0;j<3;j++){
      c.fillStyle='#48211c';c.beginPath();c.ellipse(.34,.274+j*.534,.285,.197,0,0,7);c.fill()
      lettering(c,['CUP','RICE','HOT'][j],.34,.27+j*.534,.124,.45,'#fff2dc')
    }
  })
}

function tiger(w:RowKit,n:RowKit,diag:RowKit){
  const jade=w.paint('#2d4847')
  const shell=[[0,bevel],[bevel,0],[11.7,0],[11.7,7.5],[0,7.5]]
  slab(w,jade,shell,27.81,34.72)
  slab(w,w.wall,shell,34.72,38.14)
  w.box(w.wall,9,12.3,29.48,5.4,9.6,3.38)
  for(const [k,a,b] of [[w,bevel,9.48],[diag,0,diagWidth]] as const){
    const width=b-a,mid=(a+b)/2
    const {box,surface,gradient,lettering,dark,silver}=k
    for(const [y,h] of [[29.58,1.91],[32.69,2.14],[36.17,1.31]]){
      const bays=k===diag?1:2
      for(let j=0;j<bays;j++){
        const u=a+(j+.5)*width/bays,q=width/bays-.42
        box(dark,u,-.058,y,q,.151,h)
        surface(u,-.143,y,q-.12,h-.135,c=>{
          gradient(c,q,h,y>35?'#89a0a7':'#18202b',y>35?'#394553':'#27242d')
          if(y>31&&y<35){
            c.fillStyle='#916991'
            c.beginPath();c.ellipse(q*.59,1.38,.89,.54,-.52,0,7);c.fill()
            for(const [i,t] of (j?['T I G E R','S U S H I']:['E A T','W H A T','Y O U','L I K E']).entries())
              lettering(c,t,q*.44,.24+i*.428,.376,q*.84,'#e4e6dc')
          }else if(y<31){
            lettering(c,'호랑이초밥',q*.47,1.02,.213,q*.77,'#f1ece0')
            for(let i=0;i<6;i++){c.fillStyle='#ecd5a1';c.fillRect(.16+i*.37,.31,.056,.033)}
          }
        },1,1,124)
        for(let i=1;i<(y>35?2:4);i++)box(y>35?silver:dark,u-q/2+i*q/(y>35?2:4),-.151,y,.046,.055,h)
      }
    }
  }
  for(let j=0;j<=9;j++)diag.box(diag.dark,.08+j*(diagWidth-.16)/9,-.29,28.92,.043,.055,1.02)
  diag.box(diag.dark,diagWidth/2,-.29,29.43,diagWidth,.061,.062)
  const {box,dark,surface,lettering,gradient}=w
  box(w.ivory,10.59,-.087,33.01,2.22,.23,10.23)
  for(const y of [29.7,32.7,36.21])box(dark,10.59,-.223,y,1.36,.075,1.23)
  surface(10.6,-.268,32.71,1.31,1.16,c=>{
    gradient(c,1.31,1.16,'#263746','#716658')
    lettering(c,'EDIT HAIR LAB',.66,.46,.125,1.13,'#ddd')
  })
  surface(8.24,-.037,34.28,2.28,.49,c=>lettering(c,'호랑이초밥',1.14,.24,.352,2.16,'#f8efe3'),.99)
  const blade=surface(11.5,-.85,32.04,1.69,3.88,c=>{
    gradient(c,1.69,3.88,'#efeeed','#c7beb1')
    Array.from('부대찌개').forEach((t,j)=>lettering(c,t,.85,.53+j*.91,.71,1.38,'#1e1819'))
  })
  blade.rotation.y=-Math.PI/2
  // The billboard wraps around the corner above the coffee shop.
  n.box(n.wall,9.568,3.032,33.001,.115,6.044,10.217)
  for(const d of [1.004,4.766]){
    n.round(n.silver,9.384,d,32.746,.133,10.319)
    for(let i=0;i<10;i++)n.round(n.grey,9.384,d,28.123+i*.984,.148,.049)
  }
  for(const u of [10.013,10.929,11.846,12.763,13.68]){
    n.box(n.dark,u,-.464,34.598,.038,.907,.043)
    n.box(n.dark,u,-.867,34.533,.253,.144,.093)
    n.box(n.lamp,u,-.868,34.484,.219,.124,.013)
  }
  n.box(n.dark,11.79,-.144,31.39,4.38,.297,6.31)
  n.surface(11.79,-.307,31.39,4.25,6.16,c=>{
    gradient(c,4.25,6.16,'#20342e','#34554a')
    lettering(c,'호랑이초밥',2.12,.512,.311,2.59,'#f4ebde')
    lettering(c,'TIGER',2.12,1.69,1.48,3.98,'#f2e9dc')
    lettering(c,'SUSHI',2.12,4.58,1.53,3.98,'#f2e9dc')
    lettering(c,'Fresh     Tasty',2.139,2.784,.408,4.131,'#d5bf96',true)
    c.save();c.translate(2.139,3.095);c.rotate(-.231)
    for(let i=0;i<88;i++){
      const a=n.random()*6.28,t=Math.sqrt(n.random())
      c.fillStyle=['#f8e5d8','#dabeb4','#fff4ec'][i%3]
      c.beginPath();c.ellipse(.97*Math.sin(a)*t,.232+.269*Math.cos(a)*t,.099,.056,a,0,6.284);c.fill()
    }
    const fish=c.createLinearGradient(0,-.511,0,.377)
    fish.addColorStop(0,'#d6514d');fish.addColorStop(.63,'#f29382');fish.addColorStop(1,'#ffccb2')
    c.fillStyle=fish;c.beginPath();c.moveTo(-1.571,.176)
    c.bezierCurveTo(-1.185,-.659,.988,-.876,1.518,.21)
    c.quadraticCurveTo(.852,.038,.159,.241);c.quadraticCurveTo(-.64,.473,-1.571,.176);c.fill()
    for(let i=0;i<16;i++){
      const x=n.random()*.722-.36,z=n.random()*.21-.652
      c.fillStyle=i%2?'#cf353e':'#ba2c39';c.beginPath();c.arc(x,z,.1,0,6.284);c.fill()
      c.fillStyle='#ffc6aa';c.fillRect(x-.053,z-.042,.028,.021)
    }
    c.fillStyle='#191a21';c.rotate(-.183)
    for(const t of [.141,.364])c.fillRect(-.464,t,3.706,.089)
    c.restore()
    c.fillStyle='#c9aa88';c.beginPath();c.moveTo(2.584,6.164);c.lineTo(4.251,5.26);c.lineTo(4.251,6.164);c.fill()
    lettering(c,'호랑이초밥',3.794,5.968,.135,.817,'#292323')
  },1,1,148)
}

function shops(k:RowKit){
  const {box,wall,glass,ivory,silver,lamp,dark,surface,lettering,gradient}=k
  const y=solid.base,bar=y-.17,green=k.paint('#25442c')
  box(ivory,15.73,3.78,y-.25,4.26,7.56,.5)
  box(k.tile,19.79,3.78,bar-.3,3.86,7.56,.6)
  box(wall,17.66,8.76,25.41,8.12,2.48,3.81)
  for(const a of [13.67,17.86,21.65])box(a===21.65?green:ivory,a,3.75,25.49,.14,7.5,3.62)
  for(const a of [14.53,16.99,19.61,20.9])for(const b of [1.8,4.5])box(lamp,a,b,27.11,.22,1.27,.065)
  for(const p of [solid.plan,solid.plan.adjacent!]){
    for(const {left,right,near,far} of p.obstacles){
      const u=(left+right)/2,d=(near+far)/2,w=right-left,l=far-near
      if(left===13.81 && near<2){
        box(ivory,u,d,y+.46,w,l,.065)
        for(const t of [left+.09,right-.09])box(silver,t,d,y+.23,.04,l,.46)
        continue
      }
      box(p===solid.plan?wall:green,u,d,y+p.floor+.51,w,l,1.02)
      box(silver,u,d,y+p.floor+1.044,w,l,.061)
      for(let j=0;j<6;j++){
        const a=w>l?left+(j+.5)*w/6:u,b=w>l?d:near+(j+.5)*l/6
        k.round(j%2?ivory:dark,a,b,y+p.floor+1.192,.079,.23)
      }
    }
  }
  frontage(k,13.78,17.66,16.84,y,26.31)
  surface(14.94,.101,y+1.46,2.04,1.25,c=>{
    gradient(c,2.04,1.25,'#dbd0b1','#b5a793')
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      c.fillStyle=['#412b21','#b8552f','#e6bd6a','#7e6337'][(j+i)%4]
      c.beginPath();c.ellipse(.26+.5*i,.22+.4*j,.188,.11,.25,0,7);c.fill()
    }
  })
  box(ivory,15.73,-.25,26.69,4.26,.87,.98)
  surface(15.73,-.697,26.69,4.26,.98,c=>{
    gradient(c,4.26,.98,'#ddd7cf','#b7afa6')
    for(let j=1;j<9;j++){c.fillStyle='#21171121';c.fillRect(j*.473,0,.018,.98)}
    lettering(c,'SOLIDWORKS',2.13,.61,.608,4.14,'#262329')
  })
  frontage(k,17.99,21.59,18.84,bar,26.13)
  box(green,19.8,.012,26.72,3.78,.37,1.18)
  surface(19.8,-.181,26.79,3.77,.99,c=>{
    gradient(c,3.77,.99,'#e7e6e1','#f5f0ee')
    lettering(c,'백억  커피',1.884,.468,.55,3.22,'#193e27')
    c.fillStyle='#823e2d';c.fillRect(1.698,.261,.376,.405)
    lettering(c,'億',1.884,.464,.307,.331,'#fbe8de')
    lettering(c,'100 BILLION COFFEE',1.884,.854,.112,2.47,'#25442d')
  })
  awning(k,17.95,21.65,26.225,green)
  for(let j=0;j<10;j++)box(lamp,18.12+.33*j,-.93,26.105,.104,.081,.047)
  surface(20.65,-.028,bar+.61,1.81,.94,c=>{
    gradient(c,1.81,.94,'#233f2c','#162c1f')
    lettering(c,'아메리카노',.48,.601,.164,.837,'#ece9d9')
    lettering(c,'1,900원',1.32,.596,.287,.89,'#fff')
  })
  for(let j=0;j<5;j++)box(silver,19.96+j*.333,-.26,25.69,.029,.62,.036)
  for(const d of [-.55,.03])box(silver,20.63,d,25.69,1.41,.046,.059)
}

function hairLab(k:RowKit){
  const {box,glass,silver,dark,slate,lamp,ivory,surface,gradient,lettering}=k
  const {start,run,rise,count}=hairStairs
  const y=hair.base,top=salonY
  box(slate,22.71,start/2,y-.3,1.98,start,.6)
  box(dark,23.63,5,25.39,.14,10,3.99)
  for(let j=0;j<count;j++){
    const d=start+(j+.5)*run,h=(j+1)*rise
    box(k.tile,22.71,d,y+h/2,1.98,run,h)
    box(silver,22.71,d-run/2+.014,y+h,1.98,.029,.022)
    if(j%4===0)box(silver,23.46,d,y+h+.42,.055,.055,.84)
  }
  k.f.box(silver,23.46,y+count*rise/2+.91,-start-count*run/2,Math.hypot(run,rise)*count,.069,.068,Math.PI/2,Math.atan2(rise,run))
  const end=start+count*run
  box(slate,22.71,(end+10)/2,(y+top)/2,1.98,10-end,top-y)
  box(slate,22.71,1.18,top-.095,1.98,2.36,.19)
  box(ivory,17.66,5,top-.095,8.12,10,.19)
  box(slate,21.72,3.3,top+.56,.16,6.6,1.12)
  box(dark,18.65,9.88,top+1.59,10.1,.24,3.18)
  for(const u of [13.67,23.63])box(slate,u,5,top+1.58,.14,10,3.16)
  for(const u of salonChairs){
    for(const d of [1.47,4.4]){
      k.round(dark,u,d,top+.068,.38,.135)
      k.round(silver,u,d,top+.28,.11,.42)
      box(dark,u,d,top+.53,.72,.66,.19)
      box(dark,u,d+.32,top+.932,.71,.112,.77)
      box(silver,u,d-.91,top+1.29,.89,.07,1.69)
      box(lamp,u,d,top+2.629,.16,1.23,.048)
    }
  }
  box(glass,18.65,.055,top+1.19,9.94,.016,2.39)
  for(let j=0;j<8;j++)box(silver,13.74+j*1.399,.029,top+1.19,.05,.07,2.39)
  for(let j=0;j<26;j++)box(slate,15.63,.188,top+.22+j*.079,3.78,.09,.031)
  box(dark,18.65,5,31.78,10.1,10,3.31)
  const slateBlue=k.paint('#2d303a')
  for(let i=0;i<10;i++){
    box(slateBlue,14.105+i*1.01,-.037,30.08,1.003,.13,.79)
    box(slateBlue,14.105+i*1.01,-.037,33.02,1.003,.13,.76)
  }
  for(let i=0;i<3;i++){
    const u=15.42+i*3.17
    box(slateBlue,u-1.32,-.041,31.56,.56,.12,2.17)
    box(k.paint(i===0?'#526478':'#3b414d'),u,-.018,31.65,2.06,.1,1.26)
    if(i===0)for(let j=-1;j<=1;j++)box(dark,u+.51*j,-.11,31.65,.076,.14,1.33)
  }
  box(dark,18.65,-.15,30.02,9.95,.18,1.18)
  surface(18.65,-.25,30.02,9.94,1.17,c=>{
    gradient(c,9.94,1.17,'#252530','#11131c')
    for(let j=1;j<12;j++){c.fillStyle='#33333b';c.fillRect(j*.828,0,.017,1.17)}
    c.fillStyle='#c2c4ef';c.fillRect(1.91,.39,1.18,.39)
    lettering(c,'EDIT HAIR LAB',5.68,.57,.684,5.34,'#d7d9ff')
  })
  const blade=surface(23.53,-.79,29.33,1.56,1.36,c=>{
    gradient(c,1.56,1.36,'#252631','#0e0e15')
    for(const [i,t] of ['EDIT','HAIR','LAB'].entries())lettering(c,t,.78,.263+.407*i,.37,1.42,'#f3f2fc')
  })
  blade.rotation.y=-Math.PI/2
}

export function addCoffeeRow(world:Group){
  const west=createRowKit(world,coffeeFrame),north=createRowKit(world,coffeeNorth),diag=createRowKit(world,coffeeDiagonal)
  espressoCounter(west,north,diag)
  drawKimchi(north)
  cups(west)
  tiger(west,north,diag)
  shops(west)
  hairLab(west)
  street(west)
  const kits=[west,north,diag]
  for(const k of kits){k.g.name='고려대로24길 · 바나프레소와 백억커피';k.f.attach(k.g)}
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}

function street(k:RowKit){
  const {box,round,slate,silver,dark,ivory,surface,lettering,gradient}=k
  const [pole,bus]=coffeeStreetPosts
  round(silver,pole.u,pole.d,27.94,pole.r,8.61)
  round(slate,bus.u,bus.d,24.99,bus.r,2.78)
  box(dark,bus.u,bus.d,24.86,.81,.14,1.72)
  for(const side of [-1,1]){
    const icon=surface(bus.u,bus.d-side*.105,26.21,.71,.71,c=>{
      c.fillStyle='#dcded6';c.beginPath();c.arc(.355,.355,.35,0,7);c.fill()
      c.fillStyle='#29ac73';c.beginPath();c.arc(.355,.355,.304,0,7);c.fill()
      c.fillStyle='#fff';c.fillRect(.203,.171,.304,.341)
      c.fillStyle='#28a572';c.fillRect(.236,.213,.238,.149)
      for(const x of [.258,.453]){c.beginPath();c.arc(x,.453,.027,0,7);c.fill()}
    },.99)
    if(side<0)icon.rotation.y=Math.PI
  }
  surface(bus.u,bus.d-.082,24.86,.78,1.69,c=>{
    gradient(c,.78,1.69,'#343330','#161817')
    lettering(c,'안암오거리',.39,.177,.148,.704,'#eee9dc')
    lettering(c,'2115',.39,.443,.185,.61,'#6ed27f')
    c.fillStyle='#c9c9bb';c.fillRect(.065,.606,.65,1.026)
    for(let j=0;j<15;j++){c.fillStyle=j%3?'#878682':'#618890';c.fillRect(.105,.68+j*.063,.55,.012)}
  })
  box(slate,pole.u+.54,pole.d,27.03,1.09,.099,.103)
  box(dark,pole.u+.64,pole.d,27.25,1.2,.172,.49)
  box(silver,pole.u,pole.d+.53,31.27,.097,1.18,.103)
  box(ivory,pole.u,pole.d+1.09,31.19,.25,.21,.23)
  for(const h of [30.68,30.9,31.52])box(dark,12,pole.d,h,24,.026,.027,.016)
  for(const [u,d] of [[13.41,-.95],[13.86,-.78]]){
    for(let i=0;i<7;i++)round(i===4?ivory:k.red,u,d,23.92+i*.076,.16-i*.019,.077)
    box(slate,u,d,23.86,.34,.34,.054)
  }
}
