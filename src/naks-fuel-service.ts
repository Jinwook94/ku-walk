import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { naksWash } from './naks-station-layout'
import { naksLabelKeys, naksLabels, neighborhoodLabels } from './neighborhood-labels'
import type { Site } from './sadang-landmarks'

const stone = new Color('#babeb9'), trim = new Color('#999f98')
const joint = new Color('#949994'), glass = new Color('#375153'), frame = new Color('#3f4c4c')
const teal = new Color('#0b8796'), blue = new Color('#387396'), cloth = new Color('#969180')
const dark = new Color('#292e2c'), steel = new Color('#7c8684'), white = new Color('#e4e7de')
const curb = new Color('#8d9088'), yellow = new Color('#cda03b'), evGreen = new Color('#448b76')

function decal(site:Site,offset:number,key:keyof typeof naksLabels,u:number,v:number,y:number) {
  const {width,height}=naksLabels[key]
  const style=offset+neighborhoodLabels.length+naksLabelKeys.indexOf(key)
  site.front(u-width*.5,u+width*.5,v,y-height*.5,y+height*.5,white,15,style)
}

export function naksFuelServices(site:Site,offset:number) {
  const {left,right,front,back,sideWidth,charger,canopyPost}=naksWash
  const mid=(left+right)*.5
  site.box(left,left+sideWidth,front,back,-.30,3.46,stone,20)
  site.box(right-sideWidth,right,front,back,-.30,3.46,stone,20)
  site.box(left,right,front+.24,back,3.34,3.54,trim,20)
  site.box(left,right,back-.20,back,-.36,3.42,dark)
  site.square(left+.18,right-.18,front-.42,back-.14,.144,curb,20)
  for(const u of [left+.43,right-.43]) {
    site.box(u-.065,u+.065,front+.022,back-.23,.143,.185,steel)
  }
  for(let v=front+.24;v<back-.21;v+=.57) {
    site.square(mid-.29,mid+.29,v,v+.039,.149,dark)
  }
  for(let v=front+.58;v<back-1;v+=1.16) {
    site.box(left+.016,left+sideWidth+.026,v,v+.051,.30,2.58,frame)
    site.box(right-sideWidth-.026,right-.016,v,v+.051,.30,2.58,frame)
  }
  for(const u of [left+.68,right-.68]) {
    site.column(u,back-1.09,.15,2.64,.32,teal)
    for(let y=.34;y<2.62;y+=.126) {
      site.box(u-.37,u+.37,back-1.38,back-.80,y,y+.033,dark)
    }
  }
  site.box(left-.025,right+.04,front-.041,front+.026,2.89,3.47,blue)
  decal(site,offset,'naksWashTunnel',mid,front-.046,3.19)
  for(let i=0;i<12;i++) {
    const u=left-.13+(right-left+.26)*i/12,end=left-.13+(right-left+.26)*(i+1)/12
    const arc=(step:number)=>2.48+.49*Math.sin(Math.PI*step/12)
    const a=arc(i),b=arc(i+1)
    const points=[site.point(u,front-.61,a),site.point(end,front-.61,b),
      site.point(end,front+.17,b+.13),site.point(u,front+.17,a+.13)] as const
    site.face(...points,cloth,[0,1,0],20)
    site.face(site.point(u,front-.62,a-.079),site.point(end,front-.62,b-.079),
      points[1],points[0],steel,site.normal(0,-1))
  }
  site.box(8.02,12.14,-8.27,-7.98,4.98,5.59,teal)
  site.box(8.01,12.14,-8.35,-7.95,5.60,5.71,stone,20)
  site.column(canopyPost.u,canopyPost.v,-.21,4.99,canopyPost.radius,teal)
  site.box(charger.u-.218,charger.u+.218,charger.v-.217,charger.v+.231,.06,1.68,white,20)
  site.box(charger.u-.19,charger.u+.19,charger.v-.243,charger.v-.207,1.24,1.64,evGreen)
  site.box(charger.u-.109,charger.u+.109,charger.v-.254,charger.v-.236,.96,1.22,dark)
  for(const v of [charger.v-.39,charger.v+.42]) site.column(charger.u-.28,v,.01,.62,.041,yellow)
}

export function naksFuelOfficeWall(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,stone,0,20)
  for(let y=.59;y<h-.06;y+=.59) wall.surface(0,w,y,y+.011,joint,.017,6)
  for(let x=.72;x<w-.07;x+=.72) wall.surface(x,x+.011,0,h,joint,.018,6)
  wall.fixture(0,w,h-.22,h,-.205,.14,trim,20)
  if(normal[2]<-.82) {
    for(const [left,right] of [[.130,.212],[.320,.473],[.581,.711],[.775,.860]]) {
      wall.glass(w*left,w*right,5.40,6.47,glass,1,.046,.35)
      wall.fixture(w*left-.02,w*right+.019,5.36,5.44,-.05,.07,trim)
    }
    wall.shopfront(w*.214,w*.718,.24,2.94,w*.473,1.61,frame,glass,.053)
    wall.naksSign('naksFuelOfficeLabel',offset,w*.45,3.16,.060)
    for(const u of [.197,.732]) wall.fixture(w*u-.044,w*u+.044,2.52,2.82,-.023,.10,frame)
  } else {
    for(const [left,right] of [[.142,.344],[.662,.846]]) {
      wall.glass(w*left,w*right,4.92,6.28,glass,1,.052,.24)
    }
  }
}
