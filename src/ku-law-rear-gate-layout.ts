// Frame aligned to the stone piers observed on either side of the north gate.
const origin = [-225.42,-168.83] as const
const east = .889
const north = .458

export function kuLawGatePoint(u:number,v:number):[number,number] {
  return [origin[0]+east*u+north*v,origin[1]-north*u+east*v]
}

export const kuLawGateStreetView = [...kuLawGatePoint(1.3,-11.6),.34] as const
export const kuLawGateCourtView = [...kuLawGatePoint(1.57,10.65),-Math.PI+31.45*Math.PI/180] as const
export const kuLawGatePiers = [
  {u:-6.28,v:5.88,height:4.69},
  {u:6.34,v:-.22,height:5.28},
] as const

export const kuLawGateTrees = [
  [-8.39,2.12,6.5],[-9.69,4.64,7.2],[-9.06,7.12,6.3],
  [7.72,.68,7.9],[9.50,2.84,7.3],[8.12,5.45,5.8],
  [-9.92,6.34,7.5],[-10.61,7.83,8.0],[7.40,11.8,7.7],
] as const

// The park-side tree line behind the utility poles on Bukaksan-ro.
export const kuLawGateRoadsideTrees = [
  [-27.8,-17.0,8.6,'소나무'],[-24.1,-18.2,8.9,'느티나무'],
  [-20.5,-17.7,7.5,'소나무'],[-17.9,-18.8,9.0,'느티나무'],
  [-14.1,-16.6,8.9,'은행나무'],[-12.0,-20.7,7.3,'느티나무'],
  [-7.4,-18.3,8.5,'느티나무'],[-3.0,-20.1,7.1,'소나무'],
  [1.5,-17.7,6.5,'느티나무'],[6.1,-19.5,7.0,'느티나무'],
] as const

export const kuLawGateStops = [[4.12,3.36],[4.95,2.53],[5.81,1.66]] as const

export const kuLawGateRails = [
  {u:4.43, start:4.87, end:7.90, bays:2},
] as const

export const kuLawDirections=[-13.02,-5.95] as const
export const kuLawProhibition=[-11.74,-5.41] as const
export const kuLawGateLights = [[-12.51,-7.84],[7.62,-2.94]] as const
export const kuLawGateUtilityPoles = [[-9.16,-14.1],[23.6,-14.06]] as const
export const kuLawGateOneWayPole = [4.13,7.408] as const

export const kuLawBank={outer:-9.63,inner:-14.11,axis:-.92,half:.197}
export const kuLawBankTrees=Array.from({length:4},(_,i)=>
  [kuLawBank.inner-.55-i*.82,-3.56+i*1.97,7.65+1.1*Math.sin(i*3.85)] as const)
export const kuLawHumpPole = [-5.46,-.86] as const
export const kuLawGatePlanters = [[-5.89,.03],[-6.13,-.98],[-5.68,2.36]] as const
export const kuLawGateNotice = [3.55,2.86] as const
export const kuLawGateNoParking = [4.08,6.26] as const
export const kuLawGateBlocks = [4.19,4.28] as const

// Station increases uphill from the Law gate. Offset is positive on the
// campus side. The source centreline passes (-7.8,-10.7) in gate metres.
export const lawHill={start:7.9,end:62,humpStart:12.5,humpEnd:15.72,rail:3.61,guard:-4.23}
export const hillCenter=(s:number)=>-9.72-.124*s
export const hillLift=(s:number)=>{
  const t=Math.max(0,Math.min(1,(s-lawHill.humpStart)/(lawHill.humpEnd-lawHill.humpStart)))
  return .19+.088*4*t*(1-t)
}

export function hillSurface(s:number,d:number){
  if(s< -3.2 || s>lawHill.end)return
  if(s<lawHill.start){
    if(d<=-3.32 && d>=-6.22)return .264
    if(d> -3.32 && d<3.30)return .186
    return
  }
  if(d>=3.3 && d<=5.66)return .268
  if(d<=-3.32 && d>=-6.22)return .264
  if(d>=-3.32 && d<3.3)return hillLift(s)
}

export function hillRailBlocks(s:number,d:number,radius:number) {
  if(s>lawHill.end+radius)return false
  return (s>12.16-radius && Math.abs(d-lawHill.rail)<radius+.057) ||
    (s>8.46-radius && s<49.9+radius && Math.abs(d-lawHill.guard)<radius+.115)
}

// Curved kerb between the campus speed table and the uphill rail.
export const hillReturn=[
  [5.55,-2.54],[5.60,-3.55],[5.80,-4.58],[6.16,-5.53],
  [6.67,-6.40],[7.28,-7.02],[7.9,hillCenter(7.9)+3.30],
] as const

