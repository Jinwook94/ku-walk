import {Color} from 'three'
import type {ScienceZone,ScienceContext} from './ku-sci-types'
import {Wall} from './gwanak-facades'
import {scienceIndex,scienceSlot} from './ku-sci-signs'
import {blocks,lots,replaced,type Point} from './ku-natural-02-layout'
import {street} from './ku-natural-02-street'

const stoneStep=new Color('#a8a19b')
const white=new Color('#eeeae1'),steel=new Color('#9a9c99'),dark=new Color('#292929')
const glass=new Color('#41515a'),red=new Color('#ac4240'),wood=new Color('#977058')
const ivory='#fff9ed',ink='#302d2d',ruby='#a43233'
function title(w:Wall,text:string,x:number,y:number,width:number,h:number,d:number,color=ivory){
  w.signFace(scienceSlot(w.scienceSignBase,scienceIndex(text,color)).style,width,h,x,y,d)
}
function condenser(w:Wall,x:number,y:number){
  w.fixture(x-.46,x+.46,y,y+.63,0,.41,white)
  w.surface(x-.38,x+.17,y+.05,y+.58,steel,.42,6)
  for(let i=0;i<7;i++)w.surface(x-.36,x+.15,y+.09+i*.07,y+.115+i*.07,dark,.425,6)
}
function pane(w:Wall,l:number,r:number,y:number,h:number,frame:Color){
  w.fixture(l,r,y,y+h,0,.075,frame)
  w.surface(l+.055,r-.055,y+.06,y+h-.055,glass,.083,22,.26)
  w.surface((l+r)/2-.024,(l+r)/2+.024,y,y+h,frame,.094,6)
  w.fixture(l-.03,r+.03,y-.056,y,0,.13,steel)
}
function front(w:Wall,shop:string,trim:Color){
  const m=w.width,c=m/2,coffee=shop==='매머드커피',noodle=shop==='이공 辛 냉면'
  const stripe=shop==='오바케돈부리'||shop==='kt',print=shop==='kt'
  const jamb=coffee||stripe||shop==='glass'?dark:steel
  const n=Math.max(3,Math.round(m/1.3)),b=(m-.34)/n
  w.fixture(0,m,-.46,.16,0,.32,steel)
  if(shop==='shutter'){
    w.fixture(.18,m-.18,.16,2.65,0,.07,steel)
    for(let j=0;j<18;j++)w.surface(.18,m-.18,.2+j*.133,.219+j*.133,dark,.09,6)
    return
  }
  // Service counters and laminated menus face the street.
  const bowl=shop==='오바케돈부리'
  if(bowl){
    w.fixture(.1,m-.1,-.38,.17,.26,1.06,new Color('#718046'))
    for(const x of [.25,m-1.23]){
      w.fixture(x,x+.98,.15,1.55,.6,.73,dark)
      for(let j=0;j<6;j++){
        const a=x+.05+(j%2)*.46,y=.37+Math.floor(j/2)*.37
        w.surface(a,a+.412,y,y+.34,white,.742,6)
        w.surface(a+.04,a+.366,y+.072,y+.30,j%2?wood:red,.751,6)
      }
    }
    for(let j=0;j<6;j++)w.fixture(.52+j*.85,.59+j*.85,2.09,2.26,.53,.65,new Color('#ffd491'))
  }
  for(let j=0;j<n;j++){
    const a=.17+b*j,door=j===1,low=door?.17:coffee||noodle?.91:.35
    if(shop.endsWith('문화사')&&!door){
      pane(w,a,a+b-.03,.22,2.32,steel)
      // Stacked reams and the angled top of the copier behind the display.
      w.fixture(a+.11,a+b-.14,.23,1.08,.08,.16,white)
      for(let r=0;r<4;r++)w.surface(a+.16,a+b-.19,.37+r*.15,.4+r*.15,steel,.17,6)
      w.fixture(a+.17,a+b-.2,1.08,1.22,.1,.21,dark)
      w.surface(a+.2,a+b-.26,1.38,1.96,white,.12,6)
      continue
    }
    if((coffee||bowl)&&j>=2&&j<n-1){
      w.surface(a,a+b,.21,2.54,dark,.026,6)
      w.fixture(a,a+b,.21,.96,.03,.27,coffee?white:wood)
      w.fixture(a,a+b,.96,1.04,.03,.36,steel)
      for(let k=0;k<3;k++){
        const x=a+.1+k*b*.28
        w.fixture(x,x+.17,1.04,1.28,.09,.22,white)
        w.fixture(x-.01,x+.18,1.28,1.31,.08,.23,dark)
      }
      w.surface(a+.08,a+b-.08,1.7,2.14,wood,.04,6)
      for(let k=0;k<4;k++)w.surface(a+.14,a+b-.14,1.76+k*.095,1.78+k*.095,white,.062,6)
      continue
    }
    pane(w,a,a+b-.025,low,2.54-low,jamb)
    if(door)w.fixture(a+.1,a+.137,.82,1.54,.09,.18,white)
    else{
      w.surface(a+.12,a+b-.12,2.24,2.29,white,.104,6)
      w.fixture(a+.04,a+b-.07,.8,.89,.08,.22,wood)
      if(j%2===0&&shop!=='lease'&&(!print||j===0)){
        w.surface(a+.13,a+.55,1,1.61,white,.105,6)
        for(let k=0;k<4;k++)w.surface(a+.17,a+.51,1.1+k*.11,1.14+k*.11,k?steel:red,.11,6)
      }
    }
  }
  if(shop==='glass')return
  if(noodle){
    w.surface(.11,m-.11,.16,.9,new Color('#bbb1a1'),.117,23,4)
    w.surface(.17+b,.17+2*b,.2,.8,new Color('#9eb865'),.135,6)
  }
  if(shop==='lease'){
    w.ramp(0,m,.1,.61,3.26,2.84,steel)
    for(let x=.08;x<m;x+=.21)w.ramp(x,x+.048,.1,.61,3.31,2.89,white)
  }
  const top=coffee?4.34:3.6
  w.fixture(.02,m-.02,2.53,top,0,.22,trim)
  if(noodle){
    title(w,'이공',m*.18,3.13,m*.32,.68,.24)
    title(w,'辛',c,3.13,.68,.65,.256,ruby)
    for(let i=0;i<20;i++){
      const half=.51-.048*Math.abs(i-9.5)
      w.surface(c-half,c+half,2.65+i*.048,2.698+i*.048,white,.244,6)
    }
    w.surface(.02,m-.02,2.54,2.65,white,.241,6)
    title(w,'냉면',m*.81,3.13,m*.34,.76,.24,'#5c9f88')
    condenser(w,m-.55,3.62)
  }else if(print){
    w.surface(.03,m-.03,2.78,3.53,new Color('#dbd9ca'),.232,6)
    w.fixture(m-.42,m-.05,.23,2.73,.09,.2,red)
    for(let k=0;k<4;k++)w.surface(m-.36,m-.12,1.05+.36*k,1.31+.36*k,white,.216,6)
    title(w,'가나안문화사',c,3.13,m*.73,.42,.245,ink)
    for(const [j,label] of ['DESIGN','PRINT','COPY'].entries()){
      title(w,label,(j+.5)*m/3,2.02,m*.23,.19,.121,ink)
      w.surface(j*m/3+.21,(j+1)*m/3-.21,1.89,2.14,white,.114,6)
    }
  }else if(shop==='lease'){
    title(w,'임대문의',c,1.42,1.22,.31,.124,ruby)
    title(w,'붕어빵',m*.85,1.81,1.1,.3,.124)
  }else if(shop!=='front'){
    if(coffee){
      const a=m*.095
      w.surface(a-.27,a+.27,3.21,3.68,white,.24,6)
      w.surface(a-.07,a+.07,3.2,3.44,trim,.25,6)
      w.surface(a-.12,a+.12,3.63,3.73,red,.25,6)
    }
    title(w,shop,coffee?m*.57:c,coffee?3.44:3.14,Math.min(m*(coffee?.72:.91),shop.length*.85),coffee?.76:.57,.24,
      coffee||stripe&&shop!=='kt'?ivory:shop==='kt'||shop==='NOCHUN TACO'?ruby:ink)
  }
  if(coffee||stripe||noodle||shop==='front'){
    const count=stripe?Math.ceil(m/.155):1
    for(let j=0;j<count;j++){
      const col=stripe?(j%2?white:red):noodle?red:trim
      w.ramp(m*j/count,m*(j+1)/count,.18,.93,2.72,2.44,col)
      w.surface(m*j/count,m*(j+1)/count,2.27,2.44,col,.93,6)
    }
    if(coffee)title(w,'MAMMOTH EXPRESS',c,2.355,2.25,.145,.946)
  }
  if(stripe){
    const blade=w.segment([.3,.2],[.3,1.02])
    blade.fixture(0,.82,3.72,5.17,-.07,.07,white)
    if(shop==='kt')title(blade,'kt',.41,4.47,.75,.48,.084,ruby)
    else blade.surface(0,.82,3.72,5.17,wood,.084,6)
  }
}
function buildings({geo,buildingTile,tile}:ScienceContext){
  for(const {ring,floors,shop,finish,trim} of lots){
    const [a,b]=ring,x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
    const batch=(buildingTile??tile)(x,z),y=geo.meshHeight(x,z)+.09
    const h=shop==='매머드커피'?4.38:3.78+(floors-1)*3.04
    const wall=new Color(finish),brick=['#935f51','#a96751','#a87554'].includes(finish)
    const roof=([u,v]:Point):[number,number,number]=>[u,y+h,v]
    for(let j=2;j<ring.length;j++)batch.tri(roof(a),roof(ring[j]),roof(ring[j-1]),steel,[0,1,0],6)
    ring.forEach(([u,v],i)=>{
      const [p,q]=ring[(i+1)%ring.length],m=Math.hypot(p-u,q-v)
      const w=new Wall(batch,[p,y,q],[u,y,v],[(q-v)/m,0,(u-p)/m],h)
      w.surface(0,m,-1.5,h,wall,0,brick?23:6)
      w.fixture(0,m,h-.13,h+.12,0,.12,brick?steel:white)
      w.surface(0,m,-.6,.26,steel,.009,6)
      const blind=shop==='kt'&&i===3,curtain=shop==='glass'&&i===0
      const retail=shop&&(shop==='다정문화사'?i===3:i===0||i===1&&['매머드커피','이공 辛 냉면'].includes(shop)||shop==='lease'&&i===3)
      if(retail)front(w,shop,new Color(trim))
      if(!shop&&i===0){
        w.fixture(.25,1.57,-.26,2.57,0,.16,dark)
        w.surface(.34,1.47,.19,2.48,glass,.18,22,.27)
        w.fixture(.49,.535,.92,1.64,.18,.24,white)
        w.fixture(.09,1.77,2.56,2.71,0,.73,steel)
        w.fixture(.07,1.79,-.29,.12,0,.47,stoneStep)
        w.fixture(1.61,1.98,1.22,1.51,0,.08,new Color('#345077'))
      }
      if(blind){
        for(const t of [.18,.91])w.fixture(m*t,m*t+.072,.18,h,0,.12,wood)
        for(const h of [3.45,3.63,6.53])w.fixture(0,m,h,h+.051,.01,.105,wood)
        for(const t of [.25,.49,.7]){
          w.fixture(m*t,m*t+.95,1.08,2.25,0,.05,dark)
          w.surface(m*t+.08,m*t+.87,1.16,2.17,t===.49?red:white,.06,6)
        }
      }
      const count=blind?1:Math.max(1,Math.floor(m/(curtain?1.55:2.62)))
      for(let level=retail||blind?1:0;level<floors;level++){
        const floor=level*3.04+.7
        const width=blind?1.18:m/count*(curtain?.97:brick?.57:.69)
        for(let k=0;k<count;k++){
          const center=(k+.5)*m/count
          if(!shop&&i===0&&level===0&&k===0)continue
          pane(w,center-width/2,center+width/2,floor+(curtain?.12:.72),curtain?2.69:blind?.87:1.47,curtain?dark:white)
        }
        if(shop==='lease')w.fixture(0,m,floor-.39,floor+.06,0,.42,white)
      }
      if(i===0&&floors>1){
        w.fixture(.05,.126,.2,h,0,.14,steel)
        if(!curtain)condenser(w,m-.62,3.72)
        w.fixture(.32,m*.48,h,h+1.35,-2.4,-.32,wall)
        w.fixture(.26,m*.48+.06,h+1.35,h+1.47,-2.46,-.26,steel)
      }
      if(shop==='glass'&&i===1){
        w.surface(0,m,0,h,new Color('#bb5e40'),.16,6)
        for(let j=1;j<24;j++)w.surface(0,m,j*.4,j*.4+.018,wood,.172,6)
        w.fixture(.2,.31,0,h,.17,.22,steel)
        w.fixture(m-.31,m-.2,0,h,.17,.22,steel)
      }
      if(shop==='매머드커피'&&i===2){
        w.ramp(0,m,.1,2.06,3.94,2.93,red)
        for(let j=.08;j<m;j+=.185)w.ramp(j,j+.046,.1,2.06,4,2.99,wood)
      }
    })
  }
}
export const zone:ScienceZone={
  replaces:b=>!b[4]&&replaced(b[5][0]),blocks,
  draw(ctx){buildings(ctx);street(ctx)}
}
