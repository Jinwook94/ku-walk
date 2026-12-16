import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { solbatSixParking } from './naks-shop-layout'

const brick = new Color('#8a5146')
const soffit = new Color('#69574a')
const sandstone = new Color('#b4aa9a')
const darkGranite = new Color('#74737b')
const lightGranite = new Color('#c3c3c5')
const warmGray = new Color('#a19e93')
const concrete = new Color('#95918b')
const silver = new Color('#b7bdb6')
const black = new Color('#333739')
const windowBlue = new Color('#568087')
const brass = new Color('#ac955a')
const drivewayPaint = new Color('#b2afa5')
const windowRows = [3.07,5.48,7.85,10.25]

function windowPair(wall:Wall,left:number,right:number,bottom:number,height:number,
                    frame=black,depth=.077,tint=windowBlue) {
  const top=bottom+height, center=(left+right)*.5
  wall.panel(left-.057,right+.057,bottom-.045,top+.047,frame,depth-.012)
  wall.glass(left,right,bottom,top,tint,1,depth,.80)
  wall.panel(center-.023,center+.023,bottom,top,frame,depth+.014)
}

function condenser(wall:Wall,left:number,right:number,y:number,near:number,far:number) {
  wall.fixture(left,right,y,y+.40,near,far,new Color('#bcbdb3'))
  const x=(left+right)*.5
  wall.disc(x,y+.203,far+.004,.153,silver)
  wall.disc(x,y+.203,far+.007,.124,concrete)
  for(let i=-3;i<=3;i++){
    const span=Math.sqrt(.116**2-(i*.030)**2)
    wall.panel(x-span,x+span,y+.196+i*.030,y+.202+i*.030,silver,far+.009)
  }
}

export function moonstayFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.84 && w>6 && w<8
  if(!front){
    wall.surface(0,w,0,h,brick,0,23)
    if(w>6)for(const y of [1.33,4.03,7.15]){
      windowPair(wall,w*.18,w*.34,y,1.08)
      windowPair(wall,w*.57,w*.81,y,.98)
    }
    return
  }

  const entry=w*.723
  wall.surface(0,w*.541,0,3.49,brick,0,23)
  wall.surface(w*.896,w,0,h,brick,0,23)
  wall.surface(w*.541,w*.902,0,3.51,sandstone,0,21,.55)
  wall.surface(0,w,3.50,h,brick,0,23)
  wall.fixture(.035,w*.554,2.90,3.28,-.012,.427,soffit,21)
  wall.fixture(.033,w*.553,3.27,3.47,-.018,.491,brick,23)
  windowPair(wall,w*.105,w*.439,1.15,1.32,black,.074)
  windowPair(wall,w*.106,w*.445,4.44,1.33,black,.148)
  windowPair(wall,w*.085,w*.444,7.84,1.36,black,.096)
  wall.fixture(w*.085,w*.453,4.40,4.48,.101,.287,black)
  wall.glass(w*.105,w*.449,4.51,5.14,windowBlue,1,.278,.84)
  for(const u of [.102,.449])wall.fixture(w*u-.014,w*u+.014,4.46,5.16,.105,.282,black)
  wall.panel(w*.485,w*.539,8.39,8.81,black,.044)
  wall.fixture(.0,w, h-.23,h-.019,-.084,.181,soffit)
  wall.fixture(entry-1.05,entry+1.06,.045,.17,-.11,.60,sandstone,21)
  wall.fixture(entry-.94,entry+.96,.16,.31,-.11,.36,sandstone,21)
  wall.shopfront(entry-.83,entry+.83,.310,2.37,entry,.85,silver,windowBlue,.125)
  // Semicircular transom, with the same radial divisions as the stone surround.
  for(const [radius,depth,tint] of [[.529,.118,silver],[.486,.125,windowBlue]] as const){
    for(let i=0;i<12;i++){
      const a=i*Math.PI/12,b=(i+1)*Math.PI/12
      wall.face([[entry,2.43],[entry+radius*Math.cos(a),2.43+radius*Math.sin(a)],
        [entry+radius*Math.cos(b),2.43+radius*Math.sin(b)],[entry,2.43]],depth,tint)
    }
  }
  for(const angle of [Math.PI*.26,Math.PI*.73]){
    wall.face([[entry,2.43],[entry+.012,2.43],
      [entry+.48*Math.cos(angle)+.012,2.43+.48*Math.sin(angle)],
      [entry+.48*Math.cos(angle),2.43+.48*Math.sin(angle)]],.131,silver)
  }
  wall.naksSign('naksSolbatFourAddress',offset,w*.927,1.96,.149)
  const radius=w*.166
  const arc=(i:number)=>[entry-radius*Math.cos(i*Math.PI/10),.048+.487*Math.sin(i*Math.PI/10)] as const
  for(let i=0;i<10;i++){
    const pane=wall.segment(arc(i+1),arc(i))
    pane.panel(0,pane.width,3.16,3.62,silver,.012,21)
    for(const [low,high] of [[3.64,5.68],[5.73,7.98],[8.035,9.97]]){
      pane.glass(0,pane.width,low,high,windowBlue,1,.014,.83)
      pane.panel(0,pane.width,high,high+.048,silver,.028)
    }
    pane.panel(-.004,.022,3.59,9.98,silver,.026)
    pane.panel(0,pane.width,10.00,10.18,soffit,.033)
  }
}

