import { Color } from 'three'
import type { Wall } from './gwanak-facades'

const cream=new Color('#c9c6b8')
const pale=new Color('#aeb1ac')
const roof=new Color('#424c4e')
const cyan=new Color('#2381a2')
const cyanShadow=new Color('#236077')
const brightGlass=new Color('#5797b0')
const darkGlass=new Color('#3d5964')
const frame=new Color('#343f43')
const cross=new Color('#c0beb1')
const masonry=new Color('#794a39')
const veranda=new Color('#6a6c62')

function window(wall:Wall,l:number,r:number,y:number,top:number,tint:Color,sections=2) {
  wall.panel(l-.044,r+.044,y-.046,top+.046,frame,.051)
  wall.glass(l,r,y,top,tint,1,.067,.64)
  for(let i=1;i<sections;i++){
    const x=l+(r-l)*i/sections
    wall.panel(x-.019,x+.019,y,top,frame,.085)
  }
}

export function sadangSchoolNorthFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.80&&w>21
  wall.surface(0,w,.01,h,cyan,0,20)
  wall.fixture(0,w,h-.13,h+.035,-.026,.119,cyanShadow,20)
  for(let row=0;row<2;row++){
    const y=4.44+row*3.20
    if(w<4)continue
    const bays=front?10:Math.max(2,Math.round(w/2.67))
    const gap=w/bays
    for(let i=0;i<bays;i++){
      const center=(i+.50)*gap
      const half=Math.min(.76,gap*.31)
      window(wall,center-half,center+half,y,y+1.73,i%3===1?brightGlass:darkGlass)
      wall.panel(center-half-.058,center+half+.059,y-.088,y-.043,cyanShadow,.115)
    }
  }
  if(!front){
    wall.surface(0,w,0,3.52,pale,.031,21,.58)
    if(w>4)window(wall,.51,w-.42,.42,2.59,darkGlass,4)
    return
  }
  wall.surface(0,w,0,3.81,cream,.038,21,.48)
  for(const [l,r,door] of [[.019,.164,.130],[.209,.416,.246],[.458,.606,.548],[.655,.958,.725]]){
    wall.shopfront(w*l,w*r,.18,2.84,w*door,1.05,frame,darkGlass,.091)
    wall.fixture(w*l-.058,w*r+.066,2.79,3.19,.016,.344,veranda,20)
  }
  wall.fixture(0,w,3.69,3.81,.021,.269,cream,20)
  wall.naksSign('sadangKongdu',offset,w*.819,3.028,.356)
  for(const u of [.09,.265,.428,.623,.976]){
    const x=w*u
    wall.fixture(x-.22,x+.23,.018,.145,.025,1.51,pale,20)
  }
}

export function sadangSchoolChurchFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.80&&w>21
  wall.surface(0,w,0,h,cream,0,21,.73)
  wall.fixture(0,w,h-.15,h,-.02,.152,roof,20)
  if(!front){
    if(w>4){
      for(const y of [4.52,7.72,11.06]){
        const count=Math.floor(w/2.48)
        for(let i=0;i<count;i++){
          const center=(i+.5)*w/count
          window(wall,center-.48,center+.48,y,y+1.44,brightGlass)
        }
      }
    }
    return
  }
  wall.surface(0,w,0,2.99,masonry,.036,21,.54)
  wall.fixture(w*.08,w*.79,2.45,2.79,-.035,1.08,roof,20)
  wall.shopfront(w*.17,w*.77,.29,2.51,w*.475,1.72,frame,darkGlass,.089)
  wall.fixture(w*.15,w*.78,.061,.28,-.017,.82,pale,20)
  window(wall,w*.092,w*.729,h-3.19,h-.53,brightGlass,9)
  wall.fixture(w*.077,w*.75,h-3.29,h-3.16,-.031,.361,roof)
  for(const y of [3.53,6.51,9.38]){
    for(const x of [.157,.426,.589]){
      window(wall,w*x,w*x+.31,y,y+1.70,darkGlass,1)
      window(wall,w*x+.55,w*x+.86,y+.36,y+1.70,brightGlass,1)
    }
  }
  wall.fixture(w*.749,w*.807,0,h+.64,-.023,.38,masonry,21)
  window(wall,w*.817,w*.98,.30,h-.20,brightGlass,3)
  for(const y of [2.79,5.57,8.39,11.19]){
    wall.panel(w*.817,w*.98,y,y+.045,frame,.104)
  }
  const spire=w*.78
  wall.fixture(spire-.074,spire+.074,h+.53,h+2.50,.065,.201,cross)
  wall.fixture(spire-.64,spire+.64,h+1.77,h+1.89,.066,.199,cross)
  wall.naksSign('sadangUrimChurch',offset,w*.50,10.00,.096)
  wall.naksSign('sadangUrimChurchEnglish',offset,w*.51,10.67,.098)
}
