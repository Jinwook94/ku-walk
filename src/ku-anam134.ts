import {SphereGeometry,Mesh,TorusGeometry} from 'three'
import {anamSouth,southY} from './ku-anam134-layout'
import type { RowKit } from './ku-anam138'

export function addAnam134(kit:RowKit){
  const {box,round,surface,lettering:text,gradient,paint,random,dark,grey,silver,glass,ivory,wall,slate,red,wood,gold,lamp,green,f,g,resources}=kit
  const beige=paint('#af9b7e'),teal=paint('#4c8073'),mustard=paint('#ac7c36'),blue=paint('#344f7c')
  const ink='#20242a',white='#eceae2',navy='#1f395b'
  function label(x:number,d:number,y:number,w:number,h:number,caption:string,bg:string,color=white,size=h*.65){
    return surface(x,d,y,w,h,c=>{
      if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h)}
      text(c,caption,w/2,h/2,size,w*.95,color)
    },bg?1:.99)
  }
  function masonry(x:number,d:number,y:number,w:number,h:number,side=false,clay=false){
    const face=surface(x,d,y,w,h,c=>{
      c.fillStyle=clay?'#b4a491':'#797b72';c.fillRect(0,0,w,h)
      const l=clay?.231:.185
      for(let j=0;j<h/.084;j++)for(let i=-1;i<w/l;i++){
        const a=168+Math.floor(random()*15)
        c.fillStyle=clay?['#915346','#9c6652','#814131','#763e31'][Math.floor(4*random())]:'rgb('+a+','+a+','+(a-11)+')'
        c.fillRect(i*l+j%2*l/2,j*.084,l-.008,.077)
      }
      for(let i=0;i<w*10;i++){
        c.fillStyle='#6a492522';c.fillRect(random()*w,0,.01+random()*.055,random()*h*.75)
      }
      gradient(c,w,h,'#23343c41','#432b2208')
    })
    if(side)face.rotation.y=-Math.PI/2
  }
  function windowAt(x:number,y:number,w:number,h:number,blind=false,side=false){
    const face=surface(side?67.895:x,side?x:-.084,y,w,h,c=>{
      gradient(c,w,h,blind?'#8a866b':'#243642',blind?'#cdc293':'#61737b')
      for(let i=0;i<100;i++){
        c.fillStyle=blind?'#4230212b':'#a5bbbf0d'
        c.fillRect(random()*w,random()*h,w*.27,.062)
      }
      c.fillStyle='#20242855';c.fillRect(0,0,w,.122)
      c.strokeStyle='#dfdbca';c.lineWidth=.067;c.strokeRect(.039,.039,w-.078,h-.078)
      c.fillStyle='#cac7ba';c.fillRect(w/2-.034,0,.068,h)
      if(blind)c.fillRect(0,.47,w,.04)
    })
    if(side){face.rotation.y=-Math.PI/2;return}
    for(const k of [-1,1]){
      box(silver,x+k*w/2,-.092,y,.07,.137,h)
      box(k===1?grey:ivory,x,-.105,y+k*h/2,w+.15,.19,.067)
    }
  }
  function condenser(x:number,d:number,y:number,w=.8){
    box(silver,x,d,y,w,.419,.61)
    surface(x,d-.215,y,w,.559,c=>{
      c.fillStyle='#cbc8bc';c.fillRect(0,0,w,.559)
      c.fillStyle='#414446';c.beginPath();c.arc(w*.39,.28,.24,0,Math.PI*2);c.fill()
      c.strokeStyle='#aaa9a3';c.lineWidth=.008
      for(let j=1;j<14;j++){c.beginPath();c.arc(w*.39,.28,j*.018,0,Math.PI*2);c.stroke()}
      c.fillStyle='#872a27';c.fillRect(w-.163,.055,.117,.047)
    })
    box(slate,x,d,y-.331,w+.12,.469,.062)
  }
  // The tiled corner block has two storeys. The taller white block continues
  // above the mustard-coloured bay and the cream cafe frontage.
  box(wall,75.21,4,28.18,14.54,8,4.69)
  masonry(75.21,-.015,28.18,14.54,4.69)
  masonry(67.918,4,28.18,8,4.69,true)
  box(grey,75.21,4,30.58,14.66,8.19,.13)
  for(const x of [69.84,72.59,75.43,78.52,81.03])windowAt(x,27.73,x===78.52?.849:1.3,1.52,x<73)
  for(const d of [2.01,5.8])windowAt(d,27.74,1.61,1.46,false,true)
  box(ivory,90.21,4,31.12,15.46,8,10.5)
  for(const y of [29.65,32.96,36.38])box(silver,90.21,3.975,y,15.59,8.21,.156)
  for(const y of [27.68,31.21,34.76]){
    for(const x of [83.71,86.36,89.15,92.33,95.8]){
      if(y<29 && x>92.5)continue
      windowAt(x,y,x>92?2.47:1.54,y>34?.92:1.42,x===83.71 && y<29)
    }
  }
  for(const x of [82.63,88.4,97.72])round(silver,x,-.175,30.8,.062,10.99)
  box(mustard,95.232,-.025,27.59,5.339,.216,3.39)
  for(let j=0;j<21;j++)box(beige,95.232,-.14,25.991+.155*j,5.31,.022,.014)
  for(const x of [93.96,96.54]){
    windowAt(x,27.39,1.218,1.284,true)
    box(ivory,x,-.16,27.39,1.3,.09,1.35)
    for(let j=0;j<18;j++)box(silver,x,-.217,26.81+.066*j,1.14,.019,.053)
    box(ivory,x,-.241,27.39,.061,.036,1.26)
  }
  box(grey,95.23,-.25,29.23,4.44,.53,.125)
  for(const k of [-1,1])box(grey,95.23+k*2.52,-.23,28.81,1.13,.51,.133,-k*.91)
  for(const [x,y] of [[83.34,26.64],[83.34,27.32],[85.02,26.64],[83.51,29.87]])condenser(x,-.395,y)
  // Shared shop shells, opened leaves and matching interior clearances.
  for(const [i,s] of anamSouth.entries()){
    const {left:a,right:b,door:p,base:y}=s,w=b-a,x=(a+b)/2
    const frame=i<2?beige:i<4?dark:ivory
    kit.finishedFloor(wall,i===4?ivory:silver,x,4,y,w,8,1.25,.048)
    box(ivory,x,7.929,24.46,w,.142,3.08)
    box(wall,x,4,25.88,w,8,.194)
    for(const t of [a+.058,b-.058])box(i===3?slate:ivory,t,4,24.442,.116,8,3.14)
    for(const v of [1.26,3.79,6.46])box(lamp,x,v,25.772,w*.611,.173,.029)
    for(let j=0;j<12;j++)box(grey,x,j*.647+.244,y+.001,w-.24,.009,.004)
    box(frame,x,0,25.56,w,.198,.353)
    for(const [l,r] of [[a+.086,p-.66],[p+.66,b-.086]]){
      if(r<=l)continue
      const n=Math.ceil((r-l)/1.21),m=(l+r)/2
      box(glass,m,0,y+1.17,r-l,.051,2.34)
      surface(m,-.031,y+1.17,r-l,2.34,c=>{
        gradient(c,r-l,2.34,'#6c7f89','#29343a')
        c.fillStyle='#ccd1c6';c.fillRect(0,.67,r-l,.198)
        for(let j=0;j<110;j++){
          c.fillStyle=random()>.5?'#46533871':'#a4b37544'
          c.fillRect(random()*(r-l),random()*.664,.11,.073)
        }
        if(i===4)for(let j=0;j<42;j++){
          c.fillStyle='#ddd4c0';c.fillRect(0,j*.043,r-l,.038)
        }
      },i===4?.73:.345)
      for(let k=0;k<=n;k++)box(frame,l+(r-l)*k/n,-.072,y+1.18,.054,.103,2.36)
      if(i<2){
        box(beige,m,-.066,y+.385,r-l,.099,.77)
        for(let k=l;k<r;k+=.083)box(grey,k,-.129,y+.388,.01,.016,.736)
        box(silver,m,-.139,y+.77,r-l,.042,.047)
      }
      if(i===4){
        box(ivory,m,-.081,y+.328,r-l,.119,.649)
        masonry(m,-.148,y+.328,r-l,.649,false,true)
        box(ivory,m,-.163,y+.651,r-l,.133,.053)
      }
    }
    const side=i===2?1:-1,t=p+.652*side
    for(const z of [p-.652,p+.652])box(frame,z,-.036,y+1.185,.066,.146,2.37)
    box(glass,t,.643,y+1.155,.051,1.27,2.31)
    for(const v of [.036,1.252])box(frame,t,v,y+1.16,.061,.069,2.32)
    for(const h of [.05,2.294])box(frame,t,.64,y+h,.074,1.28,.072)
    box(silver,t-side*.077,1.124,y+1.15,.059,.039,.619)
    if(i<3){
      const type=surface(t-side*.039,.625,y+1.28,.869,1.96,c=>{
        gradient(c,.87,1.96,'#20211e','#363632')
        const chars=i===2?'공인중개사':'건축'
        text(c,i===2?'아이비':'DS',.434,.213,.254,.77,'#7392be')
        ;[...chars].forEach((v,j)=>text(c,v,.437,.535+j*.303,.283,.65,white))
        if(i<2)['인테리어','집 수 리','전기수리'].forEach((v,j)=>text(c,v,.434,1.23+j*.237,.16,.82,j%2?white:'#ef8b7f'))
      })
      type.rotation.y=-side*Math.PI/2
    }
    for(const {left,right,near,far} of s.obstacles){
      const u=(left+right)/2,v=(near+far)/2,bw=right-left,l=far-near
      if(near>6){
        box(i===3?dark:wood,u,v,y+.458,bw,l,.916)
        box(i===4?ivory:beige,u,v,y+.951,bw+.031,l+.053,.079)
        box(dark,u,v,y+1.341,.571,.079,.331)
        box(slate,u,v,y+1.095,.082,.13,.214)
        label(u,7.84,y+1.984,bw-.13,.621,s.name,i===4?'#d7c9a9':ink,i===4?'#675042':white,.294)
      }else if(i>=3 && bw>1){
        box(wood,u,v,y+.732,1.303,.781,.082)
        box(slate,u,v,y+.36,.16,.16,.72)
        for(const k of [-1,1])for(const n of [-1,1]){
          const q=u+k*.341,z=v+n*.731
          box(i===3?dark:beige,q,z,y+.428,.503,.433,.1)
          box(i===3?slate:wood,q,z+n*.196,y+.653,.469,.055,.464)
          box(slate,q,z,y+.211,.062,.082,.426)
          round(ivory,u+k*.31,v+n*.181,y+.792,.134,.027)
        }
        round(lamp,u,v,y+2.218,.17,.138)
        round(dark,u,v,y+2.527,.019,.481)
      }else{
        box(i===2?wood:wall,u,v,y+.426,bw,l,.849)
        if(i===2){
          box(dark,u,v,y+1.147,.61,.105,.365)
          box(slate,u,v,y+.926,.083,.097,.167)
          box(ivory,u,v-.27,y+.87,.46,.23,.038)
        }else if(i!==4)for(let j=0;j<7;j++){
          box([wood,beige,green,slate,ivory,red,gold][j],u+(j-3)*bw/8,v,y+1.014,bw/9,.215,.329)
        }
      }
    }
  }
  function canopy(x:number,w:number,y:number,l:number,drop:number,m:typeof teal){
    const angle=-Math.atan2(drop,l),len=Math.hypot(l,drop)
    for(let j=0;j<12;j++){
      const q=(j+.5)/12
      box(m,x,-.18-q*l,y-q*drop,w,l/12+.018,.092)
    }
    for(let j=0;j<=Math.ceil(w/.508);j++){
      const u=x-w*.5+j*w/Math.ceil(w/.508)
      // Local Z points out over the pavement. Rotate a narrow rib about X.
      const rib=surface(u,-.18-l*.5,y-drop*.5+.056,.023,len,c=>{
        c.fillStyle='#3e3d38';c.fillRect(0,0,.023,len)
      })
      rib.rotation.x=-Math.PI/2-angle
    }
    box(slate,x,-.18-l,y-drop,w,.056,.064)
  }
  canopy(70.86,5.84,25.962,.923,.553,teal)
  canopy(76.056,4.512,25.698,.68,.244,gold)
  canopy(85.42,5.92,25.873,1.078,.361,dark)
  for(const k of [-1,1])box(gold,69.28+k*.364,-1.136,25.618,.836,.204,.109,-k*.442)
  surface(70.86,-.205,26.511,5.772,1.106,c=>{
    gradient(c,5.772,1.106,'#cec9bc','#bbb9ab')
    for(let j=0;j<38;j++){c.fillStyle='#5650372b';c.fillRect(0,j*.03,5.78,.005)}
    text(c,'설비 · 전기 · 건축자재',2.922,.163,.228,4.31,'#498787')
    text(c,'DS',.731,.57,.519,1.01,'#316c83',true)
    text(c,'종합인테리어',3.454,.57,.519,4.182,'#ac3949')
    c.fillStyle='#aa4259';c.fillRect(0,.897,5.772,.209)
    text(c,'DS건축      T.929-2631',2.81,1,.171,4.494,white)
  })
  surface(76.06,-.201,26.205,4.44,.992,c=>{
    gradient(c,4.44,.992,'#b1aba1','#d0d1ca')
    c.fillStyle='#bd8034';c.fillRect(0,0,.793,1)
    c.fillStyle='#b85335';c.fillRect(0,.499,.793,.5)
    text(c,'Home',.398,.401,.132,.72,ink);text(c,'Service',.398,.593,.123,.728,ink)
    text(c,'DS 건 축',2.641,.449,.537,3.21,'#b8bcb8')
    for(let j=0;j<750;j++){c.fillStyle='#dbd8d23e';c.fillRect(.83+random()*3.61,random(),.095,.042)}
  })
  for(const x of [70.84,75.96]){
    box(dark,x,-.364,26.972,.053,.722,.05)
    const bulb=new Mesh(new SphereGeometry(.144,12,8),ivory)
    bulb.position.set(x,26.838,.696);g.add(bulb);resources.push(bulb.geometry)
  }
  surface(73.197,-.146,24.299,.753,.831,c=>{
    c.fillStyle='#c4ab47';c.fillRect(0,0,.753,.831)
    ;['각종자재 철물','각종전기재료','인 테 리 어','원룸공사','리 모 델 링'].forEach((t,j)=>text(c,t,.374,.092+.158*j,.099,.702,'#7d3525'))
  })
  label(76.33,-.14,24.671,1.03,.213,'각종자재 철물','#d5b345',ink,.119)
  surface(80.396,-.171,25.942,4.151,.886,c=>{
    gradient(c,4.151,.886,'#bdb8a9','#95987b')
    for(let j=0;j<420;j++){
      c.fillStyle='#40502c2a';c.fillRect(random()*4.15,.885,.023,-random()*.319)
    }
  })
  for(const [x,w,a,b] of [[79.373,1.893,'923-2202','REAL ESTATE AGENCY'],[82.053,.749,'원룸·전세·매매','Monthly Rent']] as const){
    surface(x,-.136,23.809,w,1.17,c=>{
      gradient(c,w,1.17,'#dad3ae','#ddd4ac')
      c.fillStyle='#bc6d7e';c.fillRect(0,.794,w,.383)
      text(c,a,w/2,.25,.222,w*.944,'#9b2c32');text(c,b,w/2,.575,.164,w*.96,ink)
    })
  }
  box(slate,80.98,-.273,25.394,1.393,.562,.067)
  condenser(78.716,-.297,23.391)
  box(dark,85.312,-.46,26.341,4.061,.331,.853)
  surface(85.312,-.631,26.341,4.024,.802,c=>{
    gradient(c,4.024,.802,'#443e42','#221f21')
    text(c,'튄닥',.923,.421,.424,1.196,'#77ba4a',true)
    text(c,'VS',1.838,.454,.334,.712,'#419eda',true)
    text(c,'꾼닥',2.717,.421,.415,1.131,'#d15148',true)
    c.fillStyle='#993433';c.fillRect(3.291,.224,.674,.416)
    text(c,'TAKE OUT',3.624,.331,.09,.634,white)
    text(c,'02.929.2710',3.624,.535,.083,.633,white)
  })
  label(83.748,-.161,24.423,2.349,.263,'만 19세 미만 청소년에게 술을 판매하지 않습니다','#d2af44','#612f21',.089)
  label(87.265,-.145,24.018,1.74,.253,'튄닥 VS 꾼닥','',white,.169)
  box(dark,83.561,-.394,23.516,1.418,.48,.09)
  for(const k of [-1,1])box(silver,83.561+k*.593,-.394,23.286,.044,.41,.42)
  // Paired doors and visible stair flight at 132, beyond the restaurant.
  box(wall,90.415,4,22.584,4.13,8,.949)
  box(dark,90.415,4.03,24.48,4.13,7.939,3.03)
  for(let j=0;j<2;j++){
    const x=88.871+j*.959
    box(glass,x,-.045,24.26,.907,.054,2.36)
    box(silver,89.346+(j-.5)*.166,-.143,24.14,.039,.081,.558)
  }
  for(const x of [88.372,89.344,90.323])box(slate,x,-.088,24.24,.056,.091,2.42)
  box(mustard,90.416,-.116,25.806,4.14,.243,.891)
  label(88.471,-.255,24.808,.254,.218,'132',navy,white,.112)
  box(beige,92.027,-.092,24.197,.891,.144,2.369)
  for(let j=0;j<4;j++)box(ivory,91.846+j%2*.359,-.174,24.15+Math.floor(j/2)*.422,.326,.022,.389)
  for(let j=0;j<9;j++)box(grey,90.965,-.294+.031*j,23.131+j*.162,1.157,.041,.146)
  box(ivory,95.721,-.166,25.716,4.445,.365,.759)
  for(const y of [25.388,26.112])box(wall,95.721,-.262,y,4.551,.343,.099)
  label(95.72,-.356,25.746,4.315,.61,'C A F E      D A Z Z L I N G','#d7cfb9','#655042',.211)
  box(ivory,93.001,-.143,24.791,1.018,.239,3.42)
  condenser(92.988,-.32,23.442)
  box(green,97.54,-.265,23.369,.55,.429,.623)
  label(97.54,-.49,23.42,.541,.294,'OPEN','#1b3b36',white,.132)
  // Counter equipment and wall displays are illustrative where the glass reflects the road.
  for(const [i,s] of anamSouth.entries()){
    const {left:a,right:b,base:y}=s
    const counter=s.obstacles[s.obstacles.length-1],m=(counter.left+counter.right)/2
    const d=counter.near-.014
    for(let j=0;j<Math.floor((b-a)*5);j++){
      const u=a+.39+j*.188
      if(u>b-.36)break
      box(i===3?slate:beige,u,d,y+.438,.027,.031,.836)
    }
    const placard=surface(a+.146,3.349,y+1.817,3.72,.981,c=>{
      gradient(c,3.72,.981,i<3?'#d3cfc2':'#36312f',i<3?'#b3aca1':'#1a1a1e')
      if(i<=2){
        for(let j=0;j<12;j++){
          const t=(j%6)*.601+.067,v=Math.floor(j/6)*.463+.049
          c.fillStyle='#e9e6d8';c.fillRect(t,v,.546,.416)
          if(i===2){
            c.fillStyle='#8b3538';c.fillRect(t+.042,v+.04,.447,.071)
            c.fillStyle='#5b5e60'
            for(let k=0;k<4;k++)c.fillRect(t+.048,v+.174+k*.053,.407,.021)
          }else{
            c.fillStyle=['#95613d','#7d5441','#984931','#b7b086','#a08069','#c2bcb1'][j%6]
            c.fillRect(t+.035,v+.03,.468,.342)
          }
        }
      }else{
        const menu=i===3?['튀김','오븐','순살','파닭']:['COFFEE','LATTE','ADE','SMOOTHIE']
        menu.forEach((title,j)=>{
          text(c,title,.475+j*.921,.234,.138,.826,white)
          c.fillStyle='#968575';c.fillRect(.128+j*.921,.419,.742,.024)
          for(let n=0;n<4;n++)c.fillRect(.133+j*.921,.522+.087*n,.682,.012)
        })
      }
    })
    placard.rotation.y=Math.PI/2
    if(i===4){
      box(silver,m+1.276,6.853,y+1.224,1.172,.451,.537)
      box(dark,m+1.276,6.59,y+1.187,.994,.113,.35)
      for(const k of [-1,1]){
        round(ivory,m+1.276+k*.24,6.49,y+1.096,.079,.118)
        round(silver,m+1.276+k*.24,6.491,y+1.339,.026,.177)
      }
      box(glass,93.113,2.861,y+1.211,.633,2.708,.783)
      for(const h of [1.039,1.353,1.609])box(ivory,93.113,2.861,y+h,.639,2.711,.032)
      for(let k=0;k<6;k++)for(const h of [1.103,1.417]){
        round(k%2?wood:beige,93.13,1.82+k*.41,y+h,.135,.087)
        round(ivory,93.13,1.82+k*.41,y+h+.054,.119,.022)
      }
    }
    if(i>=3)for(const k of [-1,1]){
      const x=m+k*1.256
      round(dark,x,6.04,y+2.494,.014,.387)
      round(i===3?slate:beige,x,6.04,y+2.304,.178,.108)
      round(lamp,x,6.04,y+2.231,.139,.07)
    }
  }
  // Faded perpendicular DS sign and the small lettering over the stairwell at 132.
  box(gold,78.11,-.597,26.95,.151,.919,1.63)
  for(const k of [-1,1]){
    surface(78.11+k*.082,-.597,26.95,.911,1.611,c=>{
      c.fillStyle='#d6b942';c.fillRect(0,0,.911,1.611)
      c.fillStyle='#40765a';c.fillRect(0,0,.911,.323)
      text(c,'DS',.448,.168,.222,.792,white)
      ;[...'종합인테리어'].forEach((v,j)=>text(c,v,.263,.443+j*.204,.178,.278,'#a12e27'))
      ;[...'집수리'].forEach((v,j)=>text(c,v,.681,.621+j*.368,.239,.309,navy))
    }).rotation.y=k*Math.PI/2
  }
  label(90.971,-.251,25.94,1.14,.246,'십자가빛 교회','#ac8455','#403432',.142)
  for(const u of [71.89,76.18,89.96]){
    box(dark,u,-5.548,southY(u,-5.548)+.009,.707,.341,.027)
    for(let j=0;j<13;j++)box(silver,u-.312+j*.052,-5.548,southY(u,-5.548)+.031,.016,.307,.017)
  }
  addJegiPavement(kit)
}

