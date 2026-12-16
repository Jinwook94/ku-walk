// Court coordinates in metres: z points from the backboard towards the foul line.
export const basket={boardOffset:1.61,rimOffset:.31,radius:.224,tube:.015,height:3.14,boardHalf:.89,top:4.06,bottom:3.03}
export const foulDistance=4.9
export const ballRadius=.12
export const rate=120
export type Ball={x:number,y:number,z:number,spin:number}
export type Floor=(x:number,z:number)=>number
const g=9.81
export const reach=.37
// Feet are just behind the painted stripe. The post is 1.57 m behind the baseline.
export const stance=foulDistance+1.57-basket.boardOffset+.37
export const launchDistance=stance-reach

// Integrate in small fixed steps, independent of the renderer's frame rate.
// Predict the complete bounce before the student chooses where to retrieve it.
export function shoot(height:number,rimY:number,floor:Floor,aim:number,depth:number,duration:number,
  release={z:launchDistance,y:height*1.14,landing:stance,landingX:0}){
  let x=0,y=release.y,z=release.z
  let vx=aim/duration,vz=(depth-z)/duration,vy=(rimY-y)/duration+g*duration/2
  let spin=0,omega=-12,scored=false,board=false,iron=false,bounces=0
  const path:Ball[]=[{x,y,z,spin}]
  const dt=1/rate
  for(let step=0;step<rate*7;step++){
    const before=y
    x+=vx*dt
    z+=vz*dt
    y+=(vy-g*dt/2)*dt
    vy-=g*dt
    spin+=omega*dt
    if(z<ballRadius && vz<0 && Math.abs(x)<basket.boardHalf &&
        y>rimY+basket.bottom-basket.height && y<rimY+basket.top-basket.height){
      z=ballRadius
      vz*=-.73
      vy*=.91
      board=true
    }
    // Closest point on the circular rim; use the tube normal, including its vertical component.
    const r=Math.hypot(x,z-basket.rimOffset)
    const gap=r-basket.radius
    const dist=Math.hypot(gap,y-rimY)
    if(dist<ballRadius+basket.tube && dist>0 && r>0){
      const nx=gap*x/(r*dist),nz=gap*(z-basket.rimOffset)/(r*dist),ny=(y-rimY)/dist
      const speed=vx*nx+vy*ny+vz*nz
      const overlap=ballRadius+basket.tube-dist
      x+=overlap*nx;y+=overlap*ny;z+=overlap*nz
      if(speed<0){
        vx-=1.65*speed*nx;vy-=1.65*speed*ny;vz-=1.65*speed*nz
        iron=true
      }
    }
    if(before>=rimY && y<rimY && r<basket.radius-ballRadius)scored=true
    if(scored && y<rimY && y>rimY-.43){
      const drag=Math.exp(-dt*22)
      vx*=drag
      vz=vz*drag+.61*(1-drag)
      vy*=Math.exp(-dt*4)
    }
    const contact=floor(x,z)+ballRadius
    if(y<=contact && vy<0){
      y=contact
      if(vy<-.65){
        vy*=-.76
        vx*=.8;vz*=.8
        bounces++
      }else{
        vy=0
        const speed=Math.hypot(vx,vz)
        const drag=Math.max(0,1-.85*dt/Math.max(.001,speed))
        vx*=drag;vz*=drag
      }
      omega=-vz/ballRadius
    }
    path.push({x,y,z,spin})
    // Catch the descending ball once there has been time to walk to it.
    const travel=Math.hypot(x-release.landingX,z-release.landing)
    if(bounces>=2 && vy<=0 && y-contact<.43 && step*dt>1.35+travel/1.95)break
  }
  return {path,scored,board,iron,bounces}
}

export function practiceShot(height:number,rimY:number,floor:Floor,random:()=>number){
  // Vary release speed and aim. Keep practice on this half-court, away from the posts.
  for(let i=0;i<24;i++){
    const bank=random()<.24
    const aim=(random()-.5)*(bank ? .43 : .37)
    const depth=bank ? -.23+random()*.20 : .29+random()*.57
    const shot=shoot(height,rimY,floor,aim,depth,1.06+random()*.2)
    const last=shot.path[shot.path.length-1]
    if(shot.bounces>=2 && last.y-floor(last.x,last.z)<.56 && last.z>.45 && last.z<10 && Math.abs(last.x)<5 &&
      Math.hypot(last.x,last.z-launchDistance)>.85 &&
      shot.path.every(p=>p.z>-.3 && p.z<10 && Math.abs(p.x)<5))return shot
  }
  return shoot(height,rimY,floor,0,-.10,1.16)
}

export const moves=['dunk','layup','stepback'] as const
export type Move=typeof moves[number]
export const approachTime=2.2

// Time zero is ball release. Continue horizontal momentum through landing.
export function attack(move:Move,height:number,rimY:number,floor:Floor,random:()=>number){
  const dunk=move==='dunk',step=move==='stepback'
  const z=dunk ? basket.rimOffset : step ? 5.15 : 1.04
  const releaseZ=z+reach
  const velocity=dunk ? -.91 : step ? .36 : -1.88
  const jump=dunk ? rimY+.17-height*1.14-floor(0,releaseZ) : step ? .32 : .64
  const half=Math.sqrt(2*jump/g)
  const landing=releaseZ+velocity*half
  const y=floor(0,releaseZ)+jump+height*1.14
  // Carry the drive past the side of the hoop, clear of the falling ball.
  const landingX=step ? 0 : dunk ? .82 : .56
  const release={z,y,landing,landingX}
  function motion(t:number){
    const air=Math.max(0,jump-g*t*t/2)
    const launch=releaseZ-velocity*half
    const drive=Math.min(1,Math.max(0,(t+approachTime)/(approachTime-half-(step ? .66 : 0))))
    const plant=step ? 3.8 : launch
    const retreat=step ? Math.min(1,Math.max(0,(t+half+.66)/.55)) : 0
    const depth=t>=-half ? releaseZ+velocity*Math.min(t,half)
      : stance+(plant-stance)*drive**1.35+(launch-plant)*retreat
    const reverseHop=.16*4*retreat*(1-retreat)
    const lateral=landingX*(t < -half ? -drive : Math.min(1,t/half))
    return {depth,lateral,air:air+reverseHop,half,retreat}
  }
  for(let i=0;i<20;i++){
    const aim=(random()-.5)*(dunk ? .05 : step ? .39 : .24)
    const depth=dunk ? z : step ? .28+random()*.44 : -.05-random()*.15
    const duration=dunk ? .07 : step ? 1.07+random()*.13 : .53+random()*.1
    const shot=shoot(height,rimY,floor,aim,depth,duration,release)
    const last=shot.path[shot.path.length-1]
    if(shot.bounces>=2 && Math.hypot(last.x-landingX,last.z-landing)>.78 &&
      shot.path.every(p=>p.z>-.3 && p.z<10 && Math.abs(p.x)<5))return {shot,motion,landing,landingX}
  }
  return {shot:shoot(height,rimY,floor,0,dunk ? z : .31,dunk ? .07 : step ? 1.16 : .6,release),motion,landing,landingX}
}
