import {forkBan,forkDirection,forkMirrors,forkTurn} from './ku-hall-junction-layout'
import {Color} from 'three'
import type {GeometryBatch,Vertex,Normal} from './meshes'
import type {Geography} from './geo'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {tube} from './traffic-fixtures'

const metal=new Color('#9c9d95'),white=new Color('#f3f3e9'),black=new Color('#222325')
const red=new Color('#bd2e41'),blue=new Color('#426493'),mirror=new Color('#879794')
export function drawHallSigns(batch:GeometryBatch,geo:Geography){
  function panel(u:number,v:number,h:number,angle:number){
    const [x,z]=campusWorld(u,v),y=geo.meshHeight(x,z)
    const a=campusYaw+angle,c=Math.cos(a),s=Math.sin(a)
    const normal:Normal=[-c,0,s]
    const p=(r:number,t:number,d=0):Vertex=>[x+s*r-c*d,y+h+t,z+c*r+s*d]
    tube(batch,p(0,-h),p(0,0),.033,metal)
    tube(batch,p(0,-h+.28),p(0,-h+.4),.064,metal)
    function bar(l:number,b:number,r:number,t:number,w:number,d:number,color:Color){
      const k=w*.5/Math.hypot(r-l,t-b),dx=k*(t-b),dy=k*(l-r)
      batch.quad(p(l+dx,b+dy,d),p(r+dx,t+dy,d),p(r-dx,t-dy,d),p(l-dx,b-dy,d),color,normal,6)
    }
    function circle(r:number,d:number,color:Color,x=0,y=0){
      tube(batch,p(x,y,d-.008),p(x,y,d),r,color,0,32)
    }
    return {bar,circle,p}
  }
  // The pedestrian warning faces approaching drivers on the museum side.
  const {bar,circle}=panel(124.35,128.23,2.08,-.32)
  bar(-.245,0,.245,0,.91,.04,metal)
  bar(-.225,0,.225,0,.87,.048,white)
  bar(-.22,-.325,.22,-.325,.2,.054,red)
  const letters=[['111','100','111','001','111'],['100','100','100','100','111'],
    ['111','101','101','101','111'],['10001','10001','10101','10101','01010']]
  let left=-.178
  for(const rows of letters){
    rows.forEach((row,j)=>{
      for(const m of row.matchAll(/1+/g)){
        const x=left+m.index*.021
        bar(x,.372-j*.023,x+m[0].length*.021,.372-j*.023,.024,.056,red)
      }
    })
    left+=(rows[0].length+1)*.021
  }
  for(const [x,y,k] of [[-.054,.134,1],[.083,.045,.69]]){
    circle(.037*k,.068,blue,x,y)
    const stroke=(a:number,b:number,c:number,d:number,w:number)=>bar(x+a*k,y+b*k,x+c*k,y+d*k,w*k,.06,blue)
    stroke(.002,-.056,-.024,-.18,.056)
    stroke(-.024,-.17,-.109,-.31,.033)
    stroke(-.024,-.17,.052,-.314,.033)
    stroke(0,-.074,.106,-.156,.024)
    stroke(-.012,-.07,-.107,-.159,.024)
  }
  const turn=panel(...forkTurn,2.2,-.38)
  turn.circle(.324,.045,metal)
  turn.circle(.306,.061,red)
  turn.circle(.249,.077,white)
  turn.bar(-.09,-.159,-.09,.059,.052,.09,black)
  turn.bar(-.116,.057,.134,.057,.05,.09,black)
  for(const sign of [-1,1])turn.bar(.054,.057+sign*.078,.15,.057,.044,.09,black)
  turn.bar(-.199,.199,.199,-.199,.052,.108,red)
  for(const [u,v,angle] of forkMirrors){
    const convex=panel(u,v,2.29,angle)
    tube(batch,convex.p(0,-2.21),convex.p(0,0),.047,new Color('#b47745'))
    const shell=new Color('#2d2a27')
    tube(batch,convex.p(0,0,-.093),convex.p(0,0,.045),.124,shell,.421,32)
    tube(batch,convex.p(0,0,-.097),convex.p(0,0,-.108),.128,shell,0,24)
    tube(batch,convex.p(0,0,.044),convex.p(0,0,.066),.434,new Color('#a97446'),.434,32)
    convex.circle(.431,.068,new Color('#b88454'))
    convex.circle(.404,.079,black)
    const a=campusYaw+angle,c=Math.cos(a),s=Math.sin(a)
    const glass=(j:number,r:number):[Vertex,Normal]=>{
      const x=r*Math.cos(j*Math.PI/16),y=r*Math.sin(j*Math.PI/16)
      const k=Math.sqrt(1-x*x-y*y)
      return [convex.p(x,y,k-.831),[s*x-c*k,y,c*x+s*k]]
    }
    for(let j=0;j<32;j++)for(let i=0;i<5;i++){
      const r=.078*i,t=.078*(i+1)
      const [l,n]=glass(j,r),[m,o]=glass(j,t),[p,q]=glass(j+1,t),[b,d]=glass(j+1,r)
      batch.quad(l,m,p,b,mirror,[n,o,q,d],6,14.44)
    }
  }
  // Motorcycle restriction faces traffic descending from the north.
  const ban=panel(...forkBan,2.25,-1.88)
  ban.circle(.334,.052,metal)
  ban.circle(.317,.061,red)
  ban.circle(.257,.077,white)
  for(const x of [-.134,.134]){
    ban.circle(.071,.081,black,x,-.079)
    ban.circle(.043,.09,white,x,-.079)
    ban.bar(x,-.079,x-.055,.029,.025,.099,black)
  }
  ban.bar(-.125,-.04,.083,.01,.057,.1,black)
  ban.bar(-.11,.038,-.021,.074,.043,.104,black)
  ban.bar(-.012,.109,-.05,.007,.073,.1,black)
  ban.bar(-.02,.093,.077,.049,.026,.107,black)
  ban.circle(.043,.11,black,.011,.16)
  ban.bar(-.197,.197,.197,-.197,.049,.126,red)
  const oneWay=panel(...forkDirection,2.08,.24)
  oneWay.bar(-.345,0,.345,0,.368,.038,white)
  oneWay.bar(-.331,0,.331,0,.339,.046,blue)
  oneWay.bar(-.225,0,.215,0,.082,.063,white)
  for(const sign of [-1,1])oneWay.bar(-.112,sign*.098,-.229,0,.065,.067,white)
}
