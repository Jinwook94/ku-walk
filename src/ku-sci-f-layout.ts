import {rearWalk, worksRing} from './ku-sci-f-access'
import type {ScienceLayout} from './ku-sci-types'

export type Point=[number,number]
export type Ground=(x:number,z:number)=>number

// All distances measured along frontage, then into the building.
export function axes(x:number,z:number,angle:number){
  const c=Math.cos(angle),s=Math.sin(angle)
  return {
    at:(u:number,d:number):Point=>[x+c*u+s*d,z+s*u-c*d],
    local:(a:number,b:number):Point=>[(a-x)*c+(b-z)*s,(a-x)*s-(b-z)*c],
  }
}

export const corner=axes(-645.2,802.2,-.73)
export const union=axes(-689.65,788.2,2.648)
export const gate=axes(-650.55,794.83,Math.PI*.25*-1)
export const hall:Point=[-717,586.9]
export const monument:Point=[-650.3,689.3]
export const posts:Point[]=[[-636,677],[-632.7,674.8],[-631.4,672.6],[-630.1,668.9]]
export const planters:Point[]=[[-716.5,555.2],[-718.6,556.32]]
export const trees:Point[]=[
  [-705.8,552],[-711.3,554],[-719,557],[-724.7,559.8],[-731.5,565.4],
  [-701.65,558.25],[-702,562.1],[-699.8,565],[-696,569],[-691,575],[-688.5,582],[-688,590],
  [-747,590],[-742,606],[-732,613],[-705,614],
  [-656.5,693.6],[-648,687.5],[-645.3,686],[-640,683],[-632,678],
  [-632,663],[-626,663],[-621,663],[-615,669],[-672,790],[-686.7,787.2],[-679.2,785.4],
]
export const rear=Array.from({length:rearWalk.length/2},(_,i)=>rearWalk.slice(i*2,i*2+2) as Point)
export const perimeter=Array.from({length:worksRing.length/2},(_,i)=>worksRing.slice(i*2,i*2+2) as Point)

export function segment(a:Point,b:Point){
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
  return {...axes(...a,Math.atan2(dz,dx)),length}
}
export const flight=segment(rear.at(-2)!,rear.at(-1)!)
// The canopy on the detour notice is visible from above only. Keep the
// estimated stems outside the stair rails and short of the street below.
for(const [u,d] of [[5,-3.5],[11,3.7],[16,-3.9],[22,3.5],[25,-3.3]])trees.push(flight.at(u,d))
export function rearRise(u:number){
  // Raised timber landing falls to meet the public lane. Stair count estimated.
  if(u<0||u>=28)return 0
  if(u<20)return .72*u/20
  return .12*Math.min(6,Math.ceil((28-u)/.38))
}
export function unionLevel(ground:Ground){return ground(...union.at(9,-3.2))+.69}
export function shopLevel(ground:Ground){return ground(...union.at(44,-1.65))+.57}
export function unionFloor(u:number,d:number,ground:Ground){
  if(u<0||u>48.2||d>2||d< -2.9)return
  const y=unionLevel(ground)
  if(u<=7.25&&d<=-1.2){
    const start=ground(...union.at(0,-2.2))+.25
    return start+(y-start)*Math.min(u/7,1)
  }
  if(u>=3.02&&u<=7.25&&d> -1.2)return y
  if(u>7.25&&u<13){
    return y-.115*Math.max(0,Math.ceil((-1.25-d)/.296))
  }
  if(u>42&&u<47&&d>=-1.65)return shopLevel(ground)-.13*Math.max(0,Math.ceil((-.65-d)/.34))
}

export const rails=[
  segment([-706,541.6],[-705.35,544.2]),
  segment([-704,548.5],[-702,555.8]),
  segment([-700.25,560.7],[-689.55,572.3]),
]
// C's library wing ends at local v=48.8. Use its outward normal for
// the glazed link, independent of the skewed road line underneath.
const azimuth=Math.atan2(.857,.515)
export const link=axes(-810+51.5*Math.sin(azimuth)+48.8*Math.cos(azimuth),
  549.25-51.5*Math.cos(azimuth)+48.8*Math.sin(azimuth),azimuth)
