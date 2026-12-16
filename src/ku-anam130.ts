import type { RowKit } from './ku-anam138'
import {bendEdge,bendY,clinicDepth,pavementEdge,printUnits} from './ku-anam130-layout'

function sign(kit:RowKit,x:number,d:number,y:number,w:number,h:number,bg:string,title:string,color='#f6f1dc',size=h*.62){
  return kit.surface(x,d,y,w,h,c=>{
    kit.gradient(c,w,h,bg,bg)
    kit.lettering(c,title,w/2,h/2,size,w*.95,color)
  })
}

function addOpenShop(kit:RowKit,unit:typeof printUnits[number]){
  const {box,round,glass,dark,grey,slate,wall,ivory,silver,wood,lamp}=kit
  const {left:a,right:b,base:y,depth:l,door:p,name,turn}=unit
  const d=turn?0:clinicDepth,w=b-a,x=(a+b)/2
  box(wall,x,d+l/2,y-.568,w,l,1.136)
  box(ivory,x,d+l-.066,y+1.46,w,.132,2.92)
  box(wall,x,d+l/2,y+2.67,w,l,.145)
  for(const t of [a+.05,b-.05])box(ivory,t,d+l/2,y+1.4,.1,l,2.8)
  for(const z of [.27,.71])box(lamp,x,d+z*l,y+2.583,w*.6,.145,.021)
  for(const [left,right] of [[a+.08,p-.64],[p+.64,b-.08]]){
    const m=(left+right)/2,bw=right-left
    box(glass,m,d,y+1.18,bw,.044,2.36)
    kit.surface(m,d-.028,y+1.18,bw,2.36,c=>{
      kit.gradient(c,bw,2.36,'#56656b','#aeada1')
      c.fillStyle='#ededdb';c.fillRect(0,.732,bw,.193)
      for(let j=0;j<50;j++){
        c.fillStyle='#1f334035';c.fillRect(kit.random()*bw,.43+kit.random()*.31,.28,.107)
      }
    },.36)
    const n=Math.ceil(bw/1.28)
    for(let j=0;j<=n;j++)box(silver,left+bw*j/n,d-.042,y+1.178,.056,.109,2.356)
  }
  box(silver,x,d,y+2.389,w,.172,.104)
  box(ivory,x,d,y+2.54,w,.22,.207)
  for(const t of [p-.626,p+.626])box(slate,t,d,y+1.18,.072,.139,2.36)
  box(glass,p-.635,d+.611,y+1.174,.056,1.208,2.348)
  for(const v of [0,1.195])box(slate,p-.636,d+v,y+1.17,.059,.069,2.34)
  box(silver,p-.562,d+1.083,y+1.121,.044,.058,.523)
  for(let j=0;j<Math.floor(l/.51);j++)box(silver,x,d+.27+j*.51,y+.002,w-.23,.009,.003)
  for(const side of [-1,1]){
    const t=side<0?a+.122:b-.122
    box(slate,t,d+l/2,y+.068,.04,l-.21,.136)
    const panel=kit.surface(t,d+l*.61,y+1.645,1.466,.943,c=>{
      c.fillStyle='#c7c3b7';c.fillRect(0,0,1.47,.95)
      for(let j=0;j<18;j++){
        c.fillStyle=['#904539','#364658','#789182','#aa8347','#78594d','#f4efdd'][j%6]
        c.fillRect(.052+j%6*.232,.049+Math.floor(j/6)*.291,.207,.254)
      }
    })
    panel.rotation.y=-side*Math.PI/2
  }
  for(const o of unit.obstacles){
    const u=(o.left+o.right)/2,v=(o.near+o.far)/2+d,k=o.right-o.left,r=o.far-o.near
    box(turn?wall:grey,u,v,y+.427,k,r,.854)
    box(wood,u,v,y+.871,k,r,.057)
    if(o.near>l*.6){
      box(dark,u,v,y+1.244,.553,.121,.326)
      box(slate,u,v,y+.98,.124,.093,.17)
      sign(kit,u,d+l-.145,y+1.912,k,.505,'#234558',name,undefined,.227)
    }else if(!turn){
      box(ivory,u,v,y+1.17,k,.546,.477)
      box(dark,u,v-.278,y+1.173,k*.93,.042,.221)
      box(silver,u,v-.357,y+1.013,k*.964,.226,.073)
      box(ivory,u,v-.39,y+1.025,k*.69,.418,.014)
    }else{
      for(let j=0;j<4;j++)round(j%2?grey:ivory,u,v+(j-1.5)*.219,y+1.037,.101,.269)
    }
  }
}

