import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {washDoor,tigerY,tigerFloor,tigerStart,tigerTread,tigerRise,tigerSteps,tigerEnd,tigerTables,tigerSeats} from './ku-27-hill-layout'

// The cladding changes between the tiled apron, the upper red brick house
// and the textured pale stone opposite. Keep seams aligned across each face.
function skin(k:RowKit,x:number,z:number,y:number,w:number,h:number,type:'tile'|'brick'|'stone',angle=0){
  const brick=type==='brick',tile=type==='tile'
  const mesh=k.surface(x,z,y,w,h,c=>{
    const bw=brick?.231:tile?.325:.74,bh=brick?.081:tile?.147:.364
    const gap=brick?.009:tile?.005:.012
    c.fillStyle=brick?'#816b5a':tile?'#b7b2ab':'#a09891';c.fillRect(0,0,w,h)
    for(let i=0;i<h/bh;i++)for(let j=0;j<=w/bw+1;j++){
      const left=(j-(brick&&i%2?.5:0))*bw,top=i*bh
      const v=brick?89+k.random()*44:tile?214+k.random()*14:173+k.random()*22
      c.fillStyle=brick?'rgb('+v+','+v*.535+','+v*.409+')':'rgb('+v+','+(v-4)+','+(v-9)+')'
      c.fillRect(left,top,bw-gap,bh-gap)
      if(!tile)for(let p=0;p<(brick?7:38);p++){
        c.fillStyle=p%2?'#fff6ea25':'#29190f1c'
        c.fillRect(left+k.random()*(bw-.07),top+k.random()*(bh-.016),brick?.032:.069,.013)
      }
    }
  },1,1,brick?90:65)
  mesh.rotation.y=angle
}

function sill(k:RowKit,x:number,z:number,a:number,w:number,h:number,n:number){
  const {box,dark,grey,surface,silver}=k
  box(dark,x,z,a,w+.113,.13,h+.12)
  surface(x,z-.073,a,w,h,c=>{
    k.gradient(c,w,h,'#172433','#536476')
    for(let i=0;i<n;i++){
      const s=w/n
      c.fillStyle=i%2?'#dcc9ae49':'#b1b8c225';c.fillRect(i*s,0,s*.71,h*.78)
      c.fillStyle='#0a121668';c.fillRect(i*s,h*(.49+.21*k.random()),s,h*.29)
      c.fillStyle='#d6e2eb42';c.fillRect(i*s+.034,0,.027,h)
    }
  },1,1,61)
  for(let i=1;i<n;i++)box(dark,x-w/2+w*i/n,z-.096,a,.056,.057,h)
  box(silver,x,z-.099,a-h/2-.078,w+.27,.28,.083)
  box(grey,x,z-.115,a+h/2+.074,w+.23,.192,.051)
}

function compressor(k:RowKit,u:number,z:number,a:number){
  const {box,ivory,grey,slate}=k
  box(ivory,u,z,a,.916,.434,.738)
  box(slate,u-.077,z-.224,a,.646,.03,.591)
  for(let i=0;i<8;i++)box(grey,u-.077,z-.26,a-.261+i*.074,.68,.073,.026)
  for(const side of [-1,1])box(grey,u+.324*side,z,a-.398,.061,.53,.067)
}

