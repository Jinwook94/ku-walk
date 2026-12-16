import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { elim,elimFurniture } from './ku-political-gate-shops-layout'

const tint=(hex:string)=>new Color(hex)
const brick=tint('#795049'),cap=tint('#a58a7a'),stone=tint('#bdb3a6')
const steel=tint('#797975'),black=tint('#2b2625'),silver=tint('#d2ccc5')
const mustard=tint('#d79c31'),gold=tint('#eab742'),yellow=tint('#ffda68')
const glass=tint('#4b646e'),warm=tint('#ffe8bb'),timber=tint('#886348')
const red=tint('#b34f2f'),maroon=tint('#803148'),navy=tint('#242332')
type Sign=(name:Parameters<typeof anamSign>[0])=>number

function upper(w:Wall,sign:Sign) {
  w.surface(0,8.4,3.32,13.38,brick,0,21,9.39)
  for(const h of [7.84,10.94]) for(const x of [2.15,6.29]){
    w.fixture(x-.886,x+.886,h-.09,h+1.47,-.06,.068,cap)
    w.glass(x-.805,x+.805,h,h+1.39,glass,1,.075,.68)
    w.fixture(x-.025,x+.025,h,h+1.39,.074,.105,silver)
    w.fixture(x-.92,x+.92,h-.12,h-.02,0,.211,stone)
  }
  w.fixture(0,8.4,9.56,10.16,0,.23,navy)
  w.signFace(sign('elimStudy'),4.92,.32,4.2,9.82,.24)
  w.signFace(sign('elimStudyName'),3.48,.69,4.20,10.42,.25)
  w.fixture(-.06,8.46,13.25,13.42,0,.14,cap)
  for(let i=0;i<26;i++) w.round(.14+i*.325,.08,13.42,13.94,.016,.016,black)
  w.fixture(.11,8.29,13.91,13.95,.06,.1,black)
  // First-floor extension and the overhanging church window above it.
  w.fixture(0,8.4,3.71,6.31,-.05,.81,black)
  for(let i=0;i<4;i++) {
    const x=.055+i*2.083
    w.glass(x,x+2.048,3.75,6.29,glass,1,.82,.59)
    w.fixture(x-.035,x,3.75,6.3,.81,.87,steel)
  }
  w.signFace(sign('elimWorship'),2.62,1.19,1.44,5.54,.88)
  w.signFace(sign('elimBible'),1.36,1.33,3.57,5.52,.88)
  w.fixture(-.037,8.44,6.29,7.63,0,1.02,maroon)
  w.signFace(sign('elimChurch'),8.39,1.29,4.2,6.965,1.033)
  w.fixture(0,8.4,6.23,6.29,.11,1.05,silver)
  for(const x of [1.4,3.35,5.3,7.25]){
    w.fixture(x-.024,x+.024,7.58,7.91,.85,1.44,steel)
    w.fixture(x-.13,x+.13,7.84,7.95,1.32,1.51,silver)
  }
}

function cafe(w:Wall,g:GeometryBatch,sign:Sign) {
  const {left,right,doorLeft:l,doorRight:r,depth,floor:y,soffit}=elim.plan
  w.deck(0,8.4,y,-depth,.14,timber,20)
  w.deck(0,8.4,soffit,-depth,.03,black,6,[0,-1,0])
  w.surface(left,right,y,soffit,timber,-depth,20)
  for(const u of [left,right]) w.fixture(u-.04,u+.04,y,soffit,-depth,0,stone)
  for(const [a,b] of [[0,.73],[2.61,l],[r,r+.14],[7.17,8.4]]){
    w.fixture(a,b,-.31,soffit,-.13,.07,mustard)
    w.fixture(a+.025,b-.025,.24,1.17,.071,.102,gold)
    w.fixture(a,b,1.21,1.27,.067,.125,yellow)
  }
  w.translucentPane(g,.73,2.61,.25,2.51,glass,.07,.27)
  w.signFace(sign('elimCoffeeFilm'),1.28,1.34,1.67,1.44,.084)
  w.fixture(.72,2.62,.08,.26,0,.13,gold)
  const leaf=w.segment([l,.01],[l-.06,.98])
  leaf.translucentPane(g,.038,.938,y+.04,2.42,glass,.03,.13)
  for(const u of [0,.935]) leaf.fixture(u,u+.041,y,2.49,-.018,.051,silver)
  for(const h of [y,2.43]) leaf.fixture(0,.97,h,h+.05,-.018,.051,steel)
  leaf.fixture(.79,.835,.96,1.44,.046,.125,silver)
  w.fixture(r,7.19,.1,1.17,-.56,.084,mustard)
  for(let x=r+.08;x<7;x+=.88) w.fixture(x,x+.79,.24,1.06,.088,.116,gold)
  w.fixture(r,7.23,1.17,1.24,-.79,.181,stone)
  w.fixture(4.48,8.06,.11,1.03,-2.6,-1.95,steel)
  for(const x of [4.88,5.52,6.16,6.8,7.44]){
    w.fixture(x-.23,x+.23,1.04,1.47,-2.52,-2.01,black)
    w.fixture(x-.16,x+.16,1.46,1.69,-2.45,-2.12,silver)
    w.surface(x-.16,x+.16,1.24,1.37,glass,-1.996,6)
    w.round(x,-.38,1.24,1.39,.044,.061,silver)
  }
  for(const x of [1.3,2.55,3.79,5.02,6.25,7.48]){
    w.fixture(x-.57,x+.57,1.41,2.23,-depth,-depth+.095,black)
    w.signFace(sign('elimMenu'),1.09,.75,x,1.82,-depth+.105)
  }
  for(const z of [-.9,-2.8,-4.3]) w.fixture(.65,7.8,2.6,2.664,z-.025,z+.025,warm)
  for(const d of [.87,2.57,4.25]){
    w.round(1.42,-d,y,y+.72,.072,.05,black)
    w.round(1.42,-d,y+.72,y+.76,.47,.47,timber)
    for(const u of [.77,2.08]){
      w.round(u,-d,y,y+.43,.06,.04,steel)
      w.round(u,-d,y+.43,y+.48,.19,.19,mustard)
    }
  }
  w.fixture(0,8.4,2.51,3.78,0,.91,silver)
  w.fixture(-.06,8.46,3.69,3.84,0,1.045,gold)
  w.signFace(sign('elimMega'),8.29,1.12,4.22,3.10,.927)
  w.ramp(.27,8.32,.13,1.41,2.56,2.38,gold)
  w.fixture(.27,8.32,2.19,2.39,1.35,1.42,mustard)
  for(let i=0;i<34;i++){
    const x=.34+i*.235
    w.fixture(x,x+.049,2.466,2.51,.81,.93,warm)
  }
}

