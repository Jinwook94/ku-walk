import {hillPoint} from './chamsari-hill'
import { point as hanaPoint } from './ku-sci-c-layout'
import { groveRoute } from './ku-gate-inner-layout'
import { studentClearance } from './ku-students'
import { politicalGatePoint, uphillPoint } from './ku-political-gate-layout'
import { campusLocal, campusWorld } from './ku-campus-layout'
import type { Geography, Region } from './geo'
import { streetStairHeight } from './stations'

type Point = readonly [x:number,z:number]
interface Walkway { name: string; points: readonly Point[]; half?: number; people: number; sampleStep?: number; wander?: boolean }

// Cut closed control polygons twice before arc-length sampling so walkers
// turn continuously without changing pace at the control points.
function roundCircuit(points:Point[]){
  for(let pass=0;pass<2;pass++)points=points.flatMap(([x,z],i)=>{
    const [nx,nz]=points[(i+1)%points.length]
    return [.25,.75].map((t):Point=>[x+(nx-x)*t,z+(nz-z)*t])
  })
  return points
}

// Round only the junctions on long journeys. Cutting a fixed fraction of
// a whole block would take the path across buildings and retaining walls.
function campusJourney(points:Point[]){
  return points.flatMap(([x,z],i)=>{
    const cut=([a,b]:Point):Point=>{
      const f=Math.min(.31,2.6/Math.hypot(a-x,b-z))
      return [x+f*(a-x),z+f*(b-z)]
    }
    const [ax,az]=cut(points.at(i-1)!),[bx,bz]=cut(points[(i+1)%points.length])
    return [0,.25,.5,.75,1].map((t):Point=>[
      x+(ax-x)*(1-t)**2+(bx-x)*t*t,z+(az-z)*(1-t)**2+(bz-z)*t*t,
    ])
  })
}

function plazaCircuit(points:Point[]){
  return roundCircuit(points.map(([u,v])=>campusWorld(u,v)))
}

// Use the same axes as the square's raised beds, stair openings and library doors.
function hanaJourney(name:string,people:number,stops:Point[]):Walkway {
  return {name,people,wander:true,points:campusJourney(stops.map(([u,v])=>hanaPoint(u,v)))}
}

