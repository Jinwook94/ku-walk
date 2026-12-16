import { bannerContact } from './ku-banner-contact.ts'
type Point = [number,number]

const origin: Point = [-244.1,277.6]
const length=Math.hypot(24.1,29.1)
const ax=24.1/length, az=-29.1/length

// Mapped pitch outline and the September 2026 Naver panorama.
export const dakjang = {width:37.76,depth:35.05,gateLeft:28.2,gateRight:30.1,lift:.093}
// CjG1JPGnATB3Chh-tevdBw 96°–132° and g23Oo51nmbA32bV46v4NGg 116°.
// The lower mesh fence ends before the rocky planter, leaving a second entrance.
export const dakjangCorner={post:2.12,side:5.04,bench:.42,benchStart:2.19,benchEnd:4.44,blocks:[.58,1.49]}
export const dakjangBed={u:-1.86,d:1.94,rx:1.71,rz:2.42}
// Both trunks are inside the same stone bed. Crown spans estimated from
// CjG1JPGnATB3Chh-tevdBw 124°/+23° and g23Oo51nmbA32bV46v4NGg 117°/+17°.
export const dakjangPlaneFallback='Canopies Dakjang entrance'
export const dakjangPlaneTrees=[
  {d:1,height:11.4,diameter:.87,width:10.4,depth:9.8,yaw:1.74,bark:.38,baseBark:.11,leanX:.074,leanZ:-.056},
  {d:3.1,height:12.7,diameter:.68,width:9.6,depth:10.5,yaw:4.34,bark:.42,baseBark:.145,leanX:-.036,leanZ:.063},
].map(tree=>{
  const [x,z]=dakjangPoint(dakjangBed.u,tree.d)
  return {...tree,x,z,lift:.54,leaves:.56}
})
export const dakjangCycles=[
  {u:-4.18,d:.14,angle:1.02,model:'blue'},
  {u:-4.44,d:1.65,angle:1.29,model:'ivory'},
  {u:-4.38,d:3.26,angle:1.53,model:'blue'},
] as const
export const dakjangHoops = [9.59,27.83].flatMap(u=>[1.8,33.25].map(d=>({u,d})))
export const dakjangFrames = [[18.63,26.94],[10.68,18.27],[2.75,10.26]] as const
export const dakjangPlanters = [25.53,22.77,17.91]
export const dakjangExit = {left:38.56,right:45.36,near:.70,far:10.65}
export const dakjangBooth = {u:35.28,d:.18}
export const dakjangRoadFurniture = {
  plates:[{u:39.16,d:-9.29},{u:40.22,d:-9.31}],
  bollards:[{u:35.22,d:-5.3},{u:34.96,d:-6.53},{u:34.71,d:-7.73}],
  lamps:[{u:-5.54,d:-15.96},{u:5.74,d:-12.78},{u:23.08,d:-12.61}],
} as const

// The mapped traffic centreline curves slightly as it approaches the parking exit.
// The curb stations use that alignment and the two widths visible across the street.
const dakjangRoadPosts = [...dakjangRoadFurniture.bollards,...dakjangRoadFurniture.lamps]

// September street view CjG1JPGnATB3Chh-tevdBw, looking along the banner fence.
// The yellow and white bars cover one continuous raised surface.
export const dakjangHump={start:2.42,end:5.92,far:-12.02,near:-2.85,rise:.095,stripes:19}
export function dakjangRoadLift(u:number) {
  const {start,end,rise}=dakjangHump
  if(u<=start || u>=end) return .184
  return .184+rise*Math.sin(Math.PI*(u-start)/(end-start))**2
}

export const dakjangIsland={
  pine:{u:-1.78,d:-15.71},benches:[-2.48,.36],benchEdge:-16.71,halfLength:1.12,
  outline:[[-4.88,-16.54],[-4.22,-15.50],[-3.05,-14.99],[.45,-14.48],[2.36,-14.40],[2.36,-16.54]],
} as const

export const dakjangRoadStations = [
  // Quadratic curb return from the plaza footway to the straight lane.
  ...Array.from({length:12},(_,i)=>{
    const t=i/12,s=1-t
    const u=-6.89*s*s-2*5.4*s*t
    return {u,near:-2.65+u*.536,far:-18.19*s*s-2*12.4*s*t-12.34*t*t}
  }),
  {u:0,near:-2.65,far:-12.34},
  {u:13.77,near:-2.60,far:-12.06},
  {u:29.1,near:-2.60,far:-11.79},
  {u:37.1,near:-2.58,far:-11.62},
  {u:46.18,near:-2.36,far:-11.14},
  {u:51.4,near:-4.63,far:-10.32},
  {u:56.5,near:-5.67,far:-9.17},
] as const

