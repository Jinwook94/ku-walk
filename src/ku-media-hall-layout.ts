type Point = readonly [number,number]
type Ground = (x:number,z:number)=>number

export const kuMediaHallName = '미디어관'
export const kuCinemaEdge = [[-418.6,290.1],[-404,303.2]] as const
const [origin,end] = kuCinemaEdge
const width = Math.hypot(end[0]-origin[0],end[1]-origin[1])
const tx = (end[0]-origin[0])/width
const tz = (end[1]-origin[1])/width
export const kuCinemaNormal: [number,0,number] = [tz,0,-tx]

export function kuCinemaPoint(u:number,depth:number): [number,number] {
  return [origin[0]+tx*u+tz*depth,origin[1]+tz*u-tx*depth]
}

export const kuCinemaView = [...kuCinemaPoint(3.7,18),Math.atan2(-tz,tx)] as const
// April 2024 panorama location, projected from 127.0311815 E, 37.5874107 N.
export const kuCinemaLaneView = [-386.86,255.89,-.865] as const
export const kuCinemaPines = [
  {point:kuCinemaPoint(5.32,27.48),height:6.9},
  {point:kuCinemaPoint(5.76,31.29),height:7.6},
  {point:kuCinemaPoint(5.36,35.14),height:6.7},
  {point:kuCinemaPoint(5.71,39.64),height:8.2},
  {point:kuCinemaPoint(1.52,11.4),height:7.0},
  {point:kuCinemaPoint(.88,17.8),height:5.9},
] as const
// Edges of the paver climb above the asphalt junction, from top to bottom.
export const kuCinemaLane = [
  {depth:3.4,right:-7.3,left:-4.4},
  {depth:9.1,right:-6.7,left:-3.1},
  {depth:13.7,right:-5.3,left:-1.0},
  {depth:18.0,right:-4.6,left:.23},
  {depth:24.3,right:-4.2,left:.72},
  {depth:29.2,right:-3.7,left:.53},
  {depth:32.5,right:-2.9,left:1.46},
] as const
export const kuCinemaLaneBollards = [
  {point:kuCinemaPoint(1.19,32.58),radius:.10,height:.69,flexible:false},
  {point:kuCinemaPoint(-.55,32.65),radius:.10,height:.67,flexible:false},
  {point:kuCinemaPoint(-2.39,32.75),radius:.065,height:.80,flexible:true},
] as const
export const kuMediaHallStreetView = [-353.90,362.69,-2.286] as const

export const kuCinemaLabels = [
  {text:'KU CINEMA TRAP',background:'transparent',ink:'#eceae2',width:7.6,height:.92},
  {text:'미디어학부 · 미디어대학원',background:'transparent',ink:'#eceae2',width:7.9,height:.74},
] as const

// The two flights and landings follow the photographs of the cinema entrance.
const rise = .177
const firstSteps = 23
const secondSteps = 9
const bottom = 13
const turn = 3.6
const leftSide = 2.3
const rightSide = 5.05
const top = 8.19
const landingEdge = 9.56
type Platform = {left:number;right:number;near:number;far:number;rise:number}
const firstFlight = Array.from({length:firstSteps},(_,index):Platform=>({
  left:leftSide,right:rightSide,near:bottom-(index+1)*(bottom-turn)/firstSteps,
  far:bottom-index*(bottom-turn)/firstSteps,rise:(index+1)*rise,
}))
const secondFlight = Array.from({length:secondSteps},(_,index):Platform=>({
  left:rightSide+index*(top-rightSide)/secondSteps,
  right:rightSide+(index+1)*(top-rightSide)/secondSteps,near:1,far:turn,rise:(firstSteps+index+1)*rise,
}))
export const kuCinemaDecks = [
  ...firstFlight,
  {left:leftSide,right:rightSide,near:1,far:turn,rise:firstSteps*rise},
  ...secondFlight,
  {left:top,right:landingEdge,near:.08,far:turn,rise:(firstSteps+secondSteps)*rise},
] satisfies Platform[]

const landing = kuCinemaDecks[kuCinemaDecks.length-1]
export const kuCinemaDoorSill = landing.rise
export const kuCinemaRails = [
  {from:[leftSide,bottom,0],to:[leftSide,turn,firstSteps*rise]},
  {from:[rightSide,bottom,0],to:[rightSide,turn,firstSteps*rise]},
  {from:[leftSide,turn,firstSteps*rise],to:[leftSide,1,firstSteps*rise]},
  {from:[leftSide,1,firstSteps*rise],to:[rightSide,1,firstSteps*rise]},
  {from:[rightSide,1,firstSteps*rise],to:[top,1,landing.rise]},
  {from:[rightSide,turn,firstSteps*rise],to:[top,turn,landing.rise]},
  {from:[top,turn,landing.rise],to:[landingEdge,turn,landing.rise]},
  {from:[landingEdge,turn,landing.rise],to:[landingEdge,.08,landing.rise]},
] as const

export function kuCinemaDatum(ground:Ground) {
  return ground(...kuCinemaPoint((leftSide+rightSide)/2,bottom))+.025
}

function cinemaLocal(x:number,z:number):Point {
  const dx=x-origin[0], dz=z-origin[1]
  return [dx*tx+dz*tz,dx*tz-dz*tx]
}

