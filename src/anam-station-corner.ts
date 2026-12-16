import { Color } from 'three'
import { anamSign } from './anam-signs'
import { yeopsariOpticalAddress, yeopsariTeaAddress } from './anam-shop-layout'
import { drawAnamShopShell } from './anam-shop-shell'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

export const stationOpticalUpperRise = 2.64

export function isStationCornerFrontage(name:string) {
  return name===yeopsariOpticalAddress || name===yeopsariTeaAddress
}

const granite = new Color('#b3a59a')
const limestone = new Color('#c5bcb2')
const graniteJoint = new Color('#80766e')
const darkGlass = new Color('#477078')
const jadeGlass = new Color('#528781')
const foggedGlass = new Color('#898e83')
const trim = new Color('#b4b8b0')
const sash = new Color('#434741')
const black = new Color('#282a29')
const white = new Color('#dddcd2')
const teaGray = new Color('#98a4aa')
const blue = new Color('#326c9e')
const floor = new Color('#b6ada0')
const birch = new Color('#b49773')
const pink = new Color('#b57d78')
const mango = new Color('#e8a33e')

function stripWindow(wall:Wall,l:number,r:number,bottom:number,top:number,bays:number,tint:Color,depth=.046) {
  if(r-l<.33 || top-bottom<.26) return
  wall.panel(l,r,bottom-.037,top+.037,trim,depth)
  wall.surface(l+.025,r-.025,bottom,top,tint,depth+.011,17)
  for(let i=0;i<=bays;i++) {
    const u=l+(r-l)*i/bays
    wall.panel(u-.024,u+.024,bottom-.021,top+.021,sash,depth+.023)
  }
}

function stoneGrid(wall:Wall,low:number,high:number,tint:Color,column:number,row:number) {
  wall.surface(0,wall.width,low,high,tint,0,6)
  for(let u=column;u<wall.width;u+=column) wall.surface(u-.011,u+.006,low,high,graniteJoint,.003,6,.9)
  for(let y=low+row;y<high;y+=row) wall.surface(0,wall.width,y,y+.014,graniteJoint,.004,6,.9)
}

// The fifth floor is a short pavilion over the east end of the four-storey podium.
export function stationOpticalUpper(batch:GeometryBatch,base:number,top:number) {
  const outline = [[-509.20,392.02],[-505.19,391.62],[-504.15,391.73],[-503.45,392.20],
    [-502.88,393.07],[-502.72,394.12],[-502.89,395.15],[-503.41,396.54],
    [-502.85,403.92],[-506.92,404.13],[-509.15,400.91]] as const
  const cap=top+.04
  const vertex=(p:readonly [number,number],y:number):Vertex=>[p[0],y,p[1]]
  const center=vertex([-505.57,397.66],cap)
  for(const [i,a] of outline.entries()) {
    const b=outline[(i+1)%outline.length]
    const width=Math.hypot(b[0]-a[0],b[1]-a[1])
    const wall=new Wall(batch,vertex(a,base),vertex(b,base),[(b[1]-a[1])/width,0,(a[0]-b[0])/width],top-base)
    stoneGrid(wall,0,wall.height,granite,1.1,.59)
    if(wall.normal[0]>.14 || wall.normal[2]<-.60 || wall.normal[2]>.75) {
      stripWindow(wall,.047,width-.047,.69,wall.height-.34,Math.max(1,Math.round(width/1.40)),jadeGlass)
    }
    wall.panel(0,width,wall.height-.11,wall.height+.055,granite,.075)
    batch.quad(center,vertex(b,cap),vertex(a,cap),center,limestone,[0,1,0],20)
  }
}

function opticalFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const north=normal[2]<-.60
  const east=normal[0]>.60
  const south=normal[2]>.67
  wall.surface(0,w,below,0,graniteJoint,0,20)
  stoneGrid(wall,3.04,h,granite,1.30,.72)
  for(const y of [3.41,6.41,9.28,12.29]) wall.panel(0,w,y-.057,y+.032,limestone,.045)
  if(east && w>4.0) {
    stripWindow(wall,w*.73,w*.92,3.44,h-.24,1,jadeGlass,.126)
    for(const y of [4.21,7.80,10.94]) stripWindow(wall,w*.18,w*.51,y,y+.71,2,darkGlass)
  } else if(north || south || normal[0]>.2) {
    for(const [i,y] of [3.62,6.58,9.62].entries()) {
      const far=w*(i===0&&south?.72:.955)
      stripWindow(wall,w*.045,far,y,Math.min(h-.30,y+(i===0?1.28:1.56)),Math.max(1,Math.round(w/(i===1?1.78:1.31))),
        i===0?foggedGlass:jadeGlass)
      if(i===2 && south) wall.panel(0,w,y-.44,y-.26,limestone,.25)
    }
  } else {
    for(const y of [4.12,7.26,10.44]) stripWindow(wall,w*.16,w*.51,y,y+.77,2,darkGlass)
  }
  if(shop) {
    drawAnamShopShell(wall,glass,shop,sash,white,floor)
    const karaoke=w*.35
    wall.panel(.11,karaoke-.12,.16,2.67,black,.12)
    wall.panel(.24,karaoke-.22,2.53,3.32,black,.18)
    wall.signFace(anamSign('yaYunKtv',offset),karaoke*.93,.68,karaoke*.52,2.96,.215)
    for(let i=0;i<6;i++) wall.panel(.38,karaoke-.32,.27+i*.118,.326+i*.118,graniteJoint,.139-i*.013)
    wall.panel(karaoke,w,2.65,3.47,white,.18)
    for(const y of [2.76,2.87,2.98,3.09,3.20,3.31]) wall.surface(karaoke,w,y,y+.018,trim,.185,6)
    wall.signFace(anamSign('bogosipda',offset),(w-karaoke)*.73,.49,(w+karaoke)*.50,3.12,.212)
    for(const bay of shop.plan.obstacles) {
      const l=bay.left*w,r=bay.right*w
      wall.surface(l,r,.29,1.09,teaGray,-bay.near,6)
      wall.deck(l,r,1.10,-bay.far,-bay.near,white,20)
      if(bay.near>4) {
        for(const y of [1.28,1.58,1.89,2.23]) wall.deck(l,r,y,-5.10,-4.63,white,6)
        continue
      }
      for(let u=l+.12;u<r-.06;u+=.23) {
        wall.surface(u-.075,u+.075,1.12,1.181,sash,-bay.near-.29,6)
        wall.surface(u-.05,u+.06,1.121,1.166,jadeGlass,-bay.near-.286,17)
      }
    }
  } else {
    stoneGrid(wall,0,3.045,granite,1.21,.60)
    if(south && w>5) {
      wall.panel(0,w*.79,.13,2.69,sash,.042)
      for(let y=.19;y<2.64;y+=.087) wall.surface(0,w*.79,y,y+.022,trim,.05,6)
      wall.panel(0,w*.80,2.49,3.13,white,.12)
      wall.signFace(anamSign('bogosipda',offset),w*.62,.47,w*.40,2.83,.147)
      wall.signFace(anamSign('bogosipdaMoscot',offset),w*.42,.36,w*.39,1.10,.065)
    }
    if(east && w>5) {
      // Six condensers on a common bracket and two offset heads.
      const unit=(u:number,y:number)=>{
        wall.panel(u-.397,u+.397,y-.264,y+.264,white,.34)
        wall.panel(u-.414,u+.414,y-.304,y-.266,sash,.365)
        for(let j=0;j<18;j++){
          const angle=j*Math.PI/9,next=angle+Math.PI/9
          const rim=(v:number):[number,number]=>[u-.09+.218*Math.cos(v),y+.218*Math.sin(v)]
          wall.face([[u-.09,y],rim(angle),rim(next),[u-.09,y]],.346,sash)
        }
        for(let j=-4;j<=4;j++){
          const half=Math.sqrt(.218**2-(j*.046)**2)
          wall.surface(u-.09-half,u-.09+half,y+j*.046-.006,y+j*.046+.006,trim,.352,6)
        }
        wall.surface(u+.215,u+.359,y+.133,y+.202,pink,.355,6)
      }
      for(let i=0;i<6;i++)unit(w*(.136+i*.146),2.81)
      unit(w*.136,2.12);unit(w*.52,3.49)
      wall.panel(w*.212,w*.91,1.08,2.39,pink,.044)
      wall.signFace(anamSign('academyYear',offset),w*.66,.56,w*.56,2.04,.059)
      for(const [i,key] of (['academyFirst','academySecond','academyThird'] as const).entries()){
        wall.signFace(anamSign(key,offset),w*.106,.48,w*(.29+i*.122),1.43,.059)
      }
      for(const u of [.105,.94])wall.panel(w*u-.033,w*u+.033,.04,3.48,sash,.102)
      for(const u of [.28,.8]){
        wall.panel(w*u-.89,w*u+.89,3.74,4.42,granite,.38)
        wall.panel(w*u-.98,w*u+.98,4.41,4.53,limestone,.5)
        wall.panel(w*u-.88,w*u+.88,3.66,3.75,graniteJoint,.29)
      }
    }
  }
}

function teaFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const side=normal[0]>.45 || normal[2]>.65
  wall.surface(0,w,below,0,graniteJoint,0,20)
  stoneGrid(wall,3.14,h,limestone,1.37,.72)
  if(shop) {
    stripWindow(wall,w*.35,w*.93,3.76,5.13,3,darkGlass)
    stripWindow(wall,w*.33,w*.93,6.76,8.34,4,jadeGlass)
    stripWindow(wall,w*.28,w*.59,9.65,10.88,2,darkGlass)
    wall.panel(.16,w-.16,5.39,6.40,white,.11)
    wall.signFace(anamSign('digiCopy98',offset),w*.81,.84,w*.45,5.90,.149)
    drawAnamShopShell(wall,glass,shop,teaGray,white,floor)
    wall.panel(0,w,2.86,3.72,teaGray,.235)
    wall.signFace(anamSign('tea98',offset),w*.51,.60,w*.56,3.29,.263)
    wall.signFace(anamSign('tea98Panda',offset),.60,.60,w*.24,3.30,.258)
    wall.signFace(anamSign('tea98Fruit',offset),w*.35,1.72,w*.241,1.18,.152)
    for(const u of [w*.08,w*.93]) wall.panel(u-.063,u+.059,.26,2.88,white,.149)
    for(const bay of shop.plan.obstacles) {
      const l=w*bay.left,r=w*bay.right
      wall.surface(l,r,.27,1.08,birch,-bay.near,7)
      wall.deck(l,r,1.085,-bay.far,-bay.near,white,20)
    }
    wall.panel(w*.556,w*.870,1.73,2.49,black,-2.84)
    for(const u of [w*.587,w*.690,w*.787]) wall.surface(u,u+.734,1.77,2.43,teaGray,-2.81,6)
    wall.round(w*.44,.27,.28,.98,.32,.29,black)
    wall.round(w*.44,.27,.94,1.46,.253,.255,white)
    for(const u of [w*.44-.203,w*.44+.203]) wall.round(u,.26,1.35,1.53,.095,.083,black)
    wall.surface(w*.44-.119,w*.44+.119,1.15,1.28,black,.525,6)
  } else {
    stoneGrid(wall,0,3.16,limestone,1.24,.69)
    for(const [i,y] of [4.02,7.03,9.66].entries()) {
      stripWindow(wall,w*(side?.16:.33),w*(side?.89:.58),y,y+(i===0?.95:1.03),
        Math.max(1,Math.round(w/(side?2.0:3.5))),darkGlass)
    }
    if(normal[0]>.52 && w>4) {
      wall.panel(.09,w-.12,2.76,3.43,teaGray,.126)
      wall.signFace(anamSign('tea98',offset),w*.50,.44,w*.48,3.08,.149)
      wall.panel(w*.19,w*.59,.21,2.59,sash,.075)
      for(let y=.32;y<2.58;y+=.08) wall.surface(w*.20,w*.58,y,y+.020,graniteJoint,.091,6)
      wall.panel(w*.72,w*.90,.35,1.83,mango,.070)
      wall.panel(w*.11,w*.77,5.42,6.08,blue,.092)
    }
  }
}

export function stationCornerFrontage(name:string,wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  if(name===yeopsariOpticalAddress) opticalFacade(wall,glass,below,offset,shop)
  else teaFacade(wall,glass,below,offset,shop)
}
