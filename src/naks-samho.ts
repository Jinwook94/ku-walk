import { Color } from 'three'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { samhoFence, samhoGate } from './naks-samho-layout'
import { samilParking, samilShop, type ShopFront } from './naks-shop-layout'
import { yeokgilAxis, yeokgilPoint } from './naks-yeokgil-layout'
import { naksLabelKeys, naksLabels, neighborhoodLabels } from './neighborhood-labels'
import { Site } from './sadang-landmarks'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const masonry=new Color('#b6b4a8')
const grout=new Color('#8f8d83')
const blackBrick=new Color('#333332')
const limestone=new Color('#a99564')
const charcoal=new Color('#3c4141')
const aluminum=new Color('#c6c6ba')
const bronze=new Color('#5c523f')
const steel=new Color('#777870')
const dark=new Color('#282b29')
const glass=new Color('#516774')
const mutedGlass=new Color('#859a9c')
const aqua=new Color('#518e89')
const pine=new Color('#68765e')
const paving=new Color('#b4a99a')
const granite=new Color('#c8c9c4')
const darkGranite=new Color('#444745')
const blue=new Color('#2a6f83')
const white=new Color('#e9e8dc')
const yellow=new Color('#d7ab43')
const warm=new Color('#fff1cd')
const down=[0,-1,0] as const
const flowerColors=[new Color('#ddbf2f'),new Color('#ba5779'),new Color('#fbdf84')]

function stoneCourses(wall:Wall,l:number,r:number,bottom:number,top:number,
  tint:Color,step:number,module:number,depth=0) {
  wall.surface(l,r,bottom,top,tint,depth,21)
  const joint=tint.clone().multiplyScalar(.73)
  const lip=tint.clone().lerp(white,.26)
  for(let row=1,y=bottom+step;y<top-.022;row++,y+=step){
    wall.surface(l,r,y-.008,y+.008,joint,depth+.004,6)
    wall.surface(l,r,y+.008,y+.016,lip,depth+.006,6)
    for(let u=l+module*(row%2?.5:1);u<r-.018;u+=module) {
      wall.surface(u-.008,u+.008,y-step+.017,y-.009,joint,depth+.005,6)
    }
  }
}

function sash(wall:Wall,l:number,r:number,lo:number,hi:number,count:number,border:Color,
  tints:readonly Color[],depth=.062) {
  wall.fixture(l-.045,r+.045,lo-.043,hi+.043,depth-.074,depth+.04,border)
  for(let i=0;i<count;i++){
    const a=l+(r-l)*i/count,b=l+(r-l)*(i+1)/count
    wall.surface(a+.014,b-.016,lo+.022,hi-.022,tints[i%tints.length],depth+.047,22,.66)
    if(i>0) wall.surface(a-.011,a+.015,lo,hi,border,depth+.054,6)
  }
}

function balconyRail(wall:Wall,l:number,r:number,y:number,high:number,tint:Color) {
  wall.fixture(l,r,y,y+.041,.196,.242,tint)
  wall.fixture(l,r,high-.031,high,.184,.254,tint)
  for(let u=l+.043;u<r;u+=.158) wall.fixture(u-.009,u+.009,y+.022,high-.024,.208,.232,tint)
}

