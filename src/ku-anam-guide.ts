import type { RowKit } from './ku-anam138'
import { iceGrade,iceGuide,iceHydrant } from './ku-goryeodae-104-layout'

export function addAnamGuide(k:RowKit){
  const {round,box,grey,ivory,paint}=k
  // South sidewalk, facing traffic coming from Anam Station.
  const {u:post,d:edge}=iceGuide,level=iceGrade(post,edge)
  anamBoard(k,post,edge,level,true)
  const {u:hu,d:hd}=iceHydrant,base=iceGrade(hu,hd)
  const scarlet=paint('#bd3433'),cap=paint('#83312e')
  round(grey,hu,hd,base+.067,.133,.139)
  round(scarlet,hu,hd,base+.311,.091,.416)
  round(ivory,hu,hd,base+.216,.094,.144)
  round(scarlet,hu,hd,base+.46,.116,.061)
  round(scarlet,hu,hd,base+.533,.058,.064)
  box(scarlet,hu,hd,base+.378,.351,.112,.119)
  for(const side of [-1,1])box(cap,hu+side*.161,hd,base+.378,.043,.151,.152)
}

export function anamBoard(k:RowKit,post:number,edge:number,level:number,advance:boolean){
  const {round,box,silver,grey,surface,lettering}=k
  round(silver,post,edge,level+3.648,.172,7.296)
  for(const y of [.33,5.711,6.92])round(grey,post,edge,level+y,.198,.127)
  const middle=edge-3.93
  for(const h of [5.711,6.92])box(silver,post,edge-3.14,level+h,.131,6.28,.135)
  box(grey,post,middle,level+6.242,.174,5.38,1.996)
  const face=(direction:number)=>surface(post+direction*.094,middle,level+6.242,5.37,1.99,c=>{
    if(!advance)c.scale(1,1.22)
    c.fillStyle='#1a51a4';c.fillRect(0,0,5.37,1.99)
    c.fillStyle='#136453';c.fillRect(0,0,5.37,.403)
    c.strokeStyle='#e2effa';c.lineWidth=.023;c.strokeRect(.026,.023,5.318,1.941)
    for(const h of [.403,1.61]){
      c.beginPath();c.moveTo(.025,h);c.lineTo(5.35,h);c.stroke()
    }
    const destinations=direction===1?['← 고려대역','↑ 홍파초교','안암오거리 →']:['← 안암오거리','↑ 안암역','고려대역 →']
    for(const [i,place] of destinations.entries()){
      lettering(c,place,.892+i*1.79,.213,.227,1.62,'white')
      if(i>0){c.fillStyle='white';c.fillRect(i*1.79,.021,.02,.381)}
    }
    for(const side of [-1,1]){
      const end=2.685+side*2.223
      c.beginPath();c.moveTo(end-side*.241,.732);c.lineTo(end,1.029);c.lineTo(end-side*.241,1.326)
      c.strokeStyle='white';c.lineWidth=.111;c.stroke()
    }
    lettering(c,'안 암 로',2.685,.812,.393,2.19,'white')
    lettering(c,'Anam-ro',2.685,1.267,.256,1.85,'white')
    if(advance)lettering(c,'140m',2.685,1.801,.262,1.13,'white')
  })
  face(1).rotation.y=Math.PI/2
  if(advance)return
  face(-1).rotation.y=-Math.PI/2
  box(silver,post,edge-3.33,level+7.66,.245,6.72,.232)
  for(let i=0;i<4;i++)box(grey,post,edge-1.63-i*1.481,level+7.452,.082,.074,.546)
  const top=level+8.206
  for(const [i,caption] of ['고대앞사거리','↶ 용문중·고교'].entries()){
    const d=edge-5.47+i*2.179
    box(grey,post,d,top,.093,2.149,.664)
    for(const side of [-1,1])surface(post+side*.053,d,top,2.142,.648,c=>{
      c.fillStyle='#155f50';c.fillRect(0,0,2.142,.648)
      c.strokeStyle='#e0ece9';c.lineWidth=.019;c.strokeRect(.025,.023,2.091,.603)
      lettering(c,side<0&&i===1?'↑ 용문중·고교':caption,1.07,.324,.301,1.98,'white')
    }).rotation.y=side*Math.PI/2
  }
  box(grey,post,edge,level+.126,.844,.812,.289)
  for(const s of [-1,1])for(const t of [-1,1]){
    box(silver,post+s*.227,edge+t*.192,level+.366,.053,.061,.271)
    round(grey,post+s*.227,edge+t*.192,level+.287,.061,.058)
  }
}
