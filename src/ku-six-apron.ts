import { Mesh,TorusGeometry } from 'three'
import type { RowKit } from './ku-anam138'
import { sixBikes,sixRack,sixPosts } from './ku-exit-six-layout'

export function drawSixApron(kit:RowKit){
  const {box,round,paint,surface,lettering,gradient,slate,dark,silver,g,f,resources}=kit
  const base=-.038
  const teal=paint('#265960'),sand=paint('#c2b491')
  const u=-190.24,d=-13.39
  round(dark,u,d,base+1.805,.079,3.61)
  box(teal,u,d,base+2.514,.492,.492,2.556)
  box(sand,u,d,base+3.927,.494,.494,.314)
  for(let i=0;i<4;i++){
    const theta=i*Math.PI/2
    const m=surface(u+.251*Math.sin(theta),d-.251*Math.cos(theta),base+2.656,.487,2.829,c=>{
      gradient(c,.487,2.829,'#23505b','#37676b')
      c.fillStyle='#d5c79e';c.fillRect(0,0,.487,.306)
      c.fillStyle='#242d31';c.fillRect(.119,.062,.249,.151)
      c.fillStyle='#d5c79e';c.fillRect(.148,.087,.19,.073)
      for(const dx of [-1,1]){
        c.fillStyle='#242d31';c.fillRect(.224+dx*.081,.203,.035,.053)
      }
      lettering(c,'6',.243,.521,.329,.36,'#f5cb72')
      lettering(c,'출입구',.243,.754,.086,.359,'#f9e8bc')
      for(const [j,t] of [...'고려대'].entries())lettering(c,t,.244,1.026+.321*j,.227,.352,'#f8f5ea')
      lettering(c,'Korea Univ.',.243,1.997,.083,.411,'#fcf9e9')
      lettering(c,'(종암)',.243,2.191,.085,.404,'#f0eddd')
      c.fillStyle='#a4683e';c.beginPath();c.arc(.244,2.544,.122,0,Math.PI*2);c.fill()
      lettering(c,'6',.244,2.548,.173,.164,'white')
    })
    m.rotation.y=theta
  }
  // Three cycles with front-wheel hoops, aligned along the back of the stairwell.
  const rim=new TorusGeometry(.302,.023,6,22)
  resources.push(rim)
  const frames=[paint('#436374'),paint('#984a39'),slate]
  const z=sixRack.d
  for(const [i,x] of sixBikes.entries()){
    for(const side of [-1,1]){
      const q=z+side*.54
      const mesh=new Mesh(rim,dark)
      mesh.position.set(x,base+.332,-q);mesh.rotation.y=Math.PI/2;g.add(mesh)
      for(let j=0;j<6;j++)f.box(silver,x,base+.332,-q,.583,.006,.006,Math.PI/2,j*Math.PI/6)
      const leg=x+.217*side
      box(silver,leg,z-.505,base+.221,.036,.044,.442)
      box(silver,leg,z-.075,base+.221,.036,.044,.442)
      box(silver,leg,z-.289,base+.443,.036,.431,.041)
    }
    function rail(start:number,low:number,end:number,high:number){
      const angle=Math.atan2(high-low,end-start)
      f.box(frames[i],x,base+(high+low)/2,-z-(start+end)/2,Math.hypot(end-start,high-low),.037,.038,Math.PI/2,angle)
    }
    rail(-.54,.332,0,.302);rail(0,.302,-.168,.853);rail(-.168,.853,-.54,.332)
    rail(-.117,.701,.374,.753);rail(0,.302,.374,.753);rail(.54,.332,.289,1.003)
    box(dark,x,z-.169,base+.874,.172,.243,.062)
    box(dark,x,z+.289,base+1.01,.46,.05,.044)
  }
  const post=sixPosts[4]
  round(silver,post.u,post.d,base+2.996,.087,5.99)
  surface(post.u,post.d-.119,base+2.391,.583,1.026,c=>{
    c.fillStyle='#f1bf40';c.fillRect(0,0,.583,1.026)
    lettering(c,'↱',.289,.204,.315,.454,'#201c12')
    for(const [j,t] of ['우회전 시','보행자','주의'].entries())lettering(c,t,.289,.446+j*.218,.126,.537,'#201c12')
  })
  // Turn the tactile path into the top landing.
  for(let j=0;j<14;j++){
    const x=-173.131-j*.301
    box(sand,x,-5.236,base+.008,.295,.302,.017)
    for(let k=0;k<4;k++)box(kit.gold,x,-5.345+k*.071,base+.022,.241,.028,.014)
  }
  for(let j=0;j<20;j++){
    const v=-5.54-j*.295
    box(sand,-173.131,v,base+.008,.303,.29,.017)
    for(let k=0;k<4;k++)box(kit.gold,-173.241+k*.071,v,base+.022,.028,.248,.014)
  }
}
