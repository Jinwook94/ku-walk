import { jeongyunFacade, namhyeonAutoFacade } from './namhyeon-crossing'
import { jeongyunBuilding, namhyeon2020 } from './namhyeon-crossing-layout'
import { globizFacade, jeonginFacade, studioGFacade, whiteCubeFacade } from './namhyeon-white-cube'
import { whiteCubeName } from './namhyeon-white-cube-layout'
import { alumniFacade, engineeringFacade, gyeongsinFacade } from './engineering-street'
import { chungangAlumniHall, engineeringHall, gyeongsinBuilding } from './engineering-stop-layout'
import { solbatOneFacade } from './naks-solbat-one'
import { solbatTwoFacade } from './naks-solbat-two'
import { solbatFourFacade } from './naks-solbat-four'
import { solbatFourBuilding, solbatOneBuilding, solbatTwoBuilding } from './naks-shop-layout'
import { furnitureStorefront } from './naks-furniture'
import { hasSadangApproachFacade, sadangApproachFacade } from './sadang-approach-facades'
import { hasNamhyeonFacade, namhyeonFacade } from './namhyeon-facades'
import { dongbangFacade, saeinFacade } from './sadang-artists-facades'
import { dongbangBuilding, saeinBuilding } from './naks-shop-layout'
import { solbatCornerFacade, solbatWestFacade } from './naks-solbat-corner'
import { solbatCornerBuilding, solbatWestBuilding } from './naks-shop-layout'
import { haengunFacade } from './naks-haengun'
import { evergreenFacade, hansolFacade } from './naks-evergreen'
import { paichichiFacade, solbatHouseFacade } from './naks-gate-neighbors'
import { juwonFacade, moonstayFacade, solbatHairFacade, solbatSixFacade } from './naks-solbat'
import { evergreenBuilding, haengunBuilding, hansolBuilding, juwonBuilding, moonstayBuilding, paichichiBuilding, solbatHouse, solbatSixBuilding } from './naks-shop-layout'
import { gumsanBuilding, gumsanFacade, inheonCornerBuilding, inheonCornerFacade } from './naks-gumsan'
import { exitEightEast } from './naks-exit8-east'
import { ahnmillBuilding, socratesBuilding, spaghettiStoryBuilding } from './naks-shop-layout'
import { kkachiFacade, kkachiFacadeNames } from './kkachigogae-facades'
import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { artbox, cheongdongBuilding, banaBuilding, burgerBuilding, cafeBuilding, centralBuilding, exitSixCornerBuilding, gimbapBuilding, minervaBuilding, phoBuilding, phoShop, seaExplorersBuilding, solCityBuilding, starbucksBuilding, twosomeBuilding } from './naks-shop-layout'
import { daeyeongBuilding, sunwooBuilding } from './naks-daeyeong-building'
import { estaTower } from './naks-exit1-building'
import { wTower } from './naks-wtower'
import { kyungdongBuilding } from './naks-kyungdong'
import { hyeongjeFacade } from './naks-hyeongje'
import { daehoBuilding, hyeongjeBuilding } from './naks-shop-layout'
import { daehoFacade } from './naks-daeho'
import { tugariBuilding } from './naks-shop-layout'
import { tugariFacade } from './naks-tugari'
import { bongcheon597 } from './naks-shop-layout'
import { samhoMansionFacade, samilFacade } from './naks-samho'
import { samhoBuilding } from './naks-samho-layout'
import { wowBuilding, gopchangBuilding, samilBuilding } from './naks-shop-layout'
import { wowFacade, gopchangFacade } from './naks-yeokgil-shops'
import { dongaTown, isDongaUpper } from './naks-shop-layout'
import { dongaTownFacade, dongaUpperFacade } from './naks-donga-town'
import { bongcheon580 } from './naks-shop-layout'
import { bongcheon580Facade } from './naks-bongcheon-580'
import { bongcheon582 } from './naks-shop-layout'
import { bongcheon582Facade } from './naks-bongcheon-582'
import { bongcheon584 } from './naks-shop-layout'
import { jangDonkkaseuFacade } from './naks-bongcheon-584'
import { bongcheon601 } from './naks-shop-layout'
import { gukminRoundedStair, gukminUdonFacade } from './naks-bongcheon-601'
import { bongcheon599 } from './naks-shop-layout'
import { bongcheon599Facade } from './naks-bongcheon-599'
import { bongcheon597Facade } from './naks-bongcheon-597'
import { seaExplorersHall, seaRearOfficetel } from './naks-sea-explorers'
import { cheongdongGround } from './naks-cheongdong'
import { exitFiveMarketFacade } from './naks-exit5-market'
import { namjeongFacade } from './naks-namjeong'
import { hojeonFacade } from './naks-hojeon'
import { exitSixCorner } from './naks-exit6-corner'
import { gateBuilding } from './naks-gate-layout'
import { gateFacade } from './naks-gate'
import { solCityFacade } from './naks-solcity'
import { coinStarCorner, minervaAlley as minervaAlleyFacade, minervaInterior } from './naks-minerva'
import { naksExitTwoBuilding, naksRetail1932 } from './naks-exit2-building'
import { taeYangWall, westCorner1941 } from './naks-exit8-store'
import { uSongWall } from './naks-usong'
import { usongBuilding } from './naks-shop-layout'
import { keTower } from './naks-ke-tower'
import { seongeunBuilding } from './naks-seongeun'
import { donglim1924 } from './naks-donglim'
import { naksLabelKeys, naksLabels, neighborhoodLabels, snuLabelOffset } from './neighborhood-labels'
import { naksWestFacades } from './naks-west-frontages'

const limestone = new Color('#b7a88a')
const warmStone = new Color('#a99776')
const darkStone = new Color('#726b61')
const lightPanel = new Color('#c9ceca')
const coolPanel = new Color('#a3aeab')
const frame = new Color('#454d4d')
const bronze = new Color('#786549')
const aluminum = new Color('#919b98')
const blueGlass = new Color('#354652')
const smokeGlass = new Color('#3c4a48')
const navyTrim = new Color('#2f4356')
const shopCeiling = new Color('#b7b19a')
const up: Normal = [0,1,0]
const down: Normal = [0,-1,0]

