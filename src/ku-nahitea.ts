import type { RowKit } from './ku-anam138'

// 안암로 150. The projecting sign stops short of the dessert menu window.
export function drawTeaFront(kit:RowKit,a:number,door:number,b:number){
  const {box,round,surface,lettering,gradient,ivory,silver,paint}=kit
  const white=paint('#ecebe6'),mint=paint('#589fa6')
  const start=a+1.32,end=door+.1,width=end-start
  box(mint,(start+end)/2,-.2,2.95,width,.28,.76)
  surface((start+end)/2,-.346,2.95,width,.75,c=>{
    gradient(c,width,.75,'#498e98','#70bfc2')
    lettering(c,'N A H I T E A',width/2,.41,.58,width*.62,'#eef4f7')
    lettering(c,'나히차',width-.45,.21,.111,.71,'#e9faff')
  })
  box(white,a+.64,-.068,1.21,1.25,.09,2.42)
  box(silver,a+.77,-.12,1.04,.91,.03,2.08)
  box(white,a+.77,-.14,1.02,.85,.025,2.04)
  round(silver,a+.46,-.19,1,.044,.12)
  const right=door-.86,left=right-3.08
  for(const u of [left,right]){
    surface(u,-.09,1.23,.4,2.29,c=>{
      c.fillStyle='#76b9bc';c.fillRect(0,0,.4,2.29)
      c.translate(.2,1.145);c.rotate(Math.PI/2)
      lettering(c,'N A H I T E A',0,0,.34,2.17,'#d0eeed')
    },.62)
  }
  surface((left+right)/2,-.105,.41,3.53,.65,c=>{
    lettering(c,'N A H I T E A',1.765,.34,.67,3.51,'#65ade5')
  },.97)
  function poster(u:number,y:number,i:number){
    surface(u,-.082,y,.331,.43,c=>{
      gradient(c,.331,.43,'#fffef5',['#eacda7','#c1d7cd','#dcbdaf','#d9e2ee'][i%4])
      lettering(c,i%2?'NAHITEA':'나히차',.166,.061,.044,.29,'#414347')
      c.fillStyle=['#805743','#759869','#ab6658','#d89d62'][i%4]
      c.beginPath();c.ellipse(.166,.246,.113,.081,0,0,Math.PI*2);c.fill()
      c.fillStyle='#fff5de';c.fillRect(.132,.14,.067,.069)
      for(let j=0;j<3;j++){
        c.fillStyle='#614234';c.fillRect(.055,.359+j*.017,.22-j*.032,.007)
      }
    })
  }
  for(let j=0;j<4;j++)poster(right-1.43+j*.34,1.18,j)
  for(let j=0;j<2;j++)for(let k=0;k<2;k++)poster(b-.53+j*.34,.7+k*.44,j+2*k)
  round(ivory,b-.39,.51,.18,.185,.36)
  const leaf=paint('#4d663d')
  for(let j=-2;j<=2;j++)box(leaf,b-.39+j*.055,.51,.56,.056,.09,.49,-j*.23)
  box(white,b-.09,-.16,2.29,.09,.22,.105)
}

export function drawDessertSign(kit:RowKit,a:number,b:number){
  const {box,surface,gradient,lettering,ivory}=kit
  const w=b-a-.32
  box(ivory,(a+b)/2,-.2,2.95,w,.27,.76)
  surface((a+b)/2,-.34,2.95,w,.74,c=>{
    gradient(c,w,.74,'#dfcba7','#fff6d9')
    c.fillStyle='#ede5d8';c.fillRect(.055,.055,w-.11,.63)
    c.strokeStyle='#9e5253';c.lineWidth=.02
    c.beginPath();c.arc(.5,.37,.231,0,2*Math.PI);c.stroke()
    lettering(c,'甘',.5,.387,.39,.45,'#994346')
    lettering(c,'감 미 디 저 트',w*.6,.388,.343,w*.64,'#412926')
  })
}
