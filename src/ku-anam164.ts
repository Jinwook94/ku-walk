import {InstancedMesh,Object3D,SphereGeometry,type Material} from 'three'
import type { RowKit } from './ku-anam138'
import type { roadUnits } from './ku-anam-station-road-layout'
import { shops164 as s,hardware164 } from './ku-anam164-layout'

type Shop=typeof roadUnits[number]

export function upper164(kit:RowKit,opaque:Material,glass:Material){
  const {box,paint,surface,lettering,gradient,silver,grey,slate,ivory,dark,random}=kit
  const {left:a,brickEnd:b,right:r}=s
  const w=b-a,x=(a+b)/2
  const white=paint('#eeeae3')
  box(slate,x,4.08,6.16,w+.163,8.56,.151)
  box(white,x,.061,4.296,w,.174,3.718)
  surface(x,-.084,4.294,w,3.627,c=>{
    c.fillStyle='#503e35';c.fillRect(0,0,w,3.627)
    const hues=['#734a38','#684034','#795143','#704538','#67473e','#6a4036']
    for(let j=0;j<47;j++)for(let i=-1;i<w/.236;i++){
      const u=(i+j%2*.5)*.236,h=j*.079
      c.fillStyle=hues[Math.floor(random()*hues.length)];c.fillRect(u,h,.222,.069)
      c.fillStyle='#ffdbbb28';c.fillRect(u,h,.218,.006)
    }
    gradient(c,w, .065,'#251c16','#584039')
  })
  // White return wall on Anam-ro 26-gil.
  box(white,a-.034,4.12,3.044,.079,8.206,6.076)
  for(const d of [2.07,5.76]){
    box(slate,a-.09,d,4.448,.113,1.367,1.562)
    box(opaque,a-.158,d,4.448,.048,1.239,1.431)
    box(silver,a-.201,d,4.442,.046,.056,1.438)
  }
  box(glass,a-.088,2.651,1.19,.051,5.14,2.368)
  for(let j=0;j<=4;j++)box(grey,a-.139,.09+j*1.275,1.201,.081,.071,2.386)
  const width=r-b,mid=(b+r)/2
  box(white,mid,4,7.11,width+.118,8.13,.142)
  box(white,mid,.054,5.113,width,.169,3.968)
  for(let j=0;j<32;j++)box(silver,mid,-.059,3.224+j*.124,width,.041,.019)
  for(let j=0;j<6;j++)box(silver,b+.121+j*1.591,-.089,5.143,.057,.046,3.914)
  box(slate,b+3.321,-.118,4.469,5.844,.101,2.194)
  box(opaque,b+3.321,-.19,4.469,5.739,.051,2.087)
  const blinds=paint('#adae9c')
  for(let j=0;j<2;j++){
    const u=b+1.885+2.863*j
    box(blinds,u,-.233,4.722,2.746,.035,1.438)
    box(glass,u,-.266,4.46,2.805,.029,2.051)
  }
  box(silver,r-1.093,-.124,4.937,1.207,.126,1.336)
  box(opaque,r-1.093,-.224,4.937,1.104,.087,1.227)
  box(white,r-1.093,-.297,4.937,.062,.071,1.235)
  const [ac,stand]=hardware164
  box(ivory,ac.u,-.337,3.951,.902,.494,.768)
  surface(ac.u,-.605,3.945,.881,.722,c=>{
    c.fillStyle='#deddd6';c.fillRect(0,0,.881,.722)
    for(let i=0;i<11;i++){
      c.strokeStyle='#565956';c.lineWidth=.013;c.beginPath();c.arc(.339,.364,.027+i*.026,0,2*Math.PI);c.stroke()
    }
    lettering(c,'LG',.733,.133,.076,.136,'#9e3d52')
  })
  box(silver,ac.u,ac.d,.754,.946,.729,1.46)
  for(let j=0;j<9;j++)box(slate,ac.u,ac.d-.375,.172+j*.137,.757,.046,.058)
  box(dark,stand.u,stand.d,.062,.517,.499,.124)
  box(white,stand.u,stand.d,.726,.342,.114,1.312)
  surface(stand.u,stand.d-.068,.726,.339,1.311,c=>{
    c.fillStyle='#20518a';c.fillRect(0,0,.339,1.311)
    for(const [i,t] of Array.from('프린트').entries())lettering(c,t,.17,.329+i*.274,.185,.292,'white')
  })
}

