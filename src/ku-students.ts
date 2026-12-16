import { campusLocal } from './ku-campus-layout'

// Male/female pairs, with casual clothes first and one pair per jacket colour.
export const studentModels=['ku-tee','ku-blouse','ku-shirt','ku-denim',
  'ku-crimson-m','ku-crimson-f','ku-black-m','ku-black-f'] as const

// Palette index zero leaves printed materials unchanged and hides the bag.
export const studentDyes=['#ffffff']
function swatches(...colors:string[]){
  return colors.map(color=>studentDyes.push(color)-1)
}
const tops=swatches('#313647','#e3e5e5','#8c9dab','#56665e','#afa39a','#ece1ce',
  '#7c4951','#20232a','#a6a8a9','#536685','#c8ada9','#dbd7ca')
const bottoms=swatches('#253247','#6e879e','#a5b4c1','#2a292e','#515661','#43493e','#ac9a7f','#353e4b','#676156','#304154')
const shoes=swatches('#f2eee6','#d6d4cc','#24252a','#444755','#635851','#334057','#b6aea3')
const bags=swatches('#202026','#373f4b','#686555','#3d3535','#a99274','#31323a')

export type StudentOutfit=readonly [top:number,bottom:number,shoe:number,bag:number]

/** Walk each model through a permutation of the available colour combinations.
 * Jackets have a fixed top and no backpack, so reuse the neutral bag dyes
 * for shoes. The stride is coprime to both 130 varsity and 840 casual looks. */
function outfit(model:number,ordinal:number):StudentOutfit {
  const varsity=model>=4
  const code=ordinal*137+model*83
  const shirt=varsity ? 0 : tops[code%tops.length]
  const lower=varsity ? code : Math.floor(code/tops.length)
  const pants=bottoms[lower%bottoms.length]
  const tint=Math.floor(lower/bottoms.length)%(varsity ? shoes.length+bags.length : shoes.length)
  const shoe=shoes[tint]??bags[tint-shoes.length]
  const bag=varsity || (ordinal+model)%2===0 ? 0 : bags[(Math.floor(ordinal/2)+model)%bags.length]
  return [shirt,pants,shoe,bag]
}

export type StudentTraits=readonly [contour:number,features:number,complexion:number,hair:number]
// Height deciles in cm, aggregated from docs/people/idols-2026. Prefer the
// wiki column, use range midpoints and omit the one non-numeric estimate.
// No portrait, name or individual measurements are loaded by the game.
const stature=[
  [165.4,172,174,175,176,177.2,178,180,180.4,183,191.5],
  [157,159,161,163,163.5,165,166.5,167.7,169,171,174],
]
export function studentProportions(model:number,quantile:number,frame:number) {
  const curve=stature[model%2]
  const t=Math.max(0,Math.min(1,quantile))*10
  const i=Math.min(9,Math.floor(t))
  const cm=curve[i]+(curve[i+1]-curve[i])*(t-i)
  // Broad shoulders and a deeper torso need not coincide. Keep the Z
  // factor in the stride calculation so each foot plants at the same speed.
  const width=(model%2 ? .915 : .948)+.115*frame
  const depth=.91+.12*(frame*.6+.4*(1-quantile))
  return {height:cm/100,width,depth}
}