// Local depth increases downhill, towards the camera at d=46.66.
// The garage ramp has a separate cut and takes priority in Geography.
export const cinemaJunction={left:-4.45,right:3.26,start:32.5,end:54.8,near:42.1,far:45.6,base:.214,rise:.095}
export function cinemaJunctionLift(x:number,z:number) {
  const [,d]=cinemaLocal(x,z)
  const {near,far,base,rise}=cinemaJunction
  const t=Math.max(0,Math.min(1,(d-near)/(far-near)))
  return base+4*rise*t*(1-t)
}

export function kuCinemaHeight(x:number,z:number,previous:number,ground:Ground) {
  if(x>=-401 && x<=-378 && z>=246 && z<=269) {
    const [u,d]=cinemaLocal(x,z)
    const {left,right,start,end}=cinemaJunction
    if(u>=left && u<=right && d>=start && d<=end) return ground(x,z)+cinemaJunctionLift(x,z)
  }
  if (x < -420 || x > -399 || z < 279 || z > 297) return
  const [u,d] = cinemaLocal(x,z)
  const court=cinemaCourtSteps
  if(u>=court.left && u<=court.right && d>=court.landing && d<=court.bottom)
    return cinemaCourtDatum(ground)+cinemaCourtRise(d)
  const deck = kuCinemaDecks.find(({left,right,near,far})=>u>=left && u<=right && d>=near && d<=far)
  if (!deck) return
  const height = kuCinemaDatum(ground)+deck.rise
  if (Math.abs(height-previous)<.66) return height
}

export function kuCinemaRailBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x < -420-radius || x > -394+radius || z < 272-radius || z > 297+radius) return false
  const [u,d] = cinemaLocal(x,z)
  if(cinemaCourtBlocks(u,d,y,radius,ground))return true
  const datum = kuCinemaDatum(ground)
  return kuCinemaRails.some(({from:[a,b,low],to:[c,e,high]})=>{
    const dx=c-a, dz=e-b
    const t=Math.min(1,Math.max(0,((u-a)*dx+(d-b)*dz)/(dx*dx+dz*dz)))
    if (Math.hypot(u-a-dx*t,d-b-dz*t)>radius+.035) return false
    const foot=datum+low+(high-low)*t
    return y>=foot-.55 && y<=foot+1.08
  })
}

// Lower service court between the raised Cinema Trap walk and Woodang Hall.
// Local u increases towards Woodang, depth runs downhill to the junction.
export const cinemaCourtSteps={left:8.42,right:10.16,landing:8.12,top:10.12,bottom:14.41,count:13,rise:.158}
export const cinemaCourtPosts=[4.87,7.95,10.18] as const
export const cinemaCourtMouth=22.92
export const cinemaCourtCycles=[
  {u:5.15,d:21.54,angle:-.18,model:'ivory'},
  {u:5.22,d:20.62,angle:.12,model:'blue'},
  {u:5.31,d:19.69,angle:-.21,model:'blue'},
  {u:5.49,d:18.64,angle:.04,model:'blue'},
  {u:5.61,d:17.58,angle:-.27,model:'blue'},
] as const
export const cinemaCourtWallStart=15.62
export const cinemaCourtWall=(d:number)=>4.95-(d-14)*.164
export const cinemaCourtLamp=[1.83,15.89] as const
export const cinemaCourtDatum=(ground:Ground)=>ground(...kuCinemaPoint(9.29,cinemaCourtSteps.bottom))+.211
export function cinemaCourtRise(d:number){
  const {bottom,top,count,rise}=cinemaCourtSteps
  return Math.min(count,Math.max(0,Math.ceil((bottom-d)*count/(bottom-top))))*rise
}
export function cinemaCourtView(u:number,d:number,x:number,z:number){
  const [a,b]=kuCinemaPoint(u,d),[tx,tz]=kuCinemaPoint(x,z)
  return [a,b,Math.atan2(tx-a,tz-b)] as const
}

function cinemaCourtBlocks(u:number,d:number,y:number,r:number,terrain:Ground){
  if(u<1.55-r||u>10.65+r||d<3-r||d>23.3+r)return false
  const {landing,left,right,bottom}=cinemaCourtSteps
  const floor=cinemaCourtDatum(terrain)
  if(d>landing-r && d<bottom+r && u>=left-r && u<=right+r){
    const top=floor+cinemaCourtRise(d)
    if(y<top-.38)return true
    if(y<top+1.01 && (Math.abs(u-left)<r+.043 || Math.abs(u-right)<r+.043 && d>=10.10-r || d<landing+r))return true
  }
  if(Math.hypot(u-cinemaCourtLamp[0],d-cinemaCourtLamp[1])<r+.088 && y<floor+4.24)return true
  if(y>=floor+3.4)return false
  if(d>3.72-r && d<4.12+r && u>5.36-r && u<9.84+r)return true
  if(y>floor+1.7)return false
  if(d>cinemaCourtWallStart-r && d<cinemaCourtMouth+r && Math.abs(u-cinemaCourtWall(d))<r+.24)return true
  if(y<floor+.52 && Math.abs(d-cinemaCourtMouth)<.21+r && cinemaCourtPosts.some(x=>Math.abs(u-x)<.207+r))return true
  return cinemaCourtCycles.some(b=>{
    const x=u-b.u,z=d-b.d,c=Math.cos(b.angle),s=Math.sin(b.angle)
    return Math.abs(x*c+z*s)<.736+r && Math.abs(z*c-x*s)<.192+r
  })
}
