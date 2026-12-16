import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {beds27} from './ku-27-layout'

// The three west-facing camera subjects have very different masonry, stair
// enclosures and window patterns. u increases northward on this side of the lane.
export function houses27(k:RowKit,unit:Unit){
  const {label,front:{base:y},w,depth:d,building:[h]}=unit
  const tower=label==='寶 成 타 워',arch=label==='亭 宇',white=label==='흰 벽돌 주택'
  const canvas=label==='녹색 천막 차고',west=label==='서측 차고',roller=west||label==='줄무늬 차고'
  if(!tower&&!arch&&!white&&!canvas&&!roller)return false
  const {box,paint,dark,slate,grey,silver,ivory,green,surface,lettering,gradient,random}=k
  const m=w/2,wall=paint(unit.finish),trim=paint('#322d2c'),stone=paint('#baaf9e'),blue=paint('#345360')
  const mortar=white?'#aea89f':tower?'#a29994':arch?'#95765f':'#ad9687'
  function bricks(width:number,height:number,x:number,z:number,a:number,turn=0){
    const mesh=surface(x,z,y+a,width,height,c=>{
      const bw=white?.258:.231,bh=white?.075:.084
      c.fillStyle=mortar;c.fillRect(0,0,width,height)
      for(let j=0;j<height/bh;j++)for(let i=0;i<width/bw+1;i++){
        const u=(i-(j%2)*.5)*bw,t=j*bh
        c.fillStyle=unit.finish;c.fillRect(u,t,bw-.012,bh-.009)
        c.fillStyle='rgba(27,23,22,'+(.028+random()*(white?.073:.32))+')'
        c.fillRect(u,t,bw-.012,bh-.009)
        c.fillStyle='#200f091c';c.fillRect(u,t,bw-.012,.011)
      }
      const shade=c.createLinearGradient(0,0,0,height)
      shade.addColorStop(0,'#17131555');shade.addColorStop(.09,'#27181800')
      shade.addColorStop(.87,'#22181900');shade.addColorStop(1,'#271a183f')
      c.fillStyle=shade;c.fillRect(0,0,width,height)
    },1,1,turn?46:79)
    mesh.rotation.y=turn
  }
  function window(x:number,a:number,b:number,t:number,fan=false,bars=false){
    const rim=tower?silver:fan?green:dark
    box(rim,x,-.065,y+a,b+.116,.106,t+.114)
    surface(x,-.124,y+a,b,t,c=>{
      gradient(c,b,t,fan?'#233636':'#26323b','#15171c')
      const curtain=random()
      c.fillStyle=curtain<.35?'#c9c6b24c':'#c1c7d01f';c.fillRect(0,0,b*.482,t)
      for(let i=0;i<14;i++){
        c.fillStyle='rgba(238,231,212,'+random()*.09+')'
        c.fillRect(i*b/28,0,b/39,t)
      }
      c.fillStyle='#c5dcff17';c.fillRect(.49*b,.22*t,.51*b,.57*t)
      if(bars){
        c.strokeStyle='#a5ac9e9c';c.lineWidth=.013
        for(const side of [.05,.55]){
          c.strokeRect(b*side,.05,b*.4,t-.1)
          c.strokeRect(b*side+.052,.12,b*.4-.104,t-.24)
        }
        for(const v of [.19,.27,.79])c.fillRect(0,t*v,b,.018)
      }
    },1,1,96)
    box(rim,x,-.14,y+a,.05,.038,t+.03)
    box(stone,x,-.103,y+a-t/2-.083,b+.23,.24,.064)
    if(!fan)return
    surface(x,-.129,y+a+t/2+.312,b+.36,.684,c=>{
      const l=b/2+.18
      for(const [r,v,color] of [[l,.67,'#754639'],[l-.114,.549,'#1e2725'],[l-.185,.49,'#427364']] as const){
        c.beginPath();c.ellipse(l,.676,r,v,0,Math.PI,2*Math.PI)
        c.fillStyle=color;c.fill()
      }
      for(let i=1;i<20;i++){
        const angle=i*Math.PI/20
        c.beginPath()
        for(const q of [0,.108])c.lineTo(l+(l-q)*Math.cos(angle),.676-(.67-q)*Math.sin(angle))
        c.strokeStyle='#c09a79';c.lineWidth=.014;c.stroke()
      }
      for(let i=1;i<=3;i++){
        c.beginPath();c.moveTo(l,.675);c.lineTo(l+(l-.146)*Math.cos(i*Math.PI/4),.675-.53*Math.sin(i*Math.PI/4))
        c.strokeStyle='#252c2a';c.lineWidth=.052;c.stroke()
      }
    },.999,1,108)
  }
  function condenser(x:number,a:number,z:number){
    box(silver,x,z+.025,y+a-.323,.91,.54,.06)
    box(ivory,x,z,y+a,.819,.415,.575)
    surface(x,z-.213,y+a,.8,.56,c=>{
      gradient(c,.8,.56,'#dedad1','#b5afa1')
      c.fillStyle='#484742';c.beginPath();c.arc(.296,.28,.244,0,Math.PI*2);c.fill()
      c.strokeStyle='#a09e96';c.lineWidth=.009
      for(let i=1;i<=17;i++){
        c.beginPath();c.arc(.296,.28,i*.014,0,Math.PI*2);c.stroke()
      }
      for(let i=0;i<12;i++){
        const r=i*Math.PI/6
        c.beginPath();c.moveTo(.296,.28);c.lineTo(.296+.24*Math.cos(r),.28+.24*Math.sin(r));c.stroke()
      }
      c.fillStyle='#9b3036';c.fillRect(.608,.07,.128,.043)
      c.fillStyle='#898981';c.fillRect(.646,.37,.097,.118)
    },1,1,144)
  }
  function entry(){
    const width=tower?2.13:1.72
    box(stone,m,-.244,y+1.63,width+.64,.528,3.29)
    box(dark,m,-.522,y+1.347,width,.057,2.33)
    box(slate,m,-.569,y+.107,width+.173,1.27,.206)
    for(const i of [-1,1]){
      const x=m+i*width/4
      box(silver,x,-.57,y+1.34,width/2-.017,.076,2.24)
      surface(x,-.617,y+1.34,width/2-.091,2.153,c=>{
        const b=width/2-.091
        gradient(c,b,2.16,'#162626','#272629')
        c.fillStyle='#a6a98e55';c.fillRect(0,1.29,b,.53)
        c.fillStyle='#13151b';c.fillRect(0,1.325,b,.18)
        c.fillStyle='#899b9d40';c.fillRect(b*.11,.11,b*.24,1.83)
        if(arch&&i>0){
          c.fillStyle='#cecac2';c.fillRect(.03,.16,.285,.29)
          c.fillRect(b*.45,0,.057,2.16);c.fillRect(0,1.43,b,.058)
        }
      },1,1,112)
      box(silver,m+i*.098,-.691,y+1.33,.035,.063,.447)
    }
    const span=tower?3.27:3.08
    box(stone,m,-.382,y+2.904,span,.867,.842)
    box(ivory,m,-.42,y+3.369,span+.31,.98,.089)
    surface(m,-.821,y+2.904,span,.82,c=>{
      gradient(c,span,.82,'#978f81','#cbc1b2')
      for(let i=0;i<6800;i++){
        c.fillStyle=i%2?'#52393437':'#eee3d938'
        c.fillRect(random()*span,random()*.82,.018,.015)
      }
      const chars=tower?'寶成타워':'亭宇',pitch=tower?.515:.691
      for(let i=0;i<=chars.length;i++){
        const u=span/2+(i-chars.length/2)*pitch
        c.fillStyle='#453b345e';c.fillRect(u,0,.009,.82)
        if(i<chars.length)lettering(c,chars[i],u+pitch/2,.433,.412,pitch*.9,'#262324')
      }
    },1,1,184)
    surface(m+(tower?1.181:-1.538),tower?-.526:-.068,y+2.07,.413,.319,c=>{
      c.fillStyle='#fff';c.fillRect(0,0,.413,.319)
      c.fillStyle='#152949';c.fillRect(.009,.009,.394,.301)
      lettering(c,'고려대로27길',.205,.065,.044,.353,'#fff')
      lettering(c,tower?'37':'35',.205,.205,.188,.334,'#fff')
    },1,1,316)
  }
  if(roller){
    const b=w-.31,t=2.71
    for(const x of [.076,w-.076])box(slate,x,.015,y+1.21,.15,.263,3.32)
    box(silver,m,-.043,y+t+.144,w,.339,.327)
    box(grey,m,.032,y+1.06,b,.125,3.36)
    surface(m,-.046,y+1.19,b,3.02,c=>{
      for(let j=0;j<29;j++){
        const top=j*.106,index=j<20?j%10:0
        c.fillStyle=(west?['#c45b30','#e9b845','#568db2']:['#567a93','#427459','#e2b837'])[index-4]||'#b6afa4'
        c.fillRect(0,top,b,.107)
        c.fillStyle='#2e282668';c.fillRect(0,top,b,.013)
        c.fillStyle='#ffedcf68';c.fillRect(0,top+.014,b,.01)
        if(j>0&&j<4)for(let i=0;i<12;i++){
          c.fillStyle='#383838';c.fillRect((i+.44*(j%2))*b/12,top+.04,.094,.024)
        }
        for(let i=0;i<40;i++){
          c.fillStyle='#322a231f';c.fillRect(random()*b,top+random()*.1,.039,.01)
        }
      }
    },1,1,94)
    return true
  }
  const top=tower?h-2.47:arch?h-2.26:h
  box(wall,m,d/2,y+top/2-.312,w,d,top+.624)
  bricks(w,top+.51,m,-.013,top/2-.255)
  // The back of 33/35/37 is visible from the gaps along Gaeunsa-gil.
  // Keep those elevations separate from the numbered street entrances.
  if(white||arch||tower){
    bricks(w,top+.51,m,d+.013,top/2-.255,Math.PI)
    for(let j=0;j<unit.floors-(tower||arch?1:0);j++){
      const level=y+1.61+j*3.03
      for(const u of [w*.23,w*.71]){
        box(slate,u,d+.056,level,1.31,.09,1.28)
        box(blue,u,d+.115,level,1.19,.052,1.15)
        box(silver,u,d+.154,level,.048,.04,1.16)
      }
    }
    box(grey,w-.23,d+.12,y+top/2,.11,.11,top)
  }
  for(const side of [-1,1]){
    const x=m+side*m
    bricks(d,top+.51,x+side*.014,d/2,top/2-.255,side*Math.PI/2)
    for(let j=0;j<unit.floors-(tower||arch?1:0);j++){
      for(const a of [1.54,4.96,8.54,12.06,15.23].filter(a=>a<d-.63)){
        const level=y+1.65+j*3.03
        box(slate,x+side*.062,a,level,.116,1.09,1.27)
        box(blue,x+side*.132,a,level,.037,.99,1.16)
        box(silver,x+side*.164,a,level,.043,.041,1.2)
        if(j%2===1){
          box(ivory,x+side*.279,a,level-1.015,.487,.87,.589)
          for(let i=0;i<8;i++)box(grey,x+side*.528,a,level-1.232+i*.059,.022,.64,.023)
        }
      }
    }
    box(grey,x+side*.097,.414,y+top/2,.117,.117,top)
  }
  box(slate,m,d/2,y+h,w+.29,d+.376,.124)
  if(canvas){
    for(let j=1;j<=3;j++)for(const x of [2.05,5.35]){
      const a=1.47+3.01*j
      window(x,a,1.64,1.59)
      for(let i=-8;i<=8;i++)box(wall,x+i*.113,-.081,y+a+.943,.102,.19,.211)
    }
    box(dark,m,-.09,y+1.1,w-.15,.132,3.02)
    const span=w-.21
    const curtain=surface(m,-.204,y+1.132,span,2.965,c=>{
      for(let j=0;j<26;j++){
        const x=j*span/26,b=span/26
        const cloth=c.createLinearGradient(x,0,x+b,0)
        const colors=j%2?['#53685f','#315355','#193539']:['#d4ccc0','#aba193','#736d64']
        colors.forEach((s,i)=>cloth.addColorStop(i/2,s))
        c.fillStyle=cloth;c.fillRect(x,0,b+.005,2.97)
      }
      c.fillStyle='#21242757';c.fillRect(0,0,span,.31)
      for(let j=0;j<860;j++){
        c.fillStyle='#372d241c';c.fillRect(random()*span,random()*2.97,.027,random()*.136)
      }
    },1,104,76)
    const fold=curtain.geometry.getAttribute('position')
    for(let j=0;j<fold.count;j++){
      const u=fold.getX(j)
      fold.setZ(j,.046*Math.sin(52*Math.PI*u/span)+.018*Math.cos(u*5))
      if(fold.getY(j)<0)fold.setX(j,u+.088*Math.sin(u*3.5))
    }
    box(green,m,-.245,y+2.73,w,.597,.253)
    for(let i=0;i<26;i++){
      const x=.105+(i+.5)*span/26
      box(i%2?green:ivory,x,-.295,y+2.81,span/26,.71,.142)
      box(i%2?green:stone,x,-.567,y+2.61,span/26,.147,.316+random()*.09)
    }
    for(let j=0;j<5;j++)box(wall,.65+j*1.57,-.27,y+2.954,.27,.156,.113)
    return true
  }
  for(const {name,left,right,depth} of beds27){
    if(name!==label)continue
    const x=(left+right)/2,b=right-left
    if(white){
      box(grey,x,-depth/2,y-.067,b,depth,.327)
      for(let i=0;i<8;i++){
        const a=left+(i+.5)*b/8
        box(stone,a,-.38,y+.29,b/8,.17,.071)
        for(const side of [-1,1])box(stone,a+side*.095,-.38,y+.129,.07,.163,.34,side*.551)
      }
      continue
    }
    box(wall,x,-depth/2,y-.124,b,depth,.847)
    bricks(b,.631,x,-depth-.012,-.026)
    box(stone,x,-depth/2,y+.305,b+.034,depth+.068,.073)
    box(trim,x,-depth/2,y+.35,b-.14,depth-.153,.043)
    const colors=['#404829','#686933','#2b3721','#75803b','#958c42']
    for(let i=0;i<13;i++){
      const u=left+.18+(b-.36)*i/12
      box(i%2?k.green:k.leaf,u,-depth*.51,y+.404,.34,.359,.135+random()*(tower?.31:.15),random()-.5)
    }
    // Irregular leaves and rose clusters at two depths in front of the shrubs.
    for(const z of [.35,.79])surface(x,-depth*z,y+.798,b,.99,c=>{
      for(let i=0;i<1210;i++){
        const u=.052+random()*(b-.104)
        const height=(tower?.56:.262)*(.72+.21*Math.sin(u*5)+.18*Math.cos(u*7))
        const a=.92-random()*height
        c.fillStyle=colors[i%5]
        c.beginPath();c.ellipse(u,a,.038,.017,random()*Math.PI,0,Math.PI*2);c.fill()
      }
    },.998,1,88)
    if(arch&&left<1){
      surface(left+.572,-.415,y+1.188,1.01,1.723,c=>{
        for(let i=0;i<5;i++){
          const u=.21+random()*.61,v=.071+random()*.591
          c.strokeStyle='#443f26';c.lineWidth=.016;c.beginPath()
          c.moveTo(.5,1.69);c.lineTo(u,v);c.stroke()
          for(let j=0;j<37;j++){
            const q=random()
            c.fillStyle=colors[j%5];c.beginPath()
            c.ellipse(.5+(u-.5)*q+random()*.19-.095,1.69+(v-1.69)*q,.049,.022,random()*3,0,Math.PI*2);c.fill()
          }
          for(let j=0;j<8;j++){
            c.fillStyle=j%2?'#a02032':'#e73345'
            c.beginPath();c.arc(u+random()*.093-.049,v+random()*.069,.029,0,Math.PI*2);c.fill()
          }
        }
      },.999,1,121)
    }
  }
  if(white){
    box(trim,2.02,-.062,y+2.807,4.04,.212,.773)
    for(const x of [1.28,2.77])window(x,1.327,1.396,2.158)
    for(const x of [1.921,2.13])box(silver,x,-.211,y+1.267,.04,.09,.712)
    box(stone,2.015,-.424,y+.126,3.883,.932,.241)
    window(5.871,.75,1.669,1.041)
    for(const j of [1,2,3]){
      const a=1.19+j*3.05
      const wide=j>1
      box(trim,2,-.043,y+a,3.994,.048,wide?2.48:1.864)
      for(let i=0;i<3;i++)window(.704+1.293*i,a,1.212,wide?2.353:1.736)
      if(j===2)box(trim,5.56,-.044,y+a,3.09,.054,2.81)
      window(5.951,a,j===3?1.191:1.661,1.712)
    }
    box(slate,m,-.265,y+9.434,w+.68,.849,.148)
    for(let i=0;i<21;i++)box(dark,4.191+i*.18,-.061,y+h+.376,.043,.052,.779)
    box(dark,5.991,-.061,y+h+.768,3.673,.068,.063)
    return true
  }
  // Top-floor glazed additions are set back from the brick parapet.
  box(slate,m,.5*d,y+top,w+.294,d+.364,.157)
  box(trim,m,.5*d+.163,y+(top+h)/2,w-.4,d-.326,h-top)
  const count=tower?9:8,pitch=(w-.48)/count
  for(let j=0;j<count;j++){
    if(arch&&(j===3||j===4))continue
    const x=.24+(j+.5)*pitch
    box(blue,x,.275,y+(top+h)/2,pitch-.079,.085,h-top-.285)
    box(trim,x,.201,y+top+.721,pitch,.096,.069)
  }
  if(tower){
    // Turn the two plates toward northbound traffic beside the parking bay.
    const plate=surface(-.635,-1.344,y+3.17,.646,1.182,c=>{
      c.fillStyle='#b23828';c.beginPath();c.arc(.323,.321,.312,0,Math.PI*2);c.fill()
      c.fillStyle='#215497';c.beginPath();c.arc(.323,.321,.263,0,Math.PI*2);c.fill()
      c.strokeStyle='#b23828';c.lineWidth=.052;c.beginPath();c.moveTo(.174,.11);c.lineTo(.479,.527);c.stroke()
      lettering(c,'주 차 금 지',.323,.316,.089,.462,'#fff')
      c.fillStyle='#26262a';c.fillRect(.008,.638,.63,.535)
      c.fillStyle='#f8f3e7';c.fillRect(.021,.651,.604,.509)
      lettering(c,'견인지역',.323,.773,.133,.553,'#212025')
      c.fillStyle='#17191b';c.fillRect(.059,.99,.253,.055);c.fillRect(.069,.919,.083,.087)
      c.fillRect(.392,.991,.18,.046);c.fillRect(.427,.951,.107,.046)
      c.lineWidth=.013;c.strokeStyle='#17191b';c.beginPath();c.moveTo(.175,.99);c.lineTo(.361,.902);c.lineTo(.391,1.011);c.stroke()
      for(const p of [.119,.242,.432,.545]){c.beginPath();c.arc(p,1.061,.035,0,Math.PI*2);c.fill()}
    },.999,1,242)
    plate.rotation.y=-1.025
    surface(-.42,-1.36,y+1.742,.244,.342,c=>{
      c.fillStyle='#ebbe22';c.fillRect(0,0,.244,.342)
      lettering(c,'경 고',.122,.074,.06,.214,'#24201e')
      lettering(c,'⚡',.122,.184,.123,.14,'#231d16')
      lettering(c,'감전위험',.122,.291,.043,.21,'#292824')
    },1,1,241)
  }
  entry()
  const rise=top-3.427,b=tower?1.353:1.299
  for(const dir of [-1,1])box(arch?wall:trim,m+dir*(b/2+.095),-.164,y+3.41+rise/2,.169,.346,rise)
  // Bend every column of the glazing and its transoms around the stairwell.
  const stair=surface(m,-.228,y+3.41+rise/2,b,rise,c=>{
    gradient(c,b,rise,'#31434c','#6c9cb6')
    for(let j=0;j<5;j++){
      c.fillStyle=j%2?'#aec0ce61':'#161f236c'
      c.fillRect(.11+j*.28,.24+j*1.215,.193,rise)
    }
    c.fillStyle='#17212475';c.fillRect(0,rise-2.171,b,2.171)
    for(let i=0;i<=(tower?6:4);i++){
      const a=i*rise/(tower?6:4)
      c.fillStyle='#1f2326';c.fillRect(0,a,b,.079)
      c.fillStyle='#a8a191';c.fillRect(0,a+.064,b,.016)
    }
    if(tower)for(const x of [.206,b-.235]){
      c.fillStyle='#243638';c.fillRect(x,0,.031,rise)
    }
  },1,20,121)
  if(tower){
    const pos=stair.geometry.getAttribute('position')
    for(let j=0;j<pos.count;j++){
      const a=pos.getX(j)*Math.PI/b
      pos.setXYZ(j,b*.5*Math.sin(a),pos.getY(j),.481*Math.cos(a))
    }
    stair.geometry.computeBoundingSphere()
  }
  for(const side of [-1,1]){
    const x=m+side*(tower?3.527:3.328),ac=x+side*.455
    for(let j=0;j<(tower?4:3);j++){
      const a=1.548+j*3.088
      window(x,a,tower?1.322:1.697,1.356,arch,!j||arch)
      if(tower||j===2)condenser(ac,a+(j===0?1.271:-1.166),-.251)
      if(arch&&side<0)window(m-1.754,a,.524,.601,false,true)
    }
    const line=tower?ac+.554*side:m+side*2.155
    box(silver,line,-.132,y+6.04,.052,.06,8.994)
    for(let j=0;j<3;j++)box(silver,line,-.174,y+2.568+j*3.085,.127,.086,.057)
  }
  if(arch){
    for(const i of [-1.5,-.5,.5,1.5])condenser(m+i*.832,3.742,-.577)
    box(wall,.135,-.346,y+.905,.279,.721,1.997)
    box(silver,.482,-.634,y+.926,.544,.08,1.76)
    box(ivory,m-1.518,-.136,y+1.393,.604,.114,.433)
  }
  return true
}
