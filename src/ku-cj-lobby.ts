import { Color } from 'three'
import { drawClippedCrown } from './ku-library-walk'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { kuLawCafePoint } from './ku-law-cafe-layout'
import {
  cjLobbyBenches, cjLobbyDoor, cjLobbyFloor, cjLobbyGroupTables, cjLobbyHeight, cjLobbyMarker,
  cjLobbyPlanters, cjLobbyRoom, cjLobbySeats, cjLobbyVestibule,
} from './ku-cj-lobby-layout'

const stone = new Color('#bab9b1')
const markerStone = new Color('#605e5c')
const agedBase = new Color('#948572')
const crest = new Color('#bfc4c2')
const crestShade = new Color('#8e9897')
const grayTile = new Color('#a8a499')
const grout = new Color('#88877e')
const ceiling = new Color('#e0ded4')
const carpet = new Color('#796d58')
const dark = new Color('#343331')
const bench = new Color('#4d5456')
const laminate = new Color('#d5c8b0')
const stoolColors = ['#d94d18','#435476','#37606e','#74635c'].map(value=>new Color(value))
const light = new Color('#fff1d5')
const tactile = new Color('#d8ae3c')
const tactileRib = new Color('#eabc44')
const up:Normal = [0,1,0]
const down:Normal = [0,-1,0]

