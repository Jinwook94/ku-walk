import { drawClippedCrown } from './ku-library-walk'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import { bohemianFloor,bohemianPoint,bohemianNormal,bohemianWidth as width,bohemianHeight as height,
  bohemianDepth as depth,bohemianPots,bohemianTables,garageRise as rise } from './ku-bohemian-layout'

type Sign=(key:Parameters<typeof anamSign>[0])=>number
const c=(s:string)=>new Color(s)
const brick=c('#a86049'),iron=c('#302e2d'),steel=c('#848488'),glass=c('#455960'),ivory=c('#ede3ce')
const stone=c('#aca79e'),gray=c('#736d69'),tile=c('#54443e'),wood=c('#79442b'),gold=c('#e5ae35')
const orange=c('#e56724'),black=c('#1b1918'),jade=c('#228882'),light=c('#ffeab7')

function windows(w:Wall,x:number,y:number,out:number,span:number){
  w.fixture(x,x+span,y,y+1.58,out,out+.052,iron)
  w.glass(x+.06,x+span-.06,y+.057,y+1.51,glass,1,out+.061,.37)
  w.fixture(x+span*.64,x+span*.64+.055,y,y+1.58,out,out+.092,iron)
  w.fixture(x-.04,x+span+.04,y-.05,y+.016,out,out+.113,steel)
}
function rail(w:Wall,a:number,b:number,y:number,out:number){
  for(let i=0;i<=4;i++)w.fixture(a,b,y+i*.235,y+i*.235+.026,out,out+.038,iron)
  for(let i=a;i<=b;i+=1.13)w.fixture(i,i+.033,y,y+.99,out,out+.044,iron)
}
function upper(w:Wall,sign:Sign){
  w.fixture(-.11,width+.1,2.98,3.26,-depth,.23,iron)
  w.surface(0,width,3.26,6.89,brick,-1,21,9.39)
  w.fixture(0,1.29,3.26,6.89,-1,0,brick,21,9.39)
  w.fixture(1.29,5.56,3.26,3.82,-1,0,brick,21,9.39)
  w.fixture(5.56,12.2,3.26,4.26,-1,0,brick,21,9.39)
  w.fixture(12.2,width,3.26,3.69,-1,0,brick,21,9.39)
  for(let i=0;i<10;i++){
    const x=1.29+i*1.09,y=i<4?3.82:4.26
    w.glass(x,x+1.09,y,6.78,glass,1,-.082,.24)
    w.fixture(x-.029,x+.033,y,6.8,-.18,-.007,iron)
    if(i===4||i===5){
      w.fixture(x,x+1.09,4.83,4.89,-.1,.32,iron)
      w.fixture(x,x+1.09,5.52,5.58,-.1,.01,iron)
      w.ramp(x,x+1.09,-.05,.32,5.56,4.86,glass)
      for(const a of [x,x+1.04])w.ramp(a,a+.05,-.06,.33,5.57,4.87,iron)
    }
  }
  w.signFace(sign('bornAgain'),2.04,.51,2.39,4.38,-.047)
  w.signFace(sign('yoga'),1.9,.72,4.49,4.36,-.048)
  w.round(12.57,-.5,3.26,6.9,.26,.26,stone)
  rail(w,12.22,width,3.7,-.06)
  const blade=w.segment([12.15,-.1],[12.15,.58])
  for(const facing of [blade,w.segment([12.15,.58],[12.15,-.1])]){
    facing.disc(.34,6.33,.056,.34,ivory)
    facing.disc(.34,6.33,.063,.304,jade)
    for(let j=0;j<6;j++){
      const a=j*Math.PI/3
      facing.disc(.34+Math.cos(a)*.136,6.33+Math.sin(a)*.136,.071,.066,ivory)
    }
  }
  w.fixture(-.16,width+.25,6.79,6.91,-depth,.39,iron)
  w.fixture(0,width,6.91,10.2,-depth,0,brick,21,9.39)
  w.fixture(0,6,10.2,height,-depth,-2.04,brick,21,9.39)
  w.fixture(6,9.9,10.2,height,-depth,-.81,brick,21,9.39)
  w.fixture(9.9,width,10.2,height,-depth,0,brick,21,9.39)
  w.fixture(4.4,9.9,10.2,13.47,-2.05,.12,steel)
  rail(w,0,4.4,10.21,-.08)
  rail(w,6,9.9,13.49,0)
  for(let i=0;i<7;i++)w.surface(4.4,9.9,10.31+i*.5,10.329+i*.5,gray,.126,6)
  for(const x of [5.02,6.1,7.66,8.74])windows(w,x,11.16,.13,.69)
  for(const x of [1,4.23,7.47,10.78]){
    for(const y of x>10?[7.78,11.16,14.32]:[7.78]){
      windows(w,x,y,0,1.65)
      w.fixture(x+1.65,x+2.07,y-.06,y+1.65,0,.15,steel)
      for(let i=1;i<4;i++)w.surface(x+1.65,x+2.07,y+i*.4,y+i*.4+.022,gray,.155,6)
    }
  }
  for(const y of [11.16,14.32])for(const x of [.64,3.12])windows(w,x,y,-2.04,1.7)
  windows(w,6.27,14.32,-.81,3.35)
  for(const side of [w.segment([0,0],[0,-depth]),w.segment([width,-depth],[width,0])]){
    side.surface(0,depth,3.27,6.8,brick,.001,21,9.39)
    for(const x of [2.34,5.36,8.03])for(const y of [4.37,7.78,11.16,14.32])windows(side,x,y,.008,1.41)
  }
  w.deck(0,width,height,-depth,-2.04,gray,6)
}