export function hillReturnLift(s:number,v:number){
  if(s<5.55 || s>12.2 || v>-.9)return
  if(s>=7.9){
    const back=-.9-1.04*(s-7.9)
    if(v>=hillCenter(s)+5.66 && v<=back)return .268
    return
  }
  const i=hillReturn.findIndex(([x])=>x>=s)
  if(i<=0)return
  const [a,b]=hillReturn[i-1],[c,d]=hillReturn[i]
  const edge=b+(d-b)*(s-a)/(c-a)
  if(v>=edge)return .268
}

export function kuLawGateFixturesBlock(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  const dx=x-origin[0], dz=z-origin[1]
  if (dx< -69-radius || dx>31+radius || Math.abs(dz)>31+radius) return false
  const station=(-dx*east+dz*north)/(east*east+north*north)
  if(station>7 && hillRailBlocks(station,(dx*north+dz*east)/(east*east+north*north)-hillCenter(station),radius)
    && y<=terrain(x,z)+1.5)return true
  if(Math.abs(dx)>31+radius)return false
  const ground=terrain(x,z)
  if (y>ground+10.5) return false
  const u=dx*east-dz*north, v=dx*north+dz*east
  const nearPost = ([a,b]:readonly [number,number],width:number) => Math.hypot(u-a,v-b)<width+radius
  if (kuLawGateLights.some(point=>nearPost(point,.088)) || kuLawGateUtilityPoles.some(point=>nearPost(point,.14))) return true
  if (nearPost(kuLawDirections,.068) || (y<ground+1.99 && nearPost(kuLawProhibition,.04)))return true
  if (kuLawBankTrees.some(([a,b])=>Math.hypot(u-a,v-b)<.18+radius))return true
  if (y>ground+5.55) return false
  if (kuLawGatePiers.some(pier=>Math.abs(u-pier.u)<.87+radius && Math.abs(v-pier.v)<.83+radius)) return true
  if (y<=ground+3.18 && nearPost(kuLawHumpPole,.045)) return true
  if (y>ground+1.60) return false
  const bank=kuLawBank
  if(u>bank.inner-radius && u<bank.outer+radius && Math.abs(v-bank.axis)<bank.half+radius)return true
  if (nearPost(kuLawGateNotice,.26) || nearPost(kuLawGateNoParking,.19) ||
      nearPost(kuLawGateBlocks,.20) || kuLawGatePlanters.some((point,i)=>nearPost(point,i===2 ? .57 : .45))) return true
  return kuLawGateStops.some(point=>nearPost(point,.066)) || nearPost(kuLawGateOneWayPole,.058) ||
    kuLawGateRails.some(rail=>Math.abs(u-rail.u)<.072+radius && v>=rail.start-radius && v<=rail.end+radius)
}

// The 2026 gate opening is narrower than the mapped crossing polygon.
// Leave the adjoining red Bukaksan-ro crossing and all other surveys alone.
export function lawGateSurveyReplaced(ring:readonly number[]) {
  return ring[0]===-233.47 && ring[1]===-167.1
}

export const lawHump={left:-4.59,right:3.14,near:-.45,far:2.69,skew:.105,lift:.192,rise:.105}
export function lawGateProfile(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  const length=east*east+north*north
  const u=(dx*east-dz*north)/length,v=(dx*north+dz*east)/length
  const {near,far,skew,lift,rise,left,right}=lawHump
  const t=Math.max(0,Math.min(1,(v+skew*u-near)/(far-near)))
  const edge=Math.max(0,Math.min(1,(u-left)/.37,(right-u)/.37))
  return lift+rise*edge*4*t*(1-t)
}

export function lawGateLift(x:number,z:number){
  if(x<origin[0]-69 || x>origin[0]+10 || Math.abs(z-origin[1])>31)return
  const dx=x-origin[0],dz=z-origin[1]
  const u=dx*east-dz*north,v=dx*north+dz*east
  const length=east*east+north*north
  const hill=hillSurface(-u/length,v/length-hillCenter(-u/length))
  if(hill!==undefined)return hill
  const curb=hillReturnLift(-u/length,v/length)
  if(curb!==undefined)return curb
  if(u< -5.15 && u>=-8.73 && v>=-2.51 && v<5.79)return .258
  if(v< -8.27+.13*u||v>5.8||u< -5.15||u>5.18)return
  if(v< -4.94+.15*u)return .188
  if(u>4.52 && v>-.6)return .263
  return lawGateProfile(x,z)
}
