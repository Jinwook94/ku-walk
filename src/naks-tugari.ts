import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { tugari as shop, type ShopFront } from './naks-shop-layout'

const brick=new Color('#9c6055'), brickShade=new Color('#734236'), mortar=new Color('#a0877b')
const granite=new Color('#a8a39a'), stone=new Color('#8a8883'), charcoal=new Color('#353432')
const aluminum=new Color('#a1a29d'), steel=new Color('#767e7c'), glass=new Color('#555d60')
const coldGlass=new Color('#667674'), redCloth=new Color('#ab372d'), redTrim=new Color('#c44538')
const roofGlass=new Color('#4c7966'), white=new Color('#dfdfd2'), plaster=new Color('#e2ded1')
const floorChip=new Color('#5f5b54'), oak=new Color('#aa7045'), seatRed=new Color('#95594f')
const light=new Color('#f1e9cc'), coldBlue=new Color('#55718a'), black=new Color('#272624')
const radish=new Color('#b85d33'), kimchi=new Color('#93382a'), sprouts=new Color('#b9aa64')
const down:Normal=[0,-1,0]
const lit=42

export function tugariFacade(wall:Wall,floors:number,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[,,nz]}=wall
  const street=nz>.86&&w>7.3
  wall.surface(0,w,street?2.97:-.55,h,brick,0,23)
  if(street) {
    masonryFront(wall,floors)
    entry(wall,offset,glazing)
    dining(wall,offset)
    return
  }
  if(w<2) return
  const pitch=(h-3.29)/Math.max(1,floors-1)
  for(let i=0;i<floors-1;i++) {
    const y=3.69+i*pitch
    for(const [a,b] of [[.17,.307],[.64,.79]]) {
      wall.surface(w*a,w*b,y,Math.min(y+1.02,h-.31),charcoal,.019,6)
      wall.glass(w*a+.048,w*b-.043,y+.063,Math.min(y+.958,h-.37),glass,1,.032,.72)
      wall.fixture(w*a-.043,w*b+.049,y-.041,y+.010,.011,.089,mortar)
    }
  }
  wall.fixture(0,w,h-.199,h+.047,.011,.105,brickShade,23)
}

function masonryFront(wall:Wall,floors:number) {
  const {width:w,height:h}=wall
  const a=w*.035,b=w*.159,l=w*.225,r=w*.941
  const pitch=(h-3.39)/Math.max(1,floors-1)
  wall.fixture(a-.052,b+.043,2.94,h,.012,.198,granite,21,.74)
  wall.surface(a+.041,b-.040,3.14,h-.168,glass,.208,22,.54)
  for(let y=3.32;y<h-.20;y+=1.47) {
    wall.fixture(a+.009,b-.012,y,y+.054,.157,.254,aluminum)
  }
  for(let i=0;i<floors-1;i++) {
    const y=3.89+i*pitch,head=Math.min(h-.52,y+1.43)
    wall.surface(l,r,y,head,charcoal,.021,6)
    wall.fixture(l-.037,r+.044,y-.059,y+.012,.015,.097,brickShade,23)
    wall.fixture(l-.013,r+.013,head-.020,head+.022,.010,.080,brickShade,23)
    const pane=(r-l)/4
    for(let j=0;j<4;j++) {
      const u=l+pane*j
      wall.surface(u+.042,u+pane-.026,y+.059,head-.066,j===0?glass:new Color('#77817e'),.035,22,.63+i*.29)
      wall.fixture(u-.014,u+.021,y+.014,head-.011,.023,.059,charcoal)
      if(j===3 || (j===1 && i===1)) {
        const closed=j===1 ? y+(head-y)*.45 : head-.133
        for(let shade=y+.090;shade<closed;shade+=.072) {
          wall.surface(u+.051,u+pane-.038,shade,shade+.005,steel,.045,6)
        }
      }
    }
    wall.fixture(r-.022,r+.018,y+.018,head-.02,.02,.058,charcoal)
  }
  wall.fixture(0,w,h-.179,h+.046,.023,.129,brickShade,23)
  wall.fixture(w*.315,w*.582,h-.041,h+.53,-.387,-.09,roofGlass,13)
  wall.fixture(w*.315,w*.582,h+.516,h+.558,-.403,-.078,steel)
  wall.fixture(w*.315,w*.582,h+.047,h+.081,-.397,-.079,steel)
  for(const u of [w*.315,w*.447,w*.582]) wall.fixture(u-.022,u+.019,h+.05,h+.539,-.390,-.081,steel)
}