function upperHill(k:RowKit,unit:Unit,laundry:boolean){
  const {front:{base:y},w,depth:d,building:[h]}=unit
  const {box,paint,grey,ivory,silver,slate,dark}=k,m=w/2
  const brick=paint('#814339'),start=laundry?3.67:2.91,z=laundry?1.46:.012
  box(brick,m,(d+z)/2,y+(h+start)/2,w,d-z,h-start)
  skin(k,m,z-.009,y+(h+start)/2,w,h-start,'brick')
  for(const side of [-1,1])skin(k,m+side*(m+.014),(d+z)/2,y+(h+start)/2,d-z,h-start,'brick',side*Math.PI/2)
  box(slate,m,(d+z)/2,y+h,w+.32,d-z+.32,.171)
  for(const a of [y+4.79,y+7.93]){
    for(const x of [-.058,w+.058])for(let t=z+1.58;t<d-.6;t+=3.34){
      box(dark,x,t,a,.133,1.35,1.46)
      box(slate,x*1.002,t,a,.146,1.22,1.31)
      box(silver,x,t,a-.766,.36,1.48,.083)
    }
  }
  if(laundry){
    sill(k,1.91,z-.073,y+4.87,2.42,1.59,3)
    for(let j=0;j<19;j++)box(dark,.698+j*.134,z-.22,y+4.87,.028,.027,1.61)
    sill(k,1.91,z-.073,y+7.94,2.33,1.46,3)
    box(brick,5.63,z-.399,y+6.61,4.45,.83,6.04)
    skin(k,5.63,z-.823,y+6.61,4.45,6.04,'brick')
    for(const a of [4.93,8.04]){
      sill(k,5.63,z-.913,y+a,3.89,1.97,4)
      box(ivory,5.63,z-1.07,y+a+1.143,4.47,.61,.107)
    }
    box(grey,m,z-.042,y+h+1.09,w,.042,.043)
    for(let i=0;i<=32;i++)box(silver,i*w/32,z-.042,y+h+.54,.028,.033,1.08)
    box(grey,3.48,z-.91,y+6.53,.074,.071,5.88)
    box(ivory,5.63,z-.85,y+h,4.72,1.96,.15)
  }else{
    for(const a of [4.49,7.47]){
      sill(k,1.69,-.099,y+a,1.86,1.43,3)
      sill(k,4.44,-.089,y+a,1.13,2.51,1)
      box(ivory,7.86,-.224,y+a-1.15,4.51,.81,.23)
      box(brick,7.86,-.177,y+a,4.31,.39,2.23)
      sill(k,7.87,-.421,y+a,3.89,1.94,4)
      compressor(k,.82,-.391,y+a-1.15)
    }
    for(const a of [3.06,6.01,9.14])box(grey,4.44,-.111,y+a,2.62,.21,.19)
    for(const u of [.274,3.19,5.65])box(silver,u,-.14,y+6.23,.077,.093,6.49)
    box(silver,1.26,-.16,y+5.69,2.04,.169,.147)
    box(silver,2.24,-.157,y+6.63,.164,.165,1.92)
  }
}

