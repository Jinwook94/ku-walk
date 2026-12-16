import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { anamSign } from './anam-signs'
import { politicalCuAlleyFixtures, politicalCuAlleyPoint } from './ku-political-lane-layout'

type Sign=(key:Parameters<typeof anamSign>[0])=>number
const violet=new Color('#8885bc'),shadow=new Color('#4b437a'),green=new Color('#ace23f')
const white=new Color('#eae8dc'),aluminium=new Color('#a3aaaa'),charcoal=new Color('#444241')
const dark=new Color('#252524'),pine=new Color('#246346'),rose=new Color('#955970')
const packets=['#bf4c34','#94a876','#f8e6bf','#eed065','#805885','#a5bed0','#dfd9c9'].map(s=>new Color(s))

export function cuFascia(wall:Wall,center:number,width:number,sign:Sign,street=false) {
  const l=center-width*.5,r=center+width*.5
  wall.fixture(l,r,2.59,3.55,-.02,.34,violet)
  wall.fixture(l,r,2.59,2.78,.336,.36,aluminium)
  const pill=(a:number,b:number,height:number,color:Color)=>{
    const radius=height*.5
    for(const [y,d,c] of [[3.106,.374,shadow],[3.155,.446,color]] as const){
      wall.fixture(a+radius,b-radius,y-radius,y+radius,.346,d,c)
      for(const u of [a+radius,b-radius])wall.disc(u,y,d,radius,c)
    }
  }
  const start=l+width*.12,end=start+1.37
  pill(start,end,.35,green)
  wall.signFace(sign('politicalCuNice'),1.16,.265,start+.685,3.155,.45)
  wall.fixture(end+.06,end+1.23,3.10,3.18,.34,.395,shadow)
  wall.signFace(sign('politicalCuLogo'),1.19,.48,end+.643,3.155,.455)
  const last=r-(street ? 1.98 : .37)
  pill(end+1.30,last,.34,green)
  if(street){
    pill(last+.08,last+.90,.32,white)
    wall.signFace(sign('politicalCuStore'),.68,.15,last+.49,3.155,.45)
  }
}

export function cuWindowDisplay(wall:Wall,sign:Sign) {
  wall.signFace(sign('politicalCuPoster'),1.36,1.98,3.95,1.27,.060)
  wall.fixture(4.14,8.91,.15,2.24,-.51,-.31,dark)
  // Door return, glazed notice panel and a folded metal corner column.
  wall.fixture(11.39,12.69,.08,2.60,-.02,.061,charcoal)
  wall.glass(11.46,12.60,.86,2.27,new Color('#516364'),2,.067,.77)
  wall.fixture(11.46,12.6,.20,.82,.06,.08,aluminium)
  wall.fixture(12.69,13.74,.08,2.59,-.035,.138,aluminium)
  wall.fixture(12.68,13.75,.09,.205,-.02,.156,charcoal)
  wall.signFace(sign('politicalCuPoster'),.53,.72,11.07,.72,.088)
  wall.disc(11.06,1.96,.092,.109,white)
  for(const a of [11.50,11.77,12.04,12.31]){
    wall.surface(a,a+.18,1.33,1.52,white,.084,42)
    wall.surface(a,a+.18,1.415,1.46,rose,.086,42)
  }
  for(const [i,[a,b]] of [[4.75,5.98],[6.56,7.53],[7.59,8.87]].entries()){
    for(let row=0;row<7;row++){
      const y=.30+row*.275
      wall.fixture(a,b,y,y+.033,-.32,-.073,aluminium)
      for(let col=0;col<7;col++){
        const w=(b-a)/7,u=a+(col+.5)*w,c=packets[(row*5+col+3*i)%packets.length]
        if(i===0){
          wall.disc(u,y+.143,-.109,.084,white)
          wall.disc(u,y+.143,-.105,.070,c)
          wall.disc(u-.018,y+.153,-.100,.039,packets[(row+col)%4])
          wall.surface(u-.04,u+.04,y+.11,y+.133,white,-.092,42)
        }else{
          wall.fixture(u-w*.425,u+w*.425,y+.036,y+.206,-.224,-.11,c,42)
          wall.surface(u-w*.34,u+w*.34,y+.088,y+.133,white,-.104,42)
        }
      }
    }
  }
  wall.fixture(6.03,6.52,.13,2.53,-.05,.116,aluminium)
  for(let i=0;i<7;i++)wall.surface(6.03,6.52,.85+i*.022,.857+i*.022,charcoal,.12,6)
}