export function samhoMansionFacade(wall:Wall) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const court=nx>.62 && (w>16.8 || (w>14 && nz<0))
  const longWing=w>16.8
  const storey=(h-.65)/3
  stoneCourses(wall,0,w,0,h,masonry,.143,1.54)
  wall.fixture(-.055,w+.055,h-.51,h-.045,-.03,.119,limestone,21)
  wall.fixture(-.074,w+.074,h-.082,h+.015,-.034,.155,grout,21)
  wall.fixture(0,w,h-.547,h-.508,.015,.104,dark)
  if(!court) {
    const positions=w>13?[.2,.505,.805]:w>7.8?[.315,.723]:[.52]
    for(let floor=0;floor<3;floor++) for(const fraction of positions) {
      const u=w*fraction, y=.62+storey*floor
      const half=Math.min(.67,w*.102)
      sash(wall,u-half,u+half,y+.58,y+1.72,2,floor===0?bronze:aluminum,[glass,mutedGlass])
      wall.fixture(u-half-.087,u+half+.088,y+.53,y+.612,.012,.132,masonry,21)
    }
    return
  }
  const stair=longWing?[.453,.601]:[.585,.75]
  const bays=[[.03,stair[0]-.018],[stair[1]+.018,.973]] as const
  const [stairL,stairR]=stair.map(p=>p*w)
  for(const u of [w*.015,stairL-.007*w,stairR+.007*w,w*.988]) {
    stoneCourses(wall,u-.066,u+.066,.11,h-.51,blackBrick,.079,.29,.027)
  }
  for(let floor=0;floor<3;floor++){
    const y=.315+storey*floor
    for(const [bay,[a,b]] of bays.entries()){
      const l=a*w,r=b*w
      const whiteSash=(longWing && floor===0) || (longWing && bay===0 && floor===1) ||
        (!longWing && bay===1 && floor===2)
      const tints=whiteSash?[aqua,mutedGlass,glass,mutedGlass]:[glass,mutedGlass,charcoal,glass,mutedGlass]
      wall.fixture(l-.024,r+.024,y+.027,y+.153,-.005,.117,grout,21)
      sash(wall,l,r,y+.24,y+storey-.32,Math.round((r-l)/.86),whiteSash?aluminum:bronze,tints)
      const sashWidth=(r-l)/Math.round((r-l)/.86)
      for(let i=0;i<Math.round((r-l)/.86);i++){
        const left=l+sashWidth*i
        if((i+floor+bay)%4===1) {
          wall.surface(left+.061,left+sashWidth*.39,y+.27,y+storey-.365,pine,.114,22,.28)
          for(let pleat=0;pleat<4;pleat++) {
            const u=left+.074+pleat*sashWidth*.074
            wall.surface(u,u+.011,y+.29,y+storey-.391,mutedGlass,.119,6)
          }
        }
        if((i+bay+floor)%3===0) wall.surface(left+.012,left+sashWidth-.013,y+1.36,y+1.398,whiteSash?aluminum:bronze,.12,6)
      }
      balconyRail(wall,l+.015,r-.012,y+.13,y+(floor===0?.91:.66),whiteSash?aluminum:blackBrick)
      if((floor+bay+(longWing?0:1))%2===0) {
        const ac=r-.62
        wall.fixture(ac-.37,ac+.37,y+.27,y+.75,.13,.388,aluminum,21)
        wall.disc(ac-.079,y+.516,.398,.171,steel)
        wall.disc(ac-.079,y+.516,.403,.133,charcoal)
      }
    }
    const middle=(stairL+stairR)*.5
    if(floor>0) sash(wall,middle-.477,middle+.477,y+.56,y+1.92,2,bronze,[glass,charcoal],.03)
    else {
      wall.surface(stairL+.22,stairR-.22,.092,2.035,dark,.022,6)
      wall.surface(stairL+.37,stairR-.37,.18,1.91,charcoal,.024,22)
      wall.fixture(stairL+.115,stairR-.114,2.04,2.19,-.02,.51,masonry,21)
      wall.fixture(stairL+.25,stairR-.26,.1,.25,-.02,.37,grout,21)
      wall.fixture(stairL+.22,stairR-.24,.05,.13,-.03,.58,masonry,21)
    }
  }
}

