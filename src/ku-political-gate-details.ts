import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { gatePanel, gatePanels, politicalGatePoint, politicalGatePole, politicalGateLamp } from './ku-political-gate-layout'

type Ground=(x:number,z:number)=>number
const granite=new Color('#b8afa0')
const cap=new Color('#d2c9ba')
const shadow=new Color('#675e53')
const iron=new Color('#404042')
const galvanized=new Color('#a8a59d')
const cable=new Color('#262629')
const stone=['#b6ada1','#aca498','#c1b9ab','#afa89c','#c8bdac'].map(c=>new Color(c))

export function pier(frame:Wall,u:number) {
  const center=-1.53
  const box=(half:number,bottom:number,top:number,tint:Color)=>
    frame.fixture(u-half,u+half,bottom,top,center-half,center+half,tint,21,9.35)
  box(.47,.28,.535,granite)
  box(.488,.535,.595,cap)
  box(.352,.595,3.49,shadow)
  // The four rusticated corners project past the smooth central flutes.
  for(const sx of [-1,1])for(const sd of [-1,1]){
    const x=u+.318*sx,d=center+.318*sd
    for(let row=0;row<26;row++){
      const y=.595+row*.093
      const r=.091+.004*((row*7+sx+sd+3)%4)
      frame.fixture(x-r,x+r,y,y+.089,d-r,d+r,stone[(row*3+sx+sd+5)%5],21,9.35)
    }
  }
  for(const [x,d,dx,dd] of [[u,center+.352,1,0],[u+.352,center,0,-1],
    [u,center-.352,-1,0],[u-.352,center,0,1]]) {
    // segment() chooses the right-hand normal in world coordinates.
    const side=frame.segment([x+dx*.5,d+dd*.5],[x-dx*.5,d-dd*.5])
    for(const [lo,hi] of [[.595,1.43],[1.55,2.23],[2.35,2.94]]){
      for(const a of [.345,.452,.559])side.fixture(a,a+.096,lo,hi,-.015,.035,granite,21,9.35)
      for(const a of [.185,.50,.815]){
        const half=a===.5 ? .152 : .108
        side.fixture(a-half,a+half,hi-.016,hi+.016,-.055,.132,cap,21,9.35)
        side.ramp(a-half,a+half,.028,.132,hi+.12,hi+.016,cap,1,a-half+.024,a+half-.024)
        for(const s of [-1,1])side.side(a+s*(half-.022),hi+.016,hi+.081,.027,.062,s,granite)
      }
    }
    for(let row=0;row<5;row++){
      const y=3.049+row*.086
      const cuts=row%2 ? [.145,.32,.65,.855] : [.145,.445,.855]
      for(let j=1;j<cuts.length;j++)side.fixture(cuts[j-1]+.002,cuts[j]-.002,y,y+.082,-.012,.018+(row+j)%3*.007,stone[(row+j)%5],21,9.35)
    }
    for(const a of [.21,.5,.79])side.fixture(a-.075,a+.075,3.477,3.55,-.117,.059,cap,21,9.35)
  }
}

