import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch,Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import { fantastic as stair, fantasticDrop, sobaBoards, sobaDepth as depth, sobaFloor, sobaHeight as height,
  sobaNormal, sobaParkingLevel, sobaPoint, sobaRoom as room, sobaTables, sobaWidth as width } from './ku-soba-layout'

type Sign=(id:Parameters<typeof anamSign>[0])=>number
const c=(s:string)=>new Color(s)
const stone=c('#bcb7ac'),trim=c('#ded6c7'),joint=c('#756f67'),dark=c('#28252a'),blue=c('#344450')
const metal=c('#7e7a75'),silver=c('#bbb9af'),tile=c('#d6cdc4'),paper=c('#eee4cf'),glass=c('#66757a')
const wood=c('#58372b'),oak=c('#9c7450'),chair=c('#704435'),wallpaper=c('#bcad9d'),rice=c('#e1dbc7')
const bronze=c('#906a55'),purple=c('#783e84'),plum=c('#4e3556'),light=c('#f6e3bb'),poster=c('#bf9f8c')

function arch(w:Wall,x:number,y:number,r:number,rise:number,base:number){
  w.fixture(x-r-.04,x+r+.04,base-.04,y+.01,0,.079,dark)
  w.glass(x-r+.046,x+r-.046,base+.044,y,blue,1,.085,.38)
  for(const u of [x-r,x-r*.34,x+r*.34,x+r])w.fixture(u-.026,u+.026,base,y,.08,.118,dark)
  const arc=(k:number,t:number):[number,number]=>[x+Math.cos(k*Math.PI/24)*(r+t),y+Math.sin(k*Math.PI/24)*(rise+t)]
  for(let k=0;k<24;k++){
    w.face([[x,y],arc(k,0),arc(k+1,0),[x,y]],.088,blue)
    w.face([arc(k,0),arc(k,.06),arc(k+1,.06),arc(k+1,0)],.105,dark)
    w.face([arc(k,.06),arc(k,.19),arc(k+1,.19),arc(k+1,.06)],.134,k%4===0?stone:trim,21)
    if(k%4===2)w.face([arc(k,.19),arc(k,.46),arc(k+.065,.46),arc(k+.065,.19)],.028,joint)
  }
  w.fixture(x-r-.07,x+r+.07,y-.045,y+.022,.09,.145,dark)
  w.fixture(x-r-.115,x+r+.115,base-.096,base,-.03,.168,trim,21)
}

function upper(w:Wall,sign:Sign) {
  w.surface(0,width,3.5,height,stone,0,21,2.9)
  for(let row=0;row<7;row++){
    const y=3.66+row*.445
    w.surface(0,width,y,y+.022,joint,.011,6)
    for(let x=3.12+row%2*.73;x<width;x+=1.46)w.surface(x,x+.015,y,y+.445,joint,.012,6)
  }
  for(const x of [5.19,9.24])arch(w,x,4.92,1.754,1.22,3.85)
  w.signFace(sign('sobaLease'),1.59,.606,8.45,4.29,.163)
  w.fixture(2.96,width,6.52,6.72,0,.235,trim,21)
  for(let i=0;i<4;i++){
    const x=4.12+i*2.025
    w.fixture(x-.766,x+.766,7.02,9.39,0,.08,dark)
    w.glass(x-.702,x+.702,7.08,9.31,blue,1,.094,.64)
    w.fixture(x-.02,x+.02,7.03,9.35,.09,.145,dark)
    w.fixture(x-.76,x+.76,7.71,7.77,.09,.14,dark)
    arch(w,x,11.68,.715,.74,10.16)
  }
  for(let i=0;i<5;i++){
    const u=3.11+i*2.025
    w.round(u,.033,6.76,12.78,.233,.215,trim,stone,21)
    for(const h of [6.76,9.78,12.68])w.round(u,.043,h,h+.115,.278,.275,trim)
  }
  arch(w,1.42,9.15,.948,1.06,3.56)
  for(const h of [5.73,7.94,9.12])w.fixture(.48,2.36,h,h+.092,.085,.162,dark)
  for(const [r,t] of [[.71,trim],[.595,dark],[.518,blue]] as const)w.disc(1.42,11.84,.85-r,r,t)
  for(const h of [12.94,13.19,13.73])w.fixture(0,width,h,h+.145,0,.24,trim,21)
  for(let x=.06;x<width;x+=.225)w.fixture(x,x+.118,13.46,13.73,.022,.191,trim)
  w.fixture(2.12,2.82,3.53,4.055,0,.4,stone)
  w.disc(2.43,3.79,.414,.201,metal)
  for(let h=3.62;h<4;h+=.047)w.surface(2.21,2.64,h,h+.011,silver,.42,6)
  const blade=w.segment([.21,1.47],[.21,.07])
  blade.fixture(0,1.4,7.45,11.46,-.091,.093,purple)
  for(const back of [true,false])blade.signFace(sign('fantasticBlade'),3.92,1.33,.7,9.45,back?-.102:.102,true,back)
  for(const face of [blade,w.segment([.21,.07],[.21,1.47])]){
    face.disc(.72,4.34,.12,.51,bronze)
    face.disc(.72,4.34,.134,.468,paper)
    face.signFace(sign('sobaRental'),.802,.425,.72,4.34,.14)
  }
}