function cafe(w:Wall,g:GeometryBatch,sign:Sign){
  w.fixture(5.58,width,-.16,.045,-7,0,tile)
  w.fixture(5.58,width,.04,2.99,-7,-5.06,wood)
  w.fixture(5.58,5.73,-.2,3,-5.1,.048,iron)
  w.fixture(5.64,width,.04,2.92,-.135,-.1,stone)
  for(let i=0;i<85;i++){
    const y=.12+i*.033
    w.surface(5.72,width,y,y+.009,gray,-.09,6)
  }
  const letters=['coffeeC','coffeeO','coffeeF','coffeeF','coffeeE','coffeeE'] as const
  for(let i=0;i<7;i++){
    const x=5.65+i*1.11
    w.fixture(x-.037,x+.036,.04,3,-.13,.041,iron)
    w.translucentPane(g,x+.03,x+1.08,.1,2.94,glass,-.054,.24)
    if(i<6)w.signFace(sign(letters[i]),2.57,.96,x+.55,1.49,.008,true)
    else{
      w.signFace(sign('pluma'),.94,.39,x+.55,2.36,.008)
      w.signFace(sign('bohemian'),.97,.32,x+.55,.6,.008)
    }
  }
  for(const y of [.04,2.89])w.fixture(5.6,width,y,y+.093,-.11,.05,iron)
  for(const [u,r] of bohemianPots){
    const h=r*1.65
    w.round(u,.48,0,h,r*.68,r,u>11.9?iron:ivory,stone)
    w.round(u,.48,h,h+.028,r,r,tile)
    if(u<10)w.round(u,.48,h,h+r*1.91,.038,.024,wood)
    else w.leaves(u,.48,h,r*1.38,r*1.58)
  }
  for(const u of [6.6,9.18,13.32]){
    w.fixture(u-.12,u+.12,0,.51,.76,.99,stone,21)
    w.surface(u-.12,u+.12,.37,.4,gold,1,6)
  }
  for(const [u,d] of bohemianTables){
    w.round(u,-d,.04,.75,.12,.05,iron)
    w.round(u,-d,.75,.82,.37,.37,wood)
    for(const a of [u-.58,u+.58]){
      w.round(a,-d,.045,.44,.11,.065,iron)
      w.round(a,-d,.44,.5,.203,.203,tile)
    }
    w.round(u,-d,2.54,3,.012,.012,black)
    w.round(u,-d,2.36,2.55,.21,.05,light)
  }
  w.fixture(6.2,12.6,.05,1.15,-4.98,-4.49,tile)
  w.fixture(6.12,12.68,1.15,1.22,-5,-4.43,stone)
  const side=w.segment([width,-7],[width,0])
  for(const d of [0,1.6,3.02,4.71,7])side.fixture(7-d-.046,7-d+.043,0,3,-.11,.046,iron)
  for(const [a,b] of [[0,1.6],[3.02,4.71]])side.translucentPane(g,7-b,7-a,.06,2.88,glass,.005,.26)
  side.fixture(0,2.29,0,3,-.13,0,brick,21,9.39)
  side.fixture(2.29,7,2.51,3,-.14,.055,iron)
  // Open leaf against the jamb on the café side.
  w.translucentPane(g,12.21,width,.1,2.49,glass,-3,.22)
  for(const y of [.06,2.43])w.fixture(12.21,width,y,y+.072,-3.03,-2.97,iron)
  w.fixture(12.18,12.25,.07,2.5,-3.03,-2.97,iron)
  w.fixture(12.35,12.39,.89,1.41,-3.09,-2.91,steel)
}

