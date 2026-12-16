import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { naksLabelKeys, naksLabels, neighborhoodLabels, snuLabelOffset } from './neighborhood-labels'

const up: Normal = [0,1,0]
const down: Normal = [0,-1,0]
const aluminum = new Color('#919b98')
const frame = new Color('#454d4d')
const signWhite = new Color('#fff')

export class Wall {
  readonly width: number
  private readonly jamb: Normal

  constructor(
    private readonly batch: GeometryBatch, private readonly start: Vertex, end: Vertex,
    readonly normal: Normal, readonly height: number,
  ) {
    this.width = Math.hypot(end[0]-start[0],end[2]-start[2])
    this.jamb = [(end[0]-start[0])/this.width,0,(end[2]-start[2])/this.width]
  }

  private at(u: number,y: number,depth: number): Vertex {
    return [this.start[0]+this.jamb[0]*u+this.normal[0]*depth,this.start[1]+y,
      this.start[2]+this.jamb[2]*u+this.normal[2]*depth]
  }

  segment(start:readonly [number,number],end:readonly [number,number],y=0) {
    const a=this.at(start[0],y,start[1]),b=this.at(end[0],y,end[1])
    const span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(this.batch,a,b,[(b[2]-a[2])/span,0,(a[0]-b[0])/span],this.height)
  }

  raisedBy(height:number) {
    return new Wall(this.batch,this.at(0,height,0),this.at(this.width,height,0),this.normal,this.height-height)
  }

  surface(left: number,right: number,low: number,high: number,tint: Color,depth: number,kind: number,style = 0) {
    if (right <= left || high <= low) return
    this.batch.quad(this.at(left,low,depth),this.at(right,low,depth),this.at(right,high,depth),this.at(left,high,depth),
      tint,this.normal,kind,style,right-left,high-low)
  }

  face(points: readonly [[number,number],[number,number],[number,number],[number,number]],depth:number,tint:Color,kind=6,style=0) {
    const [a,b,c,d]=points.map(([u,y])=>this.at(u,y,depth))
    this.batch.quad(a,b,c,d,tint,this.normal,kind,style)
  }

  ramp(left:number,right:number,back:number,front:number,high:number,low:number,tint:Color,facing:1|-1=1,backLeft=left,backRight=right) {
    const pitch=(high-low)/(front-back)
    const length=Math.hypot(1,pitch)
    const normal:Normal=[this.normal[0]*pitch/length*facing,facing/length,this.normal[2]*pitch/length*facing]
    this.batch.quad(this.at(backLeft,high,back),this.at(backRight,high,back),this.at(right,low,front),this.at(left,low,front),
      tint,normal,20,0,right-left,front-back)
  }

  gableRoof(left:number,right:number,back:number,front:number,eaves:number,ridge:number,tint:Color,frontFace?:Color) {
    const middle=(left+right)*.5
    const slope=(ridge-eaves)/(middle-left)
    const length=Math.hypot(slope,1)
    const up=1/length
    const tilt=slope/length
    this.batch.quad(this.at(left,eaves,back),this.at(middle,ridge,back),
      this.at(middle,ridge,front),this.at(left,eaves,front),
      tint,[-this.jamb[0]*tilt,up,-this.jamb[2]*tilt],20)
    this.batch.quad(this.at(middle,ridge,back),this.at(right,eaves,back),
      this.at(right,eaves,front),this.at(middle,ridge,front),
      tint,[this.jamb[0]*tilt,up,this.jamb[2]*tilt],20)
  }

  sign(index: number,offset: number,center: number,y: number,depth: number) {
    const id = snuLabelOffset+index
    const {width,height} = neighborhoodLabels[id]
    this.signFace(offset+id,width,height,center,y,depth)
  }

  get scienceSignBase(){return this.batch.scienceSignBase}

  signFace(index: number,width: number,height: number,center: number,y: number,depth: number,vertical=false,back=false) {
    const forward = this.jamb[0]*this.normal[2]-this.jamb[2]*this.normal[0]
    const half = Math.sign(forward)*(vertical ? height : width)*.5*(back ? -1 : 1)
    const rise = (vertical ? width : height)*.5
    const a = this.at(center-half,y-rise,depth), b = this.at(center+half,y-rise,depth)
    const c = this.at(center+half,y+rise,depth), d = this.at(center-half,y+rise,depth)
    const facing: Normal = back ? [-this.normal[0],0,-this.normal[2]] : this.normal
    if(vertical) this.batch.quad(d,a,b,c,signWhite,facing,15,index,1,1)
    else this.batch.quad(a,b,c,d,signWhite,facing,15,index,1,1)
  }