export function drawLaundry(k:RowKit,unit:Unit){
  const {box,paint,glass,grey,dark,slate,ivory,lamp,silver,wood,surface,lettering,gradient}=k
  const {front:{base:y},w,depth:d}=unit,m=w/2
  const [l,r]=washDoor,white=paint('#eee9db'),navy=paint('#283144'),olive=paint('#8d9457')
  upperHill(k,unit,true)
  box(slate,m,d/2,y-.67,w,d,1.34)
  box(white,m,d-.069,y+1.84,w,.138,3.68)
  box(white,m,d/2,y+3.16,w,d,1.02)
  for(const x of [.08,w-.08])box(olive,x,d/2,y+1.38,.16,d,2.76)
  const tile=(left:number,right:number,low:number,high:number)=>{
    const u=(left+right)/2,a=y+(low+high)/2
    box(white,u,.049,a,right-left,.183,high-low)
    skin(k,u,-.052,a,right-left,high-low,'tile')
  }
  tile(0,w,2.41,3.71)
  tile(0,.46,-.28,2.41)
  tile(3.64,l,-.12,2.41)
  tile(7.46,w,-.58,2.41)
  tile(0,3.65,1.84,2.41)
  tile(r,7.47,-.58,.89)
  for(const [x,b,low,high] of [[2.04,3.16,.14,1.84],[6.5,1.92,.89,2.38]]){
    box(glass,x,.052,y+(low+high)/2,b,.032,high-low)
    for(const u of [x-b/2,x+b/2])box(dark,u,.037,y+(low+high)/2,.052,.11,high-low)
    for(const a of [low,high])box(dark,x,.034,y+a,b,.11,.053)
  }
  tile(.45,3.65,-.046,.14)
  box(grey,(l+r)/2,-.182,y-.086,r-l,.419,.171)
  box(glass,r-.04,.696,y+1.174,.039,1.32,2.35)
  for(const a of [.041,2.307])box(dark,r-.04,.696,y+a,.064,1.32,.07)
  box(dark,r-.04,1.331,y+1.174,.049,.052,2.35)
  box(silver,r-.119,1.19,y+1.08,.074,.047,.61)
  box(navy,5.858,-.153,y+2.859,3.98,.27,.854)
  surface(5.858,-.298,y+2.859,3.98,.854,c=>{
    gradient(c,3.98,.854,'#43475c','#22273e')
    lettering(c,'안암동빨래방',1.99,.46,.439,3.43,'#fcfcfa')
    lettering(c,'셀프',2.169,.165,.129,.303,'white')
  },1,1,187)
  surface(2.024,-.073,y+2.633,3.41,1.24,c=>{
    lettering(c,'24시',.509,.359,.356,.92,'#e7a124')
    lettering(c,'셀프빨래방',2.104,.363,.362,2.16,'#182b50')
    lettering(c,'아이스크림 할인점',1.84,.928,.302,2.857,'#182b50')
  },.999,1,169)
  surface(.236,-.078,y+1.002,.398,1.65,c=>{
    gradient(c,.398,1.65,'#e8d7e0','#eadad7')
    c.fillStyle='#d28ea6';c.beginPath();c.arc(.2,.171,.108,0,2*Math.PI);c.fill()
    c.fillStyle='#bc8c56';c.beginPath();c.moveTo(.13,.249);c.lineTo(.27,.249);c.lineTo(.2,.387);c.fill()
    for(const [j,ch] of Array.from('아이스크림할인점').entries())lettering(c,ch,.2,.473+j*.147,.122,.316,'#352737')
  },1,1,208)
  for(const [x,txt] of [[1.196,'24시 셀프빨래방 오픈!'],[3.018,'24h Self Laundry']] as const){
    surface(x,-.009,y+1.027,1.041,1.305,c=>{
      gradient(c,1.041,1.305,'#eae4db','#dcd4cd')
      lettering(c,'GRAND OPEN',.52,.271,.111,.821,'#c56b56')
      lettering(c,txt,.52,.55,.096,.964,'#272937')
      for(let j=0;j<4;j++){c.fillStyle=j%2?'#aa9381':'#bbb5a9';c.fillRect(.146,.71+j*.098,.73,.024)}
    },1,1,164)
  }
  box(navy,7.63,-.079,y+2.079,.32,.04,.213)
  surface(7.63,-.105,y+2.079,.31,.207,c=>lettering(c,'42',.155,.109,.125,.27,'white'),.99)
  compressor(k,7.011,-.294,y+.19)
  box(navy,7.58,-.42,y+3.754,.12,.823,.069)
  for(const dir of [-1,1]){
    const sign=surface(7.58+dir*.071,-.708,y+3.742,.756,.756,c=>{
      c.beginPath();c.arc(.378,.378,.37,0,Math.PI*2);c.fillStyle='#faf6ee';c.fill()
      for(const [i,s] of ['24시','셀프','빨래방'].entries())lettering(c,s,.378,.205+i*.159,.133,.527,i?'#263257':'#eeaa35')
    },.999,1,185)
    sign.rotation.y=dir*Math.PI/2
  }
  for(const x of [5.61,6.1])box(dark,x,.39,y+.74,.054,.063,1.48)
  surface(5.854,.346,y+.81,.651,1.382,c=>{
    gradient(c,.651,1.382,'#151718','#313335')
    lettering(c,'이용 안내',.326,.182,.101,.565,'#ffd878')
    for(const [i,s] of ['세탁','건조','운동화','세탁 용품'].entries())lettering(c,s,.325,.39+i*.127,.08,.541,'white')
    c.fillStyle='#f1d679';c.fillRect(0,.936,.651,.441)
    lettering(c,'24시간',.325,1.157,.113,.513,'#313338')
  })
  for(let j=0;j<12;j++)box(grey,m,.456+j*.587,y+.002,w,.008,.004)
  for(const u of [1.58,4.84,6.62])box(lamp,u,d/2,y+2.617,.167,d-.81,.045)
  for(const [x,n,first] of [[.66,4,1.262],[2.825,2,1.649]])for(let j=0;j<n;j++){
    const z=first+j*1.42
    box(ivory,x,z,y+.408,.918,1.374,.816)
    for(let t=0;t<14;t++)box([navy,wood,k.red,k.gold,k.green][t%5],x+(t%2-.5)*.319,z-.511+Math.floor(t/2)*.161,y+.851,.253,.131,.068)
    box(glass,x,z,y+.929,.875,1.36,.036)
    for(const a of [x-.42,x,x+.42])box(silver,a,z,y+.938,.035,1.357,.05)
  }
  box(wood,3.85,6.94,y+.48,5.53,.91,.96)
  box(ivory,3.85,6.94,y+.983,5.61,.986,.071)
  box(dark,1.76,6.73,y+1.21,.52,.227,.365)
  box(navy,4.96,7.402,y+1.865,2.86,.053,1.16)
  surface(4.96,7.367,y+1.865,2.83,1.13,c=>{
    gradient(c,2.83,1.13,'#2d364e','#23304a')
    lettering(c,'세탁실 이용 안내',1.415,.205,.191,2.23,'#ffeeaf')
    for(const [i,s] of ['세탁물 분류','세탁 코스 선택','건조 및 정리'].entries()){
      const x=.506+.913*i
      lettering(c,'0'+(i+1),x,.565,.218,.519,'#edc474')
      lettering(c,s,x,.865,.104,.818,'#ffffff')
    }
  })
  for(let j=0;j<7;j++){
    const x=2.49+.237*j
    box(j%2?navy:ivory,x,7.12,y+1.176,.184,.168,.294)
    box(silver,x,7.12,y+1.353,.094,.078,.055)
  }
  for(const x of [5.67,6.023]){
    box(silver,x,6.61,y+1.379,.261,.293,.667)
    box(dark,x,6.454,y+1.479,.213,.032,.313)
  }
  washers(k,y)
  hillRail(k)
}

