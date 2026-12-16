import type { WalkLoop } from './pedestrian-paths'

const random=(seed:number)=>{const x=Math.sin(seed*14.921+5.9)*48315.13287;return x-Math.floor(x)}

export function walkerOffset(loop:WalkLoop,seed:number,i:number){
  const jitter=random(seed*131+i*11+3)
  const start=loop.wander ? .1+jitter*.8 : .17+jitter*.55
  return (i+start)*loop.length/loop.people
}

export function pathDistance(time:number,offset:number){
  return offset+time*1.37+.28*Math.sin(time*(.5+.19*Math.cos(offset*2.73))+offset)
}

// Bounded pace changes let walkers hurry and relax independently without
// a faster walker eventually catching the one ahead on a closed circuit.
function gateDistance(time:number,offset:number){
  const phase=offset*2.73
  return offset+time*1.37+.56*Math.sin(time*(.23+.065*Math.cos(phase))+phase)
    +.065*Math.sin(time*1.11+offset)
}

interface Path {loop:WalkLoop;walkers:{offset:number}[]}

// Deal the plaza journeys to different students on each visit. Only shuffle
// assignments, keeping the tested clearances and the headcount on each route.
export function studentRoster<T>(paths:{loop:WalkLoop;walkers:T[]}[],draw=Math.random){
  const roster:T[]=[],plaza:number[]=[]
  for(const {loop,walkers} of paths){
    for(const person of walkers){
      if(loop.wander)plaza.push(roster.length)
      roster.push(person)
    }
  }
  for(let i=plaza.length-1;i>0;i--){
    const a=plaza[i],b=plaza[Math.floor(draw()*(i+1))]
    const other=roster[b]
    roster[b]=roster[a]
    roster[a]=other
  }
  return roster
}

export function studentZones(loops:WalkLoop[]){
  // Cache which intervals actually come near a different route. Mark
  // several metres upstream so the speed change begins before the junction.
  const zones=new Map<WalkLoop,Uint8Array>()
  const grid=new Map<string,{loop:WalkLoop;x:number;z:number}[]>()
  for(const loop of loops){
    const data=loop.frames
    for(let i=0;i<data.length;i+=4){
      const key=Math.floor(data[i]/2)+','+Math.floor(data[i+2]/2)
      const cell=grid.get(key)??[]
      cell.push({loop,x:data[i],z:data[i+2]})
      grid.set(key,cell)
    }
  }
  for(const loop of loops){
    const data=loop.frames,count=data.length/4
    const zone=new Uint8Array(count)
    for(let i=0;i<count;i++){
      const x=Math.floor(data[4*i]/2),z=Math.floor(data[4*i+2]/2)
      for(let a=x-1;a<=x+1;a++)for(let b=z-1;b<=z+1;b++){
        // Adjacent grid cells can still be several metres apart on parallel lanes.
        if(!grid.get(a+','+b)?.some(p=>p.loop!==loop &&
          (p.x-data[4*i])**2+(p.z-data[4*i+2])**2<4))continue
        for(let j=0;j<=Math.ceil(8/loop.spacing);j++)zone[(i-j+count)%count]=1
      }
    }
    zones.set(loop,zone)
  }
  return zones
}

