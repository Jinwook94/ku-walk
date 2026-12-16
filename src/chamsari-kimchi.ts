import {frontage} from './chamsari-glazing'
import type {RowKit} from './ku-anam138'
import {kimchi,kimchiEdge,kimchiFixtures} from './chamsari-coffee-layout'

const y=kimchi.base,l=kimchiEdge,r=9.6,w=r-l,m=(l+r)/2
function apron(k:RowKit){
  const {box,dark,ivory,grey,silver}=k
  box(k.green,m,-.57,y-.135,w,1.14,.27)
  const [cabinet,stack,bench]=kimchiFixtures
  const {u,d}=cabinet
  box(grey,u,d,y+.751,cabinet.w,cabinet.l,1.614)
  for(let i=0;i<10;i++){
    box(silver,u+(i-4.5)*.104,d-.328,y+.767,.097,.027,1.553)
    box(silver,u+(i-4.5)*.104,d,y+1.571,.097,.649,.03)
  }
  for(const sign of [-1,1])box(dark,u+sign*.077,d-.389,y+.793,.045,.08,.184,sign*.18)
  k.round(k.paint('#214488'),u,d,y+1.672,.158,.176)
  const yellow=k.paint('#f3b61c')
  for(let j=0;j<10;j++){
    const t=y+.379+j*.051
    box(yellow,stack.u,stack.d,t,stack.w,stack.l,.044)
    for(const sign of [-1,1])for(const s of [-1,1])
      box(yellow,stack.u+sign*.174,stack.d+s*.171,t-.183,.058,.056,.366,sign*.055)
  }
  box(k.wood,bench.u,bench.d,y+.248,bench.w,bench.l,.496)
  box(ivory,bench.u,bench.d,y+.515,bench.w+.04,bench.l+.04,.094)
  for(let j=0;j<19;j++)box(j%2?ivory:k.wall,bench.u+.055*(j-9),bench.d-.341,y+.349,.056,.033,.338+k.random()*.08)
}
function pan(k:RowKit){
  k.surface(5.388,-.058,y+1.026,1.667,1.297,c=>{
    c.translate(.832,.647);c.rotate(-.114)
    for(const side of [-1,1]){
      c.strokeStyle='#858383';c.lineWidth=.036;c.beginPath()
      c.ellipse(side*.667,0,.124,.165,.08,0,6.284);c.stroke()
    }
    for(const [r,h,color] of [[.741,.153,'#59453e'],[.712,.078,'#1c181c'],[.709,0,'#aaa4a4'],[.682,0,'#35292c'],[.607,0,'#66291e']] as const){
      c.fillStyle=color;c.beginPath();c.ellipse(0,h,r,r*.645,0,0,6.284);c.fill()
    }
    for(let j=0;j<382;j++){
      const a=k.random()*6.28,r=Math.sqrt(k.random()),x=.558*Math.cos(a)*r,z=.342*Math.sin(a)*r
      c.save();c.translate(x,z);c.rotate(a*7)
      c.fillStyle=['#bf6850','#ab4930','#783937','#ce9278','#a54f44'][j%5]
      c.beginPath();c.ellipse(0,0,.078,.027,0,0,6.284);c.fill()
      c.fillStyle='#ffdbb967';c.fillRect(-.042,-.016,.068,.007);c.restore()
    }
  },.998)
}
function rooftop(k:RowKit){
  const {box,silver,grey,ivory,round,dark}=k
  for(const u of [4.08,5.949,7.823,9.144]){
    box(dark,u,-.319,y+3.641,.042,.742,.047)
    box(dark,u,-.671,y+3.594,.229,.194,.074)
    box(k.lamp,u,-.671,y+3.551,.191,.153,.013)
  }
  for(const u of [4.751,6.096,7.441]){
    box(ivory,u,1.373,y+4.093,1.216,.623,.959)
    k.surface(u,1.049,y+4.093,1.144,.891,c=>{
      c.fillStyle='#d3cdc5';c.fillRect(0,0,1.144,.891)
      c.fillStyle='#554f50';c.beginPath();c.arc(.423,.44,.376,0,6.284);c.fill()
      c.strokeStyle='#b0adaa';c.lineWidth=.009
      for(let i=1;i<=14;i++){c.beginPath();c.arc(.423,.44,.026*i,0,6.284);c.stroke()}
      for(let j=0;j<13;j++)c.fillRect(.866,.383+j*.032,.239,.011)
    })
  }
  for(const u of [4.236,8.726]){
    round(silver,u,2.167,y+6.007,.144,4.788)
    for(let i=0;i<13;i++)round(grey,u,2.167,y+3.79+i*.369,.152,.029)
    box(grey,u,1.445,y+4.968,.384,1.774,.378)
    box(silver,u,1.452,y+4.981,.361,1.778,.338)
  }
}
export function drawKimchi(k:RowKit){
  const {box,dark,ivory,wood,silver,surface,gradient,lettering}=k
  const orange=k.paint('#df652d')
  box(ivory,m,3.05,y-.38,w,6.1,.76)
  box(dark,m,3.05,y+3.41,w,6.1,.44)
  box(wood,m,6.02,y+1.6,w,.16,3.2)
  for(const u of [l+.07,r-.07])box(wood,u,3,y+1.6,.14,6,3.2)
  frontage(k,l,r,7.29,y,y+2.58)
  for(const u of [l+.13,4.417,6.37,8.19,9.46])box(orange,u,-.07,y+1.31,.25,.26,2.62)
  box(orange,8.92,.012,y+.56,1.32,.14,1.12)
  box(dark,m,.05,y+3.049,w,.43,1.006)
  surface(m,-.178,y+3.04,w-.037,.907,c=>{
    gradient(c,w,.91,'#e4dfe1','#c8bfc4')
    lettering(c,'끄트머리',w-1.389,.447,.37,1.613,'#211d22',true)
    lettering(c,'집',w-.446,.447,.366,.446,'#cb5639',true)
    c.fillStyle='#1f1c1b';c.fillRect(w-2.673,.603,1.326,.039)
    lettering(c,'K t m u r i j i b',.807,.364,.151,1.244,'#b66c52')
    lettering(c,'돼지김치구이 전문점',.807,.592,.117,1.206,'#443a36')
  })
  box(ivory,l,-.526,y+2.973,.139,.952,1.396)
  for(const sign of [-1,1]){
    const blade=surface(l+sign*.079,-.526,y+2.973,.946,1.386,c=>{
      gradient(c,.946,1.386,'#dddadd','#c7bfc3')
      Array.from('끄트머리집').forEach((s,i)=>lettering(c,s,.473,.162+.263*i,.217,.392,i===4?'#ce5431':'#201c1e',true))
    })
    blade.rotation.y=sign*Math.PI/2
  }
  const canvas=k.paint('#4e4042')
  for(const [a,b,length] of [[l+.059,6.478,1.13],[6.507,r-.046,.795]]){
    const u=(a+b)/2
    k.f.box(canvas,u,y+2.468,length/2,Math.hypot(length,.27),.069,b-a,Math.PI/2,Math.atan2(.27,length))
    box(canvas,u,-length,y+2.248,b-a,.043,.183)
    box(silver,u,-length-.031,y+2.331,b-a,.044,.031)
  }
  for(const {left,right,near,far} of kimchi.plan.obstacles){
    const u=(left+right)/2,d=(near+far)/2
    if(left<4.1||left>8){
      box(wood,u,d,y+.54,right-left,far-near,1.08)
      box(silver,u,d,y+1.09,right-left,far-near,.04)
      continue
    }
    box(dark,u,d,y+.38,.25,.25,.76)
    box(wood,u,d,y+.76,1.43,.74,.085)
    k.round(silver,u,d,y+.82,.23,.05)
    for(const t of [-1,1])box(k.slate,u,d+t*.47,y+.246,1.42,.19,.492)
    box(k.lamp,u,d,y+2.91,.49,.25,.07)
  }
  apron(k);pan(k);rooftop(k)
}
