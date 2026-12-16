export const sobaSigns={
  fantastic:{text:'판타스틱 코인 노래연습장',artwork:'ku17-karaoke',ink:'#643677'},
  fantasticBlade:{text:'판타스틱코인노래연습장',artwork:'ku17-blade',ink:'#673674'},
  fantasticPrice:{text:'판타스틱 코인',artwork:'ku17-rates',ink:'#683472'},
  soba17:{text:'17',caption:'고려대로27길',ink:'#fffdf2',background:'#282333',width:.275,height:.204},
  sobaLease:{text:'임 대',ink:'#b14249',background:'#e5c251',width:1.59,height:.606},
  sobaRental:{text:'원룸',ink:'#ae323c',background:'#fcf1da',width:.802,height:.425},
  sobaMain:{text:'소바의온도',artwork:'ku17-main',ink:'#271e1c'},
  sobaLogo:{text:'소바의온도',ink:'#f7f1dc',background:'transparent',width:1.05,height:.255},
  sobaEvent:{text:'미니불고기덮밥 무료!',artwork:'ku17-event',ink:'#ffefc8'},
  sobaMenu:{text:'소바의온도',artwork:'ku17-menu',ink:'#412a20'},
  sobaPork:{text:'흑돼지 소바국밥',caption:'10,900원',artwork:'ku17-menu',ink:'#3f2720'},
  sobaTempura:{text:'바삭텐동',caption:'8,900원',artwork:'ku17-menu',ink:'#412a20'},
  sobaRice:{text:'돌솥알밥',caption:'11,000원',artwork:'ku17-menu',ink:'#422821'},
  sobaZaru:{text:'자루소바',artwork:'ku17-menu',ink:'#fff7db'},
  sobaCheese:{text:'치즈카츠',artwork:'ku17-menu',ink:'#fff7db'},
  sobaUdon:{text:'김치온기우동',artwork:'ku17-menu',ink:'#fff7db'},
} as const

