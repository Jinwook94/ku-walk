import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import type {Geography} from './geo'
import {wall86,length86,truck86,truckU,truckD,mast86,yard86} from './chamsari-86-layout'
import {slab} from './chamsari-slab'

function shutter(k:RowKit,a:number,b:number,y:number){
  const {box,ivory,surface}=k,w=b-a,m=(a+b)/2
  box(ivory,m,.114,y+1.03,w,.222,2.706)
  surface(m,-.014,y+1.004,w-.355,2.221,c=>{
    const l=w-.355
    k.gradient(c,l,2.23,'#504c4a','#b4b1ac')
    for(let j=0;j<35;j++){
      const z=j*.064
      c.fillStyle=({0:'#91453b',5:'#d6a82f',10:'#73a3d1',17:'#b35e3e',24:'#d5ac48',30:'#7394b9',34:'#ad412e'} as Record<number,string>)[j]||'#c5c2bc'
      c.fillRect(.039,z,l-.078,.061)
      c.fillStyle='#f5efd860';c.fillRect(.039,z,l-.078,.014)
      if(j===2)for(let i=.151;i<l-.22;i+=.316){c.fillStyle='#504e51';c.fillRect(i,z+.019,.138,.029)}
    }
    const g=c.createLinearGradient(0,0,0,2.22)
    g.addColorStop(0,'#180f1399');g.addColorStop(.28,'#1b131200');g.addColorStop(1,'#271e1b40')
    c.fillStyle=g;c.fillRect(0,0,l,2.22)
  },1,1,135)
}
function signs(k:RowKit,y:number){
  const {box,surface,gradient,lettering,ivory}=k
  box(ivory,1.429,-.262,y+2.591,3.606,.629,1.011)
  surface(1.429,-.589,y+2.591,3.591,.998,c=>{
    gradient(c,3.591,1,'#eee1e1','#cec7bf')
    lettering(c,'86 닭도리탕',1.364,.44,.416,2.541,'#c17771')
    c.fillStyle='#f7e9e1b5';c.fillRect(0,0,3.59,1)
    for(let j=0;j<350;j++){
      c.fillStyle=j%3?'#fffbef68':'#bd716d33';c.fillRect(k.random()*3.52,k.random(),.045,.009)
    }
    lettering(c,'청정라거',3.136,.153,.141,.744,'#738b86')
    lettering(c,'TERRA',3.13,.835,.109,.592,'#b77589')
  })
  for(const side of [-1,1]){
    const face=surface(1.429+side*1.815,-.262,y+2.591,.621,1.005,c=>{
      gradient(c,.621,1,'#ffebbe','#e7d7b6')
      lettering(c,'作品',.31,.499,.373,.595,'#a13233')
    })
    face.rotation.y=side*Math.PI/2
  }
  box(k.red,3.174,-.197,y+2.492,.122,.729,2.149)
  const blade=surface(3.247,-.197,y+2.492,.717,2.132,c=>{
    gradient(c,.72,2.14,'#ffe57e','#e5af56')
    c.fillStyle='#a02932';c.fillRect(0,0,.717,.351);c.fillRect(0,1.824,.717,.307)
    lettering(c,'작품',.358,.188,.247,.61,'#f5dc6b')
    Array.from('닭도리탕').forEach((t,i)=>lettering(c,t,.358,.531+.367*i,.332,.46,'#a8252a'))
    lettering(c,'요리전문',.358,1.974,.161,.664,'#ffebc2')
  })
  blade.rotation.y=Math.PI/2
}
function wall(k:RowKit){
  const {box,surface,lettering,round,dark,grey,silver}=k
  shutter(k,0,2.612,25.059);signs(k,25.059)
  shutter(k,5.874,9.161,24.938)
  box(k.wood,4.247,.1,25.872,3.27,.209,2.594)
  surface(4.247,-.018,26.112,3.266,2.068,c=>{
    c.fillStyle='#c5aaa1';c.fillRect(0,0,3.27,2.07)
    for(let i=0;i<21;i++)for(let j=-1;j<15;j++){
      c.fillStyle=['#724a44','#86574b','#6e4840'][Math.floor(k.random()*3)]
      c.fillRect((j+.5*(i%2))*.242,i*.102,.231,.094)
    }
  })
  for(let i=0;i<8;i++)box(silver,3.718+i*.146,-.045,27.006,.041,.048,.804)
  surface(4.239,-.081,25.757,3.212,1.534,c=>{
    k.gradient(c,3.214,1.535,'#1c4338','#253139')
    lettering(c,'작품86',1.045,.579,.47,1.894,'#c9766b')
    lettering(c,'TERRA',1.01,1.068,.251,1.588,'#e0ded1')
    c.fillStyle='#e5c8cb';c.fillRect(2.104,0,1.108,1.534)
    lettering(c,'청정라거',2.658,.294,.19,1.03,'#418890')
    lettering(c,'시대개막',2.658,.552,.19,1.03,'#4d8d99')
  })
  box(k.wood,10.736,.094,25.737,3.15,.197,2.283)
  for(let j=0;j<14;j++)box(dark,10.736,-.017,24.962+j*.148,3.15,.027,.011)
  for(const u of [9.249,10.786,12.241])box(dark,u,.03,27.825,.071,.082,2.086)
  box(k.paint('#31302b',.58),10.736,.037,27.859,3.042,.051,1.962)
  box(dark,10.736,.039,28.845,3.074,.077,.072)
  for(const u of mast86){
    round(grey,u,-.331,29.519,.169,9.793)
    for(let j=0;j<8;j++)round(silver,u,-.331,25.416+j*.873,.179,.069)
  }
  box(k.ivory,10.293,-.53,27.117,.472,.183,.516)
  const sign=surface(9.854,-.861,28.064,.747,1.346,c=>{
    k.gradient(c,.75,1.35,'#ffd049','#d79a30')
    lettering(c,'노인보호구역',.374,.128,.107,.71,'#201c21')
    c.fillStyle='#244a90';c.beginPath();c.moveTo(.374,.211);c.lineTo(.69,.887);c.lineTo(.053,.887);c.fill()
    c.fillStyle='#fff';c.beginPath();c.arc(.374,.516,.043,0,6.284);c.fill()
    c.strokeStyle='#fff';c.lineWidth=.032;c.beginPath();c.moveTo(.272,.811);c.lineTo(.387,.677);c.lineTo(.35,.59);c.lineTo(.284,.681);c.stroke()
    c.fillStyle='#262224';c.fillRect(0,1.083,.747,.263)
    lettering(c,'여기부터',.374,1.208,.134,.665,'#ffd671')
  })
  sign.rotation.y=Math.PI/2
  box(dark,9.801,-.861,28.064,.078,.772,1.379)
  const reverse=surface(9.741,-.861,28.064,.747,1.346,c=>{
    k.gradient(c,.75,1.35,'#ebe9de','#c0bfb8')
    c.fillStyle='#20529a';c.beginPath();c.moveTo(.373,.18);c.lineTo(.727,.958);c.lineTo(.017,.958);c.fill()
    for(let j=0;j<6;j++)c.fillRect(.122+.089*j,1.012,.039,.106)
    c.fillStyle='#fff';c.beginPath();c.arc(.372,.475,.049,0,6.284);c.fill()
    c.strokeStyle='#fff';c.lineWidth=.042;c.beginPath()
    c.moveTo(.288,.854);c.lineTo(.387,.694);c.lineTo(.337,.57);c.lineTo(.244,.702)
    c.moveTo(.387,.694);c.lineTo(.512,.836);c.stroke()
  })
  reverse.rotation.y=-Math.PI/2
}

