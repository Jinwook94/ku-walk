import { Color } from 'three'
import type { GeometryBatch,Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { futureRail, futureSunken, futurePlazaPoint, sunkenLevel } from './ku-future-front-layout'

const granite=new Color('#989691'),tread=new Color('#aeaba4'),edge=new Color('#d6d1c3')
const steel=new Color('#878986'),jamb=new Color('#333b40'),pane=new Color('#384953')
const dark=new Color('#575a5b'),yellow=new Color('#cea33d')

export function drawFutureSunken(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const {left,split,top,turn,foot,upper,lower,base}=futureSunken
  const {right,back,front}=futureRail
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=futurePlazaPoint(u,d)
    return [x,base+h,z]
  }
  const [x,,z]=at(0,0,0),[a,,b]=at(0,1,0)
  const level=(step:number)=>sunkenLevel(step,terrain)-base
  const high=level(0),mid=level(upper)
  const wall=new Wall(batch,at(0,0,0),at(36,0,0),[a-x,0,b-z],high)
  // Continuous retaining walls end inside the bases of the glass guardrails.
  wall.fixture(left-.10,left,-.12,high+.12,back,top,granite,21)
  wall.fixture(left,right,-.12,high,back-.09,back,granite,21)
  wall.fixture(right,right+.09,-.12,high,back,front,granite,21)
  wall.fixture(split,right,-.12,high,front,front+.09,granite,21)
  wall.fixture(split,split+.08,-.12,high,front,top,granite,21)
  wall.deck(left,split,mid,back,turn,tread,8)
  wall.deck(foot,right,0,back,turn,tread,8)
  wall.deck(split,right,0,turn,front,tread,8)
  const run=(top-turn)/upper,going=(foot-split)/lower
  for(let i=0;i<upper;i++) {
    const d=top-i*run,y=level(i+1)
    if(d-run<front) wall.fixture(split,split+.08,-.12,y+.15,d-run,Math.min(d,front),granite,21)
    wall.deck(left,split,y,d-run,d,tread,21)
    wall.surface(left,split,y,level(i),dark,d,21)
    wall.deck(left,split,y+.003,d-run,d-run+.038,edge,21)
  }
  for(let i=0;i<lower;i++) {
    const u=split+i*going,y=level(upper+i+1)
    wall.deck(u,u+going,y,back,turn,tread,21)
    wall.side(u,y,level(upper+i),back,turn,1,dark,21)
    wall.deck(u+going-.038,u+going,y+.003,back,turn,edge,21)
    wall.fixture(u,u+going,-.04,y+.09,turn,turn+.08,granite,21)
  }
  // Slim steel rails follow each flight, including the intermediate landing.
  const rail=(p:Vertex,q:Vertex,r=.028)=>tube(batch,p,q,r,steel,r,7)
  for(const u of [left+.105,split-.10]) {
    rail(at(u,top,high+.88),at(u,turn,mid+.88))
    if(u>left+.2) rail(at(u,top,high+.54),at(u,turn,mid+.54),.018)
    for(let i=0;i<upper;i+=3) {
      const d=top-(i+.5)*run,y=level(i+1)
      rail(at(u,d,y),at(u,d,y+.88+(high-mid)/upper*.5),.019)
    }
  }
  rail(at(left+.105,turn,mid+.88),at(left+.105,back+.12,mid+.88))
  rail(at(left+.105,back+.12,mid+.88),at(split,back+.12,mid+.88))
  for(const d of [back+.12,turn-.07]) {
    rail(at(split,d,mid+.88),at(foot,d,.88))
    for(let i=0;i<lower;i+=2) {
      const u=split+(i+.5)*going,y=level(upper+i+1)
      rail(at(u,d,y),at(u,d,y+.88+mid/lower*.5),.02)
    }
  }
  for(const h of [.35,.62]) rail(at(split,turn-.07,h+mid),at(foot,turn-.07,h),.016)
  rail(at(split-.10,turn,mid+.88),at(split,turn-.07,mid+.88))
  for(const d of [turn,back+.12]) rail(at(left+.105,d,mid),at(left+.105,d,mid+.88),.021)
  for(const h of [0,.88]) rail(at(left+.105,turn,mid+h),at(left,turn,mid+h),.019)
  wall.deck(split+.1,right-.1,.007,front-.8,front-.64,dark,6)
  for(let u=split+.13;u<right-.12;u+=.084)
    wall.deck(u,u+.022,.011,front-.8,front-.64,steel,6)
  for(let i=0;i<2;i++) {
    wall.deck(left+.2,split-.2,high+.015,top+.08+i*.26,top+.32+i*.26,yellow,58)
    wall.deck(foot+.06+i*.26,foot+.30+i*.26,.014,back+.1,turn-.1,yellow,58)
  }
  // Glazed lower landing. The space beyond is not surveyed.
  const entry=wall.segment([split,front-.03],[right,front-.03])
  entry.surface(0,entry.width,0,2.87,pane,0,22,1.6)
  const c=entry.width/2
  for(const offset of [-c,-1.03,0,1.03,c])
    entry.fixture(c+offset-.037,c+offset+.037,0,2.87,0,.07,jamb)
  for(const y of [.02,2.24,2.8]) entry.fixture(0,entry.width,y,y+.07,0,.08,jamb)
  for(const u of [c-.12,c+.12]) entry.fixture(u-.017,u+.017,.74,1.33,.065,.15,steel)
  entry.fixture(0,entry.width,2.87,3.03,0,.55,dark)
  entry.deck(0,entry.width,2.87,0,.55,granite,21,[0,-1,0])
}
