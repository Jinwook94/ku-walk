import type { Group } from 'three'
import { chickenFrame,chickenGrade,chickenUnits } from './ku-anam122-layout'
import { createRowKit } from './ku-anam138'

export function addChickenRow(world:Group){
  const k=createRowKit(world,chickenFrame)
  k.g.name='안암로 122 · 교촌치킨, 미소플라워, 제기식당'
  const {box,round,surface,gradient,lettering,paint,random,grey,dark,slate,ivory,silver,glass,leaf,wood,lamp,gold}=k
  const cream=paint('#e8dfd4'),wine=paint('#911d1c'),lavender=paint('#885692'),walnut=paint('#6b4c3d')
  const navy=paint('#344a68'),clay=paint('#874737'),tile=paint('#b7aaa0')
  function label(x:number,d:number,y:number,w:number,h:number,bg:string,text:string,fg:string,size=h*.7){
    return surface(x,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w/2,h*.53,size,w*.933,fg)
    })
  }
  function glazing(x:number,y:number,w:number,h:number,n:number,trim=slate,opaque=false){
    if(opaque)box(navy,x,-.06,y,w,.14,h)
    box(glass,x,-.147,y,w,.025,h)
    surface(x,-.163,y,w,h,c=>{
      gradient(c,w,h,opaque?'#b5d0d7':'#889faf','#313e3d')
      for(let i=0;i<15;i++){
        c.fillStyle='#cec8c366'
        const a=random()*w,b=h*(.22+random()*.52)
        c.fillRect(a,b,.62,h-b)
        c.fillStyle='#233a4266'
        for(let l=b;l<h;l+=.254)c.fillRect(a+.01,l+.054,.591,.152)
      }
      if(opaque)for(let j=0;j<21;j++){
        c.fillStyle='#a2cec692';c.fillRect(0,.035+h*j/21,w,.042)
      }
    },opaque?.77:.247)
    for(let j=0;j<=n;j++)box(trim,x-w/2+j*w/n,-.18,y,.063,.086,h+.052)
    for(const s of [-1,1])box(trim,x,-.18,y+s*h/2,w+.051,.134,.077)
  }
  function flowers(u:number,d:number,y:number){
    round(navy,u,d,y+.218,.18,.436)
    for(let j=0;j<17;j++){
      const x=u+random()*.32-.16,z=d+random()*.31-.155,h=.31+random()*.367
      box(leaf,x,z,y+.391+h/2,.021,.026,h)
      box([wine,cream,gold,lavender][j%4],x,z,y+.397+h,.078,.086,.071)
    }
  }
  const base=23.719
  box(clay,2.235,2.605,base+1.7,4.47,5.21,4.78)
  box(walnut,2.235,2.605,base+3.338,4.5,5.23,1.63)
  for(let j=0;j<15;j++){
    box(dark,2.235,-.029,base+2.58+j*.11,4.48,.036,.018)
    box(dark,-.029,2.6,base+2.58+j*.11,.035,5.19,.018)
  }
  glazing(2.23,base+1.31,4.12,2.49,4,silver,true)
  box(glass,-.059,2.61,base+1.43,.061,4.71,2.12)
  box(slate,-.035,2.61,base+1.43,.032,4.71,2.12)
  for(let j=0;j<5;j++)box(silver,-.109,.251+j*1.18,base+1.44,.115,.067,2.17)
  for(const y of [.397,2.53])box(ivory,-.12,2.6,base+y,.141,5.2,.124)
  box(ivory,2.235,-.17,base+2.51,4.47,.35,.156)
  label(2.21,-.075,base+3.29,3.76,.796,'#e6c438','임 대 문 의','#191324')
  label(-.143,2.59,base+3.32,3.86,.819,'#e6c438','임 대 문 의','#191324').rotation.y=-Math.PI/2
  for(const [i,{a,b,door,depth,fixtures,y}] of chickenUnits.entries()){
    const u=(a+b)/2,w=b-a,trim=[silver,ivory,dark][i]
    k.finishedFloor(tile,i===2?walnut:cream,u,depth/2,y,w,depth,.762,.038)
    box(ivory,u,depth+.068,y+1.41,w,.136,2.82)
    for(const x of [a+.055,b-.055])box(cream,x,depth/2,y+1.387,.11,depth,2.774)
    box(i===2?slate:ivory,u,depth/2,y+2.746,w,depth,.213)
    for(let j=0;j<3;j++)for(const x of [u-w*.23,u+w*.23])box(lamp,x,1.25+2.27*j,y+2.614,1.07,.169,.046)
    for(const [left,right] of [[a+.085,door-.7],[door+.7,b-.085]]){
      glazing((left+right)/2,y+1.309,right-left,2.53,Math.ceil((right-left)/1.35),trim)
      box(trim,(left+right)/2,-.191,y+.089,right-left,.132,.178)
    }
    for(const s of [-1,1]){
      const x=door+s*.707
      box(glass,x,.336,y+1.288,.02,.672,2.54)
      for(const h of [.068,2.52])box(trim,x,.336,y+h,.065,.672,.105)
      box(trim,x,.66,y+1.284,.068,.06,2.57)
      box(silver,x-s*.04,.55,y+1.152,.037,.042,.569)
    }
    box(i===0?wine:i===1?ivory:tile,u,depth/2,y+3.467,w,depth,1.501)
    box(silver,u,depth/2,y+4.267,w+.059,depth+.128,.095)
    for(const [l,r,n,f] of fixtures){
      const x=(l+r)/2,d=(n+f)/2
      if(i===1 || n>5){
        box(i===2?slate:wood,x,d,y+.487,r-l,f-n,.974)
        box(cream,x,d,y+1.011,r-l+.025,f-n+.025,.079)
        if(i===1)for(let j=n+.21;j<f;j+=.46)flowers(x,j,y+1.06)
        else for(let j=l+.27;j<r-.16;j+=.55)box(silver,j,d,y+1.19,.31,.41,.28)
      }else{
        box(wood,x,d,y+.764,1.01,.84,.067)
        box(dark,x,d,y+.36,.15,.155,.722)
        for(const s of [-1,1]){
          box(wood,x+s*.723,d,y+.222,.396,.477,.444)
          box(wood,x+s*.896,d,y+.643,.058,.46,.433)
          round(ivory,x+s*.29,d,y+.807,.128,.023)
        }
      }
    }
    label(u,depth-.041,y+1.958,w*.684,.727,i===0?'#843023':i===1?'#546551':'#23252a',
      ['제기식당   국물닭발','미소플라워','KyoChon   1991'][i],'#ffecda',.283)
    if(i===0){
      surface(u,-.127,y+3.451,w,1.46,c=>{
        gradient(c,w,1.46,'#6f181b','#9e2f24')
        for(let j=0;j<900;j++){
          c.fillStyle='#e5c9b52e';c.fillRect(random()*w,random()*1.46,.082*random(),.053*random())
        }
        lettering(c,'SINCE',1.88,.48,.109,.622,'#fff')
        lettering(c,'2013',1.88,.682,.172,.622,'#fff')
        lettering(c,'국 물 닭 발',3.741,.681,.424,2.411,'#f2cd72')
        lettering(c,'한우대창 곱도리탕',5.813,.685,.325,1.57,'#f5bd67')
      })
      label(12.018,-.15,y+2.959,.802,.346,'#e6b44d','제기식당','#811b16')
      box(dark,u,-.43,y+2.65,w,.929,.143)
      label(5.889,-.236,y+1.36,2.21,.962,'#eee0d5','소주 2,000원','#a4151f',.36)
      label(10.446,-.231,y+1.035,2.689,.792,'#eee5d7','생맥주','#9e201f')
    }else if(i===1){
      box(lavender,u,-.49,y+2.632,w,1.017,.17)
      label(u,-.115,y+3.625,w-.062,.995,'#e5e0d8','❀ 미소플라워','#273e68')
      label(u,-.115,y+2.979,w-.062,.29,'#8e2435','꽃다발   화환   꽃바구니','white')
      for(let j=0;j<4;j++)flowers(14.94+j*.42,-.46,y)
    }else{
      box(tile,22.89,4.784,y+5.907,12.54,9.548,3.49)
      for(let j=0;j<14;j++)box(grey,16.7+j*.953,-.02,y+6.048,.014,.053,3.17)
      for(let j=0;j<6;j++)box(grey,22.89,-.022,y+4.457+j*.574,12.54,.054,.021)
      box(cream,22.89,5.34,y+9.059,11.26,8.41,2.943)
      box(tile,22.89,5.34,y+10.612,11.58,8.66,.244)
      for(const x of [18.68,21.23,23.78,26.33]){
        box(navy,x,1.068,y+8.969,1.755,.16,1.918)
        for(const t of [-.87,0,.87])box(cream,x+t,.947,y+8.97,.077,.128,2.03)
        box(silver,x,.997,y+9.963,1.972,.32,.165)
      }
      glazing(22.876,y+5.32,11.67,1.87,8,grey,true)
      label(21.25,-.231,y+6.953,5.23,.674,'#b6ada2','카페 DANIEL','#6a6362',.473)
      label(19.714,-.235,y+5.341,3.32,.671,'#708e96','복음선교','#abc5ac',.39)
      box(tile,28.275,4.775,y+1.96,1.77,9.55,4.285)
      glazing(28.27,y+1.339,1.329,2.56,2,grey,true)
      label(27.61,-.239,y+1.81,.371,.228,'#364677','122','white')
      for(const x of [16.88,27.04])box(walnut,x,-.213,y+1.337,.462,.354,2.674)
      box(dark,u,-.18,y+3.516,7.754,.143,.276)
      label(u+.85,-.268,y+3.546,4.86,.569,'#292724','KyoChon 1991','#ebd7b9',.432)
      surface(25.24,-.234,y+1.21,2.53,.768,c=>lettering(c,'1 9 9 1',1.27,.399,.565,2.39,'#fff'),.86)
      for(let j=0;j<4;j++)surface(18.64+j*.751,-.24,y+1.578,.736,.962,c=>{
        gradient(c,.736,.962,'#f4ead8','#e1c28d')
        for(let n=0;n<18;n++){
          c.fillStyle=['#8d401b','#c8802c','#a15a1c'][n%3]
          c.beginPath();c.arc(.14+random()*.463,.19+random()*.332,.098,0,2*Math.PI);c.fill()
        }
        lettering(c,['교촌','레드','허니','반반'][j],.368,.796,.137,.66,'#352419')
      })
    }
  }
  const paving=[grey,silver,tile,ivory]
  for(let i=0;i<76;i++)for(let j=0;j<12;j++){
    const u=(i+.5)*29.16/76,d=-(j+.5)*4.77/12
    box(j===6?gold:j===3 && i%4===0?slate:paving[Math.floor(4*random())],u,d,chickenGrade(u,d)-.328,.381,.395,.656,.0377*Math.min(1,-d/2.1))
  }
  for(let j=0;j<37;j++){
    const u=(j+.5)*29.16/37
    box(silver,u,-4.76,chickenGrade(u,-4.76)-.242,.785,.195,.499,.0377)
  }
  for(let j=0;j<26;j++){
    const d=(j+.5)*.38-4.77
    box(tile,-.616,d,23.215-.01*d,1.236,.376,.622)
    box(silver,-1.26,d,23.201-.01*d,.159,.377,.679)
  }
  for(const [u,d] of [[2.62,-4.24],[26.4,-4.31]]){
    const y=chickenGrade(u,d)
    round(grey,u,d,y+5.1,.148,10.2)
    for(let j=0;j<9;j++)round(j%2?dark:gold,u,d,y+.34+j*.117,.161,.117)
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