export function juwonFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.85 && w>11.8
  wall.surface(0,w,0,2.57,warmGray,0,21,.68)
  wall.surface(0,w,2.57,h,lightGranite,0,21,.69)
  wall.fixture(0,w,h-.31,h-.07,-.14,.31,concrete,21,.75)
  if(!front){
    if(w>4)for(let y=3.1;y<h-1.4;y+=2.42) windowPair(wall,w*.32,w*.64,y,1.22)
    return
  }
  const bays=[.137,.382,.620,.854]
  for(const [i,center] of bays.entries()){
    const x=w*center,l=x-.88,r=x+.88
    windowPair(wall,l,r,.94,1.29,black,.062)
    for(let u=l+.09;u<r;u+=.085)wall.fixture(u,u+.017,.91,2.27,.075,.151,silver)
    for(const y of windowRows) {
      windowPair(wall,l,r,y,1.30,black,.080)
      wall.fixture(l-.13,r+.13,y+1.30,y+1.42,.02,.245,concrete,21)
      wall.fixture(l-.17,r+.15,y-.17,y+.015,-.04,.42,concrete,21)
      for(const railY of [.22,.39,.58]){
        wall.fixture(l-.117,r+.119,y+railY,y+railY+.025,.376,.405,silver)
      }
      for(const railU of [l-.109,x,r+.098]){
        wall.fixture(railU-.017,railU+.017,y+.008,y+.62,.365,.404,silver)
      }
      if(i!==0 || y<7.0)condenser(wall,x-.62,x-.021,y+.035,.095,.337)
    }
  }
  wall.naksSign('naksJuwonName',offset,w*.49,2.77,.089)
}

export function solbatSixFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.83 && w>12
  const band=5.63
  wall.surface(0,w,band,h,front?lightGranite:darkGranite,0,21,.68)
  wall.surface(0,w,2.56,band,darkGranite,0,23,4)
  if(!front){
    wall.surface(0,w,0,2.56,darkGranite,0,23,4)
    if(w>4)for(let level=0;level<7;level++){
      const y=4.07+level*2.39
      windowPair(wall,w*.57,w*.79,y,.86)
    }
    return
  }

  const [east,west]=solbatSixParking
  for(const [l,r] of [[0,east.left],[east.right,west.left],[west.right,1]]){
    wall.fixture(w*l,w*r,0,2.57,-.16,.07,darkGranite,23,4)
  }
  wall.fixture(0,w,2.54,3.43,-.11,.201,darkGranite,23,4)
  for(let x=.052;x<w;x+=.107)wall.panel(x,x+.021,2.59,3.29,concrete,.206)
  wall.fixture(0,w,3.34,3.55,-.022,.30,darkGranite,23,4)
  wall.fixture(0,w,band-.04,band+.079,-.016,.13,darkGranite,23,4)
  for(const [i,center] of [.153,.455,.681,.897].entries()){
    const x=w*center, half=i===1?.22:.78
    const y=i===3?3.63:4.09
    windowPair(wall,x-half,x+half,y,i===1?.44:1.00)
  }
  for(let level=0;level<6;level++){
    const y=6.19+level*2.205
    for(const [i,center] of [.148,.363,.521,.691,.879].entries()){
      const x=w*center,half=i===2?.22:i===4?.27:.72
      windowPair(wall,x-half,x+half,y+(i===4?.28:0),i===2?.52:.86)
      if(i===4 && level>0)wall.panel(x-half,x+half,y+.41,y+.55,concrete,.107)
    }
  }
  wall.surface(w*.811,w,band,h,darkGranite,.037,23,4)
  for(let level=0;level<6;level++){
    const y=6.47+level*2.205,x=w*.879
    windowPair(wall,x-.28,x+.28,y,.87,black,.108)
    wall.panel(x-.274,x+.275,y+.22,y+.29,concrete,.138)
  }
  wall.fixture(0,w,h-.18,h,-.064,.09,darkGranite,23,4)
  for(const bay of solbatSixParking){
    const l=w*bay.left,r=w*bay.right
    wall.deck(l,r,bay.floor,-bay.depth,.012,concrete,20)
    wall.deck(l,r,bay.height,-bay.depth,0,soffit,20,[0,-1,0])
    wall.surface(l,r,bay.floor,bay.height,darkGranite,-bay.depth,23,4)
    for(const [x,direction] of [[l,1],[r,-1]] as const) {
      wall.side(x,bay.floor,bay.height,-bay.depth,0,direction,darkGranite,23,4)
      wall.deck(x-.012,x+.014,bay.floor+.012,-bay.depth+.32,-.22,drivewayPaint,6)
    }
    for(let x=l+.16;x<r-.11;x+=.15)wall.deck(x,x+.093,bay.floor+.018,-.113,-.041,black,6)
    windowPair(wall,l+.14,r-.14,1.13,.91,black,-bay.depth+.06)
  }
  wall.shopfront(w*.817,w*.983,.23,2.50,w*.893,1.0,brass,windowBlue,.10)
  wall.naksSign('naksSolbatSixAddress',offset,w*.825,1.84,.150)
}

export function solbatHairFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,concrete,0,21,.53)
  if(w<3) return
  const street=normal[0]>.79
  for(const y of [3.51,6.37,9.12]){
    windowPair(wall,w*.12,w*.86,y,1.36,new Color('#526665'),.072)
    wall.panel(w*.47,w*.52,y,y+1.36,new Color('#526665'),.104)
  }
  if(street){
    wall.shopfront(w*.124,w*.847,.23,2.45,w*.574,1.01,black,windowBlue,.07)
    wall.naksSign('naksSolbatSalon',offset,w*.49,2.66,.108)
  }
}