function lobby(w:Wall,g:GeometryBatch,sign:Sign){
  const {left:l,right:r,start,end,run,count,rise,divider:m}=stair
  const low=-fantasticDrop(end)
  w.deck(l,r,0,-start,.09,joint,21)
  w.deck(l,r,2.635,-end,0,wallpaper,6,[0,-1,0])
  w.fixture(l-.06,l,low,2.66,-end,0,wallpaper)
  w.fixture(r,r+.06,low,2.66,-end,0,wood)
  w.fixture(l,r,low,2.66,-end-.12,-end,dark)
  w.fixture(m,r,low,2.66,-end,-start-.04,wood)
  w.fixture(m-.035,m+.03,low,.99,-end,-start,metal)
  for(let i=0;i<count;i++){
    const d=start+i*run,y=-(i+1)*rise
    w.deck(l,m,y,-d-run,-d,joint,21)
    w.deck(l,m,y+.003,-d-run,-d-run+.036,silver,6)
    w.surface(l,m,y,y+rise,dark,-d,6)
    for(const u of [l+.06,m-.06])if(i%4===0) w.round(u,-d,y,y+rise+.91,.018,.018,silver)
  }
  const last=start+run*count
  for(const u of [l+.06,m-.06])w.stairRail(u,-start,-last,.91,low+.91,silver)
  w.deck(l,m,low,-end,-last,joint,21)
  w.signFace(sign('fantastic'),1.114,.44,(l+m)/2,low+1.49,-end+.015)
  w.signFace(sign('fantastic'),1.14,.38,(m+r)/2,1.32,-start+.015)
  for(const u of [l,r,room.doorLeft]){
    const door=w.segment([u,.914],[u,.012])
    door.translucentPane(g,.027,.878,.035,2.24,glass,.01,.19)
    for(const x of [0,.868])door.fixture(x,x+.034,0,2.292,-.02,.038,metal)
    for(const y of [0,2.252])door.fixture(0,.9,y,y+.04,-.02,.038,silver)
    door.fixture(.126,.154,.79,1.404,-.08,.083,silver)
  }
  w.translucentPane(g,l,r,2.29,2.625,glass,.012,.3)
  w.fixture(l,r,2.27,2.326,0,.06,metal)
  w.fixture(-.17,3.26,2.53,3.59,0,1.07,purple)
  w.signFace(sign('fantastic'),3.38,1,1.545,3.06,1.082)
  w.signFace(sign('soba17'),.275,.204,.183,2.006,.164)
}