  naksSign(key: keyof typeof naksLabels,offset: number,center: number,y: number,depth: number,vertical=false,back=false) {
    const {width,height} = naksLabels[key]
    this.signFace(offset+neighborhoodLabels.length+naksLabelKeys.indexOf(key),width,height,center,y,depth,vertical,back)
  }

  stairRail(u:number,near:number,far:number,low:number,high:number,tint:Color) {
    const a=this.at(u-.023,low+.021,near), b=this.at(u+.023,low+.021,near)
    const c=this.at(u+.023,high+.021,far), d=this.at(u-.023,high+.021,far)
    this.batch.quad(a,b,c,d,tint,up,6)
    this.batch.quad(this.at(u+.023,low-.022,near),this.at(u+.023,high-.022,far),c,b,tint,this.jamb,6)
    this.batch.quad(this.at(u-.023,high-.022,far),this.at(u-.023,low-.022,near),a,d,tint,
      [-this.jamb[0],0,-this.jamb[2]],6)
  }

  panel(left: number,right: number,low: number,high: number,tint: Color,depth: number,kind = 6) {
    this.surface(left,right,low,high,tint,depth,kind)
    if (depth <= .04) return
    const leftNormal: Normal = [-this.jamb[0],0,-this.jamb[2]]
    this.batch.quad(this.at(left,low,0),this.at(left,low,depth),this.at(left,high,depth),this.at(left,high,0),
      tint,leftNormal,6)
    this.batch.quad(this.at(right,low,depth),this.at(right,low,0),this.at(right,high,0),this.at(right,high,depth),
      tint,this.jamb,6)
    this.batch.quad(this.at(left,high,0),this.at(left,high,depth),this.at(right,high,depth),this.at(right,high,0),
      tint,up,6)
    this.batch.quad(this.at(left,low,depth),this.at(left,low,0),this.at(right,low,0),this.at(right,low,depth),
      tint,[0,-1,0],6)
  }

  deck(left:number,right:number,y:number,back:number,front:number,tint:Color,kind:number,normal:Normal=up) {
    this.batch.quad(this.at(left,y,front),this.at(right,y,front),this.at(right,y,back),this.at(left,y,back),
      tint,normal,kind,0,right-left,front-back)
  }

  ceilingRing(u:number,depth:number,y:number,radius:number,width:number,tint:Color,kind:number) {
    const point=(angle:number,r:number)=>this.at(u+r*Math.cos(angle),y,depth+r*Math.sin(angle))
    for(let i=0;i<32;i++) {
      const a=i*Math.PI/16,b=(i+1)*Math.PI/16
      this.batch.quad(point(a,radius),point(b,radius),point(b,radius-width),point(a,radius-width),tint,down,kind)
    }
  }

  round(center:number,depth:number,low:number,high:number,bottom:number,top:number,tint:Color,alternate=tint,kind=6) {
    const segments=12
    const rim=(angle:number,y:number,radius:number)=>this.at(center+Math.cos(angle)*radius,y,depth+Math.sin(angle)*radius)
    for(let i=0;i<segments;i++) {
      const a=i*2*Math.PI/segments, b=(i+1)*2*Math.PI/segments, mid=(a+b)*.5
      const normal:Normal=[this.jamb[0]*Math.cos(mid)+this.normal[0]*Math.sin(mid),.14,
        this.jamb[2]*Math.cos(mid)+this.normal[2]*Math.sin(mid)]
      const color=i%2 ? tint : alternate
      const baseA=rim(a,low,bottom), baseB=rim(b,low,bottom), topA=rim(a,high,top), topB=rim(b,high,top)
      this.batch.quad(baseA,baseB,topB,topA,color,normal,kind,1)
      this.batch.tri(topA,topB,this.at(center,high,depth),tint,up,kind,1)
      this.batch.tri(baseB,baseA,this.at(center,low,depth),tint,down,kind,1)
    }
  }

