import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { crimsonStore as shop, storeFrame, storeIslands, storePoint } from './ku-centennial-layout'
import type { GeometryBatch,Vertex } from './meshes'
import { kuForecourtAggregate } from './ku-street-materials'

const stone=new Color('#b7b4ac'),cap=new Color('#cac7bf'),iron=new Color('#3a3937'),bronze=new Color('#76675a')
const dark=new Color('#25242a'),red=new Color('#941930'),wine=new Color('#5d1727'),glass=new Color('#37434a')
const warm=new Color('#f3eadd'),white=new Color('#faf9f6'),grey=new Color('#a3a2a0'),gold=new Color('#ccac6f')
const black=new Color('#151519'),slate=new Color('#2f364b'),silver=new Color('#b7bdc2')
const fabrics=[red,white,dark,red,slate,white]
const {left,right,depth,bay,door,floor}=shop

export function drawCrimsonStore(batch:GeometryBatch,sign:number) {
  const v=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=storePoint(u,d)
    return [x,floor+h,z]
  }
  const front=new Wall(batch,v(0,0,0),v(1,0,0),[-storeFrame.dz,0,storeFrame.dx],4.34)
  const box=front.fixture.bind(front)
  // Four metal sunshades and stone pilasters on the crosswalk side.
  for(let i=0;i<4;i++){
    const u=door+bay*i
    const a=u-1.22,b=u+1.22
    box(a,b,2.96,4.27,-.17,.08,stone,21,8)
    box(a-.05,b+.05,3.85,4,-.08,.28,cap,21,1)
    box(u-.12,u+.12,3.45,3.98,.08,.24,cap,21,1)
    for(let k=0;k<9;k++)box(a+.12+k*.264,a+.22+k*.264,3.74,3.86,.08,.18,cap)
    box(a,b,2.72,2.83,-.22,.86,bronze)
    for(const side of [-.86,.86]){
      box(u+side-.046,u+side+.046,2.62,2.74,-.21,.91,iron)
      box(u+side-.077,u+side+.077,2.61,2.78,.76,.89,bronze)
    }
    if(i===0) {
      front.shopfront(a,b,0,2.98,door,1.94,black,glass,-.19,true)
      box(a,b,2.46,2.79,.80,.885,wine)
      front.signFace(sign+2,2.42,.307,door,2.626,.89)
      for(const side of [-1,1]){
        const x=door+side*.96
        const leaf=front.segment([x,-.18],[x+side*.09,-1.13])
        leaf.glass(.03,.91,.06,2.39,glass,1,0,.44)
        for(const k of [0,.9])leaf.fixture(k,k+.046,0,2.42,-.036,.036,black)
        for(const h of [.03,.94,2.37])leaf.fixture(0,.94,h,h+.056,-.036,.036,h===.94?red:black)
        leaf.round(.78,-side*.073,.78,1.37,.022,.022,bronze)
      }
    } else {
      box(a,b,-.41,.84,-.34,.20,stone,21,1)
      front.glass(a,b,.82,3.01,glass,2,-.16,.46)
      for(const x of [a,u,b])box(x-.041,x+.041,.81,3.01,-.2,-.11,iron)
      box(a,b,2.34,2.42,-.2,-.1,iron)
      box(a-.12,b+.12,.76,.88,-.27,.31,cap,21,1)
    }
  }
  for(let i=0;i<=4;i++){
    const u=left+i*bay
    box(u-.38,u+.38,-.47,4.28,-.3,.21,stone,21,1)
    for(let j=0;j<11;j++)box(u-.39,u+.39,.04+j*.38,.40+j*.38,.21,.26,cap,21,1)
    box(u-.45,u+.45,3.05,3.35,.22,.39,stone,21,1)
    box(u-.14,u+.14,1.99,2.56,.26,.47,warm,14)
    for(const h of [1.98,2.14,2.33,2.53])box(u-.162,u+.162,h,h+.03,.25,.49,iron)
    for(const side of [-1,1])box(u+side*.137-.012,u+side*.137+.012,1.99,2.56,.44,.49,iron)
  }
  // Vertical display to the left of the door.
  box(4.81,5.47,-.09,1.57,.29,.57,iron)
  box(4.85,5.43,.06,1.52,.57,.58,new Color('#d9c8d6'))
  front.signFace(sign+6,.57,.28,5.14,1.16,.59)
  box(5.21,5.34,.82,.97,.58,.60,red)
  box(left,right,-.14,0,-depth,.24,grey)
  for(let i=0;i<16;i++)for(let j=0;j<10;j++){
    const l=left+.8*i,d=j*.75
    const tint=(i+j)%2===0?stone:cap
    batch.quad(v(l,d,.006),v(l,d+.746,.006),v(l+.796,d+.746,.006),v(l+.796,d,.006),
      tint,[0,1,0],kuForecourtAggregate,0,.746,.796)
  }
  box(left,right,0,3.25,-depth,-depth+.1,warm)
  for(const u of [left,right])box(u-.06,u+.06,-.2,3.26,-depth,0,warm)
  batch.quad(v(left,0,3.25),v(right,0,3.25),v(right,depth,3.25),v(left,depth,3.25),white,[0,-1,0],6)
  for(const d of [1.12,3.56,6.57]){
    box(left,right,3.16,3.23,-d-.043,-d+.043,silver)
    for(let i=0;i<9;i++){
      const u=left+.67+i*1.43
      front.round(u,-d,3.01,3.18,.071,.055,white)
      box(u-.073,u+.073,2.986,3.016,-d-.073,-d+.073,warm,14)
    }
  }
  // Visit Seoul 21491 and KU News 25459: lit shelves, mugs, framed
  // prints, clothing rails and open crimson gift boxes on white islands.
  const light=new Color('#ffdf98'),linen=new Color('#e3d6bf')
  box(left+.09,right-.09,.72,2.69,-7.46,-7.415,linen)
  box(left+.12,right-.12,2.611,2.68,-7.41,-7.22,light,14)
  for(const u of [left+.17,right-.17])box(u-.04,u+.04,.74,2.68,-7.40,-7.21,light,14)
  box(left+.1,right-.1,0,.72,-7.46,-7.04,white)
  for(let i=0;i<16;i++) {
    const a=left+.14+i*.78
    box(a,a+.766,.045,.69,-7.04,-7.01,warm)
    box(a+.33,a+.44,.58,.602,-7.012,-6.98,bronze)
  }
  for(const h of [.73,1.32,1.96,2.68]) {
    box(left+.11,right-.11,h,h+.043,-7.45,-7,white)
    box(left+.13,right-.13,h-.041,h,-7.09,-7.053,warm,14)
  }
  front.signFace(sign+3,3.94,.31,9.2,2.21,-7.07)
  for(let j=0;j<5;j++){
    const u=6+j*.84
    box(u-.29,u+.29,1.37,1.79,-7.34,-7.28,iron)
    box(u-.26,u+.26,1.40,1.76,-7.28,-7.27,white)
    for(let k=0;k<5;k++)box(u-.215+k*.09,u-.139+k*.09,1.46,1.61+(k%2)*.07,-7.27,-7.25,slate)
  }
  for(let i=0;i<33;i++) {
    const u=10.16+i*.22
    for(const [j,h] of [.78,1.37,2.01].entries()) {
      if(j===2 && i<6)continue
      const tint=fabrics[(i+2*j)%6]
      front.round(u,-7.16,h,h+.194,.062,.074,tint)
      front.round(u,-7.16,h+.194,h+.206,.076,.076,gold)
      if(tint!==white)front.signFace(sign+7,.088,.068,u,h+.10,-7.079)
      box(u+.06,u+.108,h+.049,h+.15,-7.184,-7.15,tint)
    }
  }
  for(const side of [-1,1]) {
    const clothing=side===-1?front.segment([left,-depth],[left,0]):front.segment([right,0],[right,-depth])
    for(const h of [.12,1.19,2.28])clothing.fixture(.46,7.1,h,h+.065,.09,.65,white)
    for(const h of [1.14,2.21]){
      clothing.fixture(.46,7.1,h-.03,h,.32,.36,bronze)
      clothing.fixture(.46,7.1,h+.01,h+.043,.59,.63,light,14)
    }
    for(let j=0;j<2;j++)for(let i=0;i<12;i++){
      const x=.76+i*.545,h=.31+1.07*j,tint=fabrics[(i+j*3)%6]
      clothing.fixture(x-.011,x+.011,h+.73,h+.83,.32,.34,bronze)
      clothing.fixture(x-.183,x+.183,h,h+.735,.28,.49,tint)
      for(const s of [-1,1])clothing.fixture(x+s*.206-.05,x+s*.206+.05,h+.407,h+.69,.28,.47,tint)
      clothing.fixture(x-.074,x+.074,h+.66,h+.74,.49,.501,bronze)
      clothing.signFace(sign+(tint===white?5:4),.305,.104,x,h+.47,.507)
    }
  }
  for(const [i,[u,d,w,h]] of storeIslands.entries()){
    const l=u-w/2,r=u+w/2,f=-d+h/2,b=-d-h/2
    box(l+.07,r-.07,.01,.83,b+.03,f-.03,i===0?red:white)
    box(l,r,.83,.91,b,f,i===0?red:white)
    for(let j=0;j<4;j++) {
      const a=l+.06+j*(w-.08)/4,z=a+(w-.08)/4-.036
      box(a,z,.912,.978,b+.06,f-.06,red)
      box(a+.028,z-.028,.978,.994,b+.09,f-.09,wine)
      for(let k=0;k<3;k++) {
        const t=b+.14+k*.27
        box(a+.045,z-.045,.994,1.046,t,t+.21,fabrics[(j+i+k)%6])
        box(a+.12,a+.14,1.046,1.052,t,t+.21,gold)
      }
      if(i!==0) {
        box(a,z,.977,1.3,b+.06,b+.096,wine)
        box(a+.05,z-.05,1.14,1.158,b+.096,b+.104,gold)
      }
    }
  }
}
