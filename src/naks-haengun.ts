import { Color } from 'three'
import type { GeometryBatch } from './meshes'
import type { Wall } from './gwanak-facades'
import { dolSushi, haengunParking } from './naks-shop-layout'

const granite=new Color('#969696')
const pale=new Color('#b6b2a8')
const metal=new Color('#969c99')
const dark=new Color('#323638')
const teal=new Color('#4e7978')
const white=new Color('#dbd6c7')
const grayTile=new Color('#706b60')
const redCloth=new Color('#9b5551')
const leafGreen=new Color('#777841')
const wood=new Color('#805638')
const lightWood=new Color('#c79b64')
const darkWood=new Color('#5d432e')
const seat=new Color('#303436')
const light=new Color('#efe3c5')
const down=[0,-1,0] as [number,number,number]

function window(wall:Wall,l:number,r:number,y:number,h:number,frame=metal,depth=.091) {
  wall.panel(l-.049,r+.054,y-.053,y+h+.052,frame,depth-.018)
  wall.glass(l,r,y,y+h,teal,1,depth,.76)
  wall.panel((l+r)*.5-.022,(l+r)*.5+.022,y,y+h,frame,depth+.018)
}

function compressor(wall:Wall,x:number,y:number) {
  wall.fixture(x-.326,x+.326,y,y+.423,.105,.382,pale)
  wall.disc(x,y+.221,.393,.161,metal)
  wall.disc(x,y+.221,.398,.131,dark)
  for(let j=-3;j<=3;j++){
    const w=Math.sqrt(.126**2-(j*.034)**2)
    wall.panel(x-w,x+w,y+.211+j*.034,y+.222+j*.034,metal,.403)
  }
  wall.fixture(x-.300,x-.265,y-.07,y+.006,.045,.366,dark)
  wall.fixture(x+.262,x+.296,y-.07,y+.006,.045,.366,dark)
}

function diningTable(wall:Wall,l:number,r:number,near:number,far:number,y:number,benched=false) {
  const x=(l+r)*.5
  wall.fixture(l+.015,r-.015,y+.679,y+.730,-far+.144,-near-.144,lightWood,21,.59)
  for(const a of [l+.09,r-.09]){
    for(const d of [near+.19,far-.20])wall.fixture(a-.018,a+.017,y,y+.68,-d-.017,-d+.019,darkWood)
  }
  wall.fixture(x-.087,x+.079,y+.730,y+.840,-far+.18,-far+.31,wood)
  wall.fixture(x-.064,x+.059,y+.831,y+.848,-far+.18,-far+.33,white)
  wall.fixture(x+.168,x+.335,y+.727,y+.746,-near-.306,-near-.17,seat)
  for(const [face,back] of benched ? [[l+.50,l+.075]] : [[l+.48,l+.084],[r-.38,r-.044]]){
    const low=Math.min(face,back),high=Math.max(face,back),d=(near+far)*.5
    wall.fixture(low,high,y+.389,y+.430,-d-.185,-d+.173,lightWood)
    wall.fixture(low+.01,high-.01,y+.427,y+.459,-d-.166,-d+.159,seat)
    wall.fixture(back-.023,back+.029,y+.47,y+.823,-d-.187,-d+.177,lightWood)
    for(const p of [low+.033,high-.033]){
      wall.fixture(p-.023,p+.022,y,y+.423,-d-.170,-d-.130,lightWood)
      wall.fixture(p-.023,p+.022,y,y+.423,-d+.127,-d+.169,lightWood)
    }
  }
}