// Yield along the existing pavement. Walking off the path at an intersection
// can put the student on a stair, through a planter or into the road.
export function createStudentFlow(paths:Path[],zones=studentZones(paths.map(p=>p.loop))){
  const horizon=4,interval=.125,steps=Math.round(horizon/interval)
  const walkers=paths.flatMap(({loop,walkers})=>walkers.map(person=>({
    loop,person,travel:loop.circuit ? gateDistance : pathDistance,side:0,look:0,steer:0,delay:0,rate:0,target:0,distance:0,
    forecast:new Float32Array((steps+1)*3),
  })))
  const byPerson=new Map(walkers.map(w=>[w.person,w]))
  type Walker=typeof walkers[number]
  const pairs:{lead:Walker;friend:Walker;room:Float32Array}[]=[]
  for(const {loop,walkers:list} of paths){
    if(!loop.room || !loop.circuit || loop.wander || zones.get(loop)!.some(Boolean))continue
    for(let i=1;i+1<list.length;i+=5){
      pairs.push({lead:byPerson.get(list[i])!,friend:byPerson.get(list[i+1])!,room:loop.room})
    }
  }
  const paired=new Set(pairs.flatMap(({lead,friend})=>[lead,friend]))
  // Leave the junction solver's forecasts on the centreline. Fade the
  // lateral freedom over the last three metres before a shared zone.
  const solo=paths.flatMap(({loop,walkers:list})=>{
    if(!loop.room)return []
    const room=loop.room.slice(),zone=zones.get(loop)!
    for(let i=0;i<zone.length;i++){
      if(!zone[i])continue
      for(let j=-Math.ceil(3/loop.spacing);j<=Math.ceil(3/loop.spacing);j++){
        const k=(i+j+zone.length)%zone.length
        room[k]=Math.min(room[k],Math.abs(j)*loop.spacing/3)
      }
    }
    return list.map(person=>byPerson.get(person)!).filter(w=>!paired.has(w)).map(w=>({w,room}))
  })
  const active:Walker[]=[]
  // Integrate an exponential approach to a candidate speed. Positive
  // rates accumulate a delay in metres. Negative rates let someone pass first.
  const easing=Float64Array.from({length:steps+1},(_,k)=>.18*(1-Math.exp(-k*interval/.18)))
  const rates=[0,.18,-.18,.36,-.36,.54,-.54,.72,.92]
  function predict(w:Walker,time:number,rate:number){
    const {loop,person,forecast}=w,data=loop.frames
    for(let k=0;k<=steps;k++){
      const t=k*interval
      const d=w.travel(time+t,person.offset)-w.delay-rate*t-(w.rate-rate)*easing[k]
      const f=d%loop.length/loop.spacing
      const i=Math.floor(f)*4,j=(i+4)%data.length,frac=f%1
      for(let c=0;c<3;c++)forecast[k*3+c]=data[i+c]+(data[j+c]-data[i+c])*frac
    }
  }
  function clearance(a:Float32Array,b:Float32Array){
    if(Math.abs(a[0]-b[0])>17 || Math.abs(a[2]-b[2])>17)return 1
    let min=1
    for(let k=3;k<a.length;k+=3){
      const x=a[k]-b[k],z=a[k+2]-b[k+2]
      if(Math.abs(a[k+1]-b[k+1])<.65)min=Math.min(min,x*x+z*z)
    }
    return min
  }
  let next=0
  function update(time:number,dt:number){
    for(const w of walkers){
      w.rate+=Math.min(1,dt*5)*(w.target-w.rate)
      w.delay+=w.rate*dt
      w.distance=w.travel(time,w.person.offset)-w.delay
    }
    // A gentle, individual line through open paving, tapered to the
    // surveyed centreline at stairs, obstacles and narrow passages.
    for(const {w,room} of solo){
      const {length,spacing}=w.loop
      const f=w.distance%length/spacing,i=Math.floor(f)
      const width=room[i]+(room[(i+1)%room.length]-room[i])*(f-i)
      const prev=w.side
      // A personal line across the plaza, changing gently on each leg. Never
      // draw per-frame randomness, which would make feet slide sideways.
      const phase=w.person.offset
      const drift=.45*Math.sin(phase*2.3)+.22*Math.sin(.17*w.distance+phase)
      w.side=width*(w.loop.wander ? drift : w.loop.circuit
        ? .25+.14*Math.sin(.29*w.distance+phase)
        : .33+.45*drift)
      w.steer=dt>0 && time>dt ? Math.atan2(w.side-prev,dt*1.37) : 0
    }
    for(const {lead,friend,room} of pairs){
      const {length,spacing}=lead.loop
      const f=lead.distance%length/spacing,i=Math.floor(f)
      const width=room[i]+(room[(i+1)%room.length]-room[i])*(f-i)
      const slope=(room[(i+1)%room.length]-room[(i+room.length-1)%room.length])/(2*spacing)
      const phase=lead.person.offset
      friend.distance=lead.distance-1.17+width*(1+.052*Math.sin(time*1.2+phase))
      friend.side=width*.89
      friend.steer=Math.atan2(.89*slope,1+slope)
      // A brief response follows the first glance. Alternate who initiates.
      const cycle=(time+phase)/5.8,turn=Math.floor(cycle)%2
      const glance=(delay:number)=>{
        const t=(cycle%1)*5.8-delay
        return width*Math.min(1,Math.max(0,Math.min(t,1.9-t)*2.2))
      }
      lead.look=glance(turn*.48)
      friend.look=-glance((1-turn)*.48)
    }
    if(time<next)return
    next=time+.1
    active.length=0
    for(const w of walkers){
      const {loop}=w
      w.target=-Math.min(.22,Math.max(-.22,w.delay))
      if(!zones.get(loop)![Math.floor(w.distance%loop.length/loop.spacing)])continue
      const normal=w.target
      let best=-1
      // Stable route order gives one stream priority. Try the student's
      // usual pace first, then small adjustments in either direction.
      let last=normal
      for(let i=-1;i<rates.length;i++){
        const rate=i<0 ? normal : rates[i]
        last=rate
        predict(w,time,rate)
        let margin=1
        for(const other of active){
          if(other.loop!==loop)margin=Math.min(margin,clearance(w.forecast,other.forecast))
        }
        if(margin>best){best=margin;w.target=rate}
        if(best>.93*.93)break
      }
      if(last!==w.target)predict(w,time,w.target)
      active.push(w)
    }
  }
  return {update,state:(person:Path['walkers'][number])=>byPerson.get(person)!,distance:(person:Path['walkers'][number])=>byPerson.get(person)!.distance}
}