function washers(k:RowKit,y:number){
  const {box,silver,slate,dark,surface,gradient,lettering}=k
  for(let j=0;j<5;j++){
    const z=1.741+1.033*j
    box(slate,7.051,z,y+1.14,1.301,1.019,2.28)
    for(let i=0;i<2;i++){
      const a=y+.581+1.133*i
      box(silver,6.424,z,a,.081,.986,1.092)
      const face=surface(6.372,z,a,.963,1.071,c=>{
        gradient(c,.963,1.071,'#dbd7cf','#7d8186')
        c.fillStyle='#303236';c.fillRect(.017,.018,.928,.183)
        lettering(c,String(j*2+i+1).padStart(2,'0'),.123,.11,.101,.167,'white')
        lettering(c,i?'건조':'세탁',.388,.113,.082,.246,'#fef6d7')
        lettering(c,'00:00',.77,.104,.088,.211,'#87d8d8')
        for(const [r,color] of [[.391,'#47494a'],[.361,'#dad9d7'],[.32,'#95979b'],[.284,'#151d27']] as const){
          c.beginPath();c.arc(.475,.613,r,0,Math.PI*2);c.fillStyle=color;c.fill()
        }
        c.fillStyle='#a2d7ee55';c.beginPath();c.ellipse(.395,.496,.139,.066,-.51,0,Math.PI*2);c.fill()
      },1,1,149)
      face.rotation.y=-Math.PI/2
      box(dark,6.343,z-.371,a-.08,.105,.051,.184)
    }
  }
}