export const linkFloor=31.88+4.63
export const linkEnd=7.24
export const linkView=[...link.at(.65,0),Math.PI/2-azimuth] as const
export const spanLane=segment([-720,555],[-766,584.3])
// Photo KU 2148: paired plane trees beyond the guard. Keep the
// transverse gallery at station 22.6 and the path junctions clear.
export const laneTrees:Point[]=[
  [17.9,-2.52],[27.4,-2.55],[33.8,-2.65],[39.1,-2.71],
  [18.8,2.71],[27.1,2.83],[35.2,3.13],[38,3.22],
]
// Photo KU 2148 #1 and the 2021 walk at 1:38:55 show a second, open
// crossing. Use the survey junction and keep the 272 stair below it.
export const outdoorFloor=33.48
export const underpass=segment([-753.8,583.2],[-760.6,571.7])
export const outdoorSpur=segment([-748.6,573.5],[-739.9,576.7])
export const laneFlights=[[25,32,19],[spanLane.length,46,19]] as const
export function laneLevel(u:number,ground:Ground){
  for(const [start,end,n] of laneFlights){
    const t=(u-start)/(end-start)
    if(t<0||t>1)continue
    const y=ground(...spanLane.at(start,0))+.19
    return y+(outdoorFloor-y)*Math.min(n-1,Math.floor(t*n))/(n-1)
  }
  return outdoorFloor
}
export const laneGuards=[[18,spanLane.length,-2.22],[18,31.17,2.22],[33.9,spanLane.length,2.22]]
export const sideRails=laneGuards.map(([a,b,d])=>segment(spanLane.at(a,d),spanLane.at(b,d)))
export const spurGuards=[-1.08,1.08].map(d=>segment(outdoorSpur.at(d>0?3.36:1.72,d),outdoorSpur.at(outdoorSpur.length,d)))
const barriers=[...rails,...sideRails]
export const gateFront=segment(perimeter[3],perimeter[2])
const gatePanels=Math.ceil(gateFront.length/2.35)
export const boothStart=(Math.floor(gatePanels*.215)-2)*gateFront.length/gatePanels+.32
const walls=perimeter.map((a,i)=>segment(a,perimeter[(i+1)%perimeter.length]))
// East entrance. Local depth points north, the brick corner sits south of the walk.
export const eastCorner=axes(-607.5,671.95,.282)
export const eastMirror:Point=[-633.8,669.45]
export const entryTrees:Point[]=[[-600,664.4],[-607,662],[-604,671.4],[-598.6,672.85],[-595.4,664],[-619,675.7]]
export const gateStones:Point[]=[[-592.1,675.1],[-592.1,674.14],[-592.1,670.3],[-592.1,668.4]]
export const approachPoles:Point[]=[[-591.7,666.8],[-584,670.6],[-562.3,672.6]]
export const eastFence=[segment([-614,661.4],[-593,667.5]),segment([-593,667.5],[-593,658])]
// The two display cases face the path, on the south side of the fence.
export const eastNotices=[6,13.15]
export const noticeWidth=7
export function nearEastNotices(x:number,z:number){
  if(x< -614||x> -591||z<659||z>673)return false
  const [u,d]=eastFence[0].local(x,z)
  return d<-.35&&d> -5.4&&eastNotices.some(a=>u>a-1&&u<a+noticeWidth+1)
}
export const blocks:NonNullable<ScienceLayout['blocks']>=(x,z,y,r,head)=>{
  if(x> -621&&x< -594&&z>660&&z<678&&entryTrees.some(([a,b])=>Math.hypot(a-x,b-z)<r+.2))return true
  if(x> -594&&x< -590&&z>666&&z<677&&gateStones.some(([a,b])=>Math.hypot(a-x,b-z)<r+.29))return true
  if(x> -593&&x< -561&&z>665&&z<674&&approachPoles.some(([a,b])=>Math.hypot(a-x,b-z)<r+.17))return true
  if(x> -616&&x< -590&&z>656&&z<692){
    const [u,d]=eastCorner.local(x,z)
    if(u> -r&&u<14+r&&d<r&&d> -5.3-r)return true
    for(const edge of eastFence){
      const [t,q]=edge.local(x,z)
      if(edge===eastFence[0]&&q>-.53-r&&q<r&&eastNotices.some(a=>t>a-r&&t<a+noticeWidth+r))return true
      if(t> -r&&t<edge.length+r&&Math.abs(q)<.17+r)return true
    }
  }
  if(x< -835||x> -610||z<530||z>880)return false
  if(x> -746&&x< -730&&z>559&&z<575&&y+head>linkFloor-.32&&y<linkFloor+3.6){
    const [u,d]=link.local(x,z)
    if(u>=-r&&u<=linkEnd+r&&Math.abs(d)<1.65+r){
      if(y<linkFloor-.05||y+head>linkFloor+2.56||u<.23+r||u>linkEnd-.18-r||Math.abs(d)>1.26-r)return true
    }
  }
  if(Math.hypot(x-hall[0],z-hall[1])<25+r)return true
  if(Math.hypot(x-monument[0],z-monument[1])<.62+r)return true
  for(const group of [posts,planters,trees]){
    const limit=r+(group===posts?.26:group===trees?.16:.54)
    if(group.some(([a,b])=>(x-a)**2+(z-b)**2<limit**2))return true
  }
  if(z>644&&z<678&&x> -748&&x< -725)for(const edge of hillRails){
    const [u,d]=edge.local(x,z)
    if(u>=-r&&u<=edge.length+r&&Math.abs(d)<r+.05)return true
  }
  if(Math.hypot(x-eastMirror[0],z-eastMirror[1])<r+.08)return true
  if(x> -758&&x< -731&&z>560&&z<582){
    const [u,d]=spanLane.local(x,z)
    if(laneTrees.some(([a,b])=>(a-u)**2+(b-d)**2<(r+.16)**2))return true
  }
  if(x> -770&&x< -730&&z>560&&z<590){
    const [u,d]=spanLane.local(x,z)
    if(y<outdoorFloor-.4&&Math.abs(Math.abs(d)-1.94)<.11+r&&
      [32.3,40.3,45.7].some(a=>Math.abs(u-a)<.11+r))return true
    if(u>32&&u<46&&Math.abs(d)<2.24+r&&y<outdoorFloor-.45&&y+head>outdoorFloor-.33)return true
    const [t,v]=underpass.local(x,z)
    if(t>=-r&&t<=3.18+r&&v>=2.1-r&&v<=2.86+r&&y<32.3)return true
    const [along,across]=outdoorSpur.local(x,z)
    if(y>=outdoorFloor-.25&&along>outdoorSpur.length-.42-r&&along<outdoorSpur.length+.4&&Math.abs(across)<1.2+r)return true
    if(y>=outdoorFloor-.25)for(const edge of spurGuards){
      const [a,b]=edge.local(x,z)
      if(a>=-r&&a<edge.length+r&&Math.abs(b)<r+.05)return true
    }
  }
  if(z<590)for(const edge of barriers){
    if(sideRails.includes(edge)){
      const [u]=spanLane.local(x,z)
      if(y>=linkFloor-.05||(u>=32&&u<=46&&y+head<outdoorFloor-.33))continue
    }
    const [u,d]=edge.local(x,z)
    if(u>=-r&&u<=edge.length+r&&Math.abs(d)<r+.055)return true
  }
  if(x> -702&&x< -620&&z>610&&z<702){
    for(const edge of annexEdges){
      const [u,d]=edge.local(x,z)
      if(Math.abs(d)<r+.1&&u> -r&&u<edge.length+r)return true
    }
    for(const edge of banners){
      const [u,d]=edge.local(x,z)
      if(Math.abs(d)<r+.07&&u> -r&&u<edge.length+r)return true
    }
  }
  if(z<690)return false
  for(const side of walls){
    const [u,d]=side.local(x,z)
    if(Math.abs(d)<r+.1&&u> -r&&u<side.length+r)return true
  }
  const [along,depth]=gateFront.local(x,z)
  if(along>boothStart-r&&along<boothStart+2.04+r&&depth> -1.39-r&&depth<r)return true
  const [cross,into]=corner.local(x,z)
  if(cross>5.1-r&&cross<12+r&&into> -9-r&&into< -2.6+r)return true
  if(cross> -6.5-r&&cross< -5.73+r&&into> -27.2-r&&into< -12.19+r)return true
  if(Math.hypot(cross-4.8,into+9)<r+.125)return true
  for(const k of [0,1,2])if(Math.hypot(cross+5.13,into+13.2+2*k)<r+.18)return true
  const [a,b]=gate.local(x,z)
  if(gateNeighbors.some(n=>a>n.l-r&&a<n.r+r&&b>n.a-r&&b<n.b+r))return true
  if(Math.abs(b)<1+r&&Math.min(Math.abs(a-5.36),Math.abs(a+6.53))<.85+r)return true
  if(b>1&&b<17.1&&Math.abs(Math.abs(a)-5.55)<.24+r)return true
  if(Math.hypot(a-4.02,b+1.15)<r+.08)return true
  const [u,d]=union.local(x,z)
  if(u>=-r&&u<=48.2+r){
    const recess=u>3.02+r&&u<12.7-r?1.55:0
    if(d>=recess-r&&d<=10.3+r)return true
    if(u>13.31-r&&u<17.42+r&&d>-.41-r&&d<0)return true
    if(u>11.52-r&&u<12.52+r&&d>.42-r&&d<1.55)return true
    if(u>42&&u<46&&d>-.54-r&&d<0&&(Math.abs(u-42.54)<.14+r||Math.abs(u-44.99)<.14+r))return true
    if(d>=10&&((u>18-r&&u<31+r&&d<15+r)||(u>14-r&&u<18+r&&d<18+r)))return true
    if(u<7.25+r&&u>0&&Math.abs(d+2.9)<r+.04)return true
    if(u<5.5+r&&u>0&&Math.abs(d+1.2)<r+.04)return true
    if(Math.abs(u-7.25)<r+.04&&d> -2.9&&d< -1.25)return true
    if(u>12.7-r&&u<13.3+r&&d> -1.25-r&&d<0)return true
  }
  const [t,h]=flight.local(x,z)
  return t>1&&t<28&&Math.abs(Math.abs(h)-1)<.04+r
}