function addJegiPavement(kit:RowKit){
  const {surface,box,round,random,gradient,lettering,grey,silver,slate,gold,red,ivory,dark,f,g,resources}=kit
  const paving=surface(0,0,0,30.18,5.78,c=>{
    c.fillStyle='#656568';c.fillRect(0,0,30.18,5.78)
    for(let j=0;j<29;j++)for(let i=-1;i<101;i++){
      c.fillStyle=j%6===2 && i%8===2?'#515458':['#939596','#99989b','#a19fa4'][Math.floor(random()*3)]
      c.fillRect(i*.3+j%2*.15,j*.2,.291,.192)
    }
    for(let i=2;i<101;i++){
      c.fillStyle='#c5a453';c.fillRect(i*.3,1.91,.294,.295)
      c.fillStyle='#e1bd58'
      for(let j=0;j<4;j++)c.fillRect(i*.3+.012,1.95+j*.064,.263,.021)
    }
    for(let i=0;i<2;i++)for(let j=0;j<4;j++){
      c.fillStyle='#c59c49';c.fillRect(.16+i*.3,1.45+j*.3,.29,.29)
      c.fillStyle='#e6bf68'
      for(let k=0;k<16;k++)c.fillRect(.184+i*.3+k%4*.063,1.477+j*.3+Math.floor(k/4)*.063,.033,.033)
    }
    for(const [x,y] of [[5.27,4.86],[11.58,5.3],[19.36,4.69],[27.2,4.85]]){
      c.fillStyle='#454239';c.fillRect(x-.54,y-.54,1.08,1.08)
      for(let j=0;j<160;j++){
        c.fillStyle=random()>.51?'#646041':'#535336'
        c.fillRect(x-.51+random()*.94,y-.51+random()*.94,.068,.068)
      }
      const shadow=c.createRadialGradient(x,y,0,x,y,4)
      shadow.addColorStop(0,'#16202a75');shadow.addColorStop(1,'#191d2500')
      c.fillStyle=shadow;c.fillRect(x-4,y-4,8,8)
    }
    gradient(c,30.18,1.673,'#18192176','#18192100')
    c.fillStyle='#505052'
    for(let j=0;j<130;j++){
      const h=1.3-Math.sqrt(Math.max(0,1.69-(1.3-j*.01)**2))
      c.fillRect(j*.01,5.78-h,.016,h)
    }
  },1,40)
  const pos=paving.geometry.attributes.position
  for(let j=0;j<pos.count;j++){
    const x=82.85+pos.getX(j),d=pos.getY(j)-2.89
    pos.setXYZ(j,x,southY(x,d),-d)
  }
  paving.geometry.computeBoundingSphere()
  for(let j=0;j<14;j++){
    const a=(j+.5)*Math.PI/28,x=69.06-1.3*Math.sin(a),d=-4.48-1.3*Math.cos(a)
    f.box(grey,x,southY(x,d)-.09,-d,.144,.21,.134,-a)
  }
  for(let j=0;j<29;j++){
    const x=69.558+j*.996
    box(grey,x,-5.8,southY(x,-5.78)-.093,.989,.148,.191)
  }
  for(let j=0;j<7;j++){
    const d=-4.16+j*.64
    box(grey,67.76,d,southY(67.76,d)-.09,.137,.623,.192)
  }
  for(const x of [69.374,81.886,89.217]){
    const d=x<70?-2.554:-5.404
    round(slate,x,d,southY(x,d)-.011,.304,.04)
    for(let k=-3;k<=3;k++)box(grey,x+k*.059,d,southY(x,d)+.012,.018,.476,.012)
  }
  // Side of DS facing downhill towards the alley.
  box(grey,67.813,3.95,24.246,.263,7.76,3.14)
  surface(67.672,3.95,24.246,7.75,3.14,c=>{
    gradient(c,7.75,3.14,'#ae775f','#9b6b55')
    for(let j=0;j<92;j++){
      c.fillStyle='#c4b9ae';c.fillRect(j*.09,0,.091,random()*.29)
      c.fillStyle='#7e4d383d';c.fillRect(j*.09,0,.018,3.13)
    }
    for(const [x,title] of [[.6,'中國食品'],[1.81,'包子客'],[3.09,'包子客']] as const){
      c.fillStyle='#d9cebc';c.fillRect(x,.689,1.054,1.508)
      c.fillStyle='#a5432d';c.fillRect(x,.689,1.054,.371)
      lettering(c,title,x+.527,.874,.181,.96,'#f5eadc')
      lettering(c,'← 50m',x+.527,2.049,.134,.95,'#973a2e')
      for(let k=0;k<9;k++){
        c.fillStyle=['#b79264','#ad7753','#8e693f'][k%3];c.beginPath()
        c.arc(x+.208+k%3*.321,1.192+Math.floor(k/3)*.282,.122,0,Math.PI*2);c.fill()
      }
    }
  }).rotation.y=-Math.PI/2
  box(grey,67.597,3.82,25.91,.539,7.96,.095)
  round(grey,67.55,6.72,25.839,.119,7.25)
  for(const [x,d,r,h] of [[77.85,-5.01,.115,9.53],[82.98,-4.96,.197,10.73],[83.58,-5.12,.077,6.35]]){
    const y=southY(x,d)
    round(r<.09?dark:grey,x,d,y+h/2,r,h)
    for(let j=0;j<7;j++)round(j%2?gold:dark,x,d,y+.088+j*.135,r+.014,.137)
    if(r>.19){
      for(const t of [4.62,5.24,6.64,8.13,9.58]){
        box(slate,x,d,y+t,1.191,.109,.067)
        for(const k of [-1,1])round(silver,x+k*.43,d,y+t+.074,.049,.155)
      }
      box(grey,x+.254,d,y+3.46,.295,.419,.705)
    }else if(r>.1){
      box(grey,x,d-1.18,y+h-.113,.094,2.37,.081)
      box(slate,x,d-2.174,y+h-.198,.34,.836,.105)
    }
  }
  const fy=southY(82.44,-4.75)
  round(red,82.44,-4.75,fy+.281,.113,.56)
  box(red,82.44,-4.75,fy+.43,.372,.14,.157)
  round(ivory,82.44,-4.75,fy+.323,.118,.067)
  for(const y of [28.46,28.61,28.83,29.29,30.65]){
    for(const [a,b] of [[59.74,82.98],[82.98,97.94]]){
      for(let k=0;k<8;k++){
        const t=(k+.5)/8,w=(b-a)/8
        box(dark,a+t*(b-a),-4.95,y-.91*t*(1-t),w+.007,.023,.031,(t*2-1)*.91/(b-a))
      }
    }
  }
  const bikeY=southY(85.68,-4.63)
  for(const x of [85.097,86.26]){
    const tire=new Mesh(new TorusGeometry(.321,.025,7,32),dark)
    tire.position.set(x,bikeY+.339,4.63);g.add(tire);resources.push(tire.geometry)
    for(let j=0;j<9;j++)box(silver,x,-4.63,bikeY+.34,.614,.008,.007,j*Math.PI/9)
  }
  for(const [a,b,x,y] of [[85.097,.34,85.665,.278],[85.097,.34,85.915,.822],[85.665,.278,85.471,.857],
    [85.665,.278,85.915,.822],[85.471,.857,85.915,.822],[85.097,.34,85.471,.857],[86.26,.34,85.856,1.037]]){
    box(dark,(a+x)/2,-4.63,bikeY+(b+y)/2,Math.hypot(x-a,y-b),.039,.04,Math.atan2(y-b,x-a))
  }
  box(dark,85.451,-4.63,bikeY+.893,.228,.135,.071)
  box(silver,85.856,-4.63,bikeY+1.037,.051,.468,.056)
}