export type GlassesStyle=0|1|2
export function assignStudents(people:{model:number;outfit?:StudentOutfit;traits?:StudentTraits;glasses?:GlassesStyle}[]) {
  const total=people.length
  const jackets=Math.round(total*.30)
  const crimson=Math.round(jackets*.70)
  // Shuffle a fixed roster to keep the ratios stable across region reloads.
  let seed=1905
  const roster=Array.from({length:total},(_,i)=>{
    if(i<crimson) return 4+i%2
    if(i<jackets) return 6+i%2
    return i%4
  })
  for(let i=total-1;i>0;i--){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    const j=Math.floor(seed/4294967296*(i+1))
    const tmp=roster[i]
    roster[i]=roster[j]
    roster[j]=tmp
  }
  const sample=()=>{
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    return seed/2147483648-1
  }
  const counts=studentModels.map(()=>0)
  let backpacks=0
  people.forEach((person,i)=>{
    const model=roster[i]
    person.model=model
    // Keep four independent draws per walker so the clothing shuffle and
    // accessories remain stable. Positive features open the eyes and lips.
    person.traits=[-.12+sample()*.84,.24+sample()*.74,sample()*.8,sample()]
    const ordinal=counts[model]++
    person.outfit=outfit(model,ordinal)
    // Alternate the bag parity between groups so both outfits get glasses.
    const group=Math.floor(ordinal/4)
    const wire=(group+Math.floor(group/2)+Math.floor(model/2))%2===0
    person.glasses=(ordinal+model+group)%4===1 ? (wire?1:2) : 0
    if(person.outfit[3])backpacks++
  })
  return {total,backpacks,male:Math.ceil(total/2),female:Math.floor(total/2),crimson,black:jackets-crimson}
}

// The main gate planters and fountain are decorative meshes outside the building collision index.
export function studentClearance(x:number,z:number) {
  const [u,v]=campusLocal(x,z)
  if(Math.hypot(u+.6,v-43.2)<9.4)return false
  return Math.abs(v-5.1)>1 || [-3.75,-1.25,1.25,3.75].every(a=>Math.hypot(u-a,v-5.1)>.84)
}

// A short closure, brief contact and slower opening, timed independently of steps.
export function eyelidClosure(seconds:number,seed:number) {
  const t=(seconds+seed*11)%(2.75+seed*2.55)
  if(t>=.255)return 0
  const a=Math.min(1,t/.073,(.255-t)/.146)
  return a*a*(3-2*a)
}

function ease(t:number){
  const x=Math.min(1,Math.max(0,t))
  return x*x*(3-2*x)
}

// The eyes acquire a target before the neck follows and return to the
// path first. Look around more often at the curb than in mid-stride.
export function studentGaze(time:number,seed:number,bend:number,waiting:boolean,look=0) {
  const period=(waiting ? 2.85 : 5.1)+seed*2.6
  const cycle=time/period+seed*9
  const index=Math.floor(cycle)
  const t=(cycle-index)*period
  const direction=Math.sin(index*7.7+seed*144)<0 ? -1 : 1
  const amplitude=direction*((waiting ? .43 : .22)+.12*Math.sin(index+seed*30))
  const linger=.79+.55*seed
  const eyes=ease(t/.12)*(1-ease((t-linger)/.18))
  const head=ease((t-.09)/.38)*(1-ease((t-linger-.08)/.48))
  const ahead=Math.max(-.42,Math.min(.42,bend))
  const yaw=.68*ahead+amplitude*head+.032*Math.sin(time*1.47+seed*23)
  const gaze=.23*ahead+amplitude*(eyes-.68*head)
  const focus=1-Math.abs(look)
  return {head:Math.min(.6,Math.max(-.6,yaw*focus+.57*look)),eyes:Math.min(.24,Math.max(-.24,gaze*focus+.21*look))}
}

// Arrival and departure meet at the same double-support pose. Complete
// whole breathing cycles between the two short transitions at the curb.
export function curbPose(elapsed:number,duration:number,seed:number,frames:number,
                         restFrames:number,restCycle:number) {
  const fade=Math.min(.32,duration*.23)
  const edge=Math.min(elapsed,duration-elapsed)
  const turn=ease((elapsed-.38-seed*.33)/1.34)
  if(edge<fade)return {turn,frame:frames+ease(edge/fade)}
  const span=duration-2*fade
  const cycles=Math.max(1,Math.round(span/(restCycle*(.87+.26*seed))))
  const phase=((elapsed-fade)/span*cycles)%1
  return {turn,frame:frames+1+phase*restFrames}
}
