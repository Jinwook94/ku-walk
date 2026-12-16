import { Color } from 'three'
import type { Geography, RoadSegment } from './geo'
import { naksLabelKeys, naksLabels, neighborhoodLabels } from './neighborhood-labels'
import { kkachiBridgeEnds, kkachiBridgePiers, kkachiBridgeSoffit, kkachiBridgeWidth, kkachiPathWidth, kkachiSections, kkachiServiceBank, kkachiServiceBankHeight, kkachiServiceGuard, kkachiSouthWallRise, kkachiWestRetainingWall, sadangDescentIslands } from './kkachigogae-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const asphalt=new Color('#626468')
const concrete=new Color('#a2a39b'), agedConcrete=new Color('#8a8e84')
const guard=new Color('#6d726c')
const deck=new Color('#848479')
const path=new Color('#a29a84')
const soil=new Color('#534f3c'), barkShadow=new Color('#2e362a')
const silverRail=new Color('#888d86'), leafLitter=new Color('#605b44')
const foliage=['#496038','#586e34','#3f532d','#627947'].map(color=>new Color(color))
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function streetShrub(batch:GeometryBatch,x:number,y:number,z:number,seed:number,span:number,trimmed=false) {
  const height=trimmed?.37+Math.cos(seed*5)*.067:.51+Math.cos(seed*5)*.12
  const sides=trimmed?14:10
  const center:Vertex=[x+Math.sin(seed*4)*.12,y+height+(trimmed?.048:.12),z]
  const outline=(index:number,ring:number):Vertex=>{
    const angle=index*2*Math.PI/sides
    const wave=.80+.13*Math.sin(seed*2+index*29)
    const radius=span*wave*(ring ? (trimmed?.91:.72) : 1)
    return [x+Math.cos(angle)*radius,y+(ring?height:.17)+.072*Math.cos(index*4+seed),z+Math.sin(angle)*radius]
  }
  for(let i=0;i<sides;i++){
    const next=(i+1)%sides
    const angle=(i+.5)*2*Math.PI/sides
    const tint=foliage[(i+seed)%foliage.length]
    batch.quad(outline(next,0),outline(i,0),outline(i,1),outline(next,1),tint,[Math.cos(angle)*.9,.44,Math.sin(angle)*.9],29)
    batch.tri(outline(next,1),outline(i,1),center,tint,[Math.cos(angle)*.38,.92,Math.sin(angle)*.38],29)
  }
}

function westernRetainingWall(geo:Geography,tile:(x:number,z:number)=>GeometryBatch) {
  for(let span=1;span<kkachiWestRetainingWall.length;span++){
    const [ax,az,ah]=kkachiWestRetainingWall[span-1],[bx,bz,bh]=kkachiWestRetainingWall[span]
    const length=Math.hypot(bx-ax,bz-az),intervals=Math.ceil(length/2.6)
    const nx=-(bz-az)/length,nz=(bx-ax)/length,normal:Normal=[nx,0,nz]
    for(let i=0;i<intervals;i++){
      const t=i/intervals,u=(i+1)/intervals
      const x=ax+(bx-ax)*t,z=az+(bz-az)*t, x2=ax+(bx-ax)*u,z2=az+(bz-az)*u
      const start=geo.meshHeight(x,z),end=geo.meshHeight(x2,z2)
      const top=start+ah+(bh-ah)*t,top2=end+ah+(bh-ah)*u
      const batch=tile(x,z)
      const a:Vertex=[x,start-.07,z],b:Vertex=[x2,end-.07,z2]
      const c:Vertex=[x,top,z],d:Vertex=[x2,top2,z2]
      const back:Vertex=[x-nx*.37,top-.022,z-nz*.37],back2:Vertex=[x2-nx*.37,top2-.022,z2-nz*.37]
      const groundBack=(point:Vertex):Vertex=>{
        const px=point[0]-nx*1.75,pz=point[2]-nz*1.75
        return [px,geo.meshHeight(px,pz)+.045,pz]
      }
      batch.quad(a,b,d,c,concrete,normal,21,2.9,length/intervals,(ah+bh)*.5)
      batch.quad(c,d,back2,back,agedConcrete,up,6)
      batch.quad(back,back2,groundBack(back2),groundBack(back),soil,up,6)
      if(i%2===0)streetShrub(batch,x-nx*.64,top-.15,z-nz*.64,i+span*31,.67,true)
    }
  }
}