// Slot positions on the intersection face, read from an orthorectified reference.
// X is measured on a 640-unit axis and Y is the top edge on a 900-unit axis.
const eggSlots = [
  [24,38],[58,50],[95,48],[136,56],[181,51],[212,39],[253,49],[285,39],[331,42],[353,39],
  [394,56],[429,39],[459,42],[492,82],[523,49],[551,44],[586,51],[612,70],
  [52,124],[81,137],[116,148],[152,124],[201,78],[217,129],[233,181],[250,232],[266,283],
  [282,232],[297,182],[314,130],[330,80],[362,84],[378,132],[394,182],[411,233],[426,282],
  [443,232],[458,182],[474,130],[505,180],[520,228],[536,181],[553,132],[568,232],[586,182],[601,230],[632,130],
  [70,182],[87,232],[103,283],[120,230],[135,182],[167,495],[201,495],[231,386],[248,334],
  [280,333],[296,387],[359,494],[394,389],[409,337],[456,386],[488,495],[521,497],[553,387],[616,386],
  [22,541],[38,488],[54,439],[71,386],[88,336],[135,387],[329,494],[441,337],[568,337],[599,338],
] as const

const gwanakNames = new Set(['에그옐로우','Q타워','대우디오슈페리움 1단지','대우디오슈페리움 2단지','BS타워',
  '홍빌딩','WD빌딩','관악로 171','관악로 173'])
const naksFrontages = new Set([namhyeon2020,jeongyunBuilding,whiteCubeName,'글로비즈빌딩','정인빌딩','G빌딩',engineeringHall,gyeongsinBuilding,chungangAlumniHall,dongbangBuilding,saeinBuilding,solbatFourBuilding,solbatOneBuilding,solbatTwoBuilding,solbatCornerBuilding,solbatWestBuilding,haengunBuilding,evergreenBuilding,hansolBuilding,solbatHouse,paichichiBuilding,moonstayBuilding,juwonBuilding,solbatSixBuilding,'솔밭로 2-9',gumsanBuilding,inheonCornerBuilding,ahnmillBuilding,socratesBuilding,spaghettiStoryBuilding,'케에타워',twosomeBuilding,cafeBuilding,starbucksBuilding,seaExplorersBuilding,burgerBuilding,'남부순환로 1936',
  samhoBuilding,samilBuilding,wowBuilding,gopchangBuilding,dongaTown,bongcheon580,bongcheon582,bongcheon584,bongcheon601,bongcheon599,bongcheon597,tugariBuilding,daehoBuilding,hyeongjeBuilding,usongBuilding,gimbapBuilding,'남부순환로 1941','남부순환로 1922','남부순환로 1921-1',phoBuilding,
  '남부순환로 1924',gateBuilding,solCityBuilding,'호전크리닉스타워',minervaBuilding,exitSixCornerBuilding,'성은빌딩',centralBuilding,banaBuilding,'선우빌딩','두성오피스텔','월드오피스텔'])
export const hasGwanakFacade = (name: string) => isDongaUpper(name) || hasSadangApproachFacade(name) || hasNamhyeonFacade(name) || gwanakNames.has(name) || naksFrontages.has(name) || naksWestFacades.has(name) || kkachiFacadeNames.has(name)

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

function eggYellow(wall: Wall) {
  const {width:w,height:h,normal} = wall
  const primary = normal[0] > .65 && normal[2] < -.34 && w > 35
  const sideStreet = normal[2] < -.72 && w > 15
  const facadeStart = primary || sideStreet ? 8.0 : 6.8
  wall.surface(0,w,0,facadeStart+.12,frame,0,6)
  wall.surface(0,w,facadeStart,h,limestone,0,21)
  if (primary || sideStreet) {
    wall.glass(.45,w-.45,.68,6.45,smokeGlass,2,.078,.95)
    wall.panel(.08,w-.08,3.98,4.13,shopCeiling,.87)
    for (let across = .53; across < w-.06; across += 4.12) {
      wall.panel(across-.23,Math.min(w,across+.23),.05,7.86,limestone,.25)
    }
    wall.panel(0,w,7.16,8.01,limestone,.49,21)
    wall.panel(.05,w-.05,8.0,8.13,bronze,.60)
  } else {
    wall.glass(.35,w-.35,.6,5.48,smokeGlass)
  }
  wall.glass(.14,w-.14,h-5.05,h-.94,blueGlass,2,.031,.75)
  wall.panel(0,w,h-.90,h,limestone,.14)
  if (primary) {
    const u = (ref: number) => w*ref/640
    const y = (ref: number) => h-((h-facadeStart)*ref/900)
    wall.glass(u(55),u(640),y(646),y(545),blueGlass,4,.051,.65)
    wall.glass(u(52),u(628),y(487),y(437),blueGlass,2,.051,.45)
    wall.panel(u(55),u(640),y(648),y(646),bronze,.19)
    for (const [a,b] of [[59,195],[459,628]]) {
      for (const offset of [704,782,855]) {
        wall.glass(u(a),u(b),y(offset+10),y(offset),smokeGlass,1,.022)
      }
    }
    for (const [left,top] of eggSlots) {
      const right = left+8.5
      const height = y(top+39)
      wall.surface(u(left-1),u(right+1),height-.05,y(top)+.09,bronze,.017,6)
      wall.surface(u(left),u(right),height,y(top),blueGlass,.025,22,.18)
    }
    // Narrow display frame at the center of the lower shopping levels.
    wall.panel(u(178),u(458),y(842),y(697),navyTrim,.21)
    wall.glass(u(186),u(450),y(835),y(706),blueGlass,3,.226,.50)
    return
  }
  if (sideStreet) {
    wall.glass(.58,w-.48,h*.46,h*.52,blueGlass,2,.035,.60)
    wall.glass(.58,w-.75,h*.35,h*.42,smokeGlass,2,.035,.65)
    for (const [left,top] of eggSlots.slice(14,48)) {
      const u = (left-18)*w/640
      if (u >= .13) wall.surface(u,u+.43,h-9.2-top*.079,h-6.5-top*.079,blueGlass,.023,22,.15)
    }
    return
  }
  for (const left of [w*.16,w*.76]) {
    wall.glass(left,left+Math.min(.8,w*.15),8,h-5.4,smokeGlass,12,.018)
  }
}