export const surface:NonNullable<ScienceLayout['surface']>=(x,z,previous,mode,ground)=>{
  if(mode==='walk'&&previous>=linkFloor-.42&&x> -746&&x< -730&&z>559&&z<575){
    const [t,v]=link.local(x,z)
    if(t>=0&&t<=linkEnd&&Math.abs(v)<=1.55)return linkFloor
  }
  if(mode==='walk'&&x> -770&&x< -730&&z>560&&z<590){
    const [u,d]=spanLane.local(x,z)
    if(previous>outdoorFloor-.42){
      const [a,b]=outdoorSpur.local(x,z)
      if(a>=0&&a<=outdoorSpur.length&&Math.abs(b)<=1.13)return outdoorFloor
    }
    if(u>=25&&u<=spanLane.length&&Math.abs(d)<=2.26){
      if(u>=32&&u<=46&&previous<outdoorFloor-1.2)return ground(x,z)+.204
      return laneLevel(u,ground)
    }
  }
  if(mode==='walk'&&x> -768&&x< -725&&z>583&&z<679){
    for(const edge of climbs){
      const [u,d]=edge.local(x,z)
      if(u>=0&&u<edge.length&&Math.abs(d)<=.98){
        const w=treadWidth(edge)
        return ground(...edge.at((Math.floor(u/w)+.5)*w,d))+.18
      }
    }
  }
  if(z<770||z>879||x< -748||x> -680)return
  const [u,d]=flight.local(x,z)
  if(u>=0&&u<=28&&Math.abs(d)<1.05)return ground(x,z)+.15+rearRise(u)
  return unionFloor(...union.local(x,z),ground)
}