export function addClinic(kit:RowKit){
  const {box,round,surface,paint,lettering:text,gradient,random,dark,grey,slate,wall,ivory,silver,green,gold}=kit
  const tan=paint('#bb995e'),smoke=paint('#364b50'),blue=paint('#164660'),d=clinicDepth
  const x=103.13,w=10.38
  addOpenShop(kit,printUnits[0])
  box(tan,x,d+4,29.762,w,8,8.36)
  box(slate,x,d+4,33.975,w+.09,8.13,.143)
  box(tan,x,d+4,34.397,w,8,.774)
  box(green,x,d+4,34.812,w+.15,8.083,.088)
  for(let j=0;j<4;j++){
    const v=d+1.065+j*1.936
    box(grey,108.35,v,24.31,.103,1.716,1.667)
    box(silver,108.411,v,24.31,.057,.087,1.714)
  }
  box(tan,99.44,d+4.126,24.14,3,7.748,3.31)
  box(dark,98.734,d+.252,24.311,1.36,.048,2.52)
  for(let j=0;j<9;j++)box(slate,98.706,d+.041+j*.022,23.063+j*.131,1.172,.043,.119)
  box(tan,99.512,d,24.399,.229,.31,2.857)
  box(ivory,100.191,d,24.26,1.117,.31,2.732)
  box(grey,100.191,d-.147,23.121,1.188,.044,.341)
  sign(kit,100.21,d-.178,25.489,.412,.243,'#26487b','130')
  surface(100.187,d-.182,24.286,1.044,1.61,c=>{
    gradient(c,1.044,1.61,'#e2da63','#bfb762')
    text(c,'고려한의원',.522,.191,.151,.95,'#ad3932')
    c.fillStyle='#7d7533'
    for(let i=0;i<9;i++)for(let j=0;j<3;j++)c.fillRect(.07+j*.324,.345+i*.109,.228,.031)
    text(c,'926-2625',.522,1.458,.134,.89,'#31322b')
  })
  sign(kit,98.734,d-.379,26.26,1.59,.753,'#31385f','고려한의원',undefined,.263)
  sign(kit,98.734,d-.383,25.728,1.58,.289,'#a4312c','고려한의원',undefined,.203)
  box(slate,98.74,d-.145,26.157,1.608,.422,1.154)
  surface(98.733,d-.276,27.843,1.045,2.312,c=>{
    gradient(c,1.045,2.312,'#43496c','#292d51')
    ;[...'제자교회'].forEach((t,j)=>text(c,t,.523,.338+j*.542,.456,.806,'#e7e4cc'))
  })
  box(tan,98.734,d-.114,27.83,1.18,.306,2.441)
  // Full-width pleated curtains below the church's divided upper glazing.
  for(const [y,h,n] of [[27.789,2.02,2],[31.404,1.939,8]]){
    const left=y<29?99.684:98.24,b=108.084,m=(left+b)/2,bw=b-left
    box(smoke,m,d-.096,y,bw,.141,h)
    surface(m,d-.174,y,bw,h,c=>{
      gradient(c,bw,h,y<29?'#475754':'#5e6469',y<29?'#6c807b':'#9a9488')
      for(let j=0;j<bw/.117;j++){
        const value=y<29?Math.cos(j*2.34)*.14+.15:random()*.09
        c.fillStyle='rgba(15,28,33,'+value+')';c.fillRect(j*.117,0,.111,h)
      }
      gradient(c,bw,h,'#12151b69','#ffffff08')
    })
    for(let j=0;j<=n;j++)box(silver,left+j*bw/n,d-.19,y,.063,.073,h)
    for(const t of [-1,1])box(grey,m,d-.19,y+t*h/2,bw+.086,.126,.067)
    if(y>29)box(silver,m,d-.211,y+.579,bw,.072,.047)
    for(let j=0;j<4;j++){
      box(smoke,108.347,d+1.165+j*1.89,y,.106,1.634,h-.1)
      box(silver,108.411,d+1.165+j*1.89,y,.061,.061,h-.1)
    }
  }
  sign(kit,103.127,d-.211,33.083,9.996,.971,'#925c7e','제    자    교    회','#e6dace',.546)
  sign(kit,103.742,d-.256,29.523,7.934,.424,'#bda376','고려한의원','#19512a',.414)
  sign(kit,100.969,d-.27,29.536,2.178,.266,'#d2d2c6','치매·ADHD전문','#223449',.167)
  sign(kit,106.525,d-.27,29.536,2.079,.284,'#e1e0d3','T.926-2625  2F','#262840',.168)
  sign(kit,108.43,d+3.89,29.426,7.65,.757,'#505667','고  려  한  의  원',undefined,.436).rotation.y=Math.PI/2
  for(const k of [-1,1])box(slate,104.21+k*.419,d+4,35.913,.074,.069,2.34,k*.195)
  for(let j=0;j<6;j++)box(slate,104.21,d+4,34.845+j*.388,1.285-j*.145,.068,.043)
  box(slate,104.21,d+4,37.83,.093,.084,2.17)
  box(slate,104.21,d+4,38.137,1.184,.084,.094)
  // Recessed frame around the multi-colour banner lettering.
  box(grey,104.63,d-.063,26.159,7.385,.31,1.394)
  box(blue,104.63,d-.276,26.235,6.41,.201,1.03)
  surface(104.63,d-.384,26.235,6.313,.938,c=>{
    gradient(c,6.313,.938,'#246375','#315969')
    ;[...'현수막·실사출력'].forEach((t,i)=>text(c,t,.402+i*.591,.478,.512,.582,
      ['#e0ded4','#e0ded4','#e0ded4','#e0ded4','#d16947','#d7b337','#6eb6d7','#c55b85'][i]))
    c.fillStyle='#d1d0cb';c.fillRect(4.969,.165,1.209,.594)
    text(c,'신라기획',5.58,.333,.219,1.09,'#31334c')
    text(c,'T.953-7474',5.58,.618,.156,1.08,'#372d49')
  })
  box(silver,107.52,2.38,23.398,.824,.527,.647)
  for(let j=0;j<6;j++)box(slate,107.52,2.101,23.171+j*.086,.721,.028,.044)
  for(let j=0;j<5;j++)box(j%2?ivory:wall,106.26+.277*j,d+.189,24.188,.246,.097,2.231)
  // The curb follows the slip road. Texture coordinates stay in metres as the walk widens.
  const width=22.9
  const walk=surface(0,0,0,width,18,c=>{
    c.fillStyle='#727170';c.fillRect(0,0,width,18)
    for(let j=0;j<90;j++)for(let i=-1;i<77;i++){
      c.fillStyle=['#a19f9a','#a9a9a6','#999798','#aaa59d'][Math.floor(random()*4)]
      c.fillRect(i*.3+j%2*.15,j*.2,.292,.191)
    }
    for(let j=0;j<81;j++){
      const u=97.94+j*.29,t=Math.max(-2.08,pavementEdge(u)+1.53)
      c.fillStyle='#c6a451';c.fillRect(u-97.94,12.22-t,.283,.306)
      c.fillStyle='#e2bd61'
      for(let k=0;k<4;k++)c.fillRect(u-97.926,12.256-t+k*.065,.25,.024)
    }
    for(const [u,v] of [[103.83,-.53],[114.65,2.99]]){
      c.fillStyle='#514f3f';c.fillRect(u-98.443,11.71-v,1.006,1.008)
      const shade=c.createRadialGradient(u-97.94,12.22-v,0,u-97.94,12.22-v,3.75)
      shade.addColorStop(0,'#131f266b');shade.addColorStop(1,'#22232000')
      c.fillStyle=shade;c.fillRect(u-101.94,8.22-v,8,8)
    }
  },1,110)
  const pos=walk.geometry.attributes.position,uv=walk.geometry.attributes.uv
  for(let j=0;j<pos.count;j++){
    const u=pos.getX(j)+109.39,v=pos.getY(j)>0?Math.max(2.76,3.04+(u-111.34)*Math.sqrt(1-.72**2)/.72):pavementEdge(u)
    pos.setXYZ(j,u,bendY(u,v),-v);uv.setY(j,(v+5.78)/18)
  }
  walk.geometry.computeBoundingSphere()
  for(let j=1;j<bendEdge.length;j++){
    const [a,b]=bendEdge[j-1],[u,v]=bendEdge[j],l=Math.hypot(u-a,v-b),n=Math.ceil(l/.79)
    for(let k=0;k<n;k++){
      const t=(k+.5)/n,q=a+t*(u-a),r=b+t*(v-b)
      kit.f.box(grey,q,bendY(q,r)-.092,-r,l/n-.009,.21,.141,Math.atan2(v-b,u-a))
    }
  }
  const by=bendY(111.85,.73)
  round(grey,111.85,.73,by+5.23,.204,10.46)
  for(let j=0;j<9;j++)round(j%2?gold:dark,111.85,.73,by+.076+j*.138,.211,.14)
  for(const k of [-1,1]){
    round(silver,111.85+k*.527,.73,by+8.147,.329,1.134)
    for(const y of [7.633,8.54,8.713])round(grey,111.85+k*.527,.73,by+y,.363,.044)
  }
  for(const y of [4.04,4.28,7.44,9.47]){
    box(slate,111.85,.73,by+y,1.723,.116,.082)
    kit.f.box(dark,103.37,by+y,1.96,17.82,.029,.029,.31)
  }
}