  leaves(center:number,depth:number,low:number,height:number,span:number) {
    const tones=[new Color('#59733b'),new Color('#3e5730'),new Color('#668744')]
    for(let i=0;i<13;i++) {
      const angle=i*2.4
      const width=span*(.27+(i%4)*.17)
      const u=Math.cos(angle),d=Math.sin(angle)
      const leaf=low+height*(.42+(i%5)*.13)
      const tip=this.at(center+u*width,leaf,depth+d*width)
      const l=this.at(center+u*width*.54-d*.038,leaf+.031,depth+d*width*.54+u*.038)
      const r=this.at(center+u*width*.54+d*.038,leaf+.031,depth+d*width*.54-u*.038)
      const stem=this.at(center,low,depth)
      this.batch.quad(stem,l,tip,r,tones[i%tones.length],up,6)
    }
  }

  disc(u:number,y:number,depth:number,radius:number,tint:Color) {
    const center=this.at(u,y,depth)
    const rim=(angle:number)=>this.at(u+radius*Math.cos(angle),y+radius*Math.sin(angle),depth)
    for(let i=0;i<18;i++) this.batch.tri(center,rim(i*Math.PI/9),rim((i+1)*Math.PI/9),tint,this.normal,6)
  }

  side(u:number,low:number,high:number,back:number,front:number,facing:number,tint:Color,kind=6,style=0) {
    const normal:Normal=[this.jamb[0]*facing,0,this.jamb[2]*facing]
    this.batch.quad(this.at(u,low,back),this.at(u,low,front),this.at(u,high,front),this.at(u,high,back),
      tint,normal,kind,style,front-back,high-low)
  }

  translucentPane(batch:GeometryBatch,left:number,right:number,low:number,high:number,tint:Color,depth:number,smoke=0) {
    batch.quad(this.at(left,low,depth),this.at(right,low,depth),this.at(right,high,depth),this.at(left,high,depth),
      tint,this.normal,38,smoke,right-left,high-low)
  }

  translucentSide(batch:GeometryBatch,u:number,low:number,high:number,back:number,front:number,facing:1|-1,tint:Color,smoke=0) {
    batch.quad(this.at(u,low,back),this.at(u,low,front),this.at(u,high,front),this.at(u,high,back),tint,
      [this.jamb[0]*facing,0,this.jamb[2]*facing],38,smoke,front-back,high-low)
  }

  sideSign(key:keyof typeof naksLabels,offset:number,u:number,depth:number,y:number,facing:1|-1) {
    const {width,height}=naksLabels[key]
    const index=offset+neighborhoodLabels.length+naksLabelKeys.indexOf(key)
    const forward=this.jamb[0]*this.normal[2]-this.jamb[2]*this.normal[0]
    const half=-Math.sign(forward)*facing*width*.5
    const lo=y-height*.5,hi=y+height*.5
    this.batch.quad(this.at(u,lo,depth-half),this.at(u,lo,depth+half),
      this.at(u,hi,depth+half),this.at(u,hi,depth-half),
      signWhite,[this.jamb[0]*facing,0,this.jamb[2]*facing],15,index,1,1)
  }

  shopAwning(left:number,right:number,top:number,edge:number,depth:number,cloth:Color,trim:Color,stripe?:Color) {
    const near=depth+.09
    const panel=(from:number,to:number,tint:Color)=>this.batch.quad(this.at(from,edge,near),this.at(to,edge,near),
      this.at(to,top,.09),this.at(from,top,.09),tint,up,20,0,to-from,depth)
    if(stripe) {
      for(let u=left;u<right;u+=.115) {
        const seam=Math.min(u+.023,right), end=Math.min(u+.115,right)
        panel(u,seam,stripe)
        if(end>seam) panel(seam,end,cloth)
      }
    } else panel(left,right,cloth)
    this.panel(left,right,edge-.095,edge+.009,trim,near)
    for(let u=left+.85;u<right-.26;u+=1.57) {
      this.surface(u-.014,u+.014,edge-.092,edge+.004,cloth,near+.003,6)
    }
  }

  curvedGlass(center:number,radius:number,low:number,high:number,tint:Color,rows:number,reflectance=.72) {
    const segments=7
    for(let i=0;i<segments;i++) {
      const a=(i/segments-.5)*Math.PI, b=((i+1)/segments-.5)*Math.PI
      const midpoint=(a+b)*.5
      const at=(angle:number,y:number,lift=0)=>this.at(center+Math.sin(angle)*(radius+lift),y,Math.cos(angle)*(radius+lift))
      const normal:Normal=[this.normal[0]*Math.cos(midpoint)+this.jamb[0]*Math.sin(midpoint),
        0,this.normal[2]*Math.cos(midpoint)+this.jamb[2]*Math.sin(midpoint)]
      this.batch.quad(at(a,low),at(b,low),at(b,high),at(a,high),tint,normal,22,reflectance,radius*(b-a),high-low)
      for(let j=0;j<=rows;j++) {
        const y=low+(high-low)*j/rows
        this.batch.quad(at(a,y-.035,.018),at(b,y-.035,.018),at(b,y+.035,.018),at(a,y+.035,.018),frame,normal,6)
      }
    }
  }