function restaurant(wall:Wall,glazing:GeometryBatch,offset:number) {
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor:y,soffit,depth}=dolSushi
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.deck(l,r,y,-depth,.045,grayTile,21)
  wall.deck(l,r,soffit,-depth,0,darkWood,21,down)
  wall.deck(w*.468,w*.872,soffit-.029,-5.34,-.89,white,6,down)
  wall.surface(l,r,y,soffit,white,-depth,23,1.8)
  wall.side(l,y,soffit,-depth,0,1,wood,21)
  wall.side(r,y,soffit,-depth,0,-1,wood,21)
  wall.fixture(l,r,.009,y,-.016,.36,wood,21)
  wall.ramp(a-.110,b+.134,.313,1.04,y,y-.23,lightWood)
  wall.fixture(w*.511,r,.019,y,-.019,1.12,wood,21)
  wall.fixture(w*.512,r,y+.438,y+.484,1.073,1.143,lightWood,21)
  for(let u=w*.521;u<r;u+=.256)wall.fixture(u-.018,u+.018,y,y+.463,1.087,1.136,lightWood)
  const side=a-.040
  wall.surface(l,side,y,2.55,wood,.089,21)
  wall.surface(b,b+.323,y,2.55,wood,.095,21)
  wall.surface(r-.105,r,y,2.60,wood,.093,21)
  wall.panel(b+.311,r-.094,y,y+.49,white,.095)
  wall.translucentPane(glazing,b+.331,r-.112,y+.497,2.456,teal,.107)
  for(const x of [a,b,b+.33,(b+.33+r)*.5,r-.104])wall.fixture(x-.025,x+.026,y,2.57,-.011,.168,metal)
  wall.panel(b+.312,r-.096,y+.479,y+.511,metal,.156)
  wall.panel(l,r,2.452,2.554,metal,.148)
  wall.naksSign('naksDolWindow',offset,w*.742,y+.229,.164)
  const leaf=wall.segment([a+.051,.120],[a+.051,.164-(b-a)])
  leaf.translucentPane(glazing,.038,leaf.width-.052,y+.05,2.423,teal,.022)
  for(const p of [.030,leaf.width-.041])leaf.fixture(p-.019,p+.019,y,2.445,.013,.069,metal)
  leaf.fixture(.026,leaf.width-.021,y+.054,y+.118,.013,.054,metal)
  leaf.fixture(.026,leaf.width-.021,2.405,2.451,.013,.054,metal)
  leaf.fixture(leaf.width-.091,leaf.width-.071,y+.84,y+1.14,.062,.086,metal)

  const {bench,tables,sushiBar,dishes}=dolSushi
  wall.fixture(w*bench.left,w*bench.right,y+.034,y+.46,-bench.far,-bench.near,lightWood,21)
  wall.fixture(w*bench.left,w*bench.right,y+.452,y+.524,-bench.far,-bench.near,seat)
  wall.fixture(w*bench.right-.055,w*bench.right,y+.49,y+1.14,-bench.far,-bench.near,seat)
  for(const [i,table] of tables.entries()){
    diningTable(wall,w*table.left,w*table.right,table.near,table.far,y,i<2)
  }

  const sl=w*sushiBar.left,sr=w*sushiBar.right
  wall.fixture(sl,sr,y+.02,y+.927,-sushiBar.far,-sushiBar.near,wood,21,.41)
  wall.fixture(sl-.044,sr+.038,y+.919,y+.999,-sushiBar.far-.04,-sushiBar.near+.231,wood,21)
  wall.fixture(sl+1.21,sr-.064,y+.993,y+1.089,-6.95,-6.52,white)
  wall.fixture(sl+1.21,sr-.064,y+1.365,y+1.407,-6.954,-6.529,dark)
  wall.translucentPane(glazing,sl+1.24,sr-.093,y+1.088,y+1.362,teal,-6.524)
  for(let j=0;j<7;j++){
    const x=sl+1.3+j*(sr-sl-1.5)/7
    wall.fixture(x,x+.016,y+1.069,y+1.364,-6.534,-6.511,metal)
    wall.round(x+.122,-6.763,y+1.095,y+1.164,.075,.069,j%3?lightWood:leafGreen)
  }
  for(let x=sl+.23;x<sr-.15;x+=.68){
    wall.round(x,-5.71,y+.024,y+.620,.061,.038,metal)
    wall.round(x,-5.71,y+.606,y+.652,.205,.205,darkWood)
  }
  wall.fixture(sl,sr,2.01,2.38,-8.25,-7.75,metal)
  for(let x=sl+.13;x<sr-.68;x+=.45){
    wall.disc(x,1.776,-8.152,.126,dark)
    wall.panel(x-.016,x+.017,1.824,2.12,metal,-8.139)
  }
  wall.fixture(w*.916,w*.966,y,2.24,-5.52,-4.98,white)
  for(let j=0;j<8;j++)wall.panel(w*.919,w*.961,1.576+j*.059,1.604+j*.059,dark,-4.961)

  const dl=w*dishes.left,dr=w*dishes.right
  wall.fixture(dl,dr,y,y+.758,-dishes.far,-dishes.near,metal)
  for(const h of [1.21,1.58,1.976]){
    wall.fixture(dl,dr,h,h+.034,-dishes.far,-dishes.near,metal)
    for(let i=0;i<6;i++){
      const d=-dishes.near-.21-i*.339
      wall.round((dl+dr)*.5,d,h+.037,h+.084+(i%3)*.027,.11,.104,white)
    }
  }
  for(const x of [dl,dr])for(const d of [-dishes.near,-dishes.far]){
    wall.fixture(x-.015,x+.015,y,2.008,d-.022,d+.021,metal)
  }
  for(const x of [w*.533,w*.810])for(const d of [1.21,3.40,5.53,7.24]){
    wall.round(x,-d,soffit-.051,soffit-.025,.049,.047,light,light,42)
  }

  wall.shopAwning(l-.03,b+.32,2.85,2.59,1.09,redCloth,redCloth)
  wall.fixture(l-.025,r+.01,2.98,3.54,-.037,.154,new Color('#d6b654'))
  wall.naksSign('naksDolMenuLeft',offset,w*.453,3.27,.172)
  wall.naksSign('naksDolMenuSet',offset,w*.637,3.27,.174)
  wall.naksSign('naksDolMenuRight',offset,w*.835,3.27,.173)
  wall.naksSign('naksDolSushi',offset,w*.752,3.74,.176)
}