export function front164(kit:RowKit,unit:Shop,glass:Material){
  const {box,paint,gradient,surface,lettering,silver,slate,dark,grey}=kit
  const {a,b,use,door}=unit,w=b-a,x=(a+b)/2
  const white=paint('#f0ede6')
  if(use==='closed'){
    if(unit.finish==='siding'){
      box(white,x,-.067,1.861,w,.186,3.701)
      surface(x,-.174,1.177,w-.161,2.306,c=>{
        for(let i=0;i<39;i++){
          c.fillStyle=['#d4d0c8','#d8cebe','#c6c5b8','#c6c5b8','#8b6a5c','#a98e69','#7b939e'][i%7]
          c.fillRect(0,i*.0593,w,.056)
        }
      })
      surface(b-.086,-.196,1.567,.342,.208,c=>{
        c.fillStyle='#2f4161';c.fillRect(0,0,.342,.208)
        lettering(c,'162-1',.171,.105,.099,.32,'white')
      })
    }else{
      box(white,x,-.132,2.509,w+.087,.391,.398)
      surface(x,-.153,3.277,w-.428,.845,c=>{
        gradient(c,w,.85,'#e2e0e2','#cacad6')
        c.fillStyle='#393150';c.beginPath();c.moveTo(.97,.845);c.lineTo(1.45,0);c.lineTo(1.68,0);c.lineTo(1.197,.845);c.fill()
        lettering(c,'蚂蚁通讯',2.707,.297,.401,2.255,'#29253c')
        lettering(c,'마이통신',3.638,.681,.178,.892,'#241f32')
        lettering(c,'A A',.553,.437,.196,.59,'#332c49')
        c.lineWidth=.017;c.strokeStyle='#332c49';c.beginPath();c.arc(.553,.419,.318,0,2*Math.PI);c.stroke()
      })
      box(slate,x,.056,1.148,w,.118,2.296)
      box(white,a+w*.346,-.043,1.141,w*.685,.063,2.264)
      for(let j=0;j<16;j++)box(silver,a+w*.346,-.084,.693+j*.098,w*.684,.034,.018)
      box(glass,x,-.119,1.146,w,.036,2.291)
      for(const u of [a+.1,a+1.71,b-1.348,b-.095])box(silver,u,-.175,1.143,.091,.096,2.29)
      surface(a+.257,-.226,1.183,.439,2.188,c=>{
        gradient(c,.439,2.188,'#304d72','#467e9d')
        for(const [i,t] of ['手机','维修','配件','充值','咨询'].entries())lettering(c,t,.218,.293+i*.383,.136,.406,'white')
      })
      box(silver,b-.346,-.221,1.048,.037,.041,.612)
      surface(b-.732,-.172,1.662,.801,.222,c=>lettering(c,'마이통신',.4,.11,.139,.721,'white'),.99)
    }
    return
  }
  if(use==='print'){
    const blue=paint('#204e90')
    for(const u of [a+.21,b-.177])box(blue,u,-.075,1.209,.349,.218,2.426)
    surface(x,-.21,2.881,w,.977,c=>{
      gradient(c,w,.977,'#234d8b','#123e78')
      lettering(c,'PRINT CAFE',w*.43,.439,.399,w*.782,'white')
      c.fillStyle='#eeeae1';c.fillRect(w-.595,.209,.49,.447)
      lettering(c,'24',w-.351,.367,.215,.4,'#284a83')
      lettering(c,'HOUR',w-.351,.558,.097,.4,'#284a83')
      lettering(c,'고려대정문점',w-.427,.861,.093,.718,'white')
    })
    surface(a+.21,-.191,1.204,.352,2.277,c=>{
      c.fillStyle='#1b4681';c.fillRect(0,0,.352,2.277)
      for(const [i,t] of ['24시','복 사','스 캔','팩 스'].entries())lettering(c,t,.177,.722+i*.305,.104,.292,'white')
    })
  }else if(use==='shop'){
    surface(x,-.216,2.925,w,1.057,c=>{
      gradient(c,w,1.057,'#f8f8f4','#cccac8')
      for(let i=0;i<w;i+=.046){c.fillStyle='#0000000a';c.fillRect(i,0,.013,1.057)}
      lettering(c,'달쥬',1.12,.496,.472,1.115,'#231f1b')
      lettering(c,'과일상점',2.121,.648,.194,.857,'#332a25')
      lettering(c,'프리미엄 과일 선물 전문점',2.492,.878,.084,1.413,'#433d37')
    })
    const fabric=paint('#144942')
    kit.f.box(fabric,x,2.343,.677,1.186,.052,w+.043,-Math.PI/2,-.221)
    box(fabric,x,-1.246,2.143,w+.084,.052,.172)
    for(const u of [a+.173,b-.174])box(white,u,-.096,1.114,.35,.198,2.226)
    surface(b-.174,-.205,1.127,.334,2.169,c=>{
      for(const [i,t] of Array.from('달쥬과일상점').entries())lettering(c,t,.167,.199+i*.284,.201,.283,'#352d29')
    },.99)
  }else{
    box(dark,x,-.074,2.551,w,.194,.328)
    surface(x,-.197,2.95,w,.883,c=>{
      gradient(c,w,.883,'#4d3c34','#302e2c')
      for(const [i,t] of ['GOOD','BEER','TIME'].entries()){
        c.fillStyle='#d3a242';c.beginPath();c.arc(.503+i*.523,.325,.211,0,2*Math.PI);c.fill()
        lettering(c,t,.503+i*.523,.332,.094,.346,'#443122')
      }
      lettering(c,'BETTER HAPPIER CHOICE',1.01,.69,.109,1.679,'#e5ded2')
      lettering(c,'bhc',2.568,.468,.644,1.173,'#ecc042')
      lettering(c,'CHICKEN·BEER·PLATE',4.725,.51,.314,3.052,'#e5ae32')
      lettering(c,'고려대역점',7.148,.511,.141,1.046,'#cfc7ba')
    })
    const post=door-.956
    surface(post,-.121,1.187,.576,2.342,c=>{
      gradient(c,.576,2.342,'#e3b651','#c59b45')
      lettering(c,'bhc',.289,1.016,.203,.487,'#44352d')
      lettering(c,'!',.289,1.448,.544,.211,'#392e2a')
    })
    for(let u=a+.29;u<b-.22;u+=.57){
      if(Math.abs(u-door)<.66||Math.abs(u-post)<.29)continue
      box(dark,u,-.042,1.171,.052,.121,2.342)
    }
    for(const u of [a+1.477,b-1.695])surface(u,-.139,1.104,1.38,.364,c=>{
      lettering(c,'bhc',.69,.118,.141,.456,'white')
      for(let i=0;i<20;i++){c.fillStyle='#ffffffad';c.fillRect(.069*i,.221,.042,.061)}
    },.924)
  }
}