export function kkachiCut(
  geo:Geography,tile:(x:number,z:number)=>GeometryBatch,signOffset:number,
  pave:(batch:GeometryBatch,polygon:[number,number][],lift:number,color:Color,kind:number)=>void,
) {
  westernRetainingWall(geo,tile)
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  for(let row=1;row<kkachiSections.length;row++) {
    const [ax,northA,southA,northHeightA,southHeightA]=kkachiSections[row-1]
    const [bx,northB,southB,northHeightB,southHeightB]=kkachiSections[row]
    const batch=tile(ax,(northA+southA)/2)
    pave(batch,[[ax,northA],[bx,northB],[bx,southB],[ax,southA]],.176,asphalt,4)
    for(const [az,bz,h0,h1,side] of [
      [northA,northB,northHeightA,northHeightB,1],[southA,southB,southHeightA,southHeightB,-1],
    ] as const) {
      const length=Math.hypot(bx-ax,bz-az)
      const nx=-(bz-az)/length*side,nz=(bx-ax)/length*side
      const normal:Normal=[nx,0,nz]
      const intervals=Math.ceil(length/4)
      for(let i=0;i<intervals;i++){
        const t=i/intervals,s=(i+1)/intervals
        const x=ax+(bx-ax)*t,z=az+(bz-az)*t
        const u=ax+(bx-ax)*s,v=az+(bz-az)*s
        const y=geo.meshHeight(x,z)+.15,k=geo.meshHeight(u,v)+.15
        const a:Vertex=[x,y,z],b:Vertex=[u,k,v]
        const crest=(px:number,pz:number,f:number)=>{
          const rise=h0+(h1-h0)*f
          return side===-1 ? kkachiSouthWallRise(px,pz,rise,geo.kkachiServiceRoad,terrain) : rise
        }
        const c:Vertex=[x,y+crest(x,z,t),z],d:Vertex=[u,k+crest(u,v,s),v]
        const offset=(point:Vertex,amount:number):Vertex=>[point[0]-nx*amount,point[1],point[2]-nz*amount]
        batch.quad(a,b,d,c,concrete,normal,21,2.9,length/intervals,(h0+h1)/2)
        const footing=(p:Vertex,y:number):Vertex=>[p[0]+nx*.014,p[1]+y,p[2]+nz*.014]
        batch.quad(footing(a,.015),footing(b,.015),footing(b,.16),footing(a,.16),agedConcrete,normal,6)
        batch.quad(c,d,offset(d,1.3),offset(c,1.3),soil,up,6)
        batch.quad(footing(c,-.105),footing(d,-.105),footing(d,.02),footing(c,.02),agedConcrete,normal,6)
        batch.quad(offset(a,1.3),offset(c,1.3),offset(d,1.3),offset(b,1.3),concrete,[-nx,0,-nz],6)
        for(let n=0;n<3;n++){
          const f=(n+.36)/3,start=i*3+n+row*53
          streetShrub(batch,x+(u-x)*f-nx*.52,c[1]+(d[1]-c[1])*f-.075,z+(v-z)*f-nz*.52,start,.91)
        }
      }
    }
  }
  const [a,b]=kkachiBridgeEnds
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
  const y0=geo.rawHeight(...a),y1=geo.rawHeight(...b)
  const label=naksLabels.kkachiBridgeLettering
  const sign=signOffset+neighborhoodLabels.length+naksLabelKeys.indexOf('kkachiBridgeLettering')
  const side=kkachiBridgeWidth*.5+.174
  const letter=(u:number,y:number,signSide:number):Vertex=>[
    a[0]+u*dx-signSide*side*dz,y0+(y1-y0)*u/length+y,a[1]+u*dz+signSide*side*dx,
  ]
  const bridge=tile((a[0]+b[0])*.5,(a[1]+b[1])*.5)
  for(const signSide of [-1,1]){
    const center=length*.53
    const left=center-signSide*label.width*.5,right=center+signSide*label.width*.5
    const low=.09-label.height*.5,high=.09+label.height*.5
    bridge.quad(letter(left,low,signSide),letter(right,low,signSide),letter(right,high,signSide),letter(left,high,signSide),
      new Color('#ffffff'),[-dz*signSide,0,dx*signSide],15,sign,1,1)
  }
  for (const pier of kkachiBridgePiers) {
    const y=y0+(y1-y0)*pier.t-kkachiBridgeSoffit
    const ground=geo.meshHeight(pier.x,pier.z)-.06
    if (ground>=y) continue
    const batch=tile(pier.x,pier.z)
    for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=(i+1)*Math.PI/8,mid=(a+b)*.5
      const point=(angle:number,y:number):Vertex=>[pier.x+Math.cos(angle)*pier.radius,y,pier.z+Math.sin(angle)*pier.radius]
      batch.quad(point(b,ground),point(a,ground),point(a,y),point(b,y),agedConcrete,[Math.cos(mid),0,Math.sin(mid)],21)
    }
  }

  for(const island of sadangDescentIslands) {
    for(let i=1;i<island.length;i++){
      const [ax,az,aw]=island[i-1], [bx,bz,bw]=island[i]
      const batch=tile(ax,az)
      const outline:[[number,number],[number,number],[number,number],[number,number]]=[
        [ax,az-aw],[bx,bz-bw],[bx,bz+bw],[ax,az+aw],
      ]
      pave(batch,outline,.295,concrete,20)
      if(Math.max(aw,bw)<.5) continue
      const inset=outline.map(([x,z],n):[number,number]=>[x,z+(n<2 ? .13 : -.13)])
      if(aw<.13) {inset[0][1]=az;inset[3][1]=az}
      pave(batch,inset,.309,leafLitter,6)
      for(const sign of [-1,1]){
        const n:Normal=[0,0,sign]
        const point=(x:number,z:number,h:number):Vertex=>[x,geo.meshHeight(x,z)+h,z]
        batch.quad(point(ax,az+sign*aw,.171),point(bx,bz+sign*bw,.171),
          point(bx,bz+sign*bw,.295),point(ax,az+sign*aw,.295),agedConcrete,n,21)
        const count=Math.ceil((bx-ax)/1.11)
        for(let j=0;j<count;j++){
          const t=(j+.5)/count,x=ax+(bx-ax)*t,width=aw+(bw-aw)*t
          if(width<.54)continue
          const z=az+(bz-az)*t+sign*(width*.59-.13)
          streetShrub(batch,x,geo.meshHeight(x,z)+.22,z,i*131+j+(sign+1)*15,Math.min(.81,width*.56),true)
        }
      }
    }
  }
}