function terrace(w:Wall,sign:Sign) {
  const green=tint('#394e3e')
  w.fixture(-.02,8.44,-.33,.057,.12,2.36,green,21,1)
  for(const [i,[x,d,r]] of elimFurniture.entries()){
    if(i<3) {
      const h=i===0?.74:.46
      w.round(x,d,.057,h,.058,.035,steel)
      w.round(x,d,h,h+.04,r,r,steel)
      if(i) {
        for(const dx of [-.19,.19]) w.round(x+dx,d+.18,.06,.92,.013,.013,steel)
        for(const back of [.72,.83]) w.fixture(x-.2,x+.2,back,back+.065,d+.16,d+.2,steel)
      }
    } else if(i<5) {
      const menu=w.segment([x+r,d+.19],[x-r,d-.19])
      menu.fixture(0,menu.width,.06,1.96,-.038,.044,black)
      menu.signFace(sign('elimMenu'),menu.width-.036,1.84,menu.width/2,1.01,.049)
      menu.fixture(-.04,menu.width+.04,.056,.127,-.22,.22,black)
    } else {
      w.round(x,d,.06,.118,r,r,red)
      w.round(x,d,.118,.76,r-.02,.031,red)
      w.round(x,d,.49,.59,.102,.079,silver)
    }
  }
}

export function elimMesh(batch:GeometryBatch,glaze:GeometryBatch,geo:Geography) {
  const y=elim.base((x,z)=>geo.meshHeight(x,z))
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length??0)
  const w=new Wall(batch,[-510.8,y,305.3],[-510.8,y,296.9],[1,0,0],13.38)
  upper(w,sign)
  cafe(w,glaze,sign)
  terrace(w,sign)
  w.deck(0,8.4,13.38,-8.3,0,stone,21)
  for(const side of [w.segment([0,0],[0,-8.3]),w.segment([0,-8.3],[8.4,-8.3]),w.segment([8.4,-8.3],[8.4,0])]){
    side.fixture(0,side.width,-.44,13.38,-.04,0,brick,21,9.39)
    for(const h of [4.34,7.77,10.97]) for(const x of [2.85,5.74]){
      side.glass(x,x+1.31,h,h+1.26,glass,1,.025,.61)
      side.fixture(x-.04,x+1.36,h-.085,h,0,.125,stone)
    }
  }
  w.fixture(-.04,0,3.77,6.31,0,.84,glass)
  w.fixture(8.4,8.44,3.77,6.31,0,.84,glass)
  const flank=w.segment([0,0],[0,-8.3])
  flank.fixture(.08,2.48,3.09,5.03,0,.114,stone)
  flank.signFace(sign('elimSide'),2.32,1.86,1.28,4.06,.12)
  flank.fixture(.06,2.51,2.13,2.99,0,.092,navy)
  flank.signFace(sign('elimStudyName'),2.29,.69,1.28,2.57,.102)
  flank.signFace(sign('elimStudyName'),1.43,1.03,.82,9.76,.072)
  const shutter=w.segment([0,0],[-7,-.9])
  shutter.fixture(0,shutter.width,-.35,2.12,-.1,.065,stone)
  for(let i=0;i<24;i++) shutter.surface(0,shutter.width,.083*i,.083*i+.012,steel,.074,6)
  shutter.fixture(0,shutter.width,2.09,2.35,-.13,.123,silver)
  shutter.signFace(sign('elimBanner'),4.26,1.34,4.43,1.13,.09)
  for(const u of [.01,1.55]) shutter.fixture(u,u+.162,-.28,2.21,-.17,.14,brick,21,9.39)
  shutter.signFace(sign('elimAddress'),.24,.19,.095,1.62,.16)
}