export function room164(kit:RowKit,{obstacles,use,a,b}:Shop){
  const {box,round,paint,lamp,slate,dark,silver,wood,ivory,surface,lettering}=kit
  const white=paint('#f8f5ed')
  for(let d=1;d<7;d+=1.894){
    if(use==='meal')for(const u of [a+1.365,a+3.347,b-1.275]){
      box(dark,u,d,2.872,.026,.025,.721)
      round(dark,u,d,2.479,.213,.131)
      round(lamp,u,d,2.395,.182,.042)
    }else box(lamp,(a+b)/2,d,3.142,b-a-.783,.156,.046)
  }
  if(use==='shop')fruitDisplay(kit,obstacles)
  for(const [i,o] of obstacles.entries()){
    const u=(o.left+o.right)/2,d=(o.near+o.far)/2,w=o.right-o.left,l=o.far-o.near
    if(use==='meal'){
      if(!i){
        box(wood,u,d,.499,w,l,.998)
        box(slate,u,d,1.024,w+.036,l+.036,.074)
        surface(u,d-.41,2.185,4.263,.712,c=>{
          c.fillStyle='#352721';c.fillRect(0,0,4.263,.712)
          lettering(c,'bhc   CHICKEN · BEER · PLATE',2.131,.368,.247,3.957,'#ebc055')
        })
        continue
      }
      box(wood,u,d,.741,w,.733,.072)
      for(const side of [-1,1]){
        box(dark,u+side*.533,d,.362,.059,.506,.724)
        box(slate,u,d+side*.625,.449,w,.383,.103)
        box(dark,u,d+side*.625,.196,w-.12,.254,.392)
        box(wood,u,d+side*.823,.682,w,.054,.506)
      }
      round(ivory,u,d,.801,.141,.051)
    }else if(use==='print'){
      if(i<4){
        box(white,u,d,.538,w,l,1.075)
        box(dark,u,d,1.087,w,l,.124)
        box(silver,u,d,1.208,w,l,.108)
        box(white,u+.109,d,1.317,.529,.743,.137)
        for(let j=0;j<3;j++)box(slate,o.left-.016,d,.258+j*.252,.052,.656,.043)
        box(slate,o.left-.051,d,1.081,.131,.282,.138)
      }else{
        box(white,u,d,.404,w,l,.809)
        for(let j=0;j<3;j++){
          const x=i===4?u:o.left+(j+.5)*w/3,z=i===4?o.near+(j+.5)*l/3:d
          box(dark,x,z,1.238,i===4?.062:.762,i===4?.762:.062,.434)
          box(silver,x,z,.916,.075,.079,.217)
          box(slate,x+(i===4?.226:0),z-(i===4?0:.324),.834,i===4?.182:.554,i===4?.554:.182,.04)
        }
      }
    }else{
      box(wood,u,d,.412,w,l,.823)
      if(i===2){
        box(white,u,d,.846,w,l,.066)
        box(silver,u,d,1.035,.488,.329,.318)
        surface(u,d-.238,2.154,2.3,.72,c=>{
          c.fillStyle='#1e463d';c.fillRect(0,0,2.3,.72)
          lettering(c,'달쥬   생과일주스',1.15,.37,.209,2.08,'white')
        })
      }else for(let j=0;j<3;j++){
        box(ivory,u,d,.859+j*.378,w,l,.055)
        box(wood,i===0?o.left:o.right,d,.909+j*.378,.036,l,.083)
      }
    }
  }
}

