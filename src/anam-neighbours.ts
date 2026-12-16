import {cjDivider,cjLeft,cjRight,cjPierHalf,cjPiers,cjLocal,cjSoffit} from './anam-cj-layout'
import {Color} from 'three'
import type {Wall} from './gwanak-facades'

// Keep the surveyed footprints, terrain skirts and roof lines. These are
// exterior elevations only. No portals through residential or service doors.
const groups=new Map([
  ['안암학사 남학생동 2동','ribbon'],['안암학사 여학생동','ribbon'],['안암학사 고시동','ribbon'],
  ['CJ International House','cj'],['안암인터내셔널하우스','brick'],['안암학사 글로벌하우스','global'],
  ['승가원','care'],['어린이집','care'],['연화어린이집','care'],['불교상담개발원','red-scaffold'],
])
// Anonymous polygons retain the original footprint and collision. Match
// their first vertex, since baking and filtering change array indices.
const plots=new Map([
  ['-667,8.5','temple'],['-640.8,-17.7','temple'],['-617.3,-23.3','brick'],
  ['-613,94.5','scaffold'],['-479.9,224','garage'],['-517.1,97.8','garage'],
  ['-512.3,107.2','brick'],['-472.5,126.1','ribbon'],
])
export function neighbourStyle(name:string,p:number[]){
  if(name)return groups.get(name)
  if(p[0]>=-668&&p[0]<=-472&&p[1]>=-24&&p[1]<=224)return plots.get(p[0]+','+p[1])
}
const cream=new Color('#dad3bc'),brick=new Color('#ad6649'),base=new Color('#817d75')
const recess=new Color('#293135'),glass=new Color('#455e66'),teal=new Color('#376c70')
const frame=new Color('#b0b8b6'),coping=new Color('#47484a'),tan=new Color('#c8ab8c')

export function neighbourWall(w:Wall,style:string,levels:number,bottom:number,x:number,z:number,qx:number,qz:number,datum:number){
  const {width:l,height:h}=w
  const modern=style==='cj'||style==='global'
  const band=style==='ribbon'||style==='care'
  const stone=style==='temple'
  const body=band?cream:stone?tan:style==='global'?frame:brick
  if(style==='cj'&&cjThroughWall(w,x,z,qx,qz,datum,bottom,levels))return
  w.surface(0,l,Math.min(bottom,0),h,body,0,band?21:6)
  w.panel(0,l,Math.min(bottom,-.15),.48,style==='care'?brick:base,.05)
  w.panel(0,l,h-.24,h+.04,stone?coping:cream,.16)
  if(l<2||levels<1)return
  if(style==='scaffold'||style==='red-scaffold'){
    // The Sep 2026 panorama shows both sites under construction. Only
    // the uphill shell has its red masonry courses in place.
    w.surface(0,l,.2,h-.25,style==='scaffold'?base:brick,.07,21)
    for(let u=.65;u<l-1.8;u+=3.27)for(let j=0;j<levels;j++){
      const low=h*j/levels+.6
      w.surface(u,u+1.79,low,low+1.61,recess,.1,6)
    }
    w.panel(0,l,3.55,4.81,new Color('#588681'),.21)
    for(let u=.12;u<l;u+=1.8)w.panel(u-.04,u+.04,0,h+.57,frame,.29)
    for(let y=1.7;y<h;y+=1.7)w.panel(0,l,y,y+.12,coping,.32)
    w.panel(0,l,Math.min(-.18,bottom),2.44,frame,.39)
    for(let u=.12;u<l;u+=.58)w.panel(u-.013,u+.013,-.13,2.44,base,.418)
    return
  }
  if(style==='garage'){
    w.panel(.28,l-.28,.09,h-.45,base,.05)
    for(let y=.2;y<h-.5;y+=.23)w.panel(.28,l-.28,y,y+.034,frame,.08)
    w.panel(.11,l-.11,h-.45,h-.27,coping,.37)
    return
  }
  const bays=Math.max(1,Math.floor(l/(band?2.6:3.3))),pitch=l/bays,rise=h/levels
  const core=modern&&bays>=6?Math.floor(bays/2):-1
  for(let j=0;j<levels;j++){
    const low=j*rise+.85,high=(j+1)*rise-.58
    if(band){
      w.panel(.14,l-.14,low-.09,high+.08,recess,.025)
      w.panel(0,l,high+.08,high+.25,cream,.17)
    }
    for(let i=0;i<bays;i++){
      const x=(i+.5)*pitch
      if(i===core)continue
      const r=pitch*(band?.445:stone?.27:.32)
      const door=j===0&&bays>=4&&i===(core<0?1:core-1)
      const sill=door?.16:low
      w.panel(x-r-.06,x+r+.06,sill-.06,high+.06,band?frame:recess,.055)
      w.panel(x-r,x+r,sill,high,(i+j)%4===1?teal:glass,.068)
      w.panel(x-.034,x+.034,sill,high,frame,.08)
      if(door)w.panel(x-r-.26,x+r+.26,high+.1,high+.31,coping,.93)
    }
  }
  if(core>=0){
    const a=core*pitch,b=a+pitch
    w.panel(a,b,0,h,base,.12)
    w.panel(a+.37,b-.37,.5,h-.23,teal,.15)
    for(let j=1;j<levels;j++)w.panel(a,b,j*rise-.09,j*rise+.09,frame,.19)
  }
}