export function samilFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const front=w>16.5 && nx<-.8 && nz<-.35
  const darkTop=5.93
  stoneCourses(wall,0,w,darkTop,h,granite,.516,1.04)
  wall.fixture(-.032,w+.033,h-.181,h+.014,-.012,.103,granite,21)
  if(!front){
    stoneCourses(wall,0,w,0,darkTop,darkGranite,.533,1.07)
    for(const y of [3.93,6.70,9.75,12.80]){
      const count=Math.max(1,Math.round(w/3.65))
      for(let i=0;i<count;i++) {
        const u=w*(i+.52)/count,half=Math.min(.84,w*.18)
        sash(wall,u-half,u+half,y,y+1.14,2,charcoal,[glass,mutedGlass])
        wall.fixture(u-half-.09,u+half+.09,y-.065,y+.035,-.01,.12,grout,21)
      }
    }
    return
  }
  const lo=samilShop.left*w, hi=samilShop.right*w
  const coreL=.438*w, coreR=.557*w
  const parkingLeft=samilParking[0].left*w
  const splitLeft=samilParking[0].right*w,splitRight=samilParking[1].left*w
  const parkingRight=samilParking[1].right*w
  for(const [l,r] of [[0,lo],[hi,coreL],[coreR,parkingLeft],[splitLeft,splitRight],[parkingRight,w]]) {
    stoneCourses(wall,l,r,0,darkTop,darkGranite,.53,1.08)
  }
  stoneCourses(wall,lo,hi,3.08,darkTop,darkGranite,.53,1.08)
  stoneCourses(wall,parkingLeft,parkingRight,2.72,darkTop,darkGranite,.53,1.08)
  for (const [row,y] of [4.18,6.92,9.79,12.72].entries()){
    for(const [a,b] of [[.073,.198],[.279,.380],[.608,.727],[.796,.919]]) {
      const l=w*a,r=w*b
      sash(wall,l,r,y,y+(row===0?1.10:1.31),2,charcoal,[glass,row===1?new Color('#638d9a'):mutedGlass])
      wall.fixture(l-.1,r+.095,y-.086,y+.025,-.006,.138,row===0?darkGranite:grout,21)
    }
  }
  wall.fixture(coreL-.135,coreR+.14,0,h-.065,.018,.27,darkGranite,21)
  for(let y=.42;y<h-.77;y+=.61) {
    wall.surface(coreL,coreR,y,y+.563,aqua,.278,22,.56)
    wall.surface(coreL+(coreR-coreL)*.48,coreL+(coreR-coreL)*.53,y,y+.565,steel,.284,6)
  }
  wall.fixture(coreL-.13,coreR+.13,2.4,2.63,.1,.72,darkGranite,21)
  wall.surface(coreL+.19,coreR-.195,.12,2.38,dark,.296,22)
  for(const bay of samilParking){
    const l=w*bay.left,r=w*bay.right
    wall.deck(l,r,bay.floor,-bay.depth,.13,paving,20)
    wall.deck(l,r,bay.height,-bay.depth,0,dark,20,[...down])
    wall.surface(l,r,bay.floor,bay.height,dark,-bay.depth,21)
    wall.side(l,bay.floor,bay.height,-bay.depth,0,1,darkGranite,21)
    wall.side(r,bay.floor,bay.height,-bay.depth,0,-1,darkGranite,21)
    wall.fixture(l+.47,r-.42,bay.height-.046,bay.height,-1.48,-1.39,warm,34)
  }
  samilOffice(wall,offset,glazing)
}

function samilOffice(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit,depth,desks}=samilShop
  const l=left*w,r=right*w,a=doorLeft*w,b=doorRight*w
  wall.deck(l,r,floor,-depth,.46,paving,20)
  wall.deck(l-.04,r+.04,floor-.09,.46,.69,granite,21)
  wall.deck(l,r,soffit,-depth,.028,darkGranite,21,[...down])
  wall.surface(l,r,floor,soffit,granite,-depth,21)
  wall.side(l,floor,soffit,-depth,0,1,granite,21)
  wall.side(r,floor,soffit,-depth,0,-1,granite,21)
  for(const desk of desks) {
    const x=desk.left*w, y=desk.right*w
    wall.fixture(x,y,floor+.73,floor+.82,-desk.far,-desk.near,bronze,20)
    wall.fixture(x+.07,x+.11,floor,floor+.73,-desk.far,-desk.near+.07,charcoal)
    wall.fixture(y-.11,y-.07,floor,floor+.73,-desk.far,-desk.near+.07,charcoal)
    wall.fixture(x+.24,x+.57,floor+.82,floor+1.14,-desk.far+.26,-desk.far+.23+.085,charcoal)
  }
  for(const [start,end] of [[l+.055,l+(a-l)*.48],[l+(a-l)*.48+.051,a-.043],[b+.011,r-.022]]){
    wall.fixture(start-.022,start+.018,floor,2.72,.015,.093,aluminum)
    wall.fixture(end-.019,end+.019,floor,2.72,.015,.093,aluminum)
    wall.fixture(start,end,1.34,1.379,.014,.091,aluminum)
    if(glazing) wall.translucentPane(glazing,start,end,floor+.017,2.72,glass,.047,.47)
    else wall.surface(start,end,floor,2.72,glass,.048,22,.75)
    if(end-start>.85) wall.naksSign(start<l+.09?'samilWindowSales':'samilWindowStudio',offset,(start+end)*.5,.90,.101)
  }
  wall.fixture(l-.012,r+.011,2.71,2.77,-.008,.091,aluminum)
  wall.naksSign('samilPhone',offset,l+(a-l)*.24,1.69,.106)
  wall.fixture(l-.03,r+.024,2.795,3.51,.008,.156,blue,20)
  wall.naksSign('samilRealty',offset,l+(r-l)*.5,3.151,.163)
  for(let i=0;i<9;i++){
    const d=.05+i*.855/9,e=d+.855/9
    const s=(x:number)=>2.66+.233*Math.sqrt(Math.max(0,1-(x/.92)**2))
    wall.ramp(a-.14,r+.024,d,e,s(d),s(e),blue)
  }
  wall.naksSign('samilDoor',offset,b+.137,1.48,.107)
  wall.fixture(b-.055,b+.006,floor,2.65,.015,.10,aluminum)
  // The narrow door leaf is held open into the office.
  wall.side(b-.075,floor+.012,2.52,-.666,-.031,-1,blue,20)
  wall.fixture(b-.099,b-.055,1.26,1.56,-.634,-.598,aluminum)
  wall.fixture(w*.055-.087,w*.055+.087,6.61,9.1,.008,.72,blue,20)
  wall.naksSign('samilBlade',offset,w*.055,7.85,.738)
}