export function drawHanlim(k:RowKit,unit:Unit){
  const {box,paint,dark,ivory,grey,glass,slate,wood,silver,leaf,lamp,random,lettering,gradient,surface,round}=k
  const {w,depth:d}=unit,y=tigerY,B=tigerFloor
  const brick=paint('#8f4738'),white=paint('#ebdfd1'),oak=paint('#75442b')
  upperHill(k,unit,false)
  box(slate,w/2,d/2,B-.091,w,d,.182)
  box(white,w/2,d-.077,(y+B+2.92)/2,w,.154,y+2.92-B)
  for(const x of [.081,w-.081])box(brick,x,d/2,(y+B+2.92)/2,.162,d,y+2.92-B)
  box(ivory,w/2,d/2,y+2.827,w,d,.17)
  box(brick,w/2,.065,(y+B)/2,w,.13,y-B)
  for(const [l,r] of [[0,6.22],[7.81,w]]){
    box(wood,(l+r)/2,d/2,y-.114,r-l,d,.228)
    const u=l===0?6.17:7.86
    box(white,u,tigerEnd/2,B+2.48,.124,tigerEnd,4.96)
  }
  box(slate,7.015,tigerStart/2,y-.086,1.59,tigerStart,.172)
  box(wood,7.015,(d+tigerEnd)/2,y-.114,1.59,d-tigerEnd,.228)
  box(brick,1.533,.079,y+1.46,3.066,.16,2.92)
  skin(k,1.533,-.013,y+1.46,3.066,2.92,'brick')
  sill(k,1.502,-.067,y+1.89,1.803,1.106,3)
  box(brick,1.54,-.344,y+.081,2.68,.67,.674)
  for(let j=0;j<59;j++)box(j%2?k.green:leaf,.34+random()*2.31,-.56+random()*.33,y+.544+random()*.32,.24,.269,.348,random()-.5)
  box(slate,4.38,1.681,y+1.257,2.51,.06,2.491)
  for(const x of [3.939,4.829])box(silver,x,-.085,y+1.099,.038,.069,.68)
  surface(3.04,-.164,y+2.144,.294,.207,c=>{
    gradient(c,.294,.207,'#262f4e','#16213e')
    lettering(c,'40',.147,.111,.121,.258,'white')
  },1,1,225)
  box(brick,4.38,1.783,y+1.47,2.61,.143,2.94)
  for(const x of [3.057,5.699])box(brick,x,.846,y+1.47,.122,1.86,2.94)
  for(const x of [3.49,5.239]){
    box(glass,x,.045,y+1.197,.739,.061,2.394)
    for(const s of [-1,1])box(silver,x+.365*s,.022,y+1.186,.042,.083,2.372)
    box(silver,x,.022,y+.085,.72,.079,.17)
  }
  box(lamp,4.36,1.03,y+2.71,.67,.32,.044)
  box(grey,4.392,-.032,y+2.647,2.86,.24,.496)
  surface(4.392,-.162,y+2.647,2.84,.479,c=>{
    gradient(c,2.84,.479,'#b6ac9a','#aa9e87')
    lettering(c,'HANLIM TOWE',1.302,.232,.257,2.47,'#c7a060')
    for(const t of [.129,.318]){c.fillStyle='#534944';c.fillRect(2.667,t,.023,.028)}
  },1,1,180)
  const mint=paint('#bfdcbd')
  for(let j=0;j<7;j++){
    const z=-.105-j*.129,h=3.002-j*j*.0037
    box(mint,4.37,z,y+h,3.17,.133,.055)
    for(const x of [2.84,4.4,5.9])box(ivory,x,z,y+h+.019,.033,.14,.054)
  }
  // White tiled surround and open stainless leaves at the basement entrance.
  for(const [l,r] of [[5.77,6.22],[7.81,8.49]]){
    box(white,(l+r)/2,.127,y+1.39,r-l,.57,2.78)
    skin(k,(l+r)/2,-.173,y+1.39,r-l,2.78,'tile')
  }
  box(white,7.13,.077,y+2.53,2.73,.49,.601)
  skin(k,7.13,-.179,y+2.555,2.72,.54,'tile')
  for(const x of [6.255,7.775]){
    box(silver,x,.369,y+1.121,.064,.758,2.242)
    for(const a of [.52,1.53])box(dark,x,.369,y+a,.082,.53,.706)
    box(dark,x<7?x+.069:x-.069,.64,y+1.079,.064,.034,.421)
  }
  box(slate,7.154,-.366,y+2.826,2.75,.914,.076)
  round(dark,6.03,-.337,y+2.041,.129,.116)
  round(lamp,6.03,-.337,y+1.972,.073,.049)
  surface(5.998,-.21,y+1.13,.519,1.353,c=>{
    gradient(c,.519,1.353,'#e9bc59','#e18034')
    lettering(c,'어흥식당',.26,.167,.105,.492,'#492620')
    for(let j=0;j<3;j++){
      c.fillStyle='#352022';c.beginPath();c.ellipse(.26,.447+j*.335,.208,.133,0,0,2*Math.PI);c.fill()
      c.fillStyle='#ac5430';c.beginPath();c.ellipse(.26,.431+j*.335,.146,.086,-.16,0,2*Math.PI);c.fill()
    }
  })
  box(oak,8.193,-.329,y+.625,.411,.089,1.25)
  surface(8.193,-.381,y+.625,.409,1.249,c=>{
    gradient(c,.409,1.249,'#3b3332','#55423b')
    for(let j=0;j<4;j++)lettering(c,'어흥식당'[j],.205,.229+j*.265,.18,.276,'#fff2d6')
  })
  // Gray roller door and the protruding front of a compact parked vehicle.
  box(dark,9.686,1.565,y+1.363,2.37,.153,2.73)
  for(let j=0;j<16;j++)box(grey,9.678,-.082,y+1.221+j*.101,2.37,.131,.089)
  box(slate,9.57,.035,y+.379,1.9,1.411,.92)
  box(dark,9.57,-.681,y+.518,1.026,.058,.498)
  for(let j=0;j<6;j++)box(silver,9.57,-.727,y+.317+j*.083,.953,.039,.027)
  for(const x of [8.87,10.27])box(ivory,x,-.69,y+.646,.354,.035,.226)
  for(let i=0;i<tigerSteps;i++){
    const z=tigerStart+(i+.5)*tigerTread,a=y-tigerRise*(i+1)
    box(wood,7.015,z,a-.154,1.59,tigerTread,.308)
    box(silver,7.015,z+.093,a+.004,1.59,.026,.008)
    if(i%3===1)for(const x of [6.27,7.76])box(lamp,x,z,a+.56,.029,.136,.052)
  }
  for(const x of [6.315,7.711]){
    k.f.box(oak,x,y+.877-(y-B+tigerRise)/2,-(tigerStart+tigerEnd)/2,Math.hypot(tigerEnd-tigerStart,y-B),.052,.056,Math.PI/2,-Math.atan2(tigerRise,tigerTread))
    for(let j=0;j<5;j++)round(grey,x,tigerStart+(.5+3*j)*tigerTread,y+.42-tigerRise*(1+j*3),.019,.84)
  }
  for(const z of [.66,1.23,1.8]){
    box(slate,-.196,z,y+.429,.409,.511,.814)
    box(z<1?k.red:grey,-.196,z,y+.87,.438,.536,.067)
  }
  box(brick,-.135,3.36,y+.513,.26,2.81,1.29)
  tigerDining(k)
}