function qTower(wall: Wall, floors: number) {
  const {width:w,height:h,normal} = wall
  const storefront = normal[2] > .69 || normal[0] > .69
  const podium = storefront ? 9.1 : 6.25
  wall.surface(0,w,0,h,coolPanel,0,21,1)
  wall.glass(.26,w-.28,.46,podium,blueGlass,3,.055,.94)
  wall.panel(0,w,podium-.26,podium,lightPanel,.30)
  const count = Math.max(2,Math.round(w/3.25))
  const spacing = w/count
  const rows = Math.max(4,floors-3)
  const floor = (h-podium-.88)/rows
  for (let level = 0; level < rows; level++) {
    const y = podium+level*floor
    for (let bay = 0; bay < count; bay++) {
      const u = bay*spacing
      const odd = (bay+level)%2 === 1
      const offset = odd ? .21 : .49
      const l = u+spacing*offset, r = l+spacing*.30
      wall.surface(l,r,y+.28,y+floor-.38,blueGlass,.032,22,.65)
      const panelEnd = odd ? .20 : .47
      wall.panel(u+.052,u+spacing*panelEnd,y+.07,y+floor-.055,odd ? coolPanel : lightPanel,
        odd ? .118 : .196,21)
      wall.surface(u+spacing*(offset+.331),u+spacing-.043,y+.05,y+floor-.064,
        odd ? lightPanel : aluminum,.063,21,1)
    }
    wall.panel(0,w,y-.072,y+.07,aluminum,.095)
  }
  wall.panel(0,w,h-.93,h,lightPanel,.12,21)
  for (const at of [0,w-.33]) wall.panel(at,at+.33,0,podium,darkStone,.48)
}

function dioSuperium(wall: Wall, levels: number, secondComplex: boolean) {
  const {width:w,height:h,normal} = wall
  const street = normal[0] < -.66 || normal[2] < -.68
  const base = street ? 10.1 : 7.65
  wall.surface(0,w,0,h,warmStone,0,21)
  wall.glass(.35,w-.35,.64,base-.5,smokeGlass,3,.081,.92)
  wall.panel(0,w,base-.72,base+.17,lightPanel,.82,21)
  for (let i = .46; i < w-.39; i += 4.8) wall.panel(i-.26,i+.26,.05,base,limestone,.45)
  const bays = Math.max(3,Math.round(w/3.63))
  const spacing = w/bays
  const rhythm = (h-base-1.0)/Math.max(3,levels-3)
  for (let y = base; y+rhythm < h+.03; y += rhythm) {
    for (let i = 0; i < bays; i++) {
      const l = spacing*i
      const recess = street && (i%4 === 1 || i%4 === 2)
      if (recess) wall.surface(l+.24,l+spacing-.23,y+.17,y+rhythm-.22,darkStone,.014,21)
      wall.glass(l+spacing*.20,l+spacing*.81,y+.66,y+rhythm-.38,smokeGlass,1,.025,.54)
      const cream = i%4 === 0 ? limestone : warmStone
      wall.panel(l+.04,l+.37,y+.07,y+rhythm-.05,cream,recess ? .22 : .112,21)
      if (recess) wall.panel(l+.24,l+spacing-.24,y+.29,y+.45,aluminum,.39)
    }
    wall.panel(0,w,y+.05,y+.18,limestone,.20,21)
  }
  if (street) {
    wall.panel(w*.192,w*.223,base,h-.65,bronze,.27)
    wall.panel(w*.748,w*.794,base,h-.65,lightPanel,.24)
  }
  if (secondComplex && normal[0]<-.82 && w>27) {
    // The north corner of the shopping podium is a tall glazed box set
    // behind a light stone frame. The cafes continue under it at sidewalk level.
    const from=.51, to=w*.64, bottom=4.3, top=12.72
    wall.panel(from,to,bottom,top,limestone,.91,21)
    wall.glass(from+.69,to-.58,bottom+.58,top-.59,smokeGlass,4,.918,.63)
    for (let y=bottom+1.15;y<top-.63;y+=.54) {
      wall.surface(from+.68,to-.58,y,y+.022,bronze,.933,6)
    }
    wall.panel(to,w-.22,bottom+.13,bottom+.59,lightPanel,.48,21)
    wall.panel(from,w-.32,3.12,3.47,darkStone,.98,21)
    for (const [a,b,tint] of [[.66,4.25,bronze],[4.41,8.34,darkStone],[8.5,13.05,limestone]] as const) {
      wall.panel(a,b,2.77,3.13,tint,1.02,21)
    }
  }
  wall.panel(0,w,h-.75,h,limestone,.21,21)
}

function bsTower(wall: Wall) {
  const {width:w,height:h,normal} = wall
  const frontage = normal[0] < -.66 || normal[2] < -.66
  wall.surface(0,w,0,h,frame,0,21,1)
  wall.glass(.29,w-.29,.38,Math.max(9,h-1.06),blueGlass,frontage ? 26 : 15,.037,.58)
  for (const u of [0,w*.235,w-.31]) wall.panel(u,Math.min(w,u+.30),0,h,lightPanel,.30)
  wall.panel(0,w,4.89,5.34,navyTrim,.77)
  wall.panel(0,w,h-1.05,h,lightPanel,.23)
}

const hongMasonry = new Color('#8f9693')
const hongVertical = new Color('#a8aba4')
const redEnamel = new Color('#d71717')
const redStripe = new Color('#f79a2e')
const warmInterior = new Color('#655546')
const wdGlass = new Color('#385875')
const wdSpandrel = new Color('#284159')
const wdMetal = new Color('#a1b0b7')

