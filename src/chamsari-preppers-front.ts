import {InstancedMesh,Matrix4,SphereGeometry} from 'three'
import {gap25} from './chamsari-preppers-gap'
import type {RowKit} from './ku-anam138'
import {base as y,width as w,depth as l,level,core,mid,split} from './chamsari-preppers-layout'

const paper='#fff8e9',ink='#231e20',greenInk='#205539',red='#b62c2b'
function brick(k:RowKit,a:number,b:number,low:number,top:number,pale=false){
  const width=b-a,h=top-low
  k.surface((a+b)/2,-.024,(top+low)/2,width,h,c=>{
    c.fillStyle=pale?'#aaa5a1':'#85685c';c.fillRect(0,0,width,h)
    const colors=pale?['#ceccc1','#d5d0c8','#d7d0c9']:['#914f39','#934e39','#995845','#794134','#b1775b','#694b42','#ac7967']
    for(let j=0;j<h/.091;j++)for(let i=-.113*(j%2);i<width;i+=.226){
      c.fillStyle=colors[Math.floor(k.random()*colors.length)]
      c.fillRect(i,j*.091,.218,.083)
      c.fillStyle='#f3dbb842';c.fillRect(i,j*.091,.218,.008)
    }
    for(let j=0;j<width*h*306;j++){
      c.fillStyle=j%2?'#fffce042':'#1c15163b'
      c.fillRect(k.random()*width,k.random()*h,.017,.011)
    }
  },1,1,122)
}
function upper(k:RowKit,sides:RowKit[]){
  const {box,glass,silver,slate,dark,wall,surface,lettering:t}=k
  for(const [i,m] of sides.entries()){
    const a=i===2?w:l
    brick(m,0,a,y-.283,level(3)+.217)
    for(const n of [1,2])for(const u of [2.374,6.937]){
      m.box(m.slate,u,-.041,level(n)+1.649,2.019,.071,1.487)
      m.box(m.green,u,-.093,level(n)+1.649,1.894,.048,1.375)
      m.box(m.silver,u,-.141,level(n)+1.649,.053,.058,1.396)
    }
  }
  for(const n of [1,2]){
    const b=level(n),low=b+.448,high=b+2.839
    brick(k,0,core,b,low,n===1);brick(k,0,core,high,b+3.425,n===1)
    for(const [a,r] of [[0,.483],[4.939,5.483],[9.761,core]])brick(k,a,r,low,high,n===1)
    for(const [a,r] of [[.483,4.939],[5.483,9.761]]){
      const x=(a+r)/2
      box(glass,x,.062,(low+high)/2,r-a,.039,high-low)
      for(const u of [a,x,r])box(slate,u,.018,(low+high)/2,.054,.123,high-low)
      for(const h of [low,high])box(dark,x,.026,h,r-a,.138,.071)
      box(silver,x,-.077,low,r-a+.059,.198,.071)
      if(n===2){
        box(glass,x,-.186,low+.314,r-a,.024,.628)
        for(let i=0;i<4;i++)box(silver,a+i*(r-a)/3,-.201,low+.287,.039,.049,.701)
        box(silver,x,-.218,low+.635,r-a,.063,.032)
      }
    }
  }
  brick(k,core,w,y+2.437,level(3)+.22)
  brick(k,0,core,level(3),level(3)+.22)
  for(const u of [core+.153,w-.16]){
    box(wall,u,.036,y+1.228,.314,.168,2.456)
    brick(k,u-.154,u+.154,y,y+2.445)
    box(k.gold,u,-.14,y+2.07,.106,.128,.214)
  }
  box(slate,mid,-.148,y+2.444,w-core,.447,.084)
  surface(w-.167,-.132,y+1.469,.277,.264,c=>{
    c.fillStyle='#16243a';c.fillRect(0,0,.277,.264);t(c,'25',.139,.159,.125,.244,paper)
  })
  surface(12.376,1.447,y+1.197,1.285,2.392,c=>{
    c.fillStyle='#948974';c.fillRect(0,0,1.285,2.392)
    c.fillStyle='#d3cbb6'
    for(let i=0;i<25;i++)for(let j=0;j<7;j++)c.fillRect(j*.232-i%2*.116,i*.099,.223,.091)
  })
  surface(12.376,1.428,y+1.451,.723,.839,c=>{
    c.fillStyle='#ebdfcf';c.fillRect(0,0,.723,.839)
    t(c,'예쁨살롱',.361,.376,.145,.681,ink);t(c,'hair salon',.361,.518,.078,.62,ink)
  })
  for(const [i,u] of [1.021,3.784,6.561,9.249].entries()){
    box(slate,u,-.238,level(3)+.214,.042,.504,.039)
    box(i%2?dark:slate,u,-.468,level(3)+.233,.168,.118,.075)
  }
  surface(2.84,-.155,level(3)-.129,4.661,.583,c=>{
    t(c,'예쁨살롱 3F',2.331,.308,.527,4.396,paper)
  },.999)
  const blade=(c:CanvasRenderingContext2D)=>{
    c.fillStyle='#fff0e9';c.fillRect(0,0,1.224,2.627)
    for(const [j,ch] of ['예','쁨','살','롱','3F'].entries())t(c,ch,.612,.307+j*.504,.449,.854,'#db6d8a')
  }
  box(k.ivory,.142,-.685,level(2)+1.976,.172,1.234,2.64)
  for(const s of [-1,1])surface(.142+s*.092,-.685,level(2)+1.976,1.224,2.627,blade).rotation.y=s*Math.PI/2
  box(k.ivory,core/2,-.177,level(2)+.064,core,.346,.627)
  surface(core/2,-.361,level(2)+.064,core,.622,c=>{
    k.gradient(c,core,.622,'#f4efeb','#d1cdca')
    for(const [i,s] of ['소바 · 카츠','핵밥','덮밥 · 라멘'].entries())t(c,s,1.719+3.347*i,.328,i===1?.39:.261,3.11,ink)
  })
  surface(11.584,-.096,level(1)+.45,2.858,.961,c=>{
    k.gradient(c,2.858,.961,'#f5ede7','#ded3cd')
    t(c,'가정식 덮밥 & 라멘 전문점  2F',1.429,.291,.154,2.691,red)
    t(c,'덮밥 | 라멘 | 소바 | 카츠',1.429,.646,.206,2.701,ink)
  })
}
function plate(k:RowKit,c:CanvasRenderingContext2D,x:number,z:number,r:number){
  c.fillStyle='#413229';c.beginPath();c.arc(x,z,r,0,7);c.fill()
  for(let i=0;i<106;i++){
    const a=k.random()*6.283,d=k.random()*.79*r
    c.fillStyle=['#bf5929','#febf66','#814126','#e6dfbd','#709139'][i%5]
    c.beginPath();c.arc(x+d*Math.cos(a),z+d*Math.sin(a),r*.125,0,7);c.fill()
  }
}
function banner(k:RowKit){
  const {surface,lettering:t}=k
  surface(9.236,-.171,level(1)+1.508,1.774,2.228,c=>{
    c.fillStyle='#f0e9df';c.fillRect(0,0,1.774,2.228)
    for(let j=0;j<9;j++)plate(k,c,.296+j%3*.591,.396+Math.floor(j/3)*.725,.221)
  })
  const panel=surface(core/2,-.479,y+3.783,core,1.397,c=>{
    k.gradient(c,core,1.397,'#fff8eb','#e6dcd5')
    c.fillStyle='#df6451';c.fillRect(0,1.223,core,.174)
    for(let j=0;j<38;j++){
      c.fillStyle=j%2?'#1712110a':'#ffffff25';c.beginPath();c.moveTo(j*.28,0);c.lineTo(j*.28-.22,1.373);c.lineTo(j*.28+.091,0);c.fill()
    }
    plate(k,c,.716,.664,.616);plate(k,c,9.664,.712,.557)
    t(c,'100%',1.579,.315,.177,.618,red);t(c,'국산김치',1.579,.557,.141,.688,ink)
    t(c,'돈까스 김치나베 전문점',3.527,.319,.259,3.174,ink)
    t(c,'나베야',2.585,.853,.476,1.522,ink)
    c.fillStyle=red;c.fillRect(3.499,.615,1.518,.449)
    t(c,'고대안암점',4.257,.856,.245,1.418,paper)
    t(c,'10월중 오픈예정',7.159,.631,.536,4.018,red)
    t(c,'NABEYA',5.101,1.265,.173,1.226,paper)
  },1,84,199)
  const pos=panel.geometry.attributes.position
  for(let j=0;j<pos.count;j++){
    const f=Math.sin((pos.getX(j)/core+.5)*Math.PI)
    pos.setY(j,pos.getY(j)-.11*f)
    pos.setZ(j,f*(.042+.016*Math.cos(pos.getX(j)*16)))
  }
}
function preppers(k:RowKit){
  const {box,green,glass,dark,silver,lettering:t,surface}=k
  const jade=k.paint('#0f716c')
  box(green,split/2,.043,y+2.743,split,.259,.777)
  gap25(k)
  for(const u of [.152,split-.104])box(green,u,.034,y+1.211,u<1?.307:.219,.28,2.422)
  surface(2.578,-.167,y+2.745,4.869,.635,c=>{
    k.gradient(c,4.869,.635,'#dadcd6','#faf6eb')
    t(c,'Preppers',1.579,.322,.47,2.713,greenInk)
    t(c,'DIET FOOD',3.597,.282,.183,1.377,ink)
    t(c,'프레퍼스 고대안암점',4.273,.518,.087,1.13,ink)
  })
  surface(-.584,-.129,y+1.209,1.196,2.202,c=>{
    k.gradient(c,1.196,2.202,'#224337','#3c8272')
    t(c,'Daily Diet Food',.598,.127,.119,1.083,paper)
    for(let i=0;i<15;i++)plate(k,c,.21+i%3*.381,.463+Math.floor(i/3)*.371,.131)
  })
  surface(-.632,-.258,y+2.719,.765,.774,c=>{
    c.fillStyle=paper;c.beginPath();c.arc(.382,.387,.362,0,7);c.fill()
    t(c,'P',.382,.398,.525,.537,greenInk)
  },.999)
  box(glass,3.296,.062,y+1.184,3.345,.033,2.368)
  for(const u of [1.648,4.938])box(green,u,.028,y+1.17,.069,.152,2.34)
  for(const h of [.103,2.313])box(green,3.295,.037,y+h,3.348,.164,.092)
  for(let j=0;j<4;j++)box(k.red,3.293,.015,y+.277+j*.086,3.297,.023,.051)
  k.f.box(glass,.229,y+1.152,.643,1.282,2.227,.032,1.693)
  for(const h of [.067,2.221])k.f.box(dark,.229,y+h,.643,1.279,.104,.051,1.693)
  box(silver,.152,-1.263,y+1.153,.047,.049,2.143)
  box(dark,.211,-1.156,y+1.129,.056,.051,.491)
  box(jade,3.314,-.502,y+2.22,3.391,1.044,.093)
  surface(3.314,-1.036,y+2.112,3.391,.201,c=>{
    k.gradient(c,3.391,.201,'#187471','#205452');t(c,'DIET FOOD',1.696,.107,.136,1.522,paper)
  })
  for(let i=0;i<3;i++)surface(2.176+i*1.119,-.011,y+1.718,.572,.733,c=>{
    c.fillStyle=['#dee1c6','#f3d1b7','#bfd7cb'][i];c.fillRect(0,0,.572,.733)
    plate(k,c,.286,.427,.207);t(c,'PREPPERS',.286,.104,.078,.508,greenInk)
  })
  box(dark,4.678,-.571,y+.094,.615,.623,.188)
}
function arcade(k:RowKit){
  const {box,glass,dark,surface,lettering:t,lamp}=k
  const orange=k.paint('#de8256'),scarlet=k.paint('#c32625')
  box(scarlet,7.671,.034,y+2.716,5.072,.337,.806)
  for(const u of [5.461,9.874]){
    box(scarlet,u,.033,y+1.214,.648,.341,2.428)
    box(orange,u+(u<6?.304:-.304),-.142,y+1.164,.143,.201,2.328)
  }
  box(orange,7.675,-.051,y+2.246,3.814,.23,.185)
  for(const u of [6.303,9.066]){
    box(glass,u,.065,y+1.108,.93,.027,2.181)
    box(glass,u,.106,y+1.108,.907,.027,2.181)
    for(const x of [u-.463,u+.463])box(orange,x,.027,y+1.093,.038,.095,2.184)
    box(orange,u,.021,y+.041,.94,.123,.082)
    surface(u,.01,y+1.121,.849,1.97,c=>{
      t(c,u<7?'WELCOME':'500',.424,.912,.14,.802,paper)
      t(c,'✦',.209,1.452,.198,.269,paper)
      t(c,'✦',.608,.458,.127,.222,paper)
    },.999)
  }
  surface(7.669,-.163,y+2.681,4.953,.681,c=>{
    k.gradient(c,4.953,.681,'#d63429','#982028')
    t(c,'K대 인형뽑기 학과',2.499,.359,.444,3.421,paper)
    for(const x of [.433,4.54]){
      for(const s of [-1,1]){
        c.fillStyle=ink;c.beginPath();c.arc(x+.173*s,.192,.083,0,7);c.fill()
      }
      c.fillStyle='#eba968';c.strokeStyle=ink;c.lineWidth=.025;c.beginPath();c.ellipse(x,.355,.252,.206,0,0,7);c.fill();c.stroke()
      for(const s of [-1,1]){
        c.fillStyle=ink;c.beginPath();c.arc(x+.086*s,.336,.025,0,7);c.fill()
        c.fillRect(x+.151*s,.365,.057*s,.024)
        c.fillRect(x+.139*s,.419,.053*s,.021)
      }
      t(c,'ᴥ',x,.452,.146,.121,ink)
    }
  })
  const globe=new SphereGeometry(.049,10,8),lights=new InstancedMesh(globe,lamp,60)
  const transform=new Matrix4()
  let index=0
  for(let i=0;i<=27;i++)lights.setMatrixAt(index++,transform.makeTranslation(5.226+i*.181,y+2.987,.211))
  for(const u of [5.226,10.113])for(let j=0;j<16;j++)lights.setMatrixAt(index++,transform.makeTranslation(u,y+.152+j*.177,.208))
  k.g.add(lights);k.resources.push(lights,globe)
  box(k.paint('#304d9c'),5.492,-.399,y+.408,.363,.387,.816)
  surface(5.492,-.598,y+.748,.325,.154,c=>{
    c.fillStyle=paper;c.fillRect(0,0,.325,.154);t(c,'카드',.163,.081,.098,.266,red)
  })
  box(dark,10.21,-.534,y+.372,.485,.136,.744)
  box(k.ivory,10.21,-.534,y+.034,.485,.547,.068)
  surface(10.21,-.618,y+.401,.457,.637,c=>{
    k.gradient(c,.457,.637,'#524b45','#282522')
    t(c,'예쁨살롱',.229,.172,.087,.428,paper)
    t(c,'3F',.229,.371,.149,.38,paper)
    t(c,'↑',.229,.546,.093,.301,paper)
  })
}
export function front25(k:RowKit,sides:RowKit[]){
  k.box(k.tile,mid,.714,y+.009,w-core,1.425,.018)
  k.box(k.grey,split/2,-.344,y-.147,split,.71,.197)
  k.box(k.ivory,(split+core)/2,-.344,y-.134,core-split,.71,.186)
  k.box(k.slate,mid,-.305,y-.127,w-core,.642,.205)
  upper(k,sides);banner(k);preppers(k);arcade(k)
}
