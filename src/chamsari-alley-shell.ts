import type {RowKit} from './ku-anam138'
import {flight,count,start,end,run,curryStep,curryY} from './chamsari-curry-layout'

// The two facing lots use the same estimated stair dimensions, with opposite descents.
export function alleyShell(k:RowKit,floor:(n:number)=>number,downRight:boolean){
  const y=floor(0)
  const {box,wall,ivory,wood,dark,silver,grey,lamp}=k
  const mid=(floor(-1)+floor(4))/2
  box(wall,10.3,5.22,mid,.14,10.44,5*flight)
  if(!downRight)box(wall,.07,5.22,mid,.14,10.44,5*flight)
  box(wall,5.185,10.37,mid,10.37,.14,5*flight)
  k.underFloor(wall,5.185,.068,10.37,.136,y-flight,y,.2)
  box(ivory,5.185,5.22,floor(4)+.11,10.37,10.44,.22)
  box(dark,5.185,5.22,floor(-1)-.1,10.37,10.44,.2)
  for(let n=-1;n<4;n++){
    const b=floor(n)
    if(n>=0)box(n===0?wood:wall,3.745,5.22,b-.1,7.49,10.44,.2)
    const front=n===2,full=n===0
    const d=front?start:0,l=full||front?10.44:end+.16
    box(ivory,7.49,(l+d)/2,b+flight/2,.154,l-d,flight)
    if(n%2===0)box(grey,8.93,start/2,b-.1,2.88,start,.2)
    if(n===1||n===3)box(grey,8.93,(end+10.44)/2,b-.1,2.88,10.44-end,.2)
    if(n<3)box(wall,8.93,4.39,b+flight/2,.12,6.24,flight)
    if(n===-1&&!downRight)box(wall,8.93,8.97,b+flight/2,.12,2.94,flight)
    for(const t of [1.34,4.54,7.74])box(lamp,3.78,t,b+3.145,1.03,.098,.045)
    box(lamp,8.32,8.76,b+3.146,.14,1.07,.05)
  }
  for(let n=-1;n<3;n++){
    const up=n%2===0,right=up!==downRight,u=right?9.62:8.24,rail=right?10.123:7.72
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,h=curryStep(n,d)-curryY+y
      box(n===-1?dark:grey,u,d,h-.113,1.29,run,.226)
      box(silver,u,d+(up?-.123:.123),h-.009,1.29,.027,.018)
      if(i%3===0)box(silver,rail,d,h+.414,.034,.039,.828)
    }
    k.f.box(silver,rail,floor(n)+flight/2+.84,-(start+end)/2,Math.hypot(end-start,flight),.046,.044,
      Math.PI/2,Math.atan2(up?flight:-flight,end-start))
  }
  box(ivory,downRight?9.65:8.21,end/2,floor(3)-.097,1.44,end,.194)
  box(wall,8.93,.098,y+2.99,2.88,.196,.86)
  for(const u of [7.58,10.25])box(ivory,u,-.02,y+1.32,.216,.32,2.64)
}