function garage(wall:Wall) {
  const {width:w}=wall,{left,right,floor,height,depth}=haengunParking
  const l=w*left,r=w*right
  wall.deck(l,r,floor,-depth,.032,grayTile,20)
  wall.ramp(l,r,.030,.79,floor,floor-.114,grayTile)
  wall.deck(l,r,height,-depth,.02,grayTile,20,down)
  for(const [x,direction] of [[l,1],[r,-1]] as const){
    wall.side(x,floor,height,-depth,0,direction,pale,23,4)
    wall.deck(x-.02,x+.02,floor+.01,-depth+.38,-.18,lightWood,6)
  }
  wall.surface(l,r,floor,height,dark,-depth,21)
  for(const d of [-1.55,-4.57])wall.fixture(l+.37,l+1.41,height-.068,height-.032,d-.05,d+.05,light,42)
}

export function haengunFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall,front=normal[0]<-.84 && w>13 && w<14.8
  const south=normal[2]>.72 && w>6
  wall.surface(0,w,front?3.56:0,h,granite,0,23,4)
  wall.fixture(0,w,h-.18,h,-.029,.153,pale,21)
  if(!front) {
    if(w>4.7)for(const [row,y] of [1.31,4.13,6.84,9.59,12.31,14.96].entries()){
      for(const [i,u] of [.195,.516,.803].entries()){
        if(row===0 && south && i===2)continue
        const x=w*u,half=Math.min(.868,w*.118)
        window(wall,x-half,x+half,y,1.25)
        if(!row && south){
          for(let p=x-half+.052;p<x+half;p+=.10)wall.fixture(p-.012,p+.012,y,y+.95,.101,.147,metal)
        } else if(row<5 && (row+i)%3!==0){
          compressor(wall,Math.min(w-.384,x+half+.51),y-.44)
        }
      }
    }
    if(south && normal[0]<-.17) {
      const x=w*.813
      wall.shopfront(x-.72,x+.71,.25,2.54,x,.88,metal,teal,.10)
      wall.fixture(x-.81,x+.84,.025,.242,0,.64,pale,21)
      wall.naksSign('naksHaengunLobby',offset,x,2.70,.129)
    }
    return
  }
  wall.surface(0,w*haengunParking.left,0,3.56,granite,0,23,4)
  wall.surface(w*haengunParking.right,w*dolSushi.left,0,3.56,granite,0,23,4)
  wall.surface(w*dolSushi.right,w,0,3.56,granite,0,23,4)
  wall.surface(0,w,2.64,2.96,granite,0,23,4)
  wall.surface(0,w*dolSushi.left,2.94,3.57,granite,0,23,4)
  wall.fixture(0,w*dolSushi.left,2.97,3.077,-.01,.152,pale,21)
  const a=w*.371,b=w*.495
  wall.fixture(a,b,3.52,h-.45,-.024,.024,dark)
  for(let y=3.67;y<h-.72;y+=1.49){
    const top=Math.min(h-.58,y+1.43)
    wall.glass(a+.041,b-.044,y,top,teal,1,.047,.85)
    wall.panel(a+.023,b-.026,top-.034,top+.035,metal,.074)
  }
  wall.panel(a+.029,a+.063,3.54,h-.52,metal,.074)
  wall.panel(b-.055,b-.022,3.54,h-.52,metal,.073)
  for(const [i,y] of [4.15,6.87,9.61,12.31,14.83].entries()){
    window(wall,w*.083,w*.298,y,1.34)
    window(wall,w*.537,w*.619,y+.307,.721,pale)
    wall.fixture(w*.070,w*.310,y-.138,y-.045,.019,.142,pale,21)
    if(i<4)compressor(wall,w*.116,y-.68)
  }
  garage(wall)
  if(glazing)restaurant(wall,glazing,offset)
}