export function drawCjLobby(batch:GeometryBatch,geo:Geography,sign:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=kuLawCafePoint(u,d)
    return [x,y,z]
  }
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const point=(u:number,d:number,y:number)=>at(u,d,cjLobbyFloor+y)
  const [ox,oz]=kuLawCafePoint(0,0)
  const [ux,uz]=kuLawCafePoint(1,0)
  const ax=ux-ox,az=uz-oz
  const front:Normal=[-az,0,ax]
  const side:Normal=[-ax,0,-az]
  const wall=new Wall(batch,point(0,0,0),point(1,0,0),front,cjLobbyRoom.height)
  const block=(a:number,b:number,n:number,f:number,lo:number,hi:number,tint:Color,kind=6,style=0)=>
    wall.fixture(a,b,lo,hi,-f,-n,tint,kind,style)
  const deck=(a:number,b:number,n:number,f:number,y:number,tint:Color,normal=up,kind=6)=>
    wall.deck(a,b,y,-f,-n,tint,kind,normal)
  const {left,right,near,far,height}=cjLobbyRoom
  const hall=cjLobbyVestibule

  deck(hall.left,hall.right,hall.near,near,0,grayTile,up,45)
  deck(hall.left,hall.right,cjLobbyDoor.recess,near,height,ceiling,down)
  block(hall.left-.09,hall.left,cjLobbyDoor.recess,near,0,height,stone,21,1)
  block(hall.right,hall.right+.09,cjLobbyDoor.recess,near,0,height,stone,21,1)
  for (let d=1.65;d<near;d+=2.22) deck(9.92,10.55,d,d+.13,height-.02,light,down,14)
  deck(left,right,near,far,0,grayTile,up,45)
  deck(left+.45,right-.32,near+1.1,far-.55,.012,carpet,up,20)
  deck(left,right,near,far,height,ceiling,down)
  block(left-.10,left,near,far,0,height,stone,21,1)
  block(right,right+.10,near,far,0,height,stone,21,1)
  block(left,right,far,far+.11,0,height,stone,21,1)
  block(left,hall.left,near-.08,near,0,height,stone,21,1)
  const rightWall=new Wall(batch,point(right,near,0),point(right,far,0),side,height)
  for (let y=.45;y<height;y+=.55) rightWall.surface(0,far-near,y-.009,y,grout,.005,6)
  for (let row=0;row<5;row++) for (let d=.52+(row%2)*.55;d<far-near;d+=1.10) {
    rightWall.surface(d,d+.007,.45+row*.55,Math.min(height,1.0+row*.55),grout,.006,6)
  }
  for (let d=near+.35;d<far-.30;d+=1.35) {
    deck(right-2.22,right-.16,d,d+.21,height-.016,dark,down)
    deck(right-1.24,right-.70,d+.034,d+.14,height-.021,light,down,14)
    deck(left+1.52,left+1.62,d,d+.10,height-.011,light,down,14)
  }
  for (let u=right-2.32;u<right-.08;u+=.065) deck(u,u+.006,near,far,height-.01,grout,down)

  for(const [a,b] of cjLobbyBenches) {
    for(const d of [a+.14,b-.14]) block(10.59,10.98,d-.04,d+.04,0,.13,dark)
    for(let d=a;d<b-.08;d+=.73) {
      const end=Math.min(b,d+.713)
      const cushion=(l:number,r:number,low:number,high:number,tint:Color)=>{
        const bevel=.032
        const contour=[
          [l+bevel,low],[r-bevel,low],[r,low+bevel],[r,high-bevel],
          [r-bevel,high],[l+bevel,high],[l,high-bevel],[l,low+bevel],
        ]
        for(let i=0;i<contour.length;i++) {
          const [u,y]=contour[i],[v,z]=contour[(i+1)%contour.length]
          const span=Math.hypot(z-y,v-u)
          const n:Normal=[ax*(z-y)/span,(u-v)/span,az*(z-y)/span]
          batch.quad(point(v,d,z),point(u,d,y),point(u,end,y),point(v,end,z),tint,n,6)
          if (i>0 && i<contour.length-1) {
            batch.tri(point(l+bevel,d,low),point(u,d,y),point(v,d,z),tint,front,6)
            batch.tri(point(l+bevel,end,low),point(v,end,z),point(u,end,y),tint,[-front[0],0,-front[2]],6)
          }
        }
      }
      cushion(10.47,11.06,.11,.456,bench)
      cushion(10.84,11.06,.45,.69,bench)
      cushion(10.87,11.06,.697,.924,bench)
    }
  }
  const table=(u:number,d:number,w:number,l:number)=>{
    block(u-w/2,u+w/2,d-l/2,d+l/2,.731,.786,laminate)
    for(const dx of [-w*.34,w*.34]) block(u+dx-.038,u+dx+.038,d-.038,d+.038,0,.733,ceiling)
  }
  for (const [i,d] of cjLobbySeats.entries()) {
    table(10.06,d,.57,1.09)
    for (const [k,offset] of [-.37,.34].entries()) {
      const u=9.10,z=d+offset
      for(let segment=0;segment<12;segment++) {
        const a=segment*Math.PI/6,b=a+Math.PI/6,m=(a+b)*.5
        const rim=(angle:number,y:number,r:number)=>point(u+Math.cos(angle)*r,z+Math.sin(angle)*r,y)
        const tint=stoolColors[(i+k)%stoolColors.length]
        const normal:Normal=[ax*Math.cos(m)+az*Math.sin(m),.27,az*Math.cos(m)-ax*Math.sin(m)]
        batch.quad(rim(a,0,.23),rim(b,0,.23),rim(b,.42,.128),rim(a,.42,.128),dark,normal,6)
        batch.quad(rim(a,.405,.215),rim(b,.405,.215),rim(b,.47,.209),rim(a,.47,.209),tint,normal,6)
        batch.tri(point(u,z,.472),rim(b,.471,.209),rim(a,.471,.209),tint,up,6)
      }
    }
  }
  for (const d of cjLobbyGroupTables) {
    table(5.08,d,1.10,1.10)
    for(const offset of [-.69,.69]) {
      const a=d+offset
      block(4.81,5.35,a-.22,a+.20,.413,.474,laminate)
      block(4.81,5.35,a+Math.sign(offset)*.19-.03,a+Math.sign(offset)*.19+.03,.46,.83,laminate)
      for (const u of [4.89,5.27]) block(u-.024,u+.024,a-.15,a+.15,0,.414,dark)
    }
  }
  block(10.82,11.10,11.74,12.26,0,1.15,laminate)

  const screenCenter=6.79
  rightWall.fixture(screenCenter-1.649,screenCenter+1.649,1.06,3.008,.018,.075,dark)
  rightWall.signFace(sign+2,3.20,1.92,screenCenter,2.034,.081)
  rightWall.signFace(sign+1,.40,.42,screenCenter-2.07,1.59,.014)
  rightWall.fixture(screenCenter+1.98,screenCenter+3.29,1.44,2.36,.014,.074,dark)
  rightWall.surface(screenCenter+2.03,screenCenter+3.24,1.49,2.31,laminate,.078,20)
  const ink=new Color('#716554')
  for(const [i,d] of [.14,.33,.69,.94,1.06].entries()) {
    const u=screenCenter+2.03+d
    const base=1.56+(i%3)*.028,height=1.91+Math.abs(Math.sin(i*4.7))*.29
    rightWall.face([[u-.018,base],[u+.011,base],[u+.035,height],[u+.026,height]],.081,ink)
    for(const [k,direction] of [-1,1,-1,1].entries()) {
      const y=height-.08-k*.064,end=u+direction*(.052+k*.025)
      rightWall.face([[u+.02,y],[end,y+.074],[end,y+.069],[u+.02,y-.016]],.082,ink)
    }
  }

  // A raised strip leads from the cross-walkway to the recessed doorway.
  const entry=(u:number,d:number,y:number)=>{
    const [x,z]=kuLawCafePoint(u,d)
    return [x,(cjLobbyHeight(x,z,cjLobbyFloor,terrain) ?? terrain(x,z))+y,z] as Vertex
  }
  const outside=(u:number,d:number,lift:number)=>at(u,d,terrain(...kuLawCafePoint(u,d))+.118+lift)
  const patch=(corner:typeof entry,l:number,r:number,a:number,b:number,lift:number,tint:Color,kind=6)=>
    batch.quad(corner(l,b,lift),corner(r,b,lift),corner(r,a,lift),corner(l,a,lift),tint,up,kind,0,r-l,b-a)
  for(let d=-2.22;d<-.2;d+=.203) {
    patch(entry,9.09,11.35,d,Math.min(-.2,d+.203),.012,grayTile,44)
  }
  const guide=(u:number,d:number,lift:number):Vertex=>{
    const p=entry(u,d,lift)
    return [p[0],Math.max(p[1],terrain(p[0],p[2])+.216+lift),p[2]]
  }
  for(let d=-2.44;d<-.2;d+=.29) {
    const end=Math.min(-.2,d+.283)
    patch(guide,10.045,10.385,d,end,.023,tactile)
    for(let u=10.077;u<10.36;u+=.062)
      patch(guide,u,u+.024,d+.024,end-.022,.031,tactileRib)
  }
  // Low flared bowls at the edge of the side passage. Keep their bases level
  // across the curb and the road instead of tilting them with the paving.
  const clay=new Color('#544b41'),lip=new Color('#796c59'),soil=new Color('#846c4e')
  for(const [i,{u,d,r,height}] of cjLobbyPlanters.entries()) {
    const [x,z]=kuLawCafePoint(u,d)
    const y=terrain(x,z)+.215
    const axis=(h:number):Vertex=>[x,y+h,z]
    tube(batch,axis(-.09),axis(.06),r*.48,clay,r*.55,18)
    tube(batch,axis(.06),axis(.26),r*.55,clay,r*.94,18)
    tube(batch,axis(.26),axis(.33),r*.94,lip,r,18)
    tube(batch,axis(.33),axis(.34),r,clay,r*.91,18)
    tube(batch,axis(.34),axis(.32),r*.91,soil,0,18)
    tube(batch,axis(.32),axis(.86),.047,agedBase,.024,7)
    const half=(height-.44)*.5
    drawClippedCrown(batch,axis(height-half),r*1.08,half,17+i)
    for(let j=0;j<5;j++) {
      const a=j*2*Math.PI/5+i
      drawClippedCrown(batch,[x+r*.68*Math.cos(a),y+.48+half*.84,z+r*.65*Math.sin(a)],
        r*.48,half*(.57+.2*Math.sin(j*3.7)),31+i*5+j)
    }
  }
  for(let u=4.83;u<13.31;u+=.34) {
    const end=Math.min(13.32,u+.332)
    patch(outside,u,end,-2.77,-2.44,.116,tactile)
    const center=u<10.38 && end>10.045
    for(let d=-2.724;d< -2.475;d+=.069) {
      if(center) {
        for(let a=u+.037;a<end-.022;a+=.071)
          patch(outside,a,a+.024,d,d+.022,.124,tactileRib)
      } else {
        patch(outside,u+.023,end-.022,d,d+.023,.124,tactileRib)
      }
    }
  }

  const marker=cjLobbyMarker
  const base=terrain(...kuLawCafePoint((marker.left+marker.right)*.5,marker.near+.19))
  const face=new Wall(batch,at(marker.left,marker.near,base),at(marker.right,marker.near,base),front,.97)
  face.fixture(.012,face.width-.012,.015,.162,-.43,-.028,agedBase,21,.6)
  for (const u of [-.026,face.width-.114]) face.fixture(u,u+.15,.08,.76,-.44,-.13,stone,21,1)
  const slab=(u:number,y:number,depth=0)=>at(marker.left+u,marker.near+depth+(y-.13)*.157,base+y)
  const a=.033,b=face.width-.032,low=.155,high=.978
  const rear=.359
  const frontEdge=(u:number,y:number)=>slab(u,y)
  const backEdge=(u:number,y:number)=>slab(u,y,rear)
  batch.quad(frontEdge(a,low),frontEdge(b,low),frontEdge(b,high),frontEdge(a,high),markerStone,front,21,3.34,b-a,high-low)
  batch.quad(backEdge(a,high),frontEdge(a,high),frontEdge(b,high),backEdge(b,high),markerStone,up,21,3.34,rear,b-a)
  batch.quad(frontEdge(a,low),frontEdge(a,high),backEdge(a,high),backEdge(a,low),markerStone,side,21,3.34,high-low,rear)
  batch.quad(backEdge(b,low),backEdge(b,high),frontEdge(b,high),frontEdge(b,low),markerStone,[-side[0],0,-side[2]],21,3.34,high-low,rear)
  batch.quad(backEdge(b,low),backEdge(a,low),backEdge(a,high),backEdge(b,high),markerStone,[-front[0],0,-front[2]],21,3.34,b-a,high-low)
  const mid=face.width*.5
  batch.quad(slab(mid-.605,.269,-.008),slab(mid+.605,.269,-.008),
    slab(mid+.605,.739,-.008),slab(mid-.605,.739,-.008),stone,front,15,sign,1,1)
  const badge=(u:number,y:number)=>slab(mid+u,y,-.016)
  const outline=[[-.084,.944],[.085,.944],[.078,.853],[.063,.807],[.001,.775],[-.062,.809],[-.079,.853]] as const
  for(let i=0;i<outline.length;i++) {
    const [u,y]=outline[i],[v,z]=outline[(i+1)%outline.length]
    batch.tri(badge(0,.867),badge(v,z),badge(u,y),crest,front,7)
  }
  for(let y=.879;y<.935;y+=.019) {
    batch.quad(slab(mid-.058,y,-.020),slab(mid+.058,y,-.020),
      slab(mid+.058,y+.006,-.020),slab(mid-.058,y+.006,-.020),crestShade,front,6)
  }
}