function hongFacade(wall: Wall,signOffset: number) {
  const {width:w,height:h,normal} = wall
  const front = normal[0] > .86 && w > 16
  wall.surface(0,w,0,h,hongMasonry,0,21)
  if (!front) {
    const bays = Math.round(w/2.72)
    for (let i=0;i<bays;i++) {
      const x=(i+.5)*w/bays
      wall.glass(x-.72,x+.72,4.9,h-1.2,blueGlass,8,.035,.27)
    }
    return
  }
  // Dark glazing is split by projecting silver stone piers on the road face.
  const center = w*.55
  wall.glass(.67,center-.38,4.5,h-1.35,blueGlass,9,.045,.42)
  wall.glass(center+.38,w-.55,4.5,h-1.35,blueGlass,9,.045,.38)
  for (const x of [.50,center,w-.48]) wall.panel(x-.24,x+.24,.31,h-.17,hongVertical,.41,21)
  for (const y of [4.55,15.46,25.62,h-1.50]) wall.panel(.42,w-.39,y-.09,y+.14,hongVertical,.33)
  wall.surface(.47,w-.50,.41,3.54,frame,.06,6)
  wall.glass(.72,center-.42,.53,3.50,warmInterior,2,.098,1)
  wall.glass(center+.43,w-.52,.45,3.49,smokeGlass,2,.098,.55)
  for (const x of [center*.19,center*.53,center*.78,center+.68,center+3.4]) {
    wall.panel(x-.049,x+.049,.40,3.55,aluminum,.135)
  }
  const left = .58, right = w-.54
  wall.panel(left,right,3.54,4.88,hongVertical,1.05,21)
  // An original rounded housing for the photographed red fascia. The ends
  // use narrow bands so the center lettering shares the existing sign atlas.
  const r = .375, end = w-1.52, start = 1.36, y = 4.22
  wall.panel(start,end,y-r,y+r,redEnamel,1.15)
  for (let i=0;i<7;i++) {
    const a = r*i/7, b = r*(i+1)/7, rise=r*Math.sqrt(1-(b/r)**2)
    wall.surface(start-b,start-a,y-rise,y+rise,redEnamel,1.15,6)
    wall.surface(end+a,end+b,y-rise,y+rise,redEnamel,1.15,6)
  }
  wall.surface(start-.32,end+.32,y-.025,y+.025,redStripe,1.154,19,.22)
  wall.sign(0,signOffset,w*.48,y,1.16)
  wall.sign(1,signOffset,w*.748,7.10,.106)
  wall.sign(2,signOffset,w*.748,10.18,.106)
  wall.sign(3,signOffset,center-.11,6.91,.425)
}

function wdFacade(wall: Wall,signOffset: number) {
  const {width:w,height:h,normal} = wall
  const entrance = normal[0] > .86
  wall.surface(0,w,0,h,wdSpandrel,0,6)
  const base = 5.1, top = h-.46
  const bays = Math.max(4,Math.round(w/(entrance?1.63:2.21)))
  const bay = w/bays
  for (let col=0;col<bays;col++) {
    const a=col*bay, b=a+bay
    wall.surface(a+.047,b-.047,base,top,wdGlass,.025,22,col%3===2?.32:.16)
    wall.panel(a+.008,a+.10,base,top,wdMetal,col%3===0?.21:.12)
  }
  const row=(top-base)/13
  for (let i=1;i<13;i++) {
    const y=base+i*row
    wall.surface(0,w,y-.75,y-.27,wdSpandrel,.058,6)
    wall.surface(0,w,y-.29,y-.243,wdMetal,.068,6)
  }
  for (const y of [base,base+row*4,base+row*8,base+row*11,top]) {
    wall.panel(0,w,y-.175,y+.10,wdMetal,.235)
  }
  wall.glass(.35,w-.32,.38,4.47,smokeGlass,2,.064,.72)
  wall.panel(.22,w-.20,4.51,4.88,hongVertical,.48,21)
  if (entrance) wall.sign(4,signOffset,w*.52,3.84,.104)
}

function gwanakRetail(wall: Wall,signOffset: number,olive: boolean) {
  const {width:w,height:h,normal} = wall
  const storefront = normal[0]>.85
  const cladding = olive ? limestone : hongVertical
  wall.surface(0,w,0,h,cladding,0,21)
  const edge = storefront ? .44 : w*.18
  wall.glass(edge,w-edge,.52,3.11,smokeGlass,2,.046,.93)
  wall.glass(edge,w-edge,4.05,6.94,blueGlass,2,.051,.72)
  wall.glass(edge,w-edge,7.73,h-.51,blueGlass,2,.051,.60)
  for (const floor of [3.21,7.10,h-.32]) wall.panel(0,w,floor-.115,floor+.096,cladding,.15,21)
  if (!storefront) return
  wall.panel(.28,w-.22,3.08,3.91,cladding,.32,21)
  wall.sign(olive ? 6 : 5,signOffset,w*.55,3.52,.327)
  const x = w*.20
  for (const u of [.45,x,x+1.6,w-.44]) wall.panel(u-.046,u+.046,.38,3.12,frame,.145)
}

const naksCharcoal = new Color('#383c3f')
const naksSilver = new Color('#98999b')
const naksReflectiveBlue = new Color('#6b8aa8')
const naksReflectiveTeal = new Color('#476670')
const naksPodiumGlass = new Color('#96adad')
const naksBrick = new Color('#a78275')
const naksRed = new Color('#912f21')
const naksGold = new Color('#b69346')
const naksGreen = new Color('#9d9e53')
const naksPosters = new Color('#dfccaf')
const naksCream = new Color('#afa591'), naksYellow = new Color('#aba174')
const naksTurquoise = new Color('#40877b'), naksBlueAwning = new Color('#477892')
const naksCopper1922 = new Color('#8b7665'), naksLightGlass1922 = new Color('#688baa')

function naksProduceWall(wall: Wall,signOffset: number) {
  const {width:w,height:h,normal} = wall
  wall.surface(0,w,0,h,naksBrick,0,23,.64)
  if (normal[2]>=-.80 || w<=8) {
    for (let i=1;i<5;i++) {
      const y=i*h*.183
      wall.glass(w*.33,w*.78,y+.87,y+2.38,naksReflectiveTeal,1,.035,.66)
    }
    return
  }
  for (let i=1;i<5;i++) {
    const y=i*h*.19
    for (const x of [w*.18,w*.47,w*.76]) {
      wall.panel(x-w*.123,x+w*.123,y+.70,y+2.16,naksCharcoal,.086)
      wall.glass(x-w*.111,x+w*.111,y+.78,y+2.08,naksReflectiveBlue,1,.094,.68)
    }
  }
  wall.glass(.28,w-.26,.20,3.01,smokeGlass,2,.075,.93)
  wall.panel(.12,w-.08,3.14,3.73,naksGreen,.198)
  wall.naksSign('naksProduce',signOffset,w*.53,3.42,.211)
}