function tigerDining(k:RowKit){
  const {box,round,wood,dark,slate,ivory,lamp,silver,surface,lettering,gradient,paint}=k
  const y=tigerFloor,walnut=paint('#603623'),steak=paint('#8e412b')
  skin(k,2.814,12.251,y+1.134,5.24,2.267,'brick')
  skin(k,2.814,8.364,y+1.134,5.24,2.267,'brick')
  for(const z of [8.342,12.226]){
    for(const x of [1.79,4.58]){
      box(wood,x,z,y+1.346,1.11,.068,.911)
      surface(x,z-.039,y+1.346,1.013,.814,c=>{
        gradient(c,1.013,.814,'#fae4b7','#dca367')
        lettering(c,'어흥식당',.506,.137,.122,.823,'#642820')
        c.fillStyle='#2b2120';c.beginPath();c.ellipse(.51,.444,.38,.196,0,0,Math.PI*2);c.fill()
        c.fillStyle='#ac4b2e';c.beginPath();c.ellipse(.443,.446,.209,.131,-.24,0,Math.PI*2);c.fill()
        lettering(c,x<3?'함박스테이크':'스테이크',.506,.721,.078,.91,'#521e17')
      })
    }
  }
  for(let i=0;i<26;i++)box(i%3?wood:walnut,5.41,4.775+.286*i,y+.002,10.43,.281,.007)
  for(let i=0;i<10;i++){
    const z=5.86+i*.55
    box(i%2?wood:walnut,8.427,z,y+.424,.094,.532,.827)
    round(i%3?ivory:k.red,9.537,z,y+1.118,.089,.235)
    round(dark,9.537,z,y+1.269,.063,.074)
  }
  box(silver,10.324,8.26,y+1.968,.748,4.912,.389)
  box(lamp,10.249,8.26,y+1.749,.421,4.854,.038)
  box(walnut,2.89,8.43,y+1.128,5.43,.093,2.256)
  for(const [x,z] of tigerTables){
    box(wood,x,z,y+.759,1.29,1.457,.076)
    for(const side of [-1,1]){
      box(walnut,x+.871*side,z,y+.224,.409,1.51,.448)
      box(wood,x+.817*side,z,y+.468,.466,1.51,.083)
      box(walnut,x+1.044*side,z,y+.816,.063,1.51,.745)
      for(const t of [-.37,.37]){
        box(dark,x+.323*side,z+t,y+.805,.495,.381,.043)
        round(steak,x+.323*side,z+t,y+.864,.144,.078)
        round(ivory,x+.051*side,z+t,y+.878,.069,.109)
      }
    }
    round(dark,x,z,y+2.072,.014,.409)
    round(walnut,x,z,y+1.834,.198,.137)
    round(lamp,x,z,y+1.759,.161,.029)
  }
  box(walnut,9.61,8.718,y+.45,2.23,6.416,.9)
  box(wood,8.893,8.67,y+.941,.928,6.31,.093)
  for(const z of tigerSeats){
    round(slate,8.639,z,y+.268,.078,.544)
    round(dark,8.639,z,y+.573,.221,.089)
    round(ivory,9.14,z,y+1.041,.138,.086)
    box(silver,9.97,z,y+.973,.713,.68,.138)
    round(dark,9.97,z,y+1.04,.23,.074)
  }
  box(wood,7.23,11.59,y+.61,2.537,1.181,1.22)
  box(walnut,7.23,12.157,y+1.643,2.55,.14,1.097)
  surface(7.23,12.064,y+1.659,2.419,.857,c=>{
    gradient(c,2.419,.857,'#5b2923','#381d18')
    lettering(c,'어 흥 식 당',1.21,.31,.35,2.09,'#efdbb3')
    lettering(c,'STEAK   ·   HAMBURG',1.21,.652,.118,1.88,'#efc58a')
  })
  box(dark,6.086,5.024,y+.76,.391,.489,1.52)
  box(lamp,6.086,4.763,y+1.218,.326,.037,.465)
  for(const z of [6.1,8.66,10.18])box(lamp,7.23,z,y+2.244,.11,1.34,.041)
}