export function samhoCourt(batch:GeometryBatch,geo:Geography,pave:Pave,offset:number) {
  const {from,to,across,halfPier}=samhoGate
  const edge=(along:number,by=0)=>yeokgilPoint(along,across+by)
  pave([edge(15.42,.09),edge(43.51,.09),[-173.36,77.69],[-183.05,66.65],[-169.46,55.26]],.158,paving,20)
  pave([edge(from-halfPier,.02),edge(to+halfPier,.02),edge(to+halfPier,2.0),edge(from-halfPier,2.0)],.152,paving,20)
  const site=(u:number,v:number,lift=.15)=>{
    const [x,z]=yeokgilPoint(u,v)
    return new Site(batch,x,z,geo.meshHeight(x,z)+lift,...yeokgilAxis)
  }
  for(const [a,b] of samhoFence){
    const spans=Math.ceil((b-a)/2.25)
    for(let i=0;i<spans;i++) {
      const start=a+(b-a)*i/spans,end=a+(b-a)*(i+1)/spans
      const s=site((start+end)*.5,across),w=(end-start)*.5
      s.box(-w,w,-.127,.127,0,.465,masonry,21)
      s.box(-w,w,-.154,.16,.465,.529,grout,21)
      s.box(-w,w,-.037,.037,.555,.599,bronze)
      s.box(-w,w,-.041,.041,.916,.956,bronze)
      for(let u=-w+.1;u<w-.045;u+=.15) s.box(u-.012,u+.012,-.018,.018,.59,.925,bronze)
      if(i>0) site(start,across).box(-.124,.124,-.139,.137,.018,.997,masonry,21)
    }
  }
  for(const along of [from,to]){
    const s=site(along,across)
    s.box(-halfPier,halfPier,-.48,.48,0,1.54,grout,21)
    for(let i=0;i<11;i++){
      const y=.071+.132*i,d=i%3===0?.018:0
      s.box(-.467-d,.454+d,-.514,.508,y,y+.112,i%3===0?masonry:paving,21)
    }
    s.box(-.534,.535,-.558,.56,1.545,1.665,masonry,21)
    const tag=(label:'samhoGateName'|'samhoNumber',y:number,u:number)=>{
      const {width,height}=naksLabels[label]
      const id=offset+neighborhoodLabels.length+naksLabelKeys.indexOf(label)
      s.front(u-width*.5,u+width*.5,-.548,y-height*.5,y+height*.5,white,15,id,1)
    }
    s.box(-.124,.183,-.539,-.492,.31,1.37,dark,21)
    tag('samhoGateName',.846,.028)
    if(along===from) tag('samhoNumber',1.239,-.274)
  }
  for(const [u,v,span] of [[17.2,-5.53,1.78],[32.0,-5.72,1.74],[39.4,-5.78,2.03]]) {
    const s=site(u,v)
    s.box(-span*.5,span*.5,-.35,.35,0,.18,grout,21)
    s.box(-span*.47,span*.47,-.31,.31,.18,.228,pine,8)
    for(let i=0;i<14;i++) {
      const x=-span*.442+(span*.885*i)/14,z=.22*Math.sin(i*8.13),y=.34+.11*Math.sin(i*4.81)
      s.column(x,z,.222,y,.025,pine)
      s.column(x,z,y,y+.052,.064,flowerColors[i%flowerColors.length])
    }
  }
}

export function samilPaving(front:ShopFront,pave:Pave) {
  const {x,z,ax,az,width}=front
  const at=(a:number,d:number):Ground=>[x+ax*width*a-az*d,z+az*width*a+ax*d]
  const strip=(l:number,r:number,a:number,b:number,y:number,c:Color,k:number)=>pave([at(l,a),at(r,a),at(r,b),at(l,b)],y,c,k)
  strip(-.017,1.024,.08,2.68,.159,granite,36)
  strip(-.018,1.024,1.99,2.31,.178,yellow,9)
  strip(.573,.956,-.045,1.66,.168,paving,20)
  strip(.57,.955,1.41,1.50,.181,charcoal,6)
}