  glass(left: number,right: number,low: number,high: number,tint: Color,rows = 1,depth = .032,light = 0) {
    if (right-left < .06 || high-low < .05) return
    const count = Math.max(1,Math.round((right-left)/1.18))
    const bay = (right-left)/count
    this.surface(left,right,low,high,tint,depth,22,light)
    for (let i = 1; i < count; i++) {
      const x = left+bay*i
      this.surface(x-.026,x+.026,low,high,frame,depth+.012,6)
    }
    for (let i = 1; i < rows; i++) {
      const y = low+(high-low)*i/rows
      this.surface(left,right,y-.027,y+.027,frame,depth+.012,6)
    }
  }

  // Leave a real opening in the exterior plane where the street view shows a recessed entrance.
  entrance(left:number,right:number,low:number,high:number,recess:number,lining:Color,floor:Color|null,through=false) {
    const back=-recess
    if(!through) this.surface(left,right,low,high,lining,back,6)
    this.batch.quad(this.at(left,low,0),this.at(left,low,back),
      this.at(left,high,back),this.at(left,high,0),lining,this.jamb,6)
    this.batch.quad(this.at(right,low,back),this.at(right,low,0),
      this.at(right,high,0),this.at(right,high,back),lining,[-this.jamb[0],0,-this.jamb[2]],6)
    for(const [y,color,normal] of [[low,floor,up],[high,lining,down]] as const) {
      if(!color) continue // A continuous pavement can already cover the recess.
      this.batch.quad(this.at(left,y,back),this.at(right,y,back),
        this.at(right,y,.04),this.at(left,y,.04),color,normal,20,0,right-left,recess)
    }
  }

  shopfront(left:number,right:number,low:number,high:number,door:number,doorWidth:number,
    surround:Color,glass:Color,depth:number,open=false) {
    const a=door-doorWidth*.5,b=door+doorWidth*.5
    const transom=high-.39
    for(const [l,r] of [[left,a],[b,right]]) {
      this.glass(l,r,low+.15,transom,glass,1,depth,.56)
      this.panel(l,r,low,low+.16,surround,depth+.019)
    }
    this.glass(left,right,transom,high,glass,1,depth,.50)
    for(const u of [left,a,b,right]) this.panel(u-.029,u+.029,low,high,surround,depth+.028)
    this.panel(left,right,transom-.027,transom+.027,surround,depth+.028)
    this.panel(left,right,high-.043,high+.026,surround,depth+.028)
    if(open) return
    this.glass(a+.035,b-.035,low+.027,transom-.031,glass,1,depth+.019,.48)
    this.panel(door-.022,door+.022,low,transom,surround,depth+.045)
    this.panel(a,b,low+.04,low+.12,surround,depth+.042)
    for(const u of [door-.136,door+.136]) this.panel(u-.020,u+.020,low+.83,low+1.20,aluminum,depth+.076)
  }

  fixture(left:number,right:number,low:number,high:number,back:number,front:number,tint:Color,kind=6,style=0) {
    this.surface(left,right,low,high,tint,front,kind,style)
    this.batch.quad(this.at(right,low,back),this.at(left,low,back),this.at(left,high,back),this.at(right,high,back),
      tint,[-this.normal[0],0,-this.normal[2]],kind,style,right-left,high-low)
    this.batch.quad(this.at(left,low,back),this.at(left,low,front),this.at(left,high,front),this.at(left,high,back),
      tint,[-this.jamb[0],0,-this.jamb[2]],kind,style,front-back,high-low)
    this.batch.quad(this.at(right,low,front),this.at(right,low,back),this.at(right,high,back),this.at(right,high,front),tint,this.jamb,kind,style,front-back,high-low)
    this.batch.quad(this.at(left,high,back),this.at(left,high,front),this.at(right,high,front),this.at(right,high,back),tint,up,kind,style,right-left,front-back)
  }
}
