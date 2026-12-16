export function drawMainHallFlag(ctx:CanvasRenderingContext2D,artwork:string) {
  ctx.scale(128/90,32/60)
  if(artwork==='ku-main-national-flag') {
    ctx.fillStyle='#f7f7f3'
    ctx.fillRect(0,0,90,60)
    ctx.save()
    ctx.translate(45,30)
    ctx.rotate(Math.atan2(2,3))
    const circle=(x:number,y:number,r:number,ink:string,start=0,end=Math.PI*2)=>{
      ctx.fillStyle=ink
      ctx.beginPath()
      ctx.arc(x,y,r,start,end)
      ctx.fill()
    }
    circle(0,0,15,'#003478')
    circle(0,0,15,'#cd2e3a',Math.PI,Math.PI*2)
    circle(-7.5,0,7.5,'#cd2e3a')
    circle(7.5,0,7.5,'#003478')
    ctx.restore()

    const trigrams=[
      [-25,-16.67,[false,false,false]],[25,-16.67,[true,false,true]],
      [-25,16.67,[false,true,false]],[25,16.67,[true,true,true]],
    ] as const
    ctx.fillStyle='#191a19'
    for(const [x,y,breaks] of trigrams) {
      ctx.save()
      ctx.translate(45+x,30+y)
      ctx.rotate(Math.atan2(y,x)+Math.PI*.5)
      for(const [i,split] of breaks.entries()) {
        const offset=-4.48+i*3.24
        if(split) {
          ctx.fillRect(-7.5,offset,6.74,2.49)
          ctx.fillRect(.76,offset,6.74,2.49)
        } else ctx.fillRect(-7.5,offset,15,2.49)
      }
      ctx.restore()
    }
    return
  }
  ctx.fillStyle='#941d3e'
  ctx.fillRect(0,0,90,60)
  ctx.strokeStyle='#f2dfcf'
  ctx.lineWidth=1.15
  ctx.beginPath()
  ctx.moveTo(34,18)
  ctx.lineTo(56,18)
  ctx.lineTo(54,32)
  ctx.quadraticCurveTo(53,37,45,42)
  ctx.quadraticCurveTo(37,37,36,32)
  ctx.closePath()
  ctx.stroke()
  ctx.fillStyle='#f2dfcf'
  ctx.font='700 4px serif'
  ctx.textAlign='center'
  ctx.fillText('KOREA',45,23)
  ctx.fillText('1905',45,37)
  ctx.strokeStyle='#f2dfcf'
  ctx.beginPath()
  ctx.moveTo(40,28)
  ctx.lineTo(42,25)
  ctx.lineTo(45,27)
  ctx.lineTo(48,25)
  ctx.lineTo(50,28)
  ctx.lineTo(48,32)
  ctx.lineTo(45,33.5)
  ctx.lineTo(42,32)
  ctx.closePath()
  ctx.stroke()
}