const walkways: Record<Region,Walkway[]> = {
  'korea-university': [
    // Separate inbound and outbound curves through the side openings.
    // The bends widen onto the forecourt and wrap around the fountain.
    {name:'정문 중앙광장',people:16,points:plazaCircuit([
      [2,-15],[6,-13],[8,-7],[7.75,-2],[7.9,2],[7.7,6],[9.4,15],[9,22],
      [7.6,28],[10.9,36],[12,42],[11,49],[6,55],[-3,57],[-11,54],[-15,49],
      [-14,47],[-10,51],[-4,54],[4,53.5],[9,49],[10,42],[8.5,37],
      [4,30],[3,25],[5,17],[6.7,9],[6.8,2],[6.75,-3],[5.5,-7],[1,-12],
    ]).reverse()},
    {name:'중앙광장 동측',half:.48,people:18,sampleStep:.19,points:[campusWorld(14,8),campusWorld(14,29),campusWorld(18,36),campusWorld(29,43),campusWorld(31,51),campusWorld(37,58),campusWorld(38,64),campusWorld(48,71),campusWorld(56.9,97),campusWorld(56.9,127.4)]},
    {name:'중앙광장 서측',half:.48,people:18,sampleStep:.19,points:[campusWorld(-12.85,8),campusWorld(-12.85,12),campusWorld(-14,17),campusWorld(-14,29),campusWorld(-18,36),campusWorld(-29,43),campusWorld(-31,51),campusWorld(-37,58),campusWorld(-38,64),campusWorld(-48,71),campusWorld(-53.4,97),campusWorld(-53.4,127.4)]},
    {name:'호랑이길 동편',half:.49,people:10,points:groveRoute.map(([u,v])=>campusWorld(u,v))},
    {name:'본관 앞',half:.42,people:14,points:[campusWorld(-75.34,65.1),campusWorld(-33.6,65.45),campusWorld(22.6,65.87),campusWorld(79,66.25)]},
    {name:'정문 서측 통로',people:14,points:plazaCircuit([
      [-2,-13],[-4,-11],[-6,-8],[-6.8,-5],[-6.8,2],[-6.5,8],[-5.25,14],[-3,20],
      [-5,26],[-10,32],[-12,39],[-14,40],[-14,36],[-11,30],[-7,23],
      [-6.5,18],[-9.5,10],[-7.9,3],[-7.9,-3],[-8,-10],[-5,-15],[-2,-16],
    ])},
    // Separate uphill and downhill lanes at the rear gate. Return via the law campus and 다람쥐길.
    {name:'정경대 후문 → 호상 → 중앙도서관',people:118,sampleStep:.23,points:campusJourney([
      ...[[10.8,-7.6],[8,-7],[4,-6],[1,-4],[.36,-2],[.36,2],[1,6],[.64,12]].map(([u,d])=>politicalGatePoint(u,d)),
      uphillPoint(.63,17),uphillPoint(.84,25),uphillPoint(.46,32),uphillPoint(.88,38),
      uphillPoint(.86,60),uphillPoint(.8,78),[-437,252],[-429,247],[-414,259],[-409,259],[-400,269],
      [-380,246],[-353,218],[-341,211],[-339,200],[-287,141],[-257,115],[-237,92],[-201,54],[-184,31],
      // Follow the shoulder past the globe and use the timber stair opposite the museum.
      campusWorld(70,134.84),campusWorld(86,134.84),campusWorld(117,134.84),
      campusWorld(120.7,135.32),campusWorld(121.6,135.85),[-140,-55.9],[-144,-58],[-111,-95],[-112,-103],[-119,-98],
      [-134,-82],[-145,-82],[-191.7,-132.1],[-199,-133],[-206,-139],[-213,-141],[-221,-135],[-233,-105],
      [-245,-109],[-263,-88],[-263,-85],[-252,-75],[-250,-71],[-242,-65],[-259,-41],[-282,-34],
      [-280,-27],[-343,44],[-385,92],[-390,143],[-388,156],[-388,167],[-386,173],[-416,207],[-420,215],
      [-429,227],[-429,241],[-433,246],[-442,254],uphillPoint(-1,78),uphillPoint(-1,58),
      uphillPoint(-.92,39),uphillPoint(-.67,32),uphillPoint(-1,24),uphillPoint(-.62,17),
      ...[[-.74,12],[-1.14,7],[-.71,3],[-.73,-2],[-.26,-5],[3,-7.5],[8,-9.1],[10.8,-9.6]].map(([u,d])=>politicalGatePoint(u,d)),
    ])},
    {name:'호상 → 경영본관 → LG-POSCO경영관',people:54,sampleStep:.3,points:campusJourney([
      campusWorld(78,127),campusWorld(86,126.8),campusWorld(116,126.8),
      campusWorld(117.7,127.4),campusWorld(117.7,133.1),[-135,-24],[-133,-33],[-128,-32],[-113,-47],[-106,-47],[-97,-46],
      [-90,-40],[-76,-53],[-76,-56],[-63,-67],[-63,-72],[-67,-76],[-62,-79],[-49,-67],[-38,-52],
      [-54,-42],[-57,-36],[-61,-29],[-72,-16],[-39,18],[-33,21],[-33,28],[-9,33],[-7,35],[-33,32],
      [-41,22],[-91,-26],[-100,-25],[-113,-35],[-127,-19],[-138,-10],[-147,3],campusWorld(90,125.84),campusWorld(77,125.94),campusWorld(75,126.6),
    ])},
    {name:'해송법학도서관 → 중앙도서관 → 법학관',people:34,sampleStep:.3,points:campusJourney([
      [-232,-67],[-227,-73],[-220,-77],[-210,-83],[-210,-101],[-189,-130],[-183,-128],[-138,-87],
      [-126,-86],[-115,-98],[-112,-110],[-107,-105],[-109,-100],[-108,-88],[-124,-68],[-129,-72],
      [-144,-76],[-156,-52],[-169,-57],[-179,-67],[-212,-64],[-232,-64],
    ])},
    {name:'자유마루 → 민주광장 → 서관 → 우당교양관',people:34,sampleStep:.3,points:campusJourney([
      [-352,212],[-350,215],[-323,238],[-295,261],[-278,274],[-268,277],[-259,276],[-230,249],[-230,246],
      [-228,244],[-225,244],[-199,215],[-192,201],campusWorld(-75.34,56),campusWorld(-75.34,65.1),[-272,133],[-281,127],[-287,126],[-308,126],[-360,186],[-359,192],
      [-352,198],[-353,208],
    ])},
    {name:'안암역 → 안암학사 → 화정체육관',people:72,sampleStep:.32,points:campusJourney([
      // 개운사길 동측
      [-545.55,353.05],[-550.25,261.75],[-554.15,189.94],[-555.05,174.55],[-555.25,170.2],
      [-555.45,160.97],[-557.4,155],[-557.4,149],[-558,95],[-559,77],[-559.79,66.09],[-566.1,35.36],
      [-569.96,13.78],[-568.33,9.49],
      // 안암학사 정문
      [-565.23,0.88],[-560.79,-10.94],[-549.91,-31.76],[-552.1,-43.13],[-554.2,-54.48],
      [-551.2,-73],[-551,-82],
      // 기숙사 숲길과 관리동
      [-565.92,-90.03],[-577.09,-93.18],[-615.83,-103.24],[-620.21,-105.34],[-624.12,-108.81],
      [-625.52,-111.61],[-626.66,-118.49],[-628.05,-159.16],[-628.15,-163.11],[-627.41,-169.55],
      [-633.58,-185.8],[-634.69,-188.62],[-639.29,-200.13],[-642.68,-208.39],[-647.76,-222.93],
      [-654.75,-232.28],[-656.27,-234.23],[-658.57,-236.31],[-661.85,-238.72],[-664.52,-239.77],
      [-667.78,-240.53],[-674.19,-241.15],[-680.01,-241.25],[-690.58,-240.95],[-703.78,-238.85],
      [-711.97,-238.65],[-717.9,-239.61],[-725.13,-241.44],[-739.36,-248.31],[-750.37,-255.15],
      [-756.16,-258.79],[-783.91,-281.47],
      // 체육관 진입로
      [-788.7,-285.97],[-798.99,-274.76],[-804.13,-268.21],[-819.73,-248.61],[-826.92,-239.42],
      [-834,-235],[-848,-247],[-860,-257],
      // 계단 아래에서 반대편으로 복귀
      [-861,-255],[-851,-246],[-834,-232],[-830,-230],[-829.77,-229.89],[-823.88,-236.98],
      [-816.67,-246.19],[-801.07,-265.79],[-796.01,-272.24],
      // 숲길 내리막
      [-788.5,-280.43],[-786.49,-278.53],[-758.44,-255.61],[-752.43,-251.85],[-741.24,-244.89],
      [-726.47,-237.76],[-718.7,-235.79],[-712.23,-234.75],[-703.42,-234.95],[-690.22,-237.05],
      [-679.99,-237.35],[-674.41,-237.25],[-668.42,-236.67],[-665.68,-236.03],[-663.75,-235.28],
      [-661.03,-233.29],[-659.13,-231.57],[-657.85,-229.92],[-651.24,-221.07],[-646,-207.5],
      [-643.35,-202],[-642.91,-198.67],[-638.31,-187.18],[-637.22,-184.4],[-631.39,-169.05],
      [-632.05,-163.29],[-631.95,-159.04],[-630.54,-118.11],[-629.28,-110.39],[-627.28,-106.39],
      [-622.39,-102.06],[-617.17,-99.56],[-578.11,-89.42],[-567.28,-86.37],[-560,-81],
      // 정문 경비실
      [-558,-79.4],[-554.3,-79.2],[-554.45,-73],[-558.55,-54],[-556.4,-42],[-555.89,-32.64],
      [-566.01,-13.26],[-570.57,-1.08],
      // 개운사길 서측
      [-573.67,7.51],[-575.84,13.22],[-571.7,36.44],[-565,66],[-563.84,77.07],[-562,94],
      [-561,149],[-561.15,154.91],[-562.35,161],[-561.85,170],[-561.6,175],[-560.7,190],
      [-560.1,201.6],[-559.7,205.1],[-559.15,207.5],[-558.9,216],[-558.3,220],[-555.95,262.05],
      [-551.25,353.35],
    ])},
    {name:'참살이길 오르막 · 고려대로22길 연결',people:7,sampleStep:.3,points:campusJourney([
      hillPoint(2.068,-1.051),hillPoint(3.167,-1.71),hillPoint(39.693,-1.71),[-588.869,493.753],
      [-589.612,475.923],[-590.224,474.891],[-590.906,475.963],[-591.53,478.35],[-591.53,480.1],[-590.76,482.25],[-590.524,496.884],
      hillPoint(39.656,1.698),hillPoint(3.167,1.698),hillPoint(2.068,1.051),
    ])},
    {name:'참살이길 서측 · 아트박스 → 안암오거리',people:40,sampleStep:.35,points:campusJourney([
      [-549,396],[-549.3,407],[-547.72,471],[-547.72,486],[-546.4,493],[-545.8,519],[-542.9,597],[-540.4,677],[-537.6,733],
      [-536.2,734],[-539.1,677],[-541.7,597],[-545.2,493],[-546.13,487],[-546.13,471],[-548,407],[-547.9,396],
    ])},
    {name:'참살이길 동측 · 안암역 → 안암오거리',people:40,sampleStep:.35,points:campusJourney([
      [-544.3,396],[-543.75,407],[-540,493],[-536.7,597],[-534,679],[-532,731],[-530.7,733],
      [-532.8,680],[-535.6,597],[-538.8,493],[-540.81,439],[-540.32,433.4],[-540.32,430.7],[-541.31,425.5],[-542,407],[-542.7,404],[-542.9,396],
    ])},
    {name:'고려대로24길 · 상점가 연결 골목',people:22,sampleStep:.35,points:campusJourney([
      [-524.4,406],[-523,488],[-517.56,496],[-517.56,504],[-518.63,508],[-520.71,514],[-517.31,593],[-514,594.68],[-504,594.61],[-494,594],[-493,595.5],
      [-518.59,595.86],[-518.64,581.03],[-520.64,579.85],[-520.96,555],[-521.18,541],[-522.77,513],[-518.55,504.2],[-518.43,497],[-524,496],[-524.206,488],[-524.311,478],[-526,409],[-541,408],[-541,406],
    ])},
    {name:'옆살이길 · 안암역 → 춘자 → 고려대로26길',people:42,sampleStep:.35,points:campusJourney([
      [-495.7,396],[-495.6,405],[-495.3,411],[-493.2,447],[-493.2,456],[-492.85,468],[-491.4,492],
      [-488.1,578],[-487.4,593],[-476,595],[-472,598],[-474,601],[-486,598],[-485.4,619],
      [-490,637],[-498,661],[-505,679],[-523,679.5],[-523,677],[-508,676],[-501,660],[-494,637],
      [-489.5,622],[-490,615],[-491.6,597],[-492.4,580],[-495.3,489],[-495.34,480],[-496.2,469],
      [-497.5,447],[-499.6,404],[-500,395],
    ])},
    // 자연계캠퍼스. Keep the return lanes on the same side of the carriageway.
    {name:'자연계 정문 → 생활관 앞',people:17,half:.43,points:[
      [-721.15,403],[-720.5,411.7],[-722.65,414],[-720.25,437],[-717.4,466.7],[-716.2,479.4],
    ]},
    {name:'자연계 서관 → 하나스퀘어 북측',people:24,half:.55,points:[
      [-878,404.5],[-877.8,412],[-868.6,426.2],[-865.1,431.8],[-853.5,453.4],[-832.5,489.1],[-802,472],[-770,454],
    ]},
    {name:'하나스퀘어 → 생명과학관',people:21,half:.55,points:[
      [-890,524.5],[-913,537.6],[-940,553],[-944.8,555.7],
    ]},
    hanaJourney('하나스퀘어 서쪽 계단 → 중앙 정원 → 테라스',12,[
      [-52,-29],[-52.4,-40],[-26,-40.3],[-2,-40.4],[2,-37],[4,-24],[1,-16],
      [-12,-14.1],[-35,-15.4],[-49,-16.6],[-52,-21],
    ]),
    hanaJourney('하나스퀘어 동편 → 과학도서관',13,[
      [7,4],[8,10.5],[10.4,10.3],[9,-1],[10,-10.8],[18,-12.6],[38,-10.4],
      [53,-11.5],[57,-14],[55,-17],[48,-18.5],[32,-17.1],[15,-20.2],[6,-15.3],[4.6,-5],
    ]),
    {name:'산학관 → 하나스퀘어 서편',people:20,half:.5,points:[
      [-975.6,577],[-963.9,597],[-961,604],[-946.7,629.05],
    ]},
    {name:'공학관 → 창의관 → 신공학관',people:27,half:.52,points:[
      [-864.2,591.1],[-853,636.4],[-841.9,666.6],[-838.6,676.5],[-840,679.8],[-845,682.5],[-847.5,685.5],[-846.7,689.6],[-836.5,702],[-819,732],[-804,757],
    ]},
    {name:'공학관 앞마당 → 애기능동산',people:18,half:.48,points:[
      [-844.1,629.8],[-829.6,620.9],[-803.2,604.7],[-794.2,602.7],[-766,584.3],
    ]},
    {name:'애기능동산 산책로',people:11,sampleStep:.26,points:campusJourney([
      [-763,617],[-758,635],[-748,644],[-754,650],[-746,666],[-739,656],[-725,654],
      [-719,650],[-719,642],[-733,646],[-740,640],[-751,626],
    ])},
    {name:'미래융합기술관 → 동문',people:22,half:.48,points:[
      [-702.8,506],[-700,528],[-698.9,539],[-696.5,544],[-694.2,554],[-692,558],
      [-673.5,580],[-664.7,594.4],[-657.4,607.3],[-648.5,626.8],[-637,651],
    ]},
    {name:'자연계 학생회관 → 애기능 남측',people:14,half:.48,points:[
      [-639,673],[-663,689],[-705,712],[-723,722],
    ]},
    hanaJourney('하나스퀘어 연결교 → 유리관 → 동쪽 계단',13,[
      [77,-39.6],[68,-42.5],[34,-40.4],[16,-39],[11,-34],[8,-25.5],
      [14,-17.5],[30,-13.6],[46,-13.2],[59.1,-17],[59.1,-28],[59.1,-35],[63,-39],[71,-37],
    ]),
    hanaJourney('하나스퀘어 북쪽 횡단보도 → 생명과학관 서관',9,[
      [-49,-45],[-49.5,-55],[-38,-57],[-10,-56],[2,-55],[5,-51],
      [5.5,-46],[2,-43.3],[-21,-43.7],[-42,-43.2],[-49,-43.8],
    ]),
  ],
  nakseongdae:[
    {name:'낙성대역 1번 출구 앞 보도',half:.47,people:13,
      points:[[27,32.4],[43,41.9],[63,51.2],[78.5,59.4],[96,67],[104,71],[141,90],[178,106]]},
    {name:'인헌시장 북쪽 진입로',half:.49,people:7,
      points:[[187.4,177.2],[186.95,187.9],[187.6,203.9]]},
    {name:'인헌시장 골목',half:.55,people:16,
      points:[[187.6,197],[187.7,203.9],[188.1,215.7],[189.3,250.8],[190,276.3],[190.45,296.9],[191.3,333.7]]},
    {name:'서울대입구역 3번 출구 보도',half:.44,people:12,
      points:[[-981.0,-405.6],[-977.9,-405.2],[-974.7,-406.0],[-975.3,-395],[-977.2,-379],[-978.6,-366],[-980.1,-355.6]]},
    {name:'샤로수길 관악로14길',half:.62,people:14,
      points:[[-966,-233.2],[-924.2,-228.5],[-877.8,-223.3],[-825,-205.64]]},
    {name:'샤로수길 동쪽 보행로', half:.41,people:8,
      points:[[-693,-161.7],[-642.2,-145.7],[-611.8,-136.5],[-584.9,-128.3]]},
    {name:'사당역 파스텔시티 앞 보도',half:.44,people:11,
      points:[[1456.3,30],[1489,27.2],[1526,30],[1535.3,25.4],[1554,10],[1569.4,-3.5],[1575.2,-6.5],[1578.4,-10.7],[1581.6,-16.1],[1585,-24.3]]},
    {name:'사당역 3번 출구 방면 보도',half:.50,people:9,
      points:[[1637,226.5],[1639.0,202],[1644,179],[1647,157],[1648.9,136],[1650.3,119.4]]},
  ],
}