export function dakjangPoint(u:number,d:number):Point {
  return [origin[0]+ax*u-az*d,origin[1]+az*u+ax*d]
}

export const dakjangCornerView = [...dakjangPoint(-.6,-7.56),.73] as const
export const dakjangView = [...dakjangPoint(33.3,-10.35),Math.atan2(-az-.77*ax,ax-.77*az)] as const
export const dakjangParkingView = [...dakjangPoint(36.7,-10.8),Math.atan2(-az+.49*ax,ax+.49*az)] as const
export const dakjangBackTrees = [
  [1.2,37.1,10.8],[5.7,37.7,12.5],[10.6,38.4,11.4],[14.8,37.7,10.4],
  [19.6,38.6,13.2],[24.1,37.1,11.8],[28.2,39.4,12.7],[33.1,38.2,11.9],[37.3,37,10.1],
] as const
export const dakjangAlongRoadView = [...dakjangPoint(31.2,-8.22),Math.atan2(-ax+.06*az,-az-.06*ax)] as const
export const dakjangPracticeView = [...dakjangPoint(21.8,6.42),Math.atan2(ax,az)] as const
export const dakjangInsideView = [...dakjangPoint(.55,31.12),Math.atan2(ax,az)+.586] as const

const {left,right,near,far}=dakjangExit
const mouth = [dakjangPoint(left,near),dakjangPoint(left,far),dakjangPoint(right,far),dakjangPoint(right,near)]
const xs=mouth.map(([x])=>x),zs=mouth.map(([,z])=>z)
export const dakjangExitOpening = {
  bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)] as [number,number,number,number],
  planes:mouth.map(([x,z],i):[number,number,number]=>{
    const [ex,ez]=mouth[(i+1)%mouth.length]
    const nx=ez-z,nz=x-ex
    return [nx,nz,nx*x+nz*z]
  }),
}

export const dakjangExitLift = (d:number) => .10-Math.max(0,d-near)*.172

function coordinates(x:number,z:number):Point {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dz*ax-dx*az]
}

export function dakjangSurface(x:number,z:number,terrain:(x:number,z:number)=>number) {
  if(x<-270 || x>-181 || z<222 || z>304) return
  const [u,d]=coordinates(x,z)
  if (u>=left && u<=right && d>=near && d<=far) return terrain(x,z)+dakjangExitLift(d)
  if(u>=(d>6.6?-2.34:-5.6) && u<=0 && d>=-.8 && d<=19.6) return terrain(x,z)+.14
  if(u>=0 && u<=dakjangCorner.post && d>=-.8 && d<=.64)
    return terrain(x,z)+.24-(d+.8)/1.44*(.24-dakjang.lift)
  if (u>=0 && u<=dakjang.width && d>=0 && d<=dakjang.depth) return terrain(x,z)+dakjang.lift
  if (u>=-5.6 && u<=37.9 && d>=-2.64 && d<=-.19) return terrain(x,z)+.240
  if(u>=0 && u<=13.77 && d>=dakjangHump.far && d<=dakjangHump.near)
    return terrain(x,z)+dakjangRoadLift(u)
  if(d>=-11 || d<=-21) return
  for(let i=1;i<dakjangRoadStations.length-1;i++) {
    const a=dakjangRoadStations[i-1],b=dakjangRoadStations[i]
    if(a.u<-6.89 || u<a.u || u>b.u) continue
    const edge=a.far+(b.far-a.far)*(u-a.u)/(b.u-a.u)
    const inside=u<=3.06 ? -19.95 : edge-2.20
    if(d<=edge-.16 && d>=inside) return terrain(x,z)+.254
  }
}