function entry(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w}=wall,{floor,landing,soffit}=shop
  const a=shop.left*w,b=shop.right*w,l=shop.doorLeft*w,r=shop.doorRight*w
  wall.surface(0,a,-.42,2.98,granite,0,21,.68)
  wall.surface(b,w,-.42,2.98,granite,0,21,.68)
  wall.surface(a,b,-.42,floor,stone,0,21,.76)
  wall.surface(a,b,2.53,soffit,granite,0,21,.76)
  wall.fixture(.108,w*.180,.04,2.96,.018,.151,stone,21)
  wall.surface(.18,w*.167,.301,2.684,charcoal,.163,6)
  wall.surface(.235,w*.158,.335,2.529,glass,.171,22,.61)
  for(const y of [.296,1.156,2.563]) wall.fixture(.172,w*.169,y,y+.045,.132,.193,aluminum)
  wall.fixture(w*.106,w*.114,.986,1.414,.182,.218,aluminum)

  const shutterLeft=w*.205,shutterRight=a-.067
  wall.fixture(shutterLeft,shutterRight,.17,2.591,.042,.159,steel,20)
  for(let y=.201;y<2.563;y+=.066) {
    wall.surface(shutterLeft+.009,shutterRight-.007,y,y+.024,aluminum,.177,6)
    wall.surface(shutterLeft+.016,shutterRight-.015,y-.007,y,stone,.173,6)
  }
  for(const u of [shutterLeft-.022,shutterRight]) wall.fixture(u,u+.036,.12,2.64,.116,.225,granite)
  wall.naksSign('naksTugariShutter',offset,(shutterLeft+shutterRight)*.5,1.21,.188)

  const signStart=w*.235
  wall.fixture(signStart,b+.054,2.693,3.698,.041,.214,white,20)
  wall.naksSign('naksTugariName',offset,(signStart+b)*.5,3.212,.222)
  wall.shopAwning(a-.079,b+.11,2.747,2.548,.80,redCloth,redTrim)
  wall.fixture(a-.080,b+.121,2.438,2.509,.851,.905,redTrim)
  for(let u=a+.04;u<b;u+=.30) wall.surface(u,u+.156,2.443,2.502,white,.909,6)
  wall.round(shutterLeft+.12,.38,2.620,2.778,.133,.073,light,white,lit)

  for(const u of [a+.024,l,r,b-.033]) wall.fixture(u-.023,u+.024,floor,2.571,.023,.143,aluminum)
  for(const [left,right] of [[a+.036,l-.026],[r+.026,b-.046]]) {
    if(glazing) wall.translucentPane(glazing,left,right,floor+.091,2.519,coldGlass,.126,.27)
    else wall.surface(left,right,floor+.091,2.519,coldGlass,.126,22,.82)
    for(const y of [floor+.035,1.221,2.478]) wall.fixture(left,right,y,y+.034,.062,.143,aluminum)
  }
  wall.naksSign('naksTugariWindow',offset,a+.46,1.482,.143)
  wall.naksSign('naksTugariMenuCard',offset,b-.30,1.226,.143)
  wall.deck(a,b,floor,-.026,landing.depth,stone,20)
  wall.ramp(l-.061,r+.058,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,stone)
  wall.side(r+.009,floor+.080,2.493,-.881,.083,-1,coldGlass,22,.73)
  for(const y of [floor+.064,1.254,2.47]) wall.fixture(r-.014,r+.034,y,y+.031,-.873,.136,aluminum)
  wall.fixture(r-.017,r+.048,1.118,1.459,-.823,-.776,aluminum)
}