export function gateUtilities(batch:GeometryBatch,ground:Ground) {
  const [u,d]=politicalGatePole,[v,e]=politicalGateLamp
  const [x,z]=politicalGatePoint(u,d),y=ground(x,z)
  const [bx,bz]=politicalGatePoint(u+1,d)
  const frame=new Wall(batch,[x,y,z],[bx,y,bz],[z-bz,0,bx-x],8.2)
  const point=(a:number,h:number,depth:number):Vertex=>{
    const [px,pz]=politicalGatePoint(u+a,d-depth)
    return [px,y+h,pz]
  }
  const wire=(path:Vertex[],radius=.012,color=cable)=>{
    for(let i=1;i<path.length;i++)tube(batch,path[i-1],path[i],radius,color,radius,6)
  }
  const lamp=v-u,front=d-e
  const wrap=new Color('#66505c')
  const amber=new Color('#e5b242')
  frame.round(0,0,.1,2.14,.148,.142,wrap)
  for(let i=0;i<23;i++)frame.round(0,0,.73+i*.06,.739+i*.06,.15,.15,iron)
  for(const h of [.55,1.38,2.04,3.93,4.11,5.67])frame.round(0,0,h,h+.035,.151,.151,galvanized)
  for(let i=0;i<2;i++){
    const h=.12+i*.27
    frame.face([[-.128,h],[.128,h+.32],[.128,h+.46],[-.128,h+.14]],.154,amber)
  }
  frame.round(lamp,front,-.08,6.67,.089,.066,galvanized)
  for(const h of [.19,.55,1.56,1.81,3.51,4.24])frame.round(lamp,front,h,h+.075,.096,.096,iron)
  for(const h of [.25,.61])frame.round(lamp,front,h,h+.135,.098,.098,amber)
  for(const [a,f,h,w,rise,tint] of [[0,.157,2.29,.32,.47,cap],[0,.15,4.78,.28,.61,granite],
    [lamp,front+.10,.88,.34,.65,galvanized]] as const){
    frame.fixture(a-w/2,a+w/2,h,h+rise,f-.098,f+.092,tint)
    frame.surface(a-w*.45,a+w*.45,h+.033,h+rise-.031,tint.clone().multiplyScalar(.86),f+.095,6)
    for(let i=0;i<5;i++)frame.surface(a-.089,a+.089,h+.05+i*.018,h+.057+i*.018,iron,f+.099,6)
    frame.fixture(a+w*.35,a+w*.39,h+.23,h+.30,f+.094,f+.11,iron)
  }
  frame.face([[lamp-.128,1.2],[lamp,1.39],[lamp+.128,1.2],[lamp,1.01]],front+.203,cap)
  frame.fixture(-.07,lamp+.06,1.91,1.98,-.045,.035,galvanized)
  wire([point(lamp,3.78,front),point(lamp+.16,3.89,front),point(lamp+.46,3.91,front)],.044,galvanized)
  frame.round(lamp+.46,front,3.82,3.89,.155,.165,cap)
  frame.round(lamp+.46,front,3.89,3.98,.168,.104,galvanized)
  for(let i=0;i<3;i++){
    const a=.05*i
    wire([point(a,2.3,.19),point(.21+a,2.04,.21),point(.22+a,1.77,.18),point(lamp,1.47,front+.08)])
    wire([point(-.1+a,4.81,.17),point(-.24+a,4.53,.18),point(-.22+a,4.34,.17),
      point(.10,4.27,.18),point(.18,4.49,.19),point(-.02+a,4.96,.21)])
    wire([point(.13,5.19+a,0),point(.15,4.14+a,.11),point(.09,2.73,.15)])
  }
}

// Individual level boards step up the slope. Their backing follows the side
// of the flower shop, rather than disappearing behind its brickwork.
export function gateNotices(batch:GeometryBatch,ground:Ground) {
  const slat=new Color('#504339'),plank=new Color('#473930'),frame=new Color('#352e2a'),soil=new Color('#574936')
  const trim=new Color('#cbc5b8'),grass=[new Color('#50632f'),new Color('#83864c'),new Color('#667337')]
  for(let i=0;i<gatePanels.length-1;i++){
    const {x,z,bx,bz,base,span,nx,nz}=gatePanel(i,ground)
    const wall=new Wall(batch,[x,base,z],[bx,base,bz],[nx,0,nz],2.76)
    wall.fixture(0,span,-.52,2.73,-.15,-.012,frame)
    for(let j=-4;j<25;j++){
      wall.surface(0,span,j*.109,j*.109+.103,j%3===1?slat:plank,0,6)
      for(let k=.16;k<span;k+=1.14)wall.surface(k,k+.009,j*.109+.04,j*.109+.049,galvanized,.002,6)
    }
    wall.fixture(0,span,2.72,2.76,-.17,.045,iron)
    wall.fixture(.01,span-.01,.765,2.225,0,.072,trim)
    if(i===1)for(const u of [.37,1.22,2.07]){
      wall.fixture(u-.02,u+.02,2.23,2.47,.04,.29,galvanized)
      wall.fixture(u-.094,u+.094,2.21,2.31,.25,.36,cap)
      wall.deck(u-.086,u+.086,2.207,.26,.35,granite,6,[0,-1,0])
    }
    // The low planting strip follows the pavement independently of the frames.
    const count=Math.ceil(span/.12),w=span/count
    for(let j=0;j<count;j++){
      const u=(j+.5)*w,t=u/span,h=ground(x+(bx-x)*t,z+(bz-z)*t)-base
      wall.fixture(j*w,(j+1)*w,h-.18,h+.31,0,.19,j%3===0?plank:frame)
      wall.fixture(j*w,(j+1)*w,h-.08,h+.12,.19,.224,granite,20)
      wall.deck(j*w,(j+1)*w,h+.314,0,.18,soil,6)
      for(let k=0;k<12;k++){
        const a=k*2.4+j,bend=.18*Math.sin(a),tip=h+.34+.13*Math.cos(a*3.7)
        const crown=h+.455+.066*Math.sin(1.7*a)
        const depth=.14+.13*Math.cos(a)
        const leaf=grass[(j+k)%3]
        wall.face([[u-.01,h+.31],[u+.01,h+.31],[u+bend*.6+.01,crown],[u+bend*.6-.01,crown]],depth,leaf)
        wall.face([[u+bend*.6-.01,crown],[u+bend*.6+.01,crown],[u+bend,tip],[u+bend,tip]],depth,leaf)
      }
    }
  }
}