function fruitDisplay(kit:RowKit,obstacles:Shop['obstacles']){
  const {paint,g,resources,random}=kit
  const skins=['#bf3425','#eca932','#94b142'].map(c=>paint(c))
  const fruit=new InstancedMesh(new SphereGeometry(1,10,7),paint('#ffffff'),216)
  const pivot=new Object3D()
  let n=0
  for(const o of obstacles.slice(0,2)){
    for(let j=0;j<3;j++)for(let k=0;k<12;k++)for(const row of [-1,0,1]){
      const i=(Math.floor(k/4)+j)%3
      const radius=.076+.012*random()
      pivot.scale.set(radius,radius*(i===2?1.25:.928),radius)
      pivot.position.set((o.left+o.right)/2+row*.182,.887+j*.378+pivot.scale.y,-o.near-.178-k*(o.far-o.near-.356)/11)
      pivot.rotation.z=(random()-.5)*.64
      pivot.updateMatrix()
      fruit.setMatrixAt(n,pivot.matrix)
      fruit.setColorAt(n++,skins[i].color.clone().multiplyScalar(1.6+random()*.96))
    }
  }
  g.add(fruit)
  resources.push(fruit.geometry,fruit)
}

export function corner26({surface,lettering,box,silver}:RowKit){
  // Temporary works boards visible on the September panorama.
  for(const [i,{u,d}] of hardware164.slice(2).entries()){
    for(const dx of [-.384,.384]){
      box(silver,u+dx,d,.978,.034,.043,1.692)
      box(silver,u+dx,d,.184,.052,.591,.035)
    }
    surface(u,d-.041,1.06,.743,1.478,c=>{
      c.fillStyle='#f3f1ea';c.fillRect(0,0,.743,1.478)
      lettering(c,i?'공사안내':'교통안내',.371,.159,.141,.652,'#364678')
      if(i){
        for(const [j,line] of ['동북선도시철도','민간투자사업','공사중입니다.'].entries())
          lettering(c,line,.374,.388+j*.152,.085,.651,'#343840')
        c.fillStyle='#92969a'
        for(let k=0;k<8;k++)c.fillRect(.078,.891+k*.061,.587,.018)
      }else{
        lettering(c,'Road Work',.37,.311,.094,.61,'#344875')
        c.strokeStyle='#ad4844';c.lineWidth=.031
        for(let j=0;j<3;j++){
          c.beginPath();c.moveTo(.072,.423+.094*j)
          c.quadraticCurveTo(.54-.086*j,.502,.54-.086*j,1.064);c.stroke()
        }
        lettering(c,'전방 00m',.371,1.224,.137,.648,'#272830')
        lettering(c,'Ahead',.37,1.371,.065,.53,'#343840')
      }
    })
  }
  box(silver,-165.53,-5.012,4.217,1.687,.086,.086)
  surface(-165.964,-5.122,4.017,1.459,.511,c=>{
    c.fillStyle='#213f7a';c.strokeStyle='#fbfbf6';c.lineWidth=.017
    c.beginPath();c.moveTo(.139,.015);c.lineTo(1.32,.015);c.lineTo(1.441,.258)
    c.lineTo(1.32,.495);c.lineTo(.139,.495);c.lineTo(.019,.258);c.closePath();c.fill();c.stroke()
    lettering(c,'166   안암로   162',.732,.206,.144,1.131,'white')
    lettering(c,'Anam-ro',.728,.392,.096,.678,'white')
  },.999)
  const blade=surface(-164.86,-5.879,4.879,1.953,.571,c=>{
    c.fillStyle='#193b73';c.fillRect(0,0,1.953,.571)
    lettering(c,'안암로26길',.969,.18,.238,1.756,'white')
    lettering(c,'Anam-ro 26-gil',.969,.436,.145,1.728,'white')
  })
  blade.rotation.y=-Math.PI/2
  box(silver,-164.86,-5.934,5.193,.057,2.001,.071)
  surface(-164.86,-5.223,3.193,.613,1.099,c=>{
    c.fillStyle='#efb836';c.fillRect(0,0,.613,1.099)
    lettering(c,'↱',.303,.212,.307,.498,'#151519')
    for(const [i,line] of ['우회전 시','보행자','주의'].entries())
      lettering(c,line,.305,.469+i*.231,.142,.576,'#241d12')
  })
}