export interface WalkLoop {
  name: string
  people: number
  spacing: number
  length: number
  centerX: number
  centerZ: number
  radius: number
  frames: Float32Array
  room?: Float32Array
  circuit?: boolean
  wander?: boolean
}

function lane(points: readonly Point[],shift:number) {
  return points.map(([x,z],i): Point => {
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)]
    const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
    return [x+shift*dz/length,z-shift*dx/length]
  })
}

export function onMainRoad(geo:Geography,x:number,z:number) {
  const nearby=geo.nearest(x,z,true)
  if(!nearby || nearby.segment.road[0]>3) return false
  const {segment}=nearby
  const side=(z-nearby.z)*segment.dx-(x-nearby.x)*segment.dz
  return nearby.distance<(side<0 ? -segment.leftEdge : segment.rightEdge)
}

// Only form pairs on paths with enough space for two people abreast.
const companionPaths=new Set(['정문 중앙광장','정문 서측 통로'])

async function walkingRoom(geo:Geography,data:Float32Array,spacing:number,space:'pair'|'plaza'|'sidewalk'){
  const n=data.length/4,room=new Float32Array(n).fill(1)
  // On two-way paths only deviate outwards, away from oncoming walkers.
  const gaps=space==='plaza' ? [-.76,-.38,.38,.76] : space==='sidewalk' ? [.34,.68] : [.48,.92]
  let start=performance.now()
  for(let i=0;i<n;i++){
    if(i%16===0 && performance.now()-start>8){
      await new Promise(resolve=>setTimeout(resolve,0))
      start=performance.now()
    }
    const x=data[i*4],z=data[i*4+2],yaw=data[i*4+3]
    const turn=data[(i+2)%n*4+3]-data[(i+n-2)%n*4+3]
    // File through the narrow main gate openings before walking abreast again.
    let clear=Math.abs(campusLocal(x,z)[1])>2 && Math.cos(turn)>.90 && Math.abs(data[(i+1)%n*4+1]-data[(i+n-1)%n*4+1])<.14
    for(const gap of gaps){
      if(!clear)break
      const u=x+Math.cos(yaw)*gap,v=z-Math.sin(yaw)*gap
      if(space!=='pair' && geo.hitsBuilding(u,v,data[i*4+1],.34,1.8)){clear=false;break}
      clear=studentClearance(u,v) && !onMainRoad(geo,u,v) &&
        Math.abs(geo.meshHeight(u,v)-geo.meshHeight(x,z))<.1 && geo.walkable(u,v)
    }
    // A companion must leave the return stream free even where both
    // directions belong to the same circuit and have no junction solver.
    if(clear && space==='pair'){
      const u=x+Math.cos(yaw)*.92,v=z-Math.sin(yaw)*.92
      for(let j=0;j<n;j++){
        if(Math.min(Math.abs(i-j),n-Math.abs(i-j))*spacing<3)continue
        if((data[j*4]-u)**2+(data[j*4+2]-v)**2<1.12**2){clear=false;break}
      }
    }
    if(clear)continue
    // Leave enough space for the trailing walker to clear a turn before
    // moving back alongside. Smooth the transition over five metres.
    for(let j=-Math.ceil(7/spacing);j<=Math.ceil(7/spacing);j++){
      const t=Math.max(0,Math.min(1,(Math.abs(j)*spacing-2)/5))
      const k=(i+j+n)%n
      room[k]=Math.min(room[k],t*t*(3-2*t))
    }
  }
  return room
}