function cheongdong1922(wall:Wall,signOffset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.80 && w>16
  const parking=normal[0]<-.78 && w>14
  wall.surface(0,w,front ? artbox.soffit : 0,h,naksCopper1922,0,21,.66)
  if(parking) {
    for(let y=4.1;y<h-2.3;y+=3.60) {
      wall.surface(.15,w-.45,y,y+2.44,naksCharcoal,.016,6)
      wall.panel(.10,w-.12,y-.28,y+.01,limestone,.16,21)
    }
    for(const post of [.08,.23,.40,.58,.76,.93]) {
      const u=w*post
      wall.panel(u-.132,u+.132,3.97,h-.38,limestone,.17,21)
    }
    return
  }
  if(!front) {
    for(let y=4.2;y<h-2.8;y+=3.8) wall.glass(w*.2,w*.57,y+.3,y+1.98,blueGlass,1,.039,.62)
    return
  }
  const left=w*.231, right=w*.865, low=5.17, high=h-4.74
  wall.glass(left,right,low,high,naksLightGlass1922,19,.113,.84)
  wall.panel(left-.18,left+.025,low-.12,high+.055,naksCopper1922,.34,21)
  wall.panel(right-.024,right+.19,low-.12,high+.055,naksCopper1922,.34,21)
  for(const y of [h-4.06,h-1.79]) wall.glass(w*.17,w*.72,y,y+.57,blueGlass,1,.046,.62)
  wall.naksSign('naksCheongdong1922',signOffset,w*.12,h-2.57,.113)
  // Directory fascia is mounted to the narrow masonry pier next to the glass wall.
  for (const y of [5.56,9.03,12.38,15.73]) wall.glass(w*.035,w*.194,y,y+.53,blueGlass,1,.102,.57)
  wall.naksSign('naksHanaAtm1922',signOffset,w*.112,7.42,.169)
  wall.naksSign('naksHighDoctor1922',signOffset,w*.112,9.83,.170)
  wall.naksSign('naksArtboxUpper1922',signOffset,w*.112,12.19,.175)
  wall.naksSign('naksYeol1922',signOffset,w*.521,11.84,.143)
  wall.panel(left,right,5.86,6.15,naksPodiumGlass,.172)
  wall.naksSign('naksHana1922',signOffset,w*.53,6.10,.184)
  if (glazing) cheongdongGround(wall,signOffset,glazing)
}

const shopYellow=new Color('#c6a139'), creamAwning=new Color('#ded6ba')

function minervaFacade(wall:Wall,signOffset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.71&&w>6.2
  const stone=new Color('#a8a59b'), trim=new Color('#4c4c45')
  const blueGreen=new Color('#658884'), awning=new Color('#a77e6a')
  const minervaAlley=normal[0]<-.78&&w>8
  const windowCenters=minervaAlley ? [.757] : [.208,.50,.796]
  const windowWidth=w*(front ? .122 : minervaAlley ? .152 : .105)
  const transparentFloor=front && glazing
  const coinCorner=normal[0]>.78 && w>8
  if(transparentFloor) {
    wall.surface(0,w,2.98,4.23,stone,0,21,.68)
    for(const [l,r] of [[0,.21],[w*.368,w*.398],[w-.169,w]]) {
      wall.surface(l,r,0,2.98,stone,0,21,.68)
    }
    wall.surface(0,w,5.57,h,stone,0,21,.68)
    let previous=0
    for(const center of windowCenters) {
      wall.surface(previous,w*center-windowWidth,4.23,5.57,stone,0,21,.68)
      previous=w*center+windowWidth
    }
    wall.surface(previous,w,4.23,5.57,stone,0,21,.68)
  } else {
    wall.surface(0,w,minervaAlley&&glazing?2.64:0,h,stone,0,21,.67)
  }
  const grout=new Color('#817f74')
  for(const y of [3.68,6.69,7.29,10.13,10.78,13.09])wall.surface(0,w,y,y+.014,grout,.012,6)
  for(let u=w*.084;u<w;u+=w*.098) {
    for(const [a,b] of [[3.76,4.22],[5.63,7.48],[8.92,10.63],[12.07,h-.19]])wall.surface(u,u+.012,a,b,grout,.013,6)
  }
  for(const y of [4.23,7.55,10.68]) {
    if(y+1.32>h-.34) continue
    for(const u of windowCenters) {
      const l=w*u-windowWidth,r=w*u+windowWidth
      const tint=front && y<5 ? new Color('#4c4a58') : blueGreen
      if(transparentFloor && y<5) {
        wall.translucentPane(transparentFloor,l,r,y+.39,y+1.337,tint,.016)
        wall.glass(l,r,y,y+.395,tint,1,.052,.63)
        wall.surface(l-.046,l+.029,y,y+1.37,trim,.041,6)
        wall.surface(r-.029,r+.046,y,y+1.37,trim,.041,6)
        for(const at of [y-.043,y+1.323])wall.surface(l-.046,r+.046,at,at+.043,trim,.047,6)
      } else {
        wall.panel(l-.055,r+.055,y-.045,y+1.40,trim,.032)
        wall.glass(l,r,y,y+1.34,tint,1,.055,.57)
      }
      if(front) {
        wall.surface(l,r,y+.37,y+.421,trim,.083,6)
        for(const u of [.33,.67]) {
          const x=l+(r-l)*u
          wall.surface(x-.023,x+.023,y,y+.40,trim,.085,6)
        }
      }
      wall.panel(l-.065,r+.079,y-.08,y-.021,naksSilver,.091)
    }
  }
  wall.panel(.01,w-.01,h-.23,h,naksCharcoal,.085)
  if(!front) {
    if(minervaAlley && glazing) {
      wall.panel(.03,w-.03,3.62,3.72,naksSilver,.047)
      wall.panel(.04,w-.04,6.85,6.96,new Color('#927959'),.047)
      minervaAlleyFacade(wall,signOffset,glazing)
    } else {
      wall.panel(.03,w-.03,3.62,3.73,naksSilver,.047)
      wall.panel(.04,w-.04,6.85,6.96,naksSilver,.047)
      wall.panel(.09,w-.12,.0,.69,naksCharcoal,.039)
    }
    if(coinCorner)coinStarCorner(wall,signOffset)
    return
  }
  wall.panel(.09,w-.07,3.07,3.74,naksCharcoal,.17)
  wall.shopAwning(.20,w*.37,3.11,2.74,.98,awning,new Color('#b99683'))
  wall.shopAwning(w*.39,w-.16,3.11,2.71,1.06,new Color('#a38e80'),new Color('#b2a298'))
  if(glazing) furnitureStorefront(wall,glazing)
  else {
    wall.shopfront(.21,w*.368,.16,2.85,w*.166,1.39,naksCharcoal,smokeGlass,.125)
    wall.shopfront(w*.398,w-.169,.16,2.82,w*.685,1.53,trim,smokeGlass,.123)
  }
  wall.panel(w*.368,w*.398,.14,3.08,stone,.21,21)
  wall.naksSign('naksFurnitureWorld',signOffset,w*.134,3.42,.186)
  wall.naksSign('naksSinheung',signOffset,w*.36,3.42,.186)
  wall.naksSign('naksFurniture',signOffset,w*.76,3.43,.186)
  wall.naksSign('naksMinerva',signOffset,w*.60,6.32,.104)
  wall.naksSign('naksCoinStar',signOffset,w*.61,9.50,.104)
  wall.naksSign('naksGwangseong',signOffset,w*.58,h-.87,.111)
  wall.naksSign('naksMinervaHangul',signOffset,w*.208,5.22,.093)
  wall.naksSign('naksMinervaMonogram',signOffset,w*.50,5.20,.093)
  wall.naksSign('naksMinervaWindow',signOffset,w*.796,5.22,.093)
  if(glazing)minervaInterior(wall,signOffset,glazing)
}