function patio(w:Wall){
  w.fixture(width,15.65,-.26,0,-7,0,tile)
  w.fixture(15.53,15.65,0,1.58,-7,0,stone)
  w.fixture(width,15.65,0,2.93,-7,-4.71,stone)
  w.glass(13.61,15.1,.1,2.28,glass,1,-4.69,.11)
  w.fixture(14.32,14.37,0,2.28,-4.71,-4.65,iron)
  for(let i=0;i<8;i++){
    const x=15.4-i*.256
    w.fixture(x,x+.26,2.29+i*.174,2.48+i*.174,-5,-4.53,gray)
    w.fixture(x-.03,x+.26,2.46+i*.174,2.5+i*.174,-5,-4.48,wood)
    w.round(14.19,-.43-i*.54,.001,.011,.18,.18,wood)
  }
  for(let i=0;i<6;i++)w.fixture(15.04+i*.079,15.1+i*.079,.41,.47,-4.23,-.75,wood)
  for(const d of [.84,2.38,4.11])w.fixture(15.08,15.49,0,.42,-d-.041,-d+.04,iron)
  for(let i=0;i<4;i++){
    const x=15.46+i*.026
    w.fixture(x,x+.032,.49+i*.096,.561+i*.096,-4.21,-.76,wood)
  }
  for(const d of [.86,2.38,4.1])w.fixture(15.47,15.52,.4,.87,-d-.028,-d+.028,iron)
  w.fixture(15.36,15.74,1.56,1.62,-4.61,0,wood)
  for(const d of [.36,.93,1.53,2.63,3.32,3.91]){
    w.round(15.54,-d,1.62,1.89,.1,.15,d<1.6?ivory:tile)
    w.leaves(15.54,-d,1.89,d===.36?.71:.28,.28)
  }
  for(const x of [13.75,14.52]){
    w.fixture(x,x+.42,1.22,1.94,-4.68,-4.64,wood)
    w.surface(x+.02,x+.4,1.24,1.92,stone,-4.638,6)
    for(let i=0;i<6;i++)w.surface(x+.07,x+.35,1.31+i*.042,1.321+i*.042,tile,-4.632,6)
    w.disc(x+.21,1.73,-4.63,.12,wood)
  }
  const side=w.segment([width,-4.62],[width,0])
  for(const facing of [1,-1] as const)side.ramp(0,4.62,0,2.32,3.61,2.29,orange,facing)
  for(let i=0;i<=6;i++){
    const x=i*.764
    side.ramp(x,x+.044,0,2.33,3.58,2.26,iron,-1)
  }
  for(const x of [.04,4.58])side.round(x,2.16,0,2.4,.036,.036,iron)
  side.fixture(0,4.62,2.23,2.3,2.26,2.33,iron)
}

function garage(w:Wall,sign:Sign){
  w.fixture(-2.8,5.58,-.38,rise,-7,1,gray,21)
  w.fixture(-2.84,-2.74,rise,2.7,-7,0,stone)
  w.fixture(-2.8,0,rise,3,-7,-6.81,stone)
  w.fixture(0,5.58,rise,3,-depth,-5.06,gray)
  w.fixture(.12,.64,rise,3,-.69,-.01,stone,21)
  w.signFace(sign('house18'),.29,.21,.38,2.32,.018)
  w.glass(.85,2.86,rise,2.74,glass,1,-5.04,.17)
  w.fixture(1.83,1.89,rise,2.8,-5.07,-4.99,iron)
  for(const a of [-2.56,-.14,2.88,5.33])w.deck(a,a+.074,rise+.01,-5.01,0,ivory,6)
  for(const a of [0,5.07]){
    for(const x of [a,a+.52])w.round(x,.04,rise,rise+.69,.039,.039,iron)
    for(let i=0;i<4;i++)w.fixture(a+i*.13,a+i*.13+.132,rise+.64,rise+.72,0,.085,i%2?gold:black)
  }
  for(const a of [1.58,3.71])w.deck(a,a+.46,2.96,-2.94,-2.72,light,6,[0,-1,0])
}

export function bohemianMesh(batch:GeometryBatch,g:GeometryBatch,geo:Geography){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const y=bohemianFloor(ground)
  const point=(u:number,d:number,h=y):Vertex=>{const [x,z]=bohemianPoint(u,d);return [x,h,z]}
  const w=new Wall(batch,point(0,0),point(width,0),[bohemianNormal[0],0,bohemianNormal[1]],height)
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length??0)
  w.deck(0,width,2.98,-depth,.23,gray,6,[0,-1,0])
  w.fixture(5.58,width,0,3,-depth,-7,stone)
  w.fixture(0,.15,rise,3,-depth,-5,stone)
  upper(w,sign)
  cafe(w,g,sign)
  for(const [i,[u,r]] of bohemianPots.entries()){
    if(u<10)drawClippedCrown(batch,point(u,-.48,y+r*3.38),r*1.21,r*(i%2?1.8:1.49),i)
  }
  patio(w)
  garage(w,sign)
  w.fixture(5.58,15.65,-.47,0,0,1,stone,21)
  for(const [left,right,h] of [[-2.8,5.58,rise],[5.58,15.65,0]]){
    const edge=(u:number)=>point(u,-3,ground(...bohemianPoint(u,-3))+.046)
    for(let i=0;i<18;i++){
      const a=left+(right-left)*i/18,b=left+(right-left)*(i+1)/18
      batch.quad(edge(a),edge(b),point(b,-1,y+h),point(a,-1,y+h),gray,[0,1,0],4)
    }
  }
}