// Alternating groups between the surveyed paths, leaving the steps clear.
trees.push([-661,695],[-653,693.6],[-638,682],[-624,678],[-619,679],[-617,664],[-645,671],[-668,698],[-672,700],[-773,626],[-765,628],[-750,624],[-741,628],[-729,624],[-721,635],[-714,639],
  [-762,637],[-756,642],[-751,645],[-739,651],[-731,651],[-723,650],[-761,656],[-754,661],
  [-741,666],[-733,663],[-725,664],[-718,656],[-713,666],[-775,653],[-781,643],[-772,666],
  [-764,670],[-756,674],[-748,681],[-734,684],[-726,686],[-714,676])

// Facades flanking the slope in F07. Depth behind the visible returns is approximate.
export const gateNeighbors=[
  {l:-16,r:-8.8,a:3.5,b:17.8,levels:4},
  {l:9.2,r:17,a:4,b:20,levels:5},
]

// Separate fencing around the former science annex. Leave the mapped
// pedestrian route 674 on the street side. A closed loop preserves D10 as
// an archival camera inside without opening a way in from the public road.
export const annex:Point[]=[
  [-668.7,614],[-658.8,634],[-642.2,665],[-641.7,671],
  [-692,700],[-697.8,694],[-699,630],[-686,625],
]
export const annexEdges=annex.map((a,i)=>segment(a,annex[(i+1)%annex.length]))
// F05. Keep the two low rows outside roads 89/245 and the 454/674 walks.
export const banners=[segment([-632.6,663.7],[-622.3,664.2]),segment([-632.7,679.35],[-622,674.65])]

// Photo KU 2149. Keep landings open at each mapped junction.
// Only the lower slope has continuous handrails in this approximation.
const ridge:Point[]=[[-727.1,677.3],[-732.2,667.6],[-738.9,656.3],[-746,644.4],
  [-751,635.9],[-754.4,629.3],[-759.2,619.8],[-760.5,603.7],[-763.4,592.8],[-766,584.3]]
export const climbs=ridge.slice(1).map((p,i)=>segment(ridge[i],p))
export const treadWidth=(edge:ReturnType<typeof segment>)=>edge.length/Math.ceil(edge.length/.4)
export const hillRails=climbs.slice(0,3).flatMap(edge=>[-1.08,1.08].map(d=>
  segment(edge.at(1.8,d),edge.at(edge.length-1.8,d))))
// Estimated trees at the crest, on the western return and behind the hall.
trees.push([-782,635],[-785,654],[-779,662],[-773,672],[-769,677],[-760,680],
  [-753,684],[-742,688],[-719,683],[-708,671],[-710,636],[-738,632],
  [-748,629],[-755,635],[-765,640],[-758,654],[-750,653],[-736,642],
  [-730,641],[-723,646],[-716,651],[-729,659],[-743,663],[-740,673],
  [-711,623],[-747,610],[-754,613],[-763,615])