export function addBlueAwning(kit:RowKit){
  const {box,round,grey,ivory,silver,paint,slate,dark,green,wall,gold}=kit
  const blue=paint('#143d85')
  for(const unit of printUnits)if(unit.turn)addOpenShop(kit,unit)
  for(const [a,b,l] of [[0,1.85,2.26],[1.85,4.34,4.35],[4.34,10.56,4.35]]){
    const x=(a+b)/2,w=b-a
    box(ivory,x,l*.5,26.17,w,l,1.824)
    box(silver,x,l*.5,27.111,w+.029,l+.101,.087)
    if(a<4){
      box(wall,x,l*.5,23.82,w,l,3.19)
      for(const t of [a+.063,b-.063])box(ivory,t,-.102,24.095,.132,.227,2.483)
    }
  }
  for(let j=0;j<39;j++)box(blue,.926,-.047,22.951+j*.059,1.649,.073,.055)
  for(const k of [0,1]){
    const face=kit.surface(k?.655:-.012,k?-.077:1.194,26.128,1.206,1.293,c=>{
      kit.gradient(c,1.206,1.293,'#b4bcca','#e1dcd5')
      c.fillStyle='#424864';c.fillRect(.081,.143,1.035,.631)
      for(let j=0;j<7;j++){
        c.fillStyle=j%2?'#b1b0af':'#957354';c.fillRect(.117+j*.142,.18,.086,.538)
      }
      kit.lettering(c,'모두 제작·출력합니다',.603,.967,.106,1.123,'#22334a')
    })
    if(!k)face.rotation.y=-Math.PI/2
  }
  box(grey,-.034,1.142,24.061,.087,1.439,2.381)
  box(slate,-.086,.644,23.994,.036,.118,.146)
  box(grey,3.096,-.051,24.062,2.248,.107,2.329)
  for(const x of [2.431,3.545]){
    box(silver,x,-.13,24.071,.043,.066,2.342)
    sign(kit,x,-.168,24.802,.572,.336,'#d7d2c1','임 대','#2b2826')
  }
  for(let j=0;j<14;j++)box(blue,5.28,-.103-j*.066,25.482-j*.022,10.87,.08,.084)
  box(blue,5.28,-1.01,25.106,10.87,.068,.228)
  sign(kit,.798,-1.054,25.098,.681,.199,'#233f77','도장')
  sign(kit,2.899,-.19,26.252,3.072,1.288,'#b79251','잉크충전','#392819',.588)
  sign(kit,2.899,-.197,25.803,3.072,.34,'#20262c','다 쓴 잉크통 삽니다','#e9ce91',.173)
  sign(kit,2.899,-.197,26.722,3.072,.209,'#b79251','각종 프린터 잉크/토너 전문점','#352a1c',.12)
  sign(kit,6.061,-.19,26.276,3.062,.822,'#233451','인쇄  도장  명함·스티커',undefined,.283)
  sign(kit,9.094,-.19,26.25,2.291,.696,'#233451','전기공사   열쇠복제','#f2cb47',.21)
  sign(kit,9.108,-.265,24.979,2.812,.292,'#803c42','전기공사   열쇠복제')
  sign(kit,9.108,-.27,24.743,2.812,.17,'#e0be6e','제 일 전 기','#271e17')
  sign(kit,6.696,-.13,24.14,1.615,.728,'#d7d7c9','명함 · 도장 · 인쇄','#28314b',.161)
  sign(kit,9.921,-.13,24.118,1.144,.709,'#d8d9d3','제일전기','#253558',.191)
  for(const x of [6.09,6.61,7.14]){
    round(wall,x,-.21,22.966,.158,.31)
    for(let k=-2;k<=2;k++)box(green,x+k*.048,-.21,23.214,.047,.081,.331,-k*.218)
  }
  for(const x of [10.078,10.411])box(silver,x,-.459,23.678,.062,.077,2.043)
  for(let j=0;j<7;j++)box(grey,10.241,-.459,22.799+j*.288,.372,.059,.054)
  box(dark,10.235,-.469,22.786,.456,.41,.307)
  box(gold,10.235,-.469,23.004,.493,.423,.133)
}
