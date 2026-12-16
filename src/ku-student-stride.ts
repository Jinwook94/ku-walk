// Distances are measured in the unscaled model's forward (+Z) axis.
// Each shoe has a heel and a forefoot track, with the first pose repeated
// after the last frame so both interpolation and contact span the loop.
export function measureStride(soles:Float32Array[],frames:number){
  const distance=new Float64Array(frames+1)
  const strikes:number[]=[]
  for(let f=0;f<frames;f++){
    const i=f*3
    let travel=0,weight=0
    for(const track of soles){
      // During heel-to-toe transfer give the lowest contact most weight.
      // The other foot can be swinging forward several times faster.
      const h=(track[i+1]+track[i+4])*.5
      const w=Math.exp(-180*h)
      weight+=w
      travel+=w*(track[i+2]-track[i+5])
    }
    const advance=travel/weight
    if(!(advance>0 && Number.isFinite(advance)))throw Error('Invalid planted foot at frame '+f)
    distance[f+1]=distance[f]+advance
  }
  // Locate the first touchdown after peak swing. A rolling heel can cross
  // the same height twice before the toe takes the load.
  for(let foot=0;foot<soles.length;foot+=2){
    const heel=soles[foot],toe=soles[foot+1]
    const lift=(f:number)=>Math.min(heel[3*f+1],toe[3*f+1])
    let peak=0
    for(let f=1;f<frames;f++)if(lift(f)>lift(peak))peak=f
    for(let j=0;j<frames;j++){
      const f=(peak+j)%frames
      const before=lift(f),after=lift(f+1)
      if(before>.026 && after<=.026){
        strikes.push(f+(before-.026)/(before-after))
        break
      }
    }
  }
  if(strikes.length!==2)throw Error('Expected two footfalls per stride, got '+strikes.length)
  return {distance,length:distance[frames],strikes}
}

export type StudentStride=ReturnType<typeof measureStride>

// Invert the table with linear interpolation, matching GPU bone sampling.
// Keep the cycle count so the sound and pose clocks cannot drift apart.
export function strideFrame(stride:StudentStride,cycles:number){
  const {distance,length}=stride
  const count=distance.length-1
  const cycle=Math.floor(cycles)
  const target=(cycles-cycle)*length
  let lo=0,hi=count
  while(hi-lo>1){
    const mid=(lo+hi)>>1
    if(distance[mid]<=target)lo=mid
    else hi=mid
  }
  return cycle*count+lo+(target-distance[lo])/(distance[hi]-distance[lo])
}

export function footfallIndex(stride:StudentStride,frame:number){
  const count=stride.distance.length-1
  const f=frame%count
  return 2*Math.floor(frame/count)+Number(f>=stride.strikes[0])+Number(f>=stride.strikes[1])
}