function phoDiningRoom(wall:Wall,glazing:GeometryBatch,signOffset:number) {
  const {width:w}=wall
  const {left,right,doorLeft,doorRight,floor,soffit,depth,kiosk,tables}=phoShop
  const turquoise=new Color('#519f9b'), ochre=new Color('#d0a843'), yellowWall=new Color('#bd881d')
  const glassTint=new Color('#809781'), slate=new Color('#565956'), linen=new Color('#d8c1a0')
  const wood=new Color('#613f29'), edge=new Color('#835536'), darkWood=new Color('#463329')
  const white=new Color('#ebe2d2'), black=new Color('#222729'), sauce=new Color('#99512b')
  const paneTop=2.56
  wall.panel(w*left,w*right,2.81,3.65,ochre,.163)
  wall.naksSign('naksPho1923',signOffset,w*.652,3.27,.183)
  wall.naksSign('naksPhoBranch',signOffset,w*.869,3.24,.184)
  wall.shopAwning(w*left,w*.939,2.87,2.69,.66,turquoise,new Color('#32687c'))
  for(const [l,r] of [[left,.521],[.739,.792],[.930,right]]) {
    wall.fixture(w*l,w*r,.18,2.80,-.21,.136,turquoise)
  }
  for(const [l,r] of [[.648,.739],[.792,.930]]) {
    wall.fixture(w*l,w*r,.18,.64,-.09,.121,turquoise)
    wall.translucentPane(glazing,w*l,w*r,.65,paneTop,glassTint,.13)
    wall.surface(w*l,w*r,.62,.66,naksCharcoal,.149,6)
    for(const u of [l,r]) wall.fixture(w*u-.027,w*u+.027,.65,paneTop,.079,.164,turquoise)
    wall.naksSign('naksPhoWindow',signOffset,w*(l+r)*.5,1.53,.162)
  }
  wall.fixture(w*doorLeft-.036,w*doorLeft+.009,floor,paneTop,-.16,.16,turquoise)
  wall.fixture(w*doorRight-.008,w*doorRight+.026,floor,paneTop,-.12,.16,turquoise)
  wall.fixture(w*doorLeft,w*.933,paneTop,2.69,-.21,.16,turquoise)
  // The glass slider is parked behind the adjoining fixed pane.
  wall.translucentPane(glazing,w*.650,w*.724,floor,paneTop-.023,glassTint,.035)
  wall.fixture(w*.654,w*.661,floor,paneTop-.02,-.023,.060,turquoise)
  wall.fixture(w*.663,w*.665,1.19,1.37,.038,.084,aluminum)
  wall.naksSign('naksPhoPoster',signOffset,w*.476,1.50,.149)
  wall.naksSign('naksPhoPoster',signOffset,w*.762,1.50,.150)
  wall.naksSign('naksPhoAddress',signOffset,w*.946,2.47,.152)
  const terracotta=new Color('#876656'), ceramic=new Color('#b4ae9e'), charcoal=new Color('#545754')
  for(const [u,out,height,radius,pot] of [
    [.665,.27,.25,.104,ceramic],[.686,.27,.18,.085,terracotta],[.702,.36,.29,.116,charcoal],
    [.720,.22,.19,.082,ceramic],[.795,.22,.15,.10,terracotta],[.815,.29,.18,.096,ceramic],
    [.843,.19,.22,.110,charcoal],[.862,.19,.17,.074,terracotta],
  ] as const) {
    wall.round(w*u,out,.21,.21+height,radius*.77,radius,pot)
    wall.round(w*u,out,.19+height,.22+height,radius,radius,pot)
    wall.leaves(w*u,out,.20+height,.20+radius*1.98,radius*1.21)
  }
  for(const u of [.476,.762]) {
    wall.fixture(w*u-.058,w*u+.058,1.95,2.10,.135,.211,naksCharcoal)
    wall.fixture(w*u-.031,w*u+.031,1.975,2.031,.206,.226,white)
  }

  wall.deck(w*left,w*right,floor,-depth,.12,slate,20)
  for(let d=.49;d<depth;d+=.46) {
    wall.deck(w*left,w*right,floor+.001,-d-.006,-d,slate.clone().multiplyScalar(.81),6)
    for(let u=w*left+(Math.round(d/.46)%2)*.20;u<w*right-.012;u+=.41) {
      wall.deck(u,u+.004,floor+.001,-d-.004,-d+.45,slate.clone().multiplyScalar(.81),6)
    }
  }
  wall.fixture(w*left,w*right,.10,floor-.013,-.03,.157,slate)
  wall.deck(w*left,w*right,soffit,-depth,0,linen,6,down)
  wall.fixture(w*left-.072,w*left+.043,floor,soffit,-depth,0,yellowWall)
  wall.fixture(w*right-.040,w*right+.079,floor,soffit,-depth,-3.18,yellowWall)
  wall.deck(w*right,w-.013,floor,-3.18,0,slate,20)
  wall.deck(w*right,w-.013,soffit,-3.18,0,linen,6,down)
  wall.surface(w*left,w*right,floor,soffit,yellowWall,-depth,6)
  wall.fixture(w*.542,w*.694,2.02,2.48,-depth+.008,-depth+.037,white)
  wall.fixture(w*.701,w*.851,2.02,2.48,-depth+.008,-depth+.037,new Color('#a4997a'))
  for(const [u,y,tone] of [[.563,2.15,'#956132'],[.603,2.15,'#647441'],[.645,2.15,'#b98548'],
    [.563,2.35,'#5e583c'],[.603,2.35,'#a96c3a'],[.645,2.35,'#936f31']] as const) {
    wall.surface(w*u-.19,w*u+.19,y-.087,y+.087,new Color(tone),-depth+.038,6)
  }
  for (const [u,d] of [[.555,1.15],[.811,1.15],[.678,3.38],[.678,5.31]]) {
    const x=w*u
    wall.fixture(x-.014,x+.014,2.52,soffit,-d-.014,-d+.014,black)
    wall.round(x,-d,2.28,2.52,.157,.116,linen,edge)
    wall.round(x,-d,2.259,2.279,.132,.142,white)
  }
  for (const {left,right,near,far} of tables) {
    const a=w*left,b=w*right
    const counter=near<1 ? .91 : .73
    const top=floor+counter
    wall.fixture(a,b,top-.047,top,-far,-near,wood)
    for (const x of [a+.055,b-.106]) for(const d of [near+.053,far-.106]) {
      wall.fixture(x,x+.048,floor,top-.03,-d-.048,-d,darkWood)
    }
    const at=a+.15
    wall.fixture(at-.035,at+.045,top,top+.15,-far+.13,-far+.217,sauce)
    wall.fixture(at+.066,at+.125,top,top+.096,-far+.119,-far+.17,white)
    const seat=floor+(near<1 ? .63 : .43)
    const chair=a+(b-a)*.5
    // Chairs tuck under the table ends, leaving a clear center aisle.
    for(const d of [near-.18,far+.19]) {
      wall.fixture(chair-.18,chair+.18,seat-.045,seat,-d-.15,-d+.15,wood)
      const back=d+(d<near ? -.13 : .13)
      wall.fixture(chair-.18,chair+.18,seat+.24,seat+.34,-back-.019,-back+.019,edge)
      for(const x of [chair-.171,chair+.131]) {
        wall.fixture(x,x+.04,floor,seat+.31,-back-.018,-back+.018,darkWood)
        wall.fixture(x,x+.04,floor,seat,-(2*d-back)-.018,-(2*d-back)+.018,darkWood)
      }
    }
  }
  wall.fixture(w*kiosk.left,w*kiosk.right,floor,floor+.83,-kiosk.far,-kiosk.near,wood)
  wall.fixture(w*kiosk.left+.10,w*kiosk.right-.045,floor+.81,floor+1.28,-kiosk.far+.04,-kiosk.near+.018,white)
  wall.surface(w*kiosk.left+.14,w*kiosk.right-.078,floor+.93,floor+1.24,black,-kiosk.near+.026,6)
  wall.surface(w*kiosk.left+.16,w*kiosk.right-.095,floor+1.04,floor+1.20,linen,-kiosk.near+.027,6)
}

