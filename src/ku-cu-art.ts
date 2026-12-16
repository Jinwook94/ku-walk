// Labels use a 128 x 32 logical canvas, stretched to each sign's physical aspect.
export function drawCuSign(ctx:CanvasRenderingContext2D,art:string){
  ctx.lineCap='round'
  ctx.lineJoin='round'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  if(art==='politicalCuLetters'){
    ctx.strokeStyle='#fbfbf2'
    ctx.lineWidth=8
    ctx.scale(2,1)
    ctx.beginPath()
    ctx.arc(16,16,11,.22*Math.PI,1.78*Math.PI)
    ctx.moveTo(36,5)
    ctx.lineTo(36,16)
    ctx.arc(47,16,11,Math.PI,0,true)
    ctx.lineTo(58,5)
    ctx.stroke()
    return
  }
  if(art==='politicalCuShade'){
    ctx.strokeStyle='#f0ebe6'
    ctx.lineWidth=2.6
    ctx.beginPath()
    ctx.roundRect(12,3,104,26,13)
    ctx.stroke()
    ctx.font='900 21px Arial'
    ctx.fillStyle=ctx.strokeStyle
    ctx.scale(2,1)
    ctx.fillText('CU',32,17)
    return
  }
  if(art==='politicalCuPoster'){
    ctx.fillStyle='#d6efdf'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#a3cd75'
    ctx.beginPath()
    ctx.moveTo(25,32)
    ctx.lineTo(128,18)
    ctx.lineTo(128,32)
    ctx.fill()
    ctx.fillStyle='#786090'
    ctx.scale(3,1)
    ctx.font='bold 4px sans-serif'
    ctx.fillText('포켓 CU',21,7)
    ctx.fillRect(19,11,7,13)
    ctx.fillStyle='#fff'
    ctx.fillRect(19.5,12,6,10)
    ctx.fillStyle='#9cbe39'
    ctx.fillText('CU',22.5,17)
    return
  }
  const vertical=art==='politicalCuMenu'
  ctx.beginPath()
  ctx.rect(0,0,128,32)
  ctx.clip()
  ctx.fillStyle=vertical ? '#faf3db' : '#e1a23e'
  ctx.fillRect(0,0,128,32)
  const bowl=(x:number,y:number)=>{
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(vertical ? 8 : 1.5,1)
    ctx.fillStyle='#ede7d8'
    ctx.beginPath()
    ctx.arc(0,0,15,0,2*Math.PI)
    ctx.fill()
    for(let i=0;i<84;i++){
      const a=i*2.4,r=Math.sqrt(i)*1.31
      ctx.fillStyle=['#7d9a47','#e58641','#623734','#f6c288','#ecbd56','#914d40'][Math.floor(i/14)]
      ctx.beginPath()
      ctx.ellipse(Math.cos(a)*r,Math.sin(a)*r,2.5,1.2,a,0,Math.PI*2)
      ctx.fill()
    }
    ctx.restore()
  }
  if(vertical){
    bowl(49,-11)
    bowl(70,42)
    ctx.scale(8,1)
    ctx.fillStyle='#c95d37'
    ctx.font='900 3.6px Arial'
    ;['POKE','SALAD','BURRITO','COFFEE','BREAD'].forEach((word,i)=>ctx.fillText(word,8,6+i*4.7,15))
    return
  }
  bowl(18,34)
  bowl(104,-3)
  ctx.fillStyle='#436149'
  for(let i=0;i<4;i++){
    ctx.beginPath()
    ctx.arc(89+i*7,31,5,0,Math.PI*2)
    ctx.fill()
  }
  ctx.fillStyle='#382426'
  ctx.font='900 6px Arial'
  for(const [i,char] of Array.from('Duck Meat').entries()){
    const a=-1.84+i*.186
    ctx.save()
    ctx.translate(18+34*Math.cos(a),34+22*Math.sin(a))
    ctx.rotate(a+Math.PI*.5)
    ctx.scale(1.5,1)
    ctx.fillText(char,0,0)
    ctx.restore()
  }
  ctx.translate(72,9)
  ctx.rotate(1.02)
  ctx.fillText('Salmon',0,0)
}