function dining(w:Wall,g:GeometryBatch,sign:Sign){
  const {left,right,doorLeft,doorRight,depth:d}=room
  w.deck(left,right,0,-d,.08,wood,20)
  w.deck(left,right,2.66,-d,.01,stone,6,[0,-1,0])
  w.surface(left,right,0,2.68,wallpaper,-d,21,2.9)
  for(const u of [left,right])w.fixture(u-.043,u+.043,0,2.68,-d,0,oak)
  for(const [a,b] of [[left,doorLeft],[doorRight,right]]){
    w.translucentPane(g,a,b,.01,2.45,glass,.045,.25)
    for(const u of [a,b])w.fixture(u-.042,u+.042,0,2.55,-.01,.115,wood)
  }
  w.fixture(doorRight,right,0,1.04,-.064,.082,tile,21)
  w.fixture(doorRight,right,.985,1.054,.082,.143,wood)
  w.fixture(doorRight,right,0,.116,.082,.133,wood)
  for(const u of [doorRight,7.92,9.56,right])w.fixture(u-.021,u+.021,0,1.01,.082,.121,wood)
  w.fixture(doorRight,7.09,1.04,2.56,0,.09,tile)
  w.signFace(sign('sobaMenu'),.74,.617,6.67,1.65,.103,true)
  w.fixture(left,right,2.425,2.61,.012,.125,wood)
  w.signFace(sign('sobaLogo'),1.055,.255,4.28,1.52,.072)
  w.fixture(3.11,width,2.62,3.63,0,.64,tile,21)
  for(const y of [2.54,3.62])w.fixture(3.08,width+.04,y,y+.084,0,.705,bronze)
  w.signFace(sign('sobaMain'),8.224,.98,7.288,3.119,.655)
  w.signFace(sign('sobaEvent'),4.75,.64,6.622,2.21,.689)
  w.segment([width,0],[width,.647]).signFace(sign('sobaLogo'),.615,.253,.325,3.13,.02)
  for(let i=0;i<6;i++){
    const u=3.4+1.51*i
    w.fixture(u-.02,u+.02,3.66,3.913,.55,1.14,silver)
    w.fixture(u-.171,u+.171,3.85,3.936,1.052,1.21,trim)
  }
  for(const [u,b] of sobaTables){
    w.fixture(u-.43,u+.43,.692,.766,-b-.378,-b+.378,oak,20)
    w.round(u,-b,0,.692,.119,.061,metal)
    for(const side of [-1,1]){
      const z=-b+side*.631
      w.fixture(u-.232,u+.232,.423,.472,z-.205,z+.205,chair)
      for(const dx of [-.18,.18])w.round(u+dx,z,0,.427,.025,.025,wood)
      w.fixture(u-.228,u+.228,.473,.893,z+side*.19-.025,z+side*.19+.025,wood)
      w.round(u,z-side*.447,.766,.858,.064,.142,rice)
      w.round(u+.298,z-side*.485,.765,.879,.039,.04,metal)
    }
    w.round(u,-b,2.18,2.66,.012,.012,dark)
    w.round(u,-b,2.048,2.189,.168,.042,dark)
    w.round(u,-b,2.01,2.051,.122,.125,light)
  }
  w.fixture(left,right,0,1.01,-6.36,-5.45,wood,20)
  w.fixture(left,right,1.01,1.09,-6.45,-5.399,oak)
  const specials=['sobaRice','sobaPork','sobaUdon','sobaTempura'] as const
  w.fixture(4.02,10.73,1.33,2.34,-d,-d+.16,wood)
  for(const [i,key] of specials.entries()){
    w.signFace(sign(key),.823,.639,4.49+i*.706,1.842,-d+.168,true)
  }
  w.fixture(7.21,10.47,1.43,2.26,-d+.16,-d+.26,metal)
  for(let i=0;i<11;i++){
    const x=7.34+i*.29
    w.round(x,-d+.36,1.49,1.81,.066,.079,i%2?rice:chair)
    w.round(x,-d+.36,1.81,1.876,.047,.041,dark)
  }
  w.fixture(7.23,10.48,1.43,1.495,-d+.16,-d+.53,oak)
  for(const x of [4.14,6.88,9.59]){
    for(let i=0;i<4;i++)w.round(x,-5.87,1.09+.048*i,1.14+.048*i,.135,.179,rice)
  }
  w.fixture(5.67,6.05,1.09,1.144,-5.84,-5.52,metal)
  w.fixture(5.62,6.1,1.141,1.458,-5.73,-5.65,dark)
  w.surface(5.635,6.085,1.156,1.436,glass,-5.644,6)
}