export function dakjangBlocks(x:number,z:number,radius=0) {
  if(x<-265-radius || x>-183+radius || z<232-radius || z>304+radius) return false
  const [u,d]=coordinates(x,z)
  const {width,depth,gateLeft,gateRight}=dakjang
  const within=(a:number,b:number,c:number,e:number)=>u>a-radius&&u<b+radius&&d>c-radius&&d<e+radius
  const {post,side,bench,benchStart,benchEnd,blocks}=dakjangCorner
  if(within(post,gateLeft,-.04,.05) || within(gateRight,width,-.04,.05) ||
     within(0,width,depth-.05,depth+.05) || within(-.04,.05,side,depth) ||
     within(width-.05,width+.05,0,depth)) return true
  if(u<post+radius && d>-.9-radius && d<side+radius) {
    const bed=dakjangBed
    if(((u-bed.u)/(bed.rx+radius))**2+((d-bed.d)/(bed.rz+radius))**2<1) return true
    if(within(bench-.22,bench+.22,benchStart,benchEnd) ||
      blocks.some(z=>within(bench-.19,bench+.19,z-.13,z+.13))) return true
    if(dakjangCycles.some(bike=>{
      const a=u-bike.u,b=d-bike.d,c=Math.cos(bike.angle),s=Math.sin(bike.angle)
      return Math.abs(a*c+b*s)<.8+radius && Math.abs(b*c-a*s)<.22+radius
    })) return true
  }
  const {pine,benches,benchEdge,halfLength}=dakjangIsland
  if(Math.hypot(u-pine.u,d-pine.d)<radius+.17) return true
  if(benches.some(center=>within(center-halfLength,center+halfLength,benchEdge-.234,benchEdge+.234))) return true
  if(dakjangHoops.some(p=>Math.hypot(u-p.u,d-p.d)<radius+.16)) return true
  if(dakjangFrames.some(([left,right])=>within(left-.13,right+.13,-1.15,-.94))) return true
  if(dakjangRoadFurniture.plates.some(p=>within(p.u-.39,p.u+.39,p.d-.04,p.d+.04))) return true
  if(dakjangRoadPosts.some(p=>Math.hypot(u-p.u,d-p.d)<radius+.088)) return true
  if(Math.hypot(u-dakjangPlanters[2],d+4.98)<radius+.17) return true
  if(dakjangPlanters.some(u=>within(u-.69,u+.69,-4.78,-4.02))) return true
  if(within(dakjangBooth.u-.63,dakjangBooth.u+.63,dakjangBooth.d-.55,dakjangBooth.d+.55)) return true
  return within(left,right,far-.06,far+.12) ||
    [left,right].some(post=>within(post-.11,post+.11,-.6,far))
}

// September 2026, Naver iyoB9WXsLXeFvBMo2QZvyg at 170° and 187°.
// Height and overlap are estimated from the truss rungs. The car hides most
// of the lowest Shinsegae panel. Keep the readable heading only.
function banner(style:string,text:string,caption:string,background:string,ink:string,
  width:number,height:number,centerY:number,depth=.122) {
  return {artwork:'dakjang-'+style,text,caption,background,ink,width,height,centerY,depth}
}
const cream='#fff3e5'
export const dakjangLabels = [
  banner('tech','AI TECH DAY','2026년 9월 20일    고려대학교 백주년기념관','#182b58',cream,8.03,.83,4.02),
  banner('forum','질서 이후의 질서: 국제안보의 재편과 한반도 평화','2026. 9. 29 (화)   14:00–17:30','#ded0c9','#602634',7.23,.78,3.17),
  banner('degree','개인정보보호전공 신입생 모집','고려대학교 융합대학원 정보보호학과','#eee8e7','#352b35',7.42,.84,2.25),
  banner('emart','고려대 선배가 직접 들려주는 이마트 신입사원 채용 설명회','','#f4d932','#3e301d',8.55,.83,1.63,.21),
  banner('lecture','Korea and Central Asia: Special Lecture and Cultural Exchange','Session 1    Special Lecture                         Session 2    Cultural Exchange','#762e3d','#f6ded2',8.02,.78,.92,.15),
  banner('award','11년 연속 독보적 1위','2026년 공인회계사 (CPA) 역대 최다 합격','#9d374d',cream,7.34,.73,4.02),
  banner('rank','고려대학교, QS 세계 52위 · 3년 연속 역대 최고 순위 경신!','Korea University Breaks Its Own Record – 52nd in QS World University Rankings!','#923447',cream,7.34,.70,3.24),
  banner('award','THE 세계대학 영향력 평가 12위','고려대학교, 역대 최고 성과 달성','#a4354b',cream,7.34,.73,2.47),
  banner('rank','2026년도 4단계 BK21 대학원혁신지원사업 연차평가 1위','역대 최고 점수 달성!!   본교 최고 순위, 2026년도 예산 증액','#752837',cream,7.34,.69,1.71),
  banner('career','커리어의 정답, 답은 한투다','한국투자증권 CEO 채용설명회','#141921','#f1edf0',6.69,.64,.94),
  banner('degree','경영을 연구하고, 세상을 이끌다','2027학년도 전기 일반대학원 경영학과 신입생 모집','#9c384e','#f7dc9d',7.28,.69,3.66),
  banner('forum','KU-AI 비즈니스 모델 경진대회 및 데모데이','','#efe9ed','#392333',7.18,.68,2.96),
  banner('degree','고려대학교 생성형 LLM 서비스','','#f1e5eb','#8d3551',7.25,.75,2.23),
  banner('contact',bannerContact,'','#eae1e2','#6a2536',7.16,.68,1.52),
  banner('career','ALL NEW SHINSEGAE','','#ced9e8','#282a39',7.20,.73,.81),
  banner('exit','출구','나오는 곳  |  진입금지','#622c36','#f2e8df',6.74,.57,2.674,.14),
]