export function cuColdCases(wall:Wall,sign:Sign,ground:(x:number,z:number)=>number,base:number){
  wall.ramp(.02,6.53,.32,1.85,2.59,2.18,rose)
  wall.fixture(.02,6.53,1.975,2.186,1.81,1.86,rose)
  for(const u of [.64,3.13,5.81])wall.signFace(sign('politicalCuShade'),.40,.16,u,2.08,1.865)
  for(const u of [.13,6.42])wall.ramp(u-.02,u+.02,.21,1.83,2.48,2.14,aluminium)
  for(const [i,{from:a,to:b,out,depth,high}] of politicalCuAlleyFixtures.entries()){
    const y=ground(...politicalCuAlleyPoint((a+b)*.5,out))-base+.19
    const back=out-depth*.5,front=out+depth*.5
    if(i===0){
      for(let row=0;row<12;row++){
        const h=y+row*high/12,tint=row===2 ? shadow : pine
        wall.fixture(a,b,h,h+.111,back,front,tint)
        for(let u=a+.033;u<b-.05;u+=.105)wall.surface(u,u+.062,h+.024,h+.081,dark,front+.003,6)
        const side=wall.segment([b,back],[b,front])
        for(let d=.02;d<depth-.05;d+=.095)side.surface(d,d+.06,h+.024,h+.081,dark,.004,6)
        wall.fixture(a-.01,b+.01,h+.10,h+.12,back-.01,front+.01,tint)
      }
      continue
    }
    wall.fixture(a,b,y,y+high,back,front,charcoal)
    if(i===2){
      wall.fixture(a+.03,b-.03,y+high-.23,y+high-.04,front,front+.02,green)
      wall.signFace(sign('politicalCuLogo'),.33,.15,(a+b)/2,y+high-.135,front+.025)
      wall.surface(a+.05,b-.05,y+.22,y+high-.27,dark,front+.01,6)
      for(let n=0;n<5;n++){
        const h=y+.26+n*.29
        wall.fixture(a+.05,b-.05,h,h+.025,front+.01,front+.043,aluminium)
        for(let j=0;j<6;j++){
          const u=a+.08+j*.127
          wall.surface(u,u+.098,h+.03,h+.20,packets[(j+2*n)%7],front+.027,42)
          wall.surface(u+.013,u+.085,h+.09,h+.149,white,front+.031,42)
          wall.surface(u+.023,u+.075,h+.20,h+.233,aluminium,front+.027,42)
        }
      }
      wall.fixture(a+.03,a+.065,y+.67,y+1.26,front+.04,front+.095,white)
    }else{
      wall.fixture(a,b,y+high-.11,y+high,back-.016,front+.025,aluminium)
      wall.signFace(sign('politicalIceCream'),.99,.29,(a+b)*.5,y+.46,front+.004)
      for(const u of [a+.05,(a+b)*.5+.018]){
        const end=u+(b-a)*.5-.071
        wall.deck(u,end,y+high+.007,back+.04,front-.035,dark,22)
        wall.fixture(u+.04,end-.04,y+high+.009,y+high+.04,front-.12,front-.078,aluminium)
      }
      if(i!==4){
        for(const u of [a+.04,b-.04])wall.fixture(u-.018,u+.018,y+.92,y+1.91,back,back+.56,dark)
        for(const h of [1.12,1.46,1.80])wall.fixture(a,b,y+h,y+h+.044,back,back+.55,dark)
      }
    }
  }
}
