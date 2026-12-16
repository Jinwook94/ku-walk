import { Color } from 'three'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'
import { museumStops, museumCars, benchHalf, benchMouth, gallerySeats, galleryExit, galleryPoint, galleryRiser, galleryStair, galleryTurn, historyDoor, historyGallery, lobbyFixtures, museumDepth, museumFloor,
  museumPoint, rotundaD as center, rotundaEntry, rotundaPoint as polar, rotundaReturn } from './ku-centennial-layout'
import type { GeometryBatch, Vertex } from './meshes'

const marble=new Color('#dadbd9'),silver=new Color('#aab6b8'),steel=new Color('#666e75')
const dark=new Color('#303339'),shadow=new Color('#40464d'),mint=new Color('#a1beb8'),glass=new Color('#476260')
const lamp=new Color('#fff4d7'),sky=new Color('#d9edfa'),pale=new Color('#edf1ec'),bronze=new Color('#99734b')
const wood=new Color('#49342e'),paper=new Color('#dbbf93'),carpet=new Color('#a48d76')
type Point=readonly [number,number]

export function drawMuseumRotunda(batch:GeometryBatch,front:Wall,roof:number,sign:number) {
  const v=([u,d]:Point,h:number):Vertex=>{
    const [x,z]=museumPoint(u,d)
    return [x,museumFloor+h,z]
  }
  const box=front.fixture.bind(front)
  // Trace the first-floor plan clockwise. Positive offsets face into the hall.
  function edge(a:Point,b:Point) {
    const start=v(a,0),end=v(b,0)
    const x=end[0]-start[0],z=end[2]-start[2],len=Math.hypot(x,z)
    return new Wall(batch,start,end,[-z/len,0,x/len],roof)
  }
  function path(points:readonly Point[],color:Color){
    for(let j=1;j<points.length;j++){
      const wall=edge(points[j-1],points[j])
      wall.fixture(0,wall.width,0,3.72,-.12,0,color,21,1)
      wall.surface(0,wall.width,0,.13,steel,.01,6)
    }
  }
  path(rotundaEntry,marble)
  path(rotundaReturn,marble)
  const donor=edge(rotundaEntry[1],rotundaEntry[2])
  donor.signFace(sign+12,1.61,.24,1.34,2.2,.02)
  for(let i=0;i<8;i++)donor.surface(.42,2.25,.46+i*.19,.59+i*.19,silver,.025,6)
  batch.quad(v([-11.4,museumDepth],.01),v([11.4,museumDepth],.01),v([11.4,44.9],.01),v([-11.4,44.9],.01),
    marble,[0,1,0],56,5.64,22.8,44.9-museumDepth)
  box(-10.63,4.38,3.49,3.63,-22.42,-museumDepth,pale)
  box(-10.63,-3.2,3.49,3.63,-25.38,-22.42,pale)
  box(3.2,4.38,3.49,3.63,-25.38,-22.42,pale)
  box(-10.6,-5.45,3.49,3.63,-29.35,-25.37,pale)
  for(let i=0;i<6;i++)for(const u of [-2.39,0,2.39]){
    const d=12.5+i*1.82
    box(u-.19,u+.19,3.45,3.49,-d-.11,-d+.11,lamp,14)
  }
  const [,info]=lobbyFixtures
  box(info[0],info[1],0,.99,-info[3],-info[2],steel)
  box(info[0]-.04,info[1],.99,1.06,-info[3],-info[2],dark)
  box(1.91,2.41,1.06,1.46,-16,-15.94,dark)
  const desk=edge([info[0],info[3]],[info[0],info[2]])
  desk.signFace(sign+9,1.58,.22,1.73,.59,.02)
  // Leave the two cars and their landing doors to the moving lift assemblies.
  // Pass all the balcony slabs behind the landing line, clear of the shafts.
  const [l,r,near,far]=lobbyFixtures[0]
  for(const [a,b] of [[l,-2.75],[-.55,.55],[2.75,r]]){
    box(a,b,0,15.39,-far,-near,silver)
    box(a+.053,b-.053,.08,15.37,-near,-near+.026,steel)
  }
  for(const [i,h] of museumStops.entries()){
    front.signFace(sign+13+i,.83,.67,0,h+1.67,-near+.04)
    for(const u of museumCars){
      box(u-1.12,u+1.12,h+2.45,h+3.49,-near-.09,-near+.02,silver)
      box(u-.19,u+.19,h+2.67,h+2.86,-near+.02,-near+.046,dark)
      for(let j=0;j<=i;j++)box(u-.133+.075*j,u-.094+.075*j,h+2.71,h+2.82,-near+.046,-near+.06,lamp,57)
    }
  }
  const shaft=edge([r,far],[l,far])
  for(const side of [shaft,edge([l,far],[l,near]),edge([r,near],[r,far])]){
    for(let i=0;i<=Math.round(side.width);i++){
      const x=i*side.width/Math.round(side.width)
      side.fixture(x-.041,x+.041,.02,15.43,.025,.105,steel)
    }
    for(let h=.11;h<15.43;h+=1.28)side.fixture(0,side.width,h,h+.055,.023,.105,silver)
  }
  const {start,lower,upper,run,left,divider,right,landing,rise}=galleryStair
  // Seating bay. Position in the wing is inferred, not a surveyed bearing.
  const plank=new Color('#733f2a')
  const timber=new Color('#37271e'),leaf=new Color('#46602e')
  const bay=edge([-benchMouth,center-benchHalf],[-benchMouth,center+benchHalf])
  const max=26.98-benchMouth,w=bay.width
  bay.fixture(0,w,rise-.25,rise,-max,0,timber)
  batch.quad(v([-benchMouth,center-benchHalf],rise+.012),v([-benchMouth,center+benchHalf],rise+.012),
    v([-26.98,center+benchHalf],rise+.012),v([-26.98,center-benchHalf],rise+.012),plank,[0,1,0],56,5.71,w,max)
  bay.fixture(-.03,w+.03,7.35,7.54,-max,0,pale)
  for(const x of [0,w]){
    bay.fixture(x-.055,x+.055,rise,5.71,-max,0,silver,21,1)
    bay.fixture(x-.055,x+.055,5.71,7.42,-max,0,pale)
    bay.fixture(x-.065,x+.065,rise,rise+.12,-max,0,timber)
    for(const t of [3.27,7.21,10.76]){
      bay.fixture(x-.105,x+.105,6.69,6.86,-t-.14,-t+.14,steel)
      bay.fixture(x-.11,x+.11,6.85,6.88,-t-.13,-t+.13,lamp,57)
    }
  }
  for(const [a,b,c,d] of gallerySeats){
    const left=benchHalf+c,right=benchHalf+d,f=benchMouth-a,k=benchMouth-b
    for(const x of [left+.074,right-.074])for(const t of [f-.077,k+.077])
      bay.fixture(x-.035,x+.035,rise,rise+.414,t-.035,t+.035,dark)
    if(b-a>d-c){
      const back=c>0?right:left
      for(let j=0;j<4;j++)bay.fixture(left+j*.135,left+j*.135+.125,rise+.39,rise+.46,k,f,timber)
      for(const t of [k+.1,f-.1])bay.fixture(back-.036,back+.036,rise+.32,rise+.93,t-.035,t+.035,dark)
      for(const h of [.59,.76])bay.fixture(back-.038,back+.038,rise+h,rise+h+.14,k,f,timber)
    } else {
      for(let j=0;j<4;j++)bay.fixture(left,right,rise+.39,rise+.46,k+j*.113,k+j*.113+.105,timber)
    }
  }
  bay.surface(0,w,rise,7.38,sky,-max,57)
  bay.glass(0,w,rise,5.15,glass,1,-max+.01,.48)
  for(const x of [0,w*.25,w*.5,w*.75,w]){
    const thin=x===w*.5?.024:.134
    bay.fixture(x-thin,x+thin,rise,7.42,-max-.07,-max+.18,thin<.05?dark:marble)
  }
  for(const h of [4.18,5.19,6.22,7.18])bay.fixture(0,w,h,h+.039,-max,-max+.065,dark)
  for(let j=0;j<16;j++){
    const x=.22+j*(w-.44)/15
    bay.round(x,-max+.38,rise,rise+.19,.079,.121,bronze)
    for(let k=-1;k<=1;k++)bay.round(x+.052*k,-max+.38,rise+.18,rise+.45+.06*Math.cos(j*2+k),.063,.006,leaf)
  }
  for(const t of [1.55,4.56,7.57,10.58])for(const x of [1.1,w-1.1])
    bay.fixture(x-.095,x+.095,7.31,7.36,-t-.09,-t+.09,lamp,57)
  // Radial black stone inlays, four storeys of curved galleries and skylight.
  const top=roof-.25
  const ring=(a:number,b:number,inner:number,outer:number,h:number,tint:Color,down=false,kind=6)=>
    batch.quad(v(polar(a,inner),h),v(polar(b,inner),h),v(polar(b,outer),h),v(polar(a,outer),h),tint,[0,down?-1:1,0],kind)
  // The first seven steps fit under the slab. Cut out the rest of the
  // stairwell and bring the return flight level with the 2F gallery.
  const opening=start+7*run
  const at=(s:number,t:number,y:number)=>v(galleryPoint(s,t),y)
  const stair=edge(galleryPoint(left,start),galleryPoint(right,start))
  const slab=(a:number,b:number,f:number,t:number,h:number,thickness:number,tint:Color)=>{
    stair.fixture(a-left,b-left,h-thickness,h,start-t,start-f,tint)
  }
  for(const [a,b,n,dir] of [[divider,right,lower,1],[left,divider,upper,-1]]){
    const h=(j:number)=>(dir===1?j:lower+upper-j)*galleryRiser
    const begin=dir===1?start:galleryExit
    for(let j=0;j<n;j++){
      const t=begin+j*run,y=Math.max(h(j),h(j+1))
      slab(a,b,t,t+run,y,.29,marble)
      const edgeT=dir===1?t:t+run
      slab(a,b,edgeT-.012,edgeT+.012,y+.005,.028,steel)
    }
    for(const s of [a+.14,b-.14]){
      const rail=(j:number)=>at(s,begin+j*run,h(j)+1)
      for(let j=0;j<=n;j+=4)tube(batch,at(s,begin+j*run,h(j)),rail(j),.028,silver)
      tube(batch,rail(0),rail(n),.045,steel)
      tube(batch,at(s,begin,h(0)+.58),at(s,galleryTurn,h(n)+.58),.018,silver)
    }
  }
  slab(left,right,galleryTurn,galleryTurn+landing,lower*galleryRiser,.32,marble)
  slab(left,divider,opening,galleryExit,rise,.23,marble)
  slab(left,right,galleryTurn+landing,galleryTurn+landing+.12,7.44,7.54,mint)
  slab(left,right,opening,galleryTurn+landing,7.46,.15,pale)
  for(const s of [left,right]){
    slab(s-.065,s+.065,start,galleryTurn+landing,3.48,3.6,shadow)
    slab(s-.065,s+.065,opening,galleryTurn+landing,7.41,4.05,mint)
  }
  slab(left,divider,start,opening,3.48,3.58,marble)
  slab(divider-.06,divider+.06,start,galleryTurn,3.48,3.55,steel)
  slab(divider-.06,divider+.06,opening,galleryTurn,4.97,1.65,silver)
  slab(divider,right,opening-.075,opening,4.94,1.46,mint)
  tube(batch,at(divider,opening,4.98),at(right,opening,4.98),.043,steel)
  slab(left,right,16.28,16.57,7.32,.07,lamp)
  // The stair core is wider at its outer edge than the circular gallery.
  for(const [i,s] of [[5,left],[9,right]]){
    const panel=edge(polar(i,13.85),galleryPoint(s,opening))
    panel.fixture(0,panel.width,3.48,7.44,-.08,0,mint)
  }
  // The 2014 overhead photograph shows clusters of bars of unequal width
  // and a broken numeral band. The individual marks are an approximation.
  const strokes=[0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f]
  const digit=(a:number,n:number)=>{
    const bars=[[0,2,1,2],[1,1,1,2],[1,0,1,1],[0,0,1,0],[0,0,0,1],[0,1,0,2],[0,1,1,1]]
    bars.forEach(([l,b,r,t],index)=>{
      if(strokes[n] & (1<<index))ring(a+l*.25,a+r*.25+.052,6.95+b*.176,6.95+t*.176+.038,.021,dark)
    })
  }
  const visible=[8,0,9,4,6,9,9,3,2,1,2]
  for(let i=-32;i<32;i++){
    const pattern=(i+32)%5
    const stripes=[[.057,.044,.055],[.224,.071],[.04,.059,.19],[.084,.043,.082],[.21,.048,.054]][pattern]
    let a=i+.05
    for(const width of stripes){
      ring(a,a+width,7.65,9.63,.018,dark)
      a+=width+.083
    }
    if(pattern!==2 && pattern!==4)digit(i+.08,visible[(i+32)%visible.length])
    const arc=edge(polar(i),polar(i+1)),w=arc.width
    if(i!==7 && i!==8 && i>=-20 && (i<12 || i>=20 && i<28)){
      if(i>=-3 && i<3 || i>=-19 && i<-13)arc.glass(0,w,0,3.55,glass,1,0,.54)
      else arc.surface(0,w,0,3.55,i>=5 && i<9?marble:mint,0,6)
      arc.surface(0,.032,0,3.55,steel,.018,6)
      arc.surface(0,w,0,.12,dark,.025,6)
    }
    const rim=edge(polar(i,10.54),polar(i+1,10.54))
    const width=rim.width
    const outer=edge(polar(i,13.85),polar(i+1,13.85))
    const besideLift=i>=29 || i< -29
    const limit=(j:number)=>besideLift?(center-near)/(-Math.cos(j*Math.PI/32)):10.49
    const plate=(y:number,tint:Color,down=false)=>{
      batch.quad(v(polar(i,limit(i)),y),v(polar(i+1,limit(i+1)),y),
        v(polar(i+1,13.91),y),v(polar(i,13.91),y),tint,[0,down?-1:1,0],6)
      if(!down)ring(i,i+.012,limit(i),13.87,y+.004,steel)
    }
    const cut=i>=5 && i<9,alcove=i>=-18 && i< -14
    outer.surface(0,outer.width,cut || alcove?7.42:3.35,top,shadow,0,6)
    if(cut){
      const intercept=(j:number)=>opening/Math.cos((j-8)*Math.PI/32)
      for(const y of [3.48,rise]){
        batch.quad(v(polar(i,10.49),y),v(polar(i+1,10.49),y),v(polar(i+1,intercept(i+1)),y),
          v(polar(i,intercept(i)),y),y===rise?marble:silver,[0,y===rise?1:-1,0],6)
      }
    }else{
      plate(rise,i%2===0?marble:pale)
      if(!alcove)outer.surface(0,outer.width,rise,rise+.14,steel,.04,6)
      if(!alcove)outer.surface(0,.042,rise+.14,7.42,silver,.05,6)
      if(i%8<4 && !alcove){
        outer.glass(.04,outer.width,rise+.15,6.91,glass,1,.06,.44)
        outer.surface(0,outer.width,5.01,5.07,silver,.075,6)
      }
    }
    for(const [floor,h] of [3.48,7.42,11.36,15.3].entries()){
      if(floor!==0 || !cut)plate(h,silver,true)
      if(floor===1 || floor===2){
        const level=museumStops[floor+1]
        plate(level,i%2===0?marble:pale)
        outer.surface(0,outer.width,level,level+.12,steel,.041,6)
        outer.surface(0,.048,level,level+3.39,silver,.067,6)
        if(i%8<4 || floor===2){
          outer.glass(.045,outer.width,level+.13,level+3.05,glass,1,.06,.46)
          outer.surface(.045,outer.width,level+1,level+1.057,silver,.08,6)
        }
      }
      if(!besideLift)ring(i,i+1,10.48,10.66,h-.025,pale,true,57)
      if(floor===1 || floor===0 && !cut && !alcove){
        outer.surface(0,outer.width,h+.72,h+2.14,i%4===0?steel:mint,.015,6)
        outer.surface(0,outer.width,h+2.96,h+3.04,lamp,.115,57)
      }
      if(besideLift)continue
      rim.surface(0,width,h+.055,h+.089,steel,.027,6)
      rim.surface(0,width,h+.52,h+.55,pale,.029,6)
      rim.surface(0,width,h,h+.74,floor===0?mint:silver,.01,6)
      rim.surface(0,width,h+.71,h+.79,steel,.023,6)
      if(floor===2){
        // Wall.glass is opaque. Keep the view through the upper glazing clear.
        rim.surface(.01,.051,h+1.72,h+3.94,steel,.035,6)
        rim.surface(0,width,h+3.14,h+3.18,silver,.035,6)
        rim.surface(0,width,h+3.86,h+3.94,mint,.035,6)
      }
      for(const offset of [.96,1.23,1.49,1.67]){
        rim.surface(-.005,width+.005,h+offset,h+offset+(offset===1.67?.062:.025),dark,.053,6)
      }
      rim.surface(.01,.051,h+.74,h+1.72,steel,.035,6)
      if(i%2===0)ring(i+.37,i+.48,11.53,11.7,h-.02,lamp,true,57)
    }
    if(!besideLift && i%4===0){
      rim.fixture(-.16,.16,3.47,15.52,-.25,.086,steel)
      rim.surface(-.087,.08,3.48,15.52,silver,.094,6)
    }
    ring(i,i+1,7.28,13.98,15.31,marble,true)
    const drum=edge(polar(i,7.3),polar(i+1,7.3))
    drum.surface(0,drum.width,15.3,top,i%8<4?lamp:pale,0,14)
    drum.surface(0,i%4===0?.12:.028,15.3,top,steel,.03,6)
    for(let y=15.4;y<top;y+=.5)drum.surface(0,drum.width,y,y+.035,steel,.023,6)
    batch.tri(v([0,center],top),v(polar(i,7.34),top),v(polar(i+1,7.34),top),sky,[0,-1,0],14)
  }
  for(let i=-6;i<=6;i++){
    const span=Math.sqrt(7.3**2-i*i)
    box(i-.036,i+.036,top-.16,top-.01,-center-span,-center+span,steel)
    box(-span,span,top-.11,top-.01,-center+i-.031,-center+i+.031,silver)
  }
  historyRoom(front,edge,path,sign)
}