export async function createWalkLoops(geo: Geography): Promise<WalkLoop[]> {
  const paths:WalkLoop[]=[]
  let start=performance.now()
  for(const {name,points,half,people,wander,sampleStep=.47} of walkways[geo.data.id]) {
    const loop = half===undefined ? points : [...lane(points,half),...lane(points,-half).reverse()]
    const distances = [0]
    for(const [i,[x,z]] of loop.entries()) {
      const [nx,nz]=loop[(i+1)%loop.length]
      distances.push(distances[i]+Math.hypot(nx-x,nz-z))
    }
    const length=distances.at(-1)!, count=Math.ceil(length/sampleStep), spacing=length/count
    const centerX=points.reduce((sum,p)=>sum+p[0],0)/points.length
    const centerZ=points.reduce((sum,p)=>sum+p[1],0)/points.length
    const radius=Math.max(...points.map(([x,z])=>Math.hypot(x-centerX,z-centerZ)))+2
    const lift=name.startsWith('인헌시장') ? .202 : .143
    const samples=new Float32Array(count*4)
    let span=0
    let valid=true
    for(let i=0;i<count;i++) {
      // Campus surface and collision queries are expensive. Yield while loading the cast.
      if(i%16===0 && performance.now()-start>8){
        await new Promise(resolve=>setTimeout(resolve,0))
        start=performance.now()
      }
      const d=i*spacing
      while (distances[span+1]<d) span++
      const t=(d-distances[span])/(distances[span+1]-distances[span])
      const [ax,az]=loop[span],[bx,bz]=loop[(span+1)%loop.length]
      const x=ax+(bx-ax)*t,z=az+(bz-az)*t
      const y=geo.walkHeight(x,z,geo.rawHeight(x,z))
      const stair=streetStairHeight(geo,x,z,x,z)
      if (y === undefined || stair === null || onMainRoad(geo,x,z)) {valid=false;break}
      const terrain=geo.meshHeight(x,z)
      const ground=geo.data.id==='korea-university' ? Math.max(y+.012,terrain+.13) : terrain+lift
      samples.set([x,stair ?? ground,z,0],i*4)
    }
    if(!valid) continue
    // Ease isolated survey seams over the adjacent footfalls, preserving
    // the measured landing heights and ordinary stair risers.
    if(geo.data.id==='korea-university')for(let i=1;i<samples.length;i+=4){
      const next=(i+4)%samples.length
      const dy=samples[next]-samples[i]
      if(Math.abs(dy)<=.235)continue
      const correction=(Math.abs(dy)-.22)*Math.sign(dy)/2
      samples[i]+=correction
      samples[next]-=correction
    }
    // Smooth the heading around path vertices while keeping the feet on the sampled surface.
    for(let i=0;i<count;i++) {
      const before=(i+count-2)%count*4, after=(i+2)%count*4
      samples[i*4+3]=Math.atan2(samples[after]-samples[before],samples[after+2]-samples[before+2])
    }
    const space=wander ? 'plaza' : companionPaths.has(name) ? 'pair' :
      half!==undefined && geo.data.id==='korea-university' ? 'sidewalk' : undefined
    const room=space ? await walkingRoom(geo,samples,spacing,space) : undefined
    paths.push({name,room,wander,circuit:half===undefined,people,spacing,length,centerX,centerZ,radius,frames:samples})
  }
  return paths
}