function rear(k:RowKit,w:number){
  const {box,wall,grey,dark,silver,surface}=k
  box(wall,w/2,.083,30.293,w,.164,10.99)
  for(const [j,t] of [29.08,32.96,36.6].entries()){
    box(wall,w/2,-.393,t-.481,w+.03,.878,1.034)
    box(grey,w/2,-.826,t+.059,w+.04,.074,.076)
    surface(w/2,-.848,t-.481,w,1.026,c=>{
      k.gradient(c,w,1.026,'#979692','#c5c3be')
      for(let j=0;j<w*43;j++){
        c.fillStyle=j%3?'#49463512':'#f6ece11d'
        c.fillRect(k.random()*w,0,.011+k.random()*.038,.027+.81*k.random()**4)
      }
      c.fillStyle='#625b5566';c.fillRect(0,1.004,w,.022)
    },1,1,92)
    for(let u=1.387;u<w-.63;u+=2.826){
      box(silver,u,-.067,t+1.387,1.478,.132,1.173)
      surface(u,-.144,t+1.387,1.398,1.097,c=>{
        k.gradient(c,1.398,1.099,'#232223','#665f56')
        c.fillStyle='#aea89d';c.fillRect(.69,0,.024,1.097)
        if(j===1&&u<2){
          k.lettering(c,'LANG.',.699,.389,.211,1.217,'#f5f4e8')
          k.lettering(c,'STUDY CAFE',.699,.702,.154,1.233,'#f5f4e8')
        }
      })
      if(j===0)box(dark,u,-.24,t+1.973,1.572,.431,.035)
    }
  }
  for(const u of [.282,w-.281]){
    box(wall,u,-.452,31.496,.332,.91,12.53)
    k.round(grey,u,-.98,31.593,.062,12.56)
  }
  for(let i=0;i<3;i++)box(i===0?k.slate:grey,w/2,-.914,28.162+i*.182,w,.078,.081)
}
function load(k:RowKit,y:number){
  const {box,grey,silver,wood}=k
  const net=k.paint('#216450'),strap=k.paint('#537e67'),hose=k.paint('#cab595')
  for(let i=0;i<8;i++)box(i%2?grey:wood,truckU-1.069,truckD-.661+.185*i,y+.922,2.521,.171,.196)
  for(let j=0;j<6;j++)box(silver,truckU-.323,truckD-.582+.082*j,y+1.073,.944,.056,.076,.112)
  for(let j=0;j<2;j++)for(let i=0;i<18;i++){
    const a=i*Math.PI/9
    k.f.box(hose,truckU-.367+.299*Math.cos(a),y+1.092+j*.059,-truckD-.212+.299*Math.sin(a),.113,.053,.061,-a-Math.PI/2)
  }
  for(let i=0;i<31;i++){
    const u=truckU-2.299+.041*i,h=y+1.071+.178*Math.sin(Math.PI*i/30)
    box(net,u,truckD,h,.023,1.367,.021)
    if(i%3===0)box(strap,u,truckD-.041,h+.011,.032,1.433,.025)
  }
  for(let j=0;j<26;j++)for(const s of [-1,1])
    box(net,truckU-1.684+s*.314,truckD-.671+j*.052,y+1.163,.672,.019,.019,-s*.265)
}
export function add86(world:Group,geo:Geography){
  const k=createRowKit(world,wall86)
  const back=createRowKit(world,{x:-508.8,z:665.101,ax:0,az:-1,width:1})
  const wing=createRowKit(world,{x:-508.8,z:657.311,ax:1,az:0,width:1})
  wall(k)
  load(k,geo.meshHeight(truck86.x,truck86.z)+.199)
  rear(back,7.79);rear(wing,3.814)
  wing.box(wing.wall,1.907,1.435,30.427,3.814,2.87,11.213)
  wing.box(wing.grey,1.907,1.43,36.084,3.891,2.925,.163)
  for(const [u,d,h] of [[.988,1.659,1.831],[2.817,1.439,1.239]]){
    wing.box(wing.wall,u,d,36.082+h/2,1.681,1.282,h)
    wing.box(wing.slate,u,d-.653,36.082+h/2,.844,.038,.464)
  }
  const reach=(wall86.x+508.8)/-wall86.az
  slab(k,k.tile,[[0,0],[3.032,0],[3.032,reach+1.318],[0,reach]],27.654,27.846)
  k.box(k.ivory,.068,reach/2,26.327,.136,reach,2.738)
  k.box(k.ivory,3.032,1.812,26.327,.144,3.624,2.738)
  k.box(k.slate,length86-.036,.186,25.969,.097,.444,2.18)
  const kits=[k,back,wing]
  for(const m of kits){m.g.name=yard86[4];m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