function historyRoom(front:Wall,edge:(a:Point,b:Point)=>Wall,path:(points:readonly Point[],color:Color)=>void,sign:number){
  const box=front.fixture.bind(front)
  path(historyGallery,wood)
  const facade=edge(historyGallery[0],historyGallery[9])
  facade.fixture(0,facade.width,2.54,3.59,-.07,.01,wood)
  facade.signFace(sign+8,2.24,.41,facade.width/2,2.97,.026)
  facade.fixture(-.03,facade.width+.03,3.34,3.76,-.13,.24,mint)
  for(let i=0;i<5;i++)facade.surface(0,facade.width,3.375+i*.038,3.39+i*.038,steel,.246,6)
  for(const x of [2.5,4.25,6])facade.fixture(x-.1,x+.1,3.30,3.35,.1,.235,lamp,57)
  for(const u of [0,facade.width])facade.fixture(u-.13,u+.13,0,3.54,-.12,.11,steel)
  const [, ,easel]=lobbyFixtures
  box(easel[0],easel[1],0,.11,-easel[3],-easel[2],dark)
  box(9.45,9.51,.1,1.02,-31.45,-31.29,steel)
  box(9.39,9.55,.89,1.27,-31.61,-31.13,dark)
  box(9.37,9.39,.94,1.22,-31.56,-31.18,paper)
  box(historyDoor,20,-.1,.022,-37.6,-29.31,carpet,42)
  box(historyDoor-.12,20,3.42,3.58,-37.77,-29.12,pale)
  for(const d of [30.2,36.75])box(12.18,19.89,3.29,3.42,-d-.064,-d+.064,lamp,14)
  for(const u of [12.65,18.67])box(u-.07,u+.07,3.29,3.42,-36.75,-30.2,lamp,14)
  const end=edge([19.92,center+4.12],[19.92,center-4.12])
  for(let j=0;j<3;j++){
    const u=2.1+2.04*j
    end.fixture(u-.91,u+.91,0,.83,.08,1.04,dark)
    end.fixture(u-.86,u+.86,.83,1.85,.14,.25,paper)
    end.fixture(u-.74,u+.74,2.11,2.94,.05,.31,dark)
    end.surface(u-.69,u+.69,2.16,2.89,new Color('#3a6894'),.32,14)
    for(let i=0;i<3;i++){
      const x=u-.62+.46*i
      end.fixture(x,x+.39,.838,.875,.49,.90,i===1?paper:bronze)
      end.surface(x+.04,x+.35,2.42,2.65,i===1?mint:silver,.33,6)
      end.surface(x+.02,x+.36,2.29,2.315,pale,.33,6)
    }
    for(const x of [u-.89,u+.89])end.fixture(x-.012,x+.012,.82,1.28,.97,.997,silver)
    end.fixture(u-.91,u+.91,1.28,1.294,.38,1,silver)
    for(let k=0;k<4;k++)end.surface(u-.67,u+.56,1.13+k*.111,1.156+k*.111,bronze,.265,6)
  }
  for(let j=0;j<2;j++){
    const u=14.79+j*2.66
    const panel=edge([18.85,29.34],[13.29,29.34])
    panel.signFace(sign+10+j,1.66,.32,18.85-u,2.54,.04)
    for(let i=0;i<3;i++){
      const x=u-.97+i*.72
      box(x,x+.63,.8,2.16,-29.8,-29.4,paper)
      for(let k=0;k<3;k++)box(x+.085,x+.54,1.01+k*.34,1.13+k*.34,-29.82,-29.8,bronze)
    }
  }
  const [left,right,near,far]=lobbyFixtures[5]
  box(left,right,0,3.42,-far,-near,marble,21,1)
  box(left-.03,left,.64,2.52,-far+.12,-near-.12,paper)
  for(let i=0;i<10;i++)box(left-.04,left-.03,1+i*.104,1.018+i*.104,-far+.26,-near-.25,bronze)
  box(15.85,18.5,.022,.032,-34.92,-31.65,glass)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const u=15.99+i*.66,d=31.83+j*.807
    box(u,u+.39,.032,.034,-d-.45,-d,(i+j)%3?steel:bronze)
    for(let k=0;k<3;k++)box(u+.04,u+.31,.034,.037,-d-.15-k*.07,-d-.13-k*.07,mint)
  }
  for(let i=0;i<=4;i++)box(15.85+i*.66,15.88+i*.66,.032,.039,-34.92,-31.65,steel)
  for(let j=0;j<=4;j++)box(15.85,18.52,.032,.039,-34.92+j*.807,-34.89+j*.807,steel)
}