// The south wing spans two lanes. Cut both elevations in the same local
// frame, then build the soffit and supports once, from the street end.
function cjThroughWall(w:Wall,x:number,z:number,qx:number,qz:number,datum:number,bottom:number,levels:number){
  const a=cjLocal(x,z),b=cjLocal(qx,qz)
  if(Math.min(a.u,b.u)>cjLeft||Math.max(a.u,b.u)<cjRight)return false
  const street=Math.max(Math.abs(a.v),Math.abs(b.v))<.1
  if(!street&&Math.max(Math.abs(a.v-12.4),Math.abs(b.v-12.4))>.3)return false
  const {width:l,height:h}=w,ceiling=cjSoffit-datum
  const u=(t:number)=>(t-a.u)*l/(b.u-a.u)
  const left=Math.min(u(cjLeft),u(cjRight)),right=Math.max(u(cjLeft),u(cjRight))
  const low=Math.min(bottom,-1.1)
  w.surface(0,l,ceiling,h,brick,0,23)
  w.panel(0,l,ceiling,ceiling+.34,frame,.22)
  w.panel(0,l,h-.2,h+.03,coping,.15)
  for(const [start,end] of [[0,left],[right,l]]){
    w.surface(start,end,low,ceiling,brick,0,23)
    w.panel(start+.21,end-.21,ceiling-1.46,ceiling-.32,recess,.04)
    w.panel(start,start+.2,low,ceiling,frame,.08)
  }
  const n=Math.round(l/2.93),rise=(h-ceiling)/(levels-1)
  for(let i=0;i<n;i++)for(let j=1;j<levels;j++){
    const center=(i+.5)*l/n,y=ceiling+(j-.52)*rise
    w.panel(center-.61,center+.61,y-.84,y+.86,frame,.04)
    w.panel(center-.54,center+.54,y-.77,y+.78,glass,.06)
    w.panel(center-.58,center+.58,y-.42,y-.36,frame,.09)
    w.panel(center-.69,center+.69,y+.79,y+.93,cream,.21)
  }
  if(!street)return true
  w.deck(left,right,ceiling,-12.56,0,frame,6,[0,-1,0])
  for(const t of [cjLeft,cjRight]){
    const front:[number,number]=[u(t),0],rear:[number,number]=[u(t),-12.5]
    const side=t===cjLeft?w.segment(rear,front):w.segment(front,rear)
    side.surface(0,side.width,low,ceiling,brick,0,23)
    side.panel(.25,side.width-.25,ceiling-1.48,ceiling-.32,recess,.04)
    for(let d=1;d<12;d+=2.4)side.panel(d,d+.24,low,ceiling,base,.09)
  }
  for(const depth of cjPiers){
    const r=cjPierHalf,c=u(cjDivider)
    const corners:[number,number][]=[[c+r,-depth+r],[c-r,-depth+r],[c-r,-depth-r],[c+r,-depth-r]]
    for(let i=0;i<4;i++){
      const side=w.segment(corners[i],corners[(i+1)%4])
      side.surface(0,side.width,low,ceiling,base,0,21)
    }
  }
  for(const d of [1.4,4.6,7.8,11]){
    for(const t of [8.4,13.32])w.deck(u(t)-.37,u(t)+.37,ceiling-.04,-d-.22,-d+.22,cream,14,[0,-1,0])
  }
  return true
}