function exitFiveBuildings(wall:Wall,name:string,signOffset:number,glazing?:GeometryBatch) {
  const front=wall.normal[2]>.77&&wall.width>7
  if(name==='호전크리닉스타워') {
    hojeonFacade(wall,signOffset,front,glazing)
    return
  }
  if(name==='남부순환로 1921-1') {
    exitFiveMarketFacade(wall,signOffset,front,glazing)
    return
  }
  namjeongFacade(wall,front,signOffset,glazing)
  if(front&&glazing)phoDiningRoom(wall,glazing,signOffset)
}

export function gwanakWall(batch: GeometryBatch,name: string,start: Vertex,end: Vertex,normal: Normal,top: number,floors: number,signOffset: number,shopGlazing?:GeometryBatch) {
  const cameraRight = (end[2]-start[2])*normal[0]-(end[0]-start[0])*normal[2]
  if(hasSadangApproachFacade(name)){
    const [left,right]=cameraRight>0?[end,start]:[start,end]
    sadangApproachFacade(new Wall(batch,left,right,normal,top-left[1]),name,signOffset)
    return
  }
  if(hasNamhyeonFacade(name)){
    const [left,right]=cameraRight>0?[end,start]:[start,end]
    namhyeonFacade(new Wall(batch,left,right,normal,top-left[1]),name,signOffset,shopGlazing)
    return
  }
  if(kkachiFacadeNames.has(name)){
    const [left,right]=cameraRight>0?[end,start]:[start,end]
    kkachiFacade(new Wall(batch,left,right,normal,top-left[1]),name,signOffset)
    return
  }
  const westFacade = naksWestFacades.get(name)
  if (westFacade) {
    const [left,right] = cameraRight > 0 ? [end,start] : [start,end]
    westFacade(new Wall(batch,left,right,normal,top-left[1]),signOffset,shopGlazing)
    return
  }
  // The short street edge of No. 601 is the bow-fronted staircase.
  if (name===bongcheon601 && normal[2]>.84) {
    const width=Math.hypot(end[0]-start[0],end[2]-start[2])
    if(width>2.7 && width<3.2) {
      gukminRoundedStair(batch,cameraRight>0?[start,end]:[end,start],normal,top,signOffset,shopGlazing)
      return
    }
  }
  if (isDongaUpper(name)) {
    const [left,right] = cameraRight > 0 ? [end,start] : [start,end]
    dongaUpperFacade(name,new Wall(batch,left,right,normal,top-left[1]),floors)
    return
  }
  const naksFrontage = naksFrontages.has(name)
  const wall = (cameraRight > 0) !== (name === '홍빌딩' || naksFrontage)
    ? new Wall(batch,start,end,normal,top-start[1])
    : new Wall(batch,end,start,normal,top-end[1])
  if (naksFrontage) {
    if(name===spaghettiStoryBuilding || name===ahnmillBuilding || name===socratesBuilding) exitEightEast(wall,name,signOffset,shopGlazing)
    else if (name === namhyeon2020) namhyeonAutoFacade(wall,signOffset)
    else if (name === jeongyunBuilding) jeongyunFacade(wall,signOffset)
    else if (name === whiteCubeName) whiteCubeFacade(wall,signOffset)
    else if (name === '글로비즈빌딩') globizFacade(wall,signOffset)
    else if (name === '정인빌딩') jeonginFacade(wall,signOffset)
    else if (name === 'G빌딩') studioGFacade(wall)
    else if (name === engineeringHall) engineeringFacade(wall,signOffset)
    else if (name === gyeongsinBuilding) gyeongsinFacade(wall,signOffset)
    else if (name === chungangAlumniHall) alumniFacade(wall,signOffset)
    else if (name === dongbangBuilding) dongbangFacade(wall,signOffset)
    else if (name === saeinBuilding) saeinFacade(wall,signOffset,shopGlazing)
    else if (name === solbatWestBuilding) solbatWestFacade(wall,signOffset,shopGlazing)
    else if (name === solbatOneBuilding) solbatOneFacade(wall,signOffset,shopGlazing)
    else if (name === solbatTwoBuilding) solbatTwoFacade(wall,signOffset,shopGlazing)
    else if (name === solbatFourBuilding) solbatFourFacade(wall,signOffset,shopGlazing)
    else if (name === solbatCornerBuilding) solbatCornerFacade(wall,signOffset)
    else if (name === haengunBuilding) haengunFacade(wall,signOffset,shopGlazing)
    else if (name === evergreenBuilding) evergreenFacade(wall,signOffset,shopGlazing)
    else if (name === hansolBuilding) hansolFacade(wall,signOffset)
    else if (name === solbatHouse) solbatHouseFacade(wall,signOffset)
    else if (name === paichichiBuilding) paichichiFacade(wall,signOffset,shopGlazing)
    else if (name === moonstayBuilding) moonstayFacade(wall,signOffset)
    else if (name === juwonBuilding) juwonFacade(wall,signOffset)
    else if (name === solbatSixBuilding) solbatSixFacade(wall,signOffset)
    else if (name === '솔밭로 2-9') solbatHairFacade(wall,signOffset)
    else if (name === gumsanBuilding) gumsanFacade(wall,signOffset)
    else if (name === inheonCornerBuilding) inheonCornerFacade(wall,signOffset)
    else if (name === gateBuilding) gateFacade(wall,signOffset,shopGlazing)
    else if (name === solCityBuilding) solCityFacade(wall,signOffset)
    else if (name === cheongdongBuilding) cheongdong1922(wall,signOffset,shopGlazing)
    else if (name === '남부순환로 1924') donglim1924(wall,signOffset,shopGlazing)
    else if (name === burgerBuilding) naksExitTwoBuilding(wall,signOffset,shopGlazing)
    else if (name === twosomeBuilding) kyungdongBuilding(wall,signOffset,shopGlazing)
    else if (name === hyeongjeBuilding) hyeongjeFacade(wall,floors,signOffset,shopGlazing)
    else if (name === daehoBuilding) daehoFacade(wall,floors,signOffset,shopGlazing)
    else if (name === tugariBuilding) tugariFacade(wall,floors,signOffset,shopGlazing)
    else if (name === samhoBuilding) samhoMansionFacade(wall)
    else if (name === samilBuilding) samilFacade(wall,signOffset,shopGlazing)
    else if (name === wowBuilding) wowFacade(wall,signOffset,shopGlazing)
    else if (name === gopchangBuilding) gopchangFacade(wall,signOffset,shopGlazing)
    else if (name === dongaTown) dongaTownFacade(wall,signOffset,shopGlazing)
    else if (name === bongcheon580) bongcheon580Facade(wall,signOffset,shopGlazing)
    else if (name === bongcheon582) bongcheon582Facade(wall,signOffset,shopGlazing)
    else if (name === bongcheon584) jangDonkkaseuFacade(wall,signOffset,shopGlazing)
    else if (name === bongcheon601) gukminUdonFacade(wall,signOffset,shopGlazing)
    else if (name === bongcheon599) bongcheon599Facade(wall,signOffset,shopGlazing)
    else if (name === bongcheon597) bongcheon597Facade(wall,floors,signOffset,shopGlazing)
    else if (name === cafeBuilding) naksRetail1932(wall,signOffset,shopGlazing)
    else if (name === '남부순환로 1936') naksProduceWall(wall,signOffset)
    else if (name === usongBuilding) uSongWall(wall,signOffset,shopGlazing)
    else if (name === gimbapBuilding) taeYangWall(wall,signOffset,shopGlazing)
    else if (name === '남부순환로 1941') westCorner1941(wall,signOffset)
    else if (name === centralBuilding) estaTower(wall,signOffset,shopGlazing)
    else if (name === banaBuilding) daeyeongBuilding(wall,signOffset,shopGlazing)
    else if (name === '선우빌딩') sunwooBuilding(wall,signOffset)
    else if (name === '성은빌딩') seongeunBuilding(wall,signOffset)
    else if (name === minervaBuilding) minervaFacade(wall,signOffset,shopGlazing)
    else if (name === exitSixCornerBuilding) exitSixCorner(wall,signOffset,shopGlazing)
    else if (name === '남부순환로 1921-1' || name === phoBuilding || name === '호전크리닉스타워') exitFiveBuildings(wall,name,signOffset,shopGlazing)
    else if (name === '두성오피스텔' || name === '월드오피스텔') seaRearOfficetel(wall,floors,name === '월드오피스텔')
    else if (name === seaExplorersBuilding) seaExplorersHall(wall,signOffset,shopGlazing)
    else if (name === starbucksBuilding) wTower(wall,signOffset,shopGlazing)
    else if (name === '케에타워') keTower(wall,signOffset)
  } else if (name === '에그옐로우') eggYellow(wall)
  else if (name === 'Q타워') qTower(wall,floors)
  else if (name === 'BS타워') bsTower(wall)
  else if (name === '홍빌딩') hongFacade(wall,signOffset)
  else if (name === 'WD빌딩') wdFacade(wall,signOffset)
  else if (name === '관악로 171' || name === '관악로 173') gwanakRetail(wall,signOffset,name === '관악로 173')
  else dioSuperium(wall,floors,name === '대우디오슈페리움 2단지')
}