export function drawPaleStone(k:RowKit,unit:Unit){
  const {box,slate,grey,ivory,dark,surface,gradient,paint,silver,round,lettering,random}=k
  const {front:{base:y},w,depth:d,building:[h]}=unit,m=w/2
  const stone=paint('#d8cfbf'),orange=paint('#df5236')
  box(stone,m,d/2,y+h/2-.739,w,d,h+1.48)
  skin(k,m,-.013,y+h/2-.645,w,h+1.29,'stone')
  for(const side of [-1,1])skin(k,m+side*(m+.018),d/2,y+h/2-.645,d,h+1.29,'stone',side*Math.PI/2)
  box(slate,m,d/2,y+h,w+.23,d+.21,.143)
  for(let j=0;j<5;j++){
    const a=y+4.53+j*3.01
    for(const [x,b,t] of [[2.51,1.37,1.78],[4.59,.613,.616],[6.68,1.22,1.78]]){
      sill(k,x,-.071,a,b,t,1)
      if(t>1)box(dark,x,-.178,a+.391,b,.08,.064)
    }
    for(const x of [-.068,w+.068])for(const z of [2.09,4.84]){
      box(grey,x,z,a,.119,1.3,1.68)
      box(slate,x*1.003,z,a,.151,1.14,1.51)
      box(silver,x,z,a-.888,.28,1.516,.08)
    }
  }
  for(const [x,b,n] of [[2.51,4.02,2],[6.766,3.026,3]]){
    box(dark,x,-.087,y+1.307,b+.132,.117,2.69)
    surface(x,-.165,y+1.304,b,2.571,c=>{
      gradient(c,b,2.571,'#191818','#313238')
      for(let i=0;i<8;i++){
        c.fillStyle=i%2?'#b6aaaa27':'#b6c3ce19'
        c.fillRect(random()*b,random()*.43,.193+random()*.51,1.27)
      }
      c.fillStyle='#988f7f69';c.fillRect(0,1.914,b,.542)
      c.save();c.translate(b,0);c.scale(-1,1)
      lettering(c,'안암동빨래방',b*.49,.249,.124,1.5,'#c8c0b69c')
      c.restore()
    },1,1,100)
    for(let i=1;i<n;i++)box(dark,x+b*(i/n-.5),-.175,y+1.309,.046,.061,2.58)
    box(silver,x,-.186,y+.016,b+.117,.32,.057)
  }
  for(const [x,a] of [[.34,-.731],[8.57,.41]]){
    round(orange,x,-.47,y+a+.06,.176,.104)
    round(orange,x,-.47,y+a+.356,.093,.592)
    surface(x,-.597,y+a+.763,.414,.414,c=>{
      c.beginPath();c.arc(.207,.207,.207,0,Math.PI*2);c.fillStyle='#da5134';c.fill()
      c.fillStyle='#f9efe5';c.fillRect(.013,.142,.388,.137)
      lettering(c,'주차금지',.207,.214,.081,.357,'#b83c28')
    },.999)
  }
}

function hillRail(k:RowKit){
  const {box,dark,grey,silver}=k
  // Posts and paired rails step with the climbing drive.
  for(let j=0;j<12;j++){
    const z=.17+j*.741,h=32.07+z*.126
    box(dark,8.31,z,h+.463,.087,.084,.926)
    if(j===11)continue
    const dh=.741*.126
    for(const a of [.39,.89])k.f.box(a>.5?grey:silver,8.31,h+a+dh/2,-z-.3705,Math.hypot(.741,dh),.061,.051,Math.PI/2,Math.atan2(dh,.741))
  }
}
