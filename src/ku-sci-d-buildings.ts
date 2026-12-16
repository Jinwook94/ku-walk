import {lettering} from './ku-sci-d-letters'
import {Color,ShapeUtils,Vector2} from 'three'
import {Wall} from './gwanak-facades'
import type {ScienceContext} from './ku-sci-types'
import {future,jung,posts,woo,world,local,type Point} from './ku-sci-d-layout'
import {tube} from './traffic-fixtures'

const stone=new Color('#d2cec5'),metal=new Color('#7c8383'),smoke=new Color('#32434a')
const steelBlue=new Color('#486268')
const jade=new Color('#5e9594'),blue=new Color('#467490'),slate=new Color('#3d5d74')
const white=new Color('#e3e0d9')
export function face(ctx:ScienceContext,a:Point,b:Point,base:number,height:number){
  const [x,z]=world(...a),[X,Z]=world(...b),w=Math.hypot(X-x,Z-z)
  return new Wall(ctx.tile((x+X)/2,(z+Z)/2),[X,base,Z],[x,base,z],[(Z-z)/w,0,(x-X)/w],height)
}
function windows(w:Wall,n:number,levels:number,step:number,bottom=0){
  const bay=w.width/n
  for(let i=0;i<n;i++)for(let j=0;j<levels;j++){
    const mid=bay*(i+.5),y=bottom+j*step
    w.surface(mid-bay*.25,mid+bay*.25,y+.92,y+step-.94,slate,.032,22,.22)
  }
}
function doors(w:Wall,x:number){
  for(let i=-2;i<2;i++){
    const a=x+i*1.06
    w.fixture(a,a+1.05,0,2.65,.08,.16,metal)
    w.surface(a+.055,a+.995,.11,2.58,smoke,.176,22,.28)
    w.fixture(a+.88,a+.908,.84,1.63,.18,.27,white)
  }
}
function roof(ctx:ScienceContext,r:Point[],y:number){
  const batch=ctx.tile(...world(...r[0]))
  // Subdivide the outline at reflex vertices, including the notch at Woojung.
  const pts=r.map(p=>world(...p))
  for(const [a,b,c] of ShapeUtils.triangulateShape(pts.map(([x,z])=>new Vector2(x,z)),[])){
    const p=(i:number):[number,number,number]=>[pts[i][0],y,pts[i][1]]
    batch.tri(p(c),p(b),p(a),metal,[0,1,0],6)
  }
}
export function drawBuildings(ctx:ScienceContext){
  // The eastern teaching podium follows the street, the upper labs turn
  // back towards Future. No proxy for the removed service buildings.
  const tower:Point[]=[[8.4,24],[61,24],[61,38],[30,38],local(-609,584),local(-609,599),local(-649,599),[8.4,47]]
  const roofLine=47.05
  roof(ctx,tower,71.55)
  tower.forEach((p,i)=>{
    const w=face(ctx,p,tower[(i+1)%tower.length],roofLine,24.5),l=w.width
    w.surface(0,l,0,24.5,stone,0,20,8.2)
    const n=Math.max(2,Math.round(l/1.62))
    windows(w,n,6,3.98)
    for(let j=1;j<n;j++){
      const a=l*j/n
      // The backing wall and roof already close the fins.
      w.surface(a-.12,a+.12,0,24.5,white,.32,6)
      w.segment([a-.12,0],[a-.12,.32]).surface(0,.32,0,24.5,white,0,6)
      w.segment([a+.12,.32],[a+.12,0]).surface(0,.32,0,24.5,white,0,6)
    }
    w.fixture(0,l,24.44,24.52,-.3,.35,metal)
  })
  for(const ring of [future,woo,jung]){
    const isJ=ring===jung,isW=ring===woo
    const base=isJ?30.05:isW?35:31.13,h=isJ?17:isW?23.4:24.9
    roof(ctx,ring,base+h)
    ring.forEach((p,i)=>{
      const w=face(ctx,p,ring[(i+1)%ring.length],base,h),l=w.width
      if(isJ&&i===5){
        w.surface(0,l,-6,0,stone,0,20)
        w.surface(0,l,6.8,h,stone,0,20)
      }else w.surface(0,l,-6,h,stone,0,20,8.2)
      if(isW){
        if(i===5||i===4||i===1){
          w.glass(.48,l-.48,3.85,19.45,jade,12,.06,.22)
          for(let u=.48;u<l-.4;u+=1.15){
            w.surface(u,u+.048,3.77,19.52,metal,.25,6)
            w.segment([u,.06],[u,.25]).surface(0,.19,3.77,19.52,metal,0,6)
          }
          w.glass(.8,l-.8,.08,3.48,smoke,2,.08,.25)
          if(i===5){doors(w,l-5.2);w.fixture(l-8,l-2,3.22,3.52,.12,2.1,metal)}
          w.glass(.9,l-.9,20,22.82,jade,2)
        }else windows(w,Math.max(1,Math.round(l/3)),6,3.85)
      }else if(!isJ){
        if(i===9){
          for(const a of [1.4,3.6,5.8,11.2,13.4,15.6])for(let j=0;j<5;j++){
            const y=j*4.56
            w.surface(a-.44,a+.44,y+1.12,y+3.14,slate,.045,22,.24)
          }
          w.glass(6.94,10.06,.23,23.8,blue,13,.08,3)
          for(let z=1;z<21;z+=1.05)w.surface(0,17,z,z+.016,metal,.012,6)
          for(let a=1.1;a<17;a+=1.18)w.surface(a,a+.016,0,21,metal,.012,6)
          for(const a of [6.91,7.99,9.01,10.08])w.fixture(a,a+.053,.16,23.7,.09,.26,white)
          w.fixture(-1,18,24.8,25.15,-16,1.35,metal)
          w.round(8.5,-7.5,20.9,24.78,8.34,8.34,blue,slate,22)
          w.glass(.8,l-.8,21,24.2,blue,2,.11)
        }else if(i===0){
          for(const a of [1,3.3,5.6,7.9])for(let j=0;j<5;j++)
            w.surface(a,a+1.06,j*4.56+1,j*4.56+3.18,slate,.05,22,.2)
          w.glass(11.3,20.4,.06,23.8,slate,9,.04,.22)
          w.glass(21.6,l-1,4,20.6,blue,23,.05,3)
          for(let y=4;y<21;y+=.74)w.surface(21.55,l-.97,y,y+.048,white,.215,6)
          w.fixture(10,21,24.7,25.16,-17,1.3,metal)
          w.glass(21.6,l-1,21,23.25,slate,2)
          w.glass(21.6,l-1,.15,3.83,smoke,1)
          doors(w,16)
          w.fixture(11,21,3.1,3.44,.15,2.6,metal)
        }else windows(w,Math.max(1,Math.round(l/3)),6,4.13)
      }else{
        if(i===5){
          // Recessed lobby behind the screen-door glass shader.
          w.deck(0,l,.02,-3.2,.03,metal,20)
          w.deck(0,l,6.71,-3.2,.04,smoke,6,[0,-1,0])
          w.glass(0,l,0,6.81,slate,3,-3.15,.63)
          for(let k=0;k<10;k++){
            const x=1.8+k*2
            w.fixture(x,x+.12,6.57,6.62,-3,-.25,white,14)
          }
          w.surface(0,l,.04,6.79,new Color('#274f54'),.05,13)
          for(let a=0;a<l;a+=1.16)w.fixture(a,a+.06,0,6.79,-.11,.08,smoke)
          for(const y of [.08,2.74,3.42,4.95,6.64])w.fixture(0,l,y,y+.079,-.06,.107,smoke)
          // Low glass returns stop before the door opening. A second see-through
          // skin would compound the screen-door mask and hide the lobby.
          w.surface(.2,12,.16,3.42,new Color('#35676c'),.057,22,1.7)
          for(let a=1.16;a<l;a+=1.16)w.surface(a,a+.046,3.48,6.54,metal,.115,6)
          for(let a=3;a<20;a+=2.32)w.fixture(a,a+.07,4.97,5.06,-3,.02,steelBlue)
          w.fixture(14.73,19.26,2.72,2.89,.12,.71,smoke)
          w.surface(14.74,19.25,2.89,3.38,slate,.23,22,3)
          w.fixture(12.55,12.76,0,6.68,-2.15,-1.96,white)
          doors(w,17)
          w.fixture(0,l,6.59,16.9,.04,5.36,blue)
          w.glass(.03,l-.03,6.61,16.86,new Color('#61a3cc'),9,5.39,3.6)
          w.deck(0,l,6.58,.05,5.37,new Color('#263238'),6,[0,-1,0])
          for(const d of [1.45,3.21,4.99]){
            w.fixture(0,l,6.425,6.47,d,d+.067,smoke)
            for(const x of [5.4,11.9,17])w.fixture(x,x+.41,6.404,6.43,d,d+.11,white,14)
          }
          // Open-bottom fins only need their visible side, lower edge and front.
          for(let a=.06;a<l;a+=.18){
            w.surface(a,a+.044,6.48,6.57,metal,5.35,6)
            w.deck(a,a+.044,6.48,.15,5.35,metal,6,[0,-1,0])
            w.segment([a,.15],[a,5.35]).surface(0,5.2,6.48,6.57,metal,0,6)
          }
          w.fixture(-.4,l+.4,16.91,17.2,-.02,5.9,metal)
          w.fixture(22.3,l,0,6.92,.1,2.25,stone,20,8.2)
          w.fixture(.1,2.6,0,6.92,.1,2.25,stone,20,8.2)
          w.fixture(13.35,14.95,0,1.02,2.15,2.64,stone)
          for(const a of [19.7,20.85]){
            w.fixture(a,a+.93,.43,.5,.3,.82,metal)
            w.fixture(a,a+.93,.49,1.07,.29,.34,metal)
            for(const x of [a+.06,a+.83])w.fixture(x,x+.04,0,.43,.36,.78,smoke)
          }
          w.surface(13.47,14.83,.45,.58,metal,2.65,6)
          w.fixture(13.27,15.02,0,.14,2,2.77,metal)
          lettering(w,'JUNG WOONOH IT & GENERAL EDUCATION CENTER',10.96,6.64,.284,5.48)
          for(const a of [2,3.2,4.4,11.9,17.9]){
            w.fixture(a,a+1.04,11.46,11.57,5.41,5.72,smoke)
            w.ramp(a,a+1.04,5.41,5.72,12.35,11.57,slate)
          }
        }else if(i===2){
          for(let j=0;j<2;j++)for(let k=0;k<13;k++){
            const a=k*l/13+.4
            const y=j*4+.95
            // One frame grid per opening. Avoid a second coincident grid from Wall.glass.
            w.surface(a,a+3.55,y,y+2.65,new Color('#49727c'),.05,22,3)
            for(const x of [a,a+3.47])w.fixture(x,x+.07,y,y+2.65,.06,.21,smoke)
            w.fixture(a,a+3.55,y+2.65,y+2.74,.04,.19,metal)
            for(const t of [0,1.77,3.5])w.surface(a+t,a+t+.058,y,y+2.65,smoke,.22,6)
            w.surface(a,a+3.56,y+1.36,y+1.44,metal,.09,6)
            w.surface(a,a+3.56,y-.09,y,smoke,.11,6)
            w.deck(a,a+3.56,y,.03,.16,metal,6)
          }
          for(let a=.1;a<l;a+=1.15)w.surface(a,a+.017,0,8.48,metal,.013,6)
          for(let y=1;y<8.5;y+=1)w.surface(0,l,y,y+.014,metal,.014,6)
          w.fixture(0,l,8.6,8.85,-.03,.23,metal)
          windows(w,17,1,4.2,11)
        }else{
          w.glass(.2,l-.2,6.9,16.9,blue,8,.06,3)
          const bays=Math.max(1,Math.round(l/4.6))
          windows(w,bays,2,3.44)
          // Return the curtain wall along the inner south elevation.
          if(i===3||i===4){
            const bay=l/bays
            for(let j=0;j<bays;j++){
              const a=(j+.25)*bay,b=a+bay/2
              for(const y of [.92,4.36]){
                w.fixture(a-.06,b+.06,y-.085,y,.03,.2,metal)
                w.surface((a+b)/2-.032,(a+b)/2+.032,y,y+1.58,smoke,.066,6)
              }
            }
            for(const y of [6.82,11.58,16.86])w.fixture(0,l,y,y+.13,.02,.27,steelBlue)
            for(let j=1;j<bays*3;j++){
              const a=j*bay/3
              w.fixture(a-.035,a+.035,6.96,16.86,.1,.24,metal)
            }
          }
        }
      }
    })
  }
  for(const [u,v] of posts){
    const [x,z]=world(u,v)
    tube(ctx.tile(x,z),[x,30.05,z],[x,37.1,z],.48,white,.48,16)
  }
}