type ServiceRibbon = (left:number,right:number,lift:number,pigment:Color,kind:number,from:number,to:number)=>void
const serviceAsphalt=new Color('#5c5d59')
const servicePavers=new Color('#bcbab0')
const serviceYellow=new Color('#d8ad39')
const humpWhite=new Color('#dbd9c5')
const railPaint=new Color('#b9c2bc')

export function kkachiServiceStreet(batch:GeometryBatch,geo:Geography,s:RoadSegment,
  {from,to}:{from:number;to:number},ribbon:ServiceRibbon) {
  const {ax,az,dx,dz,length,offset}=s
  const nx=-dz/length,nz=dx/length
  const at=(t:number,across:number,lift:number):Vertex=>{
    const x=ax+dx*t+nx*across,z=az+dz*t+nz*across
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  const left=-1.06,right=2.45
  const {across:rail,base,height}=kkachiServiceGuard
  const atX=(x:number)=>(x-ax)/dx
  ribbon(left,right,.065,serviceAsphalt,4,from,to)
  ribbon(rail-.14,left,.143,servicePavers,36,from,to)
  ribbon(left-.14,left+.012,.15,concrete,20,from,to)
  batch.quad(at(from,left,.173),at(to,left,.173),at(to,left,.26),at(from,left,.26),agedConcrete,[nx,0,nz],6)
  const edgeLine=(across:number,start:number,end:number)=>{
    ribbon(across-.043,across+.043,.097,serviceYellow,5,Math.max(from,start),Math.min(to,end))
  }
  edgeLine(left+.09,from,to)
  for(const [a,b] of [[442,559],[580,694],[734,748]])edgeLine(right-.115,atX(a),atX(b))
  for(let station=Math.floor(offset/2.05)*2.05;station<offset+length;station+=2.05){
    const start=(station-offset)/length,end=(station+.95-offset)/length
    for(const [a,b] of [[559,580],[694,734]]) {
      edgeLine(right-.115,Math.max(start,atX(a)),Math.min(end,atX(b)))
    }
  }

  // Three round galvanized tubes on broad rectangular posts.
  for(const rise of [.29,.59,.89]) {
    for(let face=0;face<8;face++) {
      const angle=face*Math.PI/4,next=angle+Math.PI/4,mid=(angle+next)*.5
      const rim=(t:number,value:number)=>at(t,rail+.049*Math.cos(value),base+rise+.049*Math.sin(value))
      batch.quad(rim(from,angle),rim(to,angle),rim(to,next),rim(from,next),railPaint,
        [nx*Math.cos(mid),Math.sin(mid),nz*Math.cos(mid)],20)
    }
  }
  for(let station=Math.ceil((offset+from*length)/2)*2;station<offset+to*length;station+=2){
    const start=(station-offset)/length,end=Math.min(to,start+.13/length)
    const outer=rail-.065,inner=rail+.065,top=base+height
    for(const [across,sign] of [[outer,-1],[inner,1]]){
      batch.quad(at(start,across,base),at(end,across,base),at(end,across,top),at(start,across,top),
        railPaint,[nx*sign,0,nz*sign],20)
    }
    for(const [t,sign] of [[start,-1],[end,1]]) {
      batch.quad(at(t,outer,base),at(t,inner,base),at(t,inner,top),at(t,outer,top),
        railPaint,[dx/length*sign,0,dz/length*sign],20)
    }
    batch.quad(at(start,outer,top),at(end,outer,top),at(end,inner,top),at(start,inner,top),railPaint,up,20)
  }

  // The retaining face on the bank side sits immediately behind the road under the bridge.
  const bank=kkachiServiceBank
  const wallFrom=Math.max(from,atX(bank.start)),wallTo=Math.min(to,atX(bank.end))
  if(wallFrom<wallTo) {
    const face=bank.across
    const top=(t:number)=>kkachiServiceBankHeight(ax+dx*t)+bank.base
    batch.quad(at(wallTo,face,bank.base),at(wallFrom,face,bank.base),at(wallFrom,face,top(wallFrom)),at(wallTo,face,top(wallTo)),
      concrete,[-nx,0,-nz],21,2.9,(wallTo-wallFrom)*length,kkachiServiceBankHeight(ax+dx*(wallFrom+wallTo)*.5))
    batch.quad(at(wallFrom,face,top(wallFrom)),at(wallTo,face,top(wallTo)),
      at(wallTo,face+.26,top(wallTo)),at(wallFrom,face+.26,top(wallFrom)),agedConcrete,up,6)
    for(let distance=Math.ceil((offset+wallFrom*length)/1.11)*1.11;distance<offset+wallTo*length;distance+=1.11){
      const t=(distance-offset)/length,seed=Math.round(distance/1.11)
      const [x,y,z]=at(t,face+.43,top(t)-.35)
      streetShrub(batch,x,y,z,seed,.84)
    }
  }

  for(const x of [661.5,710]) {
    const middle=atX(x)
    if(middle<from || middle>=to) continue
    const start=middle-.82/length,end=middle+.82/length
    const stripes=8,step=(right-left-.36)/stripes
    for(let i=0;i<stripes;i++){
      const low=left+.17+i*step,high=low+step
      const clearance=.232
      batch.quad(at(start,low,clearance),at(end,low+.17,clearance),at(end,high+.17,clearance),
        at(start,high,clearance),i%2===0 ? serviceYellow : humpWhite,up,5)
    }
  }
}

export function kkachiBridge(batch:GeometryBatch,segment:RoadSegment) {
  const {ax,az,bx,bz,ay,by,dx,dz,length,offset}=segment
  const nx=-dz/length,nz=dx/length
  const at=(t:number,across:number,y:number):Vertex=>[
    ax+dx*t+across*nx,ay+(by-ay)*t+y,az+dz*t+across*nz,
  ]
  const half=kkachiBridgeWidth*.5
  const pathHalf=kkachiPathWidth*.5
  batch.quad(at(0,-half,-1.17),at(1,-half,-1.17),at(1,half,-1.17),at(0,half,-1.17),deck,down,6)
  for(const across of [-5.3,-2.65,0,2.65,5.3]){
    const l=across-.23,r=across+.23
    batch.quad(at(0,l,-1.53),at(1,l,-1.53),at(1,r,-1.53),at(0,r,-1.53),barkShadow,down,6)
    batch.quad(at(0,l,-1.53),at(1,l,-1.53),at(1,l,-1.17),at(0,l,-1.17),deck,[-nx,0,-nz],6)
    batch.quad(at(0,r,-1.53),at(1,r,-1.53),at(1,r,-1.17),at(0,r,-1.17),deck,[nx,0,nz],6)
  }
  batch.quad(at(0,-pathHalf,.105),at(1,-pathHalf,.105),at(1,pathHalf,.105),at(0,pathHalf,.105),path,up,8)
  for(const side of [-1,1]){
    const edge=half*side
    const normal:Normal=[nx*side,0,nz*side]
    batch.quad(at(0,edge,-1.56),at(1,edge,-1.56),at(1,edge,-.26),at(0,edge,-.26),silverRail,normal,20)
    const outside=edge+.15*side
    batch.quad(at(0,outside,-.27),at(1,outside,-.27),at(1,outside,.46),at(0,outside,.46),concrete,normal,21,2.9,length,1)
    batch.quad(at(0,outside,.46),at(1,outside,.46),at(1,edge-.28*side,.46),at(0,edge-.28*side,.46),agedConcrete,up,6)
    batch.quad(at(0,pathHalf*side,.10),at(1,pathHalf*side,.10),at(1,edge,.33),at(0,edge,.33),soil,up,6)
    for(const y of [.68,.90,1.14]){
      batch.quad(at(0,edge,y),at(1,edge,y),at(1,edge,y+.048),at(0,edge,y+.048),silverRail,normal,20)
    }
    for(let station=Math.ceil(offset/1.45)*1.45;station<offset+length;station+=1.45) {
      const t=(station-offset)/length,end=Math.min(1,t+.052/length)
      batch.quad(at(t,edge,.44),at(end,edge,.44),at(end,edge,1.19),at(t,edge,1.19),guard,normal,6)
      const seed=Math.round(station/1.45)+(side>0 ? 108 : 0)
      for(const width of [2.65,4.44,6.3]){
        const [x,y,z]=at(t,width*side,.27)
        streetShrub(batch,x,y,z,seed+Math.round(width*3),1.21)
      }
    }
  }
}

export function kkachiStairway(batch:GeometryBatch,s:RoadSegment) {
  const {ax,az,ay,by,dx,dz,length,offset}=s
  const nx=-dz/length,nz=dx/length
  const count=Math.ceil(Math.max(length/.40,Math.abs(by-ay)/.185))
  const tread=new Color('#655544'), riser=new Color('#493d34'), handrail=new Color('#514639')
  const at=(t:number,u:number,y:number):Vertex=>[ax+dx*t+nx*u,y,az+dz*t+nz*u]
  for(let i=0;i<count;i++){
    const a=i/count,b=(i+1)/count,next=Math.min(1,(i+2)/count)
    const height=ay+(by-ay)*(a+b)*.5+.12
    const following=ay+(by-ay)*(b+next)*.5+.12
    batch.quad(at(a,-.84,height),at(b,-.84,height),at(b,.84,height),at(a,.84,height),tread,up,7)
    if(i<count-1){
      const normal:Normal=[Math.sign(by-ay)*dx/length,0,Math.sign(by-ay)*dz/length]
      batch.quad(at(b,-.84,height),at(b,.84,height),at(b,.84,following),at(b,-.84,following),riser,normal,6)
    }
  }
  for(const side of [-1,1]){
    const u=side*.82,n:Normal=[nx*side,0,nz*side]
    for(const y of [.54,.98]){
      batch.quad(at(0,u,ay+y),at(1,u,by+y),at(1,u,by+y+.073),at(0,u,ay+y+.073),handrail,n,6)
    }
    for(let distance=Math.ceil(offset/1.45)*1.45;distance<offset+length;distance+=1.45){
      const a=(distance-offset)/length,b=Math.min(1,a+.078/length)
      const y0=ay+(by-ay)*a,y1=ay+(by-ay)*b
      batch.quad(at(a,u,y0+.02),at(b,u,y1+.02),at(b,u,y1+1.105),at(a,u,y0+1.105),handrail,n,6)
    }
  }
}