function sidewalk(w:Wall,sign:Sign){
  w.fixture(0,width,-.32,-.069,0,1.94,stone,8)
  w.fixture(0,width,-.071,0,.003,.74,wood,20)
  w.fixture(0,3.12,-.07,.003,.005,.744,joint,21)
  for(let u=0;u<width;u+=.205)w.deck(u,u+.01,-.066,.748,1.94,joint,6)
  for(let z=.75;z<1.94;z+=.198)w.deck(0,width,-.066,z,z+.01,joint,6)
  const menu=['sobaZaru','sobaRice','sobaCheese','sobaUdon','sobaPork','sobaTempura'] as const
  for(const [i,[x,d,r]] of sobaBoards.entries()){
    if(i===2){
      w.round(x,d,0,.52,.143,.205,paper)
      w.leaves(x,d,.46,1.12,.56)
    }else if(i===3){
      for(let k=0;k<3;k++)for(let j=0;j<3-k;j++){
        const a=x-.275+.198*j+.093*k
        w.fixture(a,a+.19,k*.152,k*.152+.146,.145,.561,oak)
        w.surface(a+.067,a+.09,k*.152,k*.152+.146,trim,.564,6)
      }
    }else{
      const short=i>=4&&i<=7,h=short?.84:1.82
      const key=i===0?'fantasticPrice':i===1?'sobaRice':menu[i-4]
      w.fixture(x-r,x+r,.009,h,d-.044,d+.018,dark)
      w.signFace(sign(key),h-.066,r*2-.048,x,h/2,d+.029,true)
      if(short){
        for(const u of [x-r+.02,x+r-.02])w.stairRail(u,d-.421,d,-.061,h-.031,dark)
      }else w.fixture(x-r,x+r,i<4?0:-.07,.045,d-.176,d+.16,dark)
    }
  }
}

export function sobaMesh(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography){
  const y=sobaFloor((x,z)=>geo.meshHeight(x,z))
  const point=(u:number,d:number):Vertex=>{const [x,z]=sobaPoint(u,d);return [x,y,z]}
  const w=new Wall(batch,point(0,0),point(width,0),[sobaNormal[0],0,sobaNormal[1]],height)
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length??0)
  for(const [a,b] of [[0,stair.left],[stair.right,room.left],[room.right,width]])w.fixture(a,b,-.31,2.72,-.17,.149,stone,21,2.9)
  upper(w,sign)
  lobby(w,glazing,sign)
  dining(w,glazing,sign)
  sidewalk(w,sign)
  w.deck(0,width,height,-depth,0,joint,21)
  const sides=[w.segment([0,0],[0,-depth]),w.segment([width,-depth],[width,0]),w.segment([0,-depth],[width,-depth])]
  for(const [i,side] of sides.entries()){
    const span=side.width
    side.surface(0,span,-.49,height,stone,0,21,2.9)
    for(let h=.12;h<height;h+=.794)side.surface(0,span,h,h+.012,joint,.006,6)
    for(let x=.8;x<span;x+=1.51)side.surface(x,x+.011,0,height,joint,.009,6)
    side.fixture(0,span,13.75,height,0,.125,trim)
    for(const x of [2.25,5.49,8.77]){
      if(i!==0||x>5)arch(side,x,4.91,1.043,1.04,3.73)
      for(const h of [7.18,10.28]){
        if(i===0&&x<4)continue
        side.glass(x-.71,x+.71,h,h+1.57,blue,1,.042,.61)
        side.fixture(x-.8,x+.8,h-.09,h,.02,.149,trim)
      }
    }
  }
  const alley=sides[1]
  alley.ramp(2.08,depth,.04,1.25,3.074,2.72,metal)
  alley.fixture(2.08,depth,2.63,2.734,1.192,1.257,metal)
  const gap=sides[0]
  gap.fixture(0,depth,-.84,sobaParkingLevel,0,4.31,joint,4)
  const at=(u:number,d:number,h?:number):Vertex=>{
    const [x,z]=sobaPoint(u,d)
    return [x,h??geo.meshHeight(x,z)+.045,z]
  }
  // Follow the grade across the driveway instead of bridging the low side with a kerb.
  for(let i=0;i<10;i++){
    const a=-4.31+i*.431,b=a+.431
    batch.quad(at(a,-2.28),at(b,-2.28),at(b,0,y+sobaParkingLevel),at(a,0,y+sobaParkingLevel),joint,[0,1,0],4)
  }
  for(let i=0;i<22;i++){
    const a=-4.31+i*(width+4.31)/22,b=-4.31+(i+1)*(width+4.31)/22
    const d=(u:number)=>u<0?-2.28:-1.87
    batch.quad(at(a,-3.17),at(b,-3.17),at(b,d(b)),at(a,d(a)),joint,[0,1,0],4)
  }
  w.fixture(0,.044,-.62,-.145,-1.1,1.94,metal)

  for(let d=0;d<6;d+=.12)gap.deck(d,d+.07,sobaParkingLevel+.005,0,.17,dark,6)
  gap.deck(.52,5.93,sobaParkingLevel+.006,2.007,2.068,trim,6)
  gap.deck(.47,.53,sobaParkingLevel+.006,.24,3.99,trim,6)
  gap.signFace(sign('sobaRental'),1.054,.462,.773,1.472,.032)
}
