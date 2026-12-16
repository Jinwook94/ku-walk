export function humanitiesArt(ctx:CanvasRenderingContext2D,art:string){
  const rect=(x:number,y:number,w:number,h:number,color:string)=>{
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
  }
  if(art==='humanities-wave'){
    rect(0,0,128,32,'#eeeef1')
    rect(0,15,128,17,'#1f418a')
    for(const [base,blue,red] of [[8,'#203276','#a42e42'],[23,'#f9f8f2','#ba3746']] as const){
      for(const [i,c] of [blue,red].entries()){
        ctx.beginPath()
        for(let x=0;x<=128;x++){
          const phase=x*Math.PI/64
          ctx.lineTo(x,base+Math.sin(phase+i*.84)*4.66)
        }
        ctx.lineWidth=1.26
        ctx.strokeStyle=c
        ctx.stroke()
      }
    }
    return
  }
  rect(0,0,128,32,'#e6e5df')
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.fillStyle='#2c2e35'
  if(art==='humanities-end'){
    ctx.font='bold 11px sans-serif'
    ctx.save()
    ctx.scale(2,1)
    ctx.fillText('신축공사',32,16.7,54)
    ctx.restore()
    return
  }
  if(art==='humanities-jeonin'){
    ctx.font='italic 1000 14px Arial,sans-serif'
    ctx.fillText('JEONIN',34,17,63)
    ctx.font='bold 10px sans-serif'
    ctx.fillText('㈜전인CM',93,18,56)
    ctx.beginPath()
    ctx.arc(48,8.7,1.7,0,Math.PI*2)
    ctx.fill()
    return
  }
  ctx.fillStyle='#793242'
  ctx.beginPath()
  ctx.moveTo(3,5);ctx.lineTo(16,5);ctx.lineTo(15,20);ctx.lineTo(9.5,27);ctx.lineTo(4,20)
  ctx.fill()
  ctx.fillStyle='#ece7da'
  ctx.font='bold 3px serif'
  ctx.fillText('KOREA',9.5,9,11)
  ctx.font='bold 6px serif'
  ctx.fillText('KU',9.5,16.7,10)
  ctx.fillStyle='#393d42'
  ctx.font='bold 11px sans-serif'
  ctx.fillText('고려대학교 인문관 현장',73,16.7,106)
}