function dining(wall:Wall,offset:number) {
  const {width:w}=wall,{left,right,floor,soffit,depth,selfBar,service,tables}=shop
  const a=left*w,b=right*w
  wall.deck(a,b,floor,-depth,.022,floorChip,20)
  wall.deck(a,b,soffit,-depth,.033,plaster,lit,down)
  wall.surface(a,b,floor,soffit,plaster,-depth,lit)
  for(const [u,direction] of [[a,1],[b,-1]]) {
    wall.side(u,floor,soffit,-depth,.021,direction,plaster,lit)
    wall.side(u+direction*.009,floor+.20,floor+1.14,-depth,.021,direction,oak,lit)
    wall.side(u+direction*.016,floor+1.15,soffit-.24,-depth+.16,-1.06,direction,steel,22,.30)
    wall.side(u+direction*.020,floor+1.119,floor+1.158,-depth,.021,direction,aluminum)
    for(let d=.68;d<depth-.2;d+=1.42) {
      wall.fixture(u+direction*.020-.017,u+direction*.020+.017,floor+1.150,soffit-.23,-d-.014,-d+.018,aluminum)
    }
  }
  wall.sideSign('naksTugariInteriorMenu',offset,a+.031,-3.82,floor+1.927,1)
  wall.sideSign('naksTugariInteriorMenu',offset,b-.034,-3.89,floor+1.913,-1)
  for(const {left:l,right:r,near,far} of tables) {
    const low=l*w,high=r*w,u=(low+high)*.5,d=-(near+far)*.5
    wall.fixture(low+.054,high-.053,floor+.704,floor+.760,d-.376,d+.383,oak,lit)
    for(const x of [low+.129,high-.139]) {
      wall.fixture(x-.022,x+.021,floor,floor+.702,d-.304,d-.259,charcoal)
      wall.fixture(x-.022,x+.021,floor,floor+.702,d+.257,d+.305,charcoal)
    }
    for(const v of [d-.456,d+.451]) diningChair(wall,u,v,floor)
    wall.round(u+.03,d-.205,floor+.756,floor+.839,.047,.048,aluminum,steel,lit)
    wall.round(u-.103,d-.225,floor+.759,floor+.969,.036,.027,redCloth,redCloth,lit)
  }

  const prep=(a:number,b:number,n:number,s:number,lo:number,hi:number,coat:Color)=>
    wall.fixture(a*w,b*w,floor+lo,floor+hi,-s,-n,coat,lit)
  prep(service.left,service.right,service.near,service.far,0,.982,aluminum)
  wall.surface(a+.093,b-.09,floor+1.033,2.38,black,-depth+.221,6)
  for(const u of [a+.395,b-.352]) wall.fixture(u-.058,u+.057,floor+.935,2.58,-depth+.173,-depth+.074,steel)
  for(const u of [a+.595,b-.687]) wall.fixture(u-.37,u+.37,2.422,2.764,-depth+.12,-depth+.214,black)
  for(const u of [a+.595,b-.687]) wall.surface(u-.342,u+.342,2.448,2.733,coldBlue,-depth+.225,22,.87)

  const x=selfBar.left*w, edge=selfBar.right*w
  prep(selfBar.left,selfBar.right,selfBar.near,selfBar.far,.073,.876,steel)
  prep(selfBar.left,selfBar.right,selfBar.near,selfBar.far,1.463,1.503,aluminum)
  for(const u of [x,edge-.036]) wall.fixture(u,u+.035,floor+.83,floor+1.483,-selfBar.far,-selfBar.near,steel)
  for(const [i,pigment] of [radish,kimchi,sprouts].entries()) {
    const d=-selfBar.near-.276-i*.416
    wall.fixture(x+.04,edge-.041,floor+.875,floor+.881,d-.191,d+.191,aluminum)
    wall.fixture(x+.078,edge-.083,floor+.879,floor+.912,d-.157,d+.157,pigment,lit)
    for(let j=0;j<9;j++) {
      const t=x+.133+(j%3)*.104,v=d-.104+Math.floor(j/3)*.102
      wall.fixture(t-.032,t+.043,floor+.91,floor+.934,v-.03,v+.045,pigment,lit)
    }
  }
  wall.sideSign('naksTugariSelf',offset,x-.018,-(selfBar.near+selfBar.far)*.50,floor+.82,-1)
  wall.round(edge-.234,-selfBar.far+.29,floor+1.503,floor+1.653,.126,.158,redCloth)
  wall.round(edge-.248,-selfBar.near-.26,floor+1.503,floor+1.771,.122,.118,white,white,lit)

  for(const u of [a+.24,b-.24]) {
    wall.fixture(u-.021,u+.021,soffit-.128,soffit-.092,-depth+.28,-.45,aluminum)
    for(const d of [1.52,4.04,6.58]) {
      wall.fixture(u-.028,u+.029,soffit-.145,soffit-.126,-d-.925,-d+.926,light,34)
    }
  }
  const c=(a+b)*.5
  for(const d of [2.31,5.93]) {
    wall.fixture(c-.47,c+.47,soffit-.132,soffit-.025,-d-.455,-d+.455,white)
    wall.deck(c-.341,c+.341,soffit-.140,-d-.341,-d+.341,steel,lit,down)
    for(let x=c-.29;x<c+.30;x+=.076) wall.fixture(x-.012,x+.012,soffit-.158,soffit-.139,-d-.309,-d+.31,charcoal)
  }
}

function diningChair(wall:Wall,u:number,v:number,floor:number) {
  wall.round(u,v,floor+.406,floor+.46,.179,.174,seatRed,seatRed,lit)
  wall.fixture(u-.173,u+.174,floor+.571,floor+.78,v+.11,v+.166,seatRed,lit)
  for(const x of [u-.142,u+.143]) {
    wall.fixture(x-.013,x+.013,floor,floor+.635,v+.110,v+.139,steel)
    wall.fixture(x-.013,x+.013,floor,floor+.424,v-.135,v-.107,steel)
  }
}

export function tugariForecourt(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const at=(u:number,d:number):[number,number]=>[x+ax*u*width-az*d,z+az*u*width+ax*d]
  pave([at(-.43,0),at(1.061,0),at(1.061,4.24),at(-.43,4.30)],.127,granite,36)
  pave([at(.173,.018),at(.479,.018),at(.479,1.43),at(.173,1.43)],.134,stone,20)
}