export function sobaArtwork(ctx:CanvasRenderingContext2D,art:string,label:{text:string,ink:string,caption?:string}){
  const box=(x:number,y:number,w:number,h:number,tint:string)=>{
    ctx.fillStyle=tint
    ctx.fillRect(x,y,w,h)
  }
  const line=(s:string,x:number,y:number,size:number,w:number,tint=label.ink)=>{
    ctx.fillStyle=tint
    ctx.font='900 '+size+'px system-ui,sans-serif'
    ctx.fillText(s,x,y,w)
  }
  const dot=(x:number,y:number,r:number,tint:string)=>{
    ctx.beginPath()
    ctx.arc(x,y,r,0,Math.PI*2)
    ctx.fillStyle=tint
    ctx.fill()
  }
  if(art==='ku17-main'){
    box(0,0,128,32,'#e5dad5')
    for(let x=0;x<128;x+=2.4)box(x,0,.088,32,'#b8adaa')
    for(let y=0;y<32;y+=4.8)box(0,y,128,.14,'#b8adaa')
    line('돈카츠  |  우동',22,15,6,23)
    line('텐동  |  소바',107,15,6,22)
    line('소바의온도°',69,15,11,37)
    line('가맹문의 02-2135-5776',14,28,3,26)
    line('고대점 02-923-0204',115,28,3,24)
    ctx.save()
    ctx.translate(43,16)
    ctx.scale(.56,1)
    ctx.beginPath()
    ctx.moveTo(0,-11)
    ctx.bezierCurveTo(-4,-6,-9,-2,-9,2)
    ctx.bezierCurveTo(-9,13,9,13,9,2)
    ctx.bezierCurveTo(9,-2,4,-6,0,-11)
    ctx.moveTo(-8,0)
    ctx.bezierCurveTo(6,12,10,-5,3,-1)
    ctx.bezierCurveTo(-1,1,8,6,3,9)
    ctx.strokeStyle=label.ink
    ctx.lineWidth=1.42
    ctx.stroke()
    ctx.restore()
  }else if(art==='ku17-karaoke'){
    box(0,0,128,32,'#71357c')
    box(1,1.4,126,29.2,'#e5d8df')
    line('판타스틱',23,13.5,11,39)
    line('코인',57,13.5,15,29)
    line('노래연습장',99,14,11,51)
    line('청소년출입가능업소',25,25,4.4,44)
    box(92,20,33,9,'#643677')
    line('지하1층',108,24.7,6.8,28,'#fff8ed')
    line('★',8,12,4,4,'#e7b949')
  }else if(art==='ku17-blade'){
    box(0,0,128,32,'#995898')
    box(2,2,124,28,'#f2e4ee')
    line(label.text,64,16,14,119)
  }else if(art==='ku17-event'){
    box(0,0,128,32,'#c9635a')
    line('지금 방문하면!',53,6,6,59,'#ffdd80')
    line(label.text,54,16,10,93)
    line('영수증 리뷰이벤트 작성시',53,25,4.8,76,'#ffdd80')
    ctx.save()
    ctx.translate(113,16)
    ctx.scale(.88,1)
    dot(0,0,14,'#3e2c26')
    dot(0,0,12,'#d7b37a')
    for(let i=0;i<67;i++)dot(Math.cos(i*2.4)*Math.sqrt(i)*1.22,Math.sin(i*2.4)*Math.sqrt(i)*1.22,1.46,['#815132','#ac673f','#658348'][i%3])
    ctx.restore()
  }else{
    ctx.translate(0,32)
    ctx.rotate(-Math.PI/2)
    if(art==='ku17-rates'){
      box(0,0,32,128,'#eadddc')
      line('판타스틱',16,12,7,28)
      line('코인노래연습장',16,21,5,28)
      box(1,31,30,18,'#f2d06a')
      line('모든 룸',16,36,6,29)
      line('카드결제기 완비',16,44,5,29)
      for(const [i,t] of ['2곡   1,000원','12곡  5,000원','25곡 10,000원'].entries())line(t,16,74+i*9,5,29)
      box(0,106,32,22,'#71357c')
      line('고려대 안암점',16,116,5,29,'#fff4e4')
      return
    }
    const tall=!!label.caption
    box(0,0,32,128,tall?'#e3bfae':'#374034')
    line(label.text,16,tall?24:17,tall?6:12,30)
    if(tall){
      box(5,31,22,9,'#9c4537')
      line(label.caption??'',16,35,5,21,'#fff6ed')
    }
    ctx.translate(16,tall?95:77)
    ctx.scale(1,tall?2:2.85)
    dot(0,0,15,'#201d1a')
    dot(0,0,13,'#efe5ce')
    const udon=label.text.includes('우동'),noodle=label.text==='자루소바'
    const fried=label.text==='바삭텐동'||label.text==='치즈카츠'
    dot(0,0,12,udon?'#a04429':noodle?'#755b42':fried?'#edd6ae':'#81583f')
    if(fried){
      ctx.save()
      ctx.rotate(-.38)
      for(let i=0;i<5;i++){
        const x=-10+i*4.2,y=-9+i%2*1.8
        box(x,y,3.9,16,'#ad591d')
        box(x+.48,y+.55,2.92,14.8,'#efa946')
        box(x+.82,y+.77,.79,14,'#fedfa5')
      }
      ctx.restore()
    }else if(noodle||udon){
      ctx.strokeStyle=udon?'#e6c292':'#bead83'
      ctx.lineWidth=udon?1.07:.52
      for(let i=0;i<16;i++){
        ctx.beginPath()
        ctx.ellipse(Math.sin(i*2)*2,Math.cos(i)*3,8-i%3,4-i%2,i*.46,.1,5.76)
        ctx.stroke()
      }
    }else{
      const phase=label.text.charCodeAt(0)
      for(let i=0;i<71;i++){
        const a=i*2.4+phase
        dot(Math.cos(a)*Math.sqrt(i)*1.27,Math.sin(a)*Math.sqrt(i)*1.27,1.31,['#dda551','#8f5835','#eed0a0','#76954e'][(i+phase)%4])
      }
      dot(-3,-3,4.3,'#f3e3c8')
      dot(-3,-3,2.7,'#e99925')
    }
    for(let i=0;i<18;i++)dot(Math.sin(i*3.81)*3,Math.cos(i*1.62)*2,.58,i%2?'#577540':'#a5ae62')
  }
}
