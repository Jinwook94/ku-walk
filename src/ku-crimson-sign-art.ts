export function drawCrimsonCounterSign(ctx:CanvasRenderingContext2D,artwork:string) {
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.lineJoin='round'

  if(artwork==='crimson-pho') {
    ctx.fillStyle='#fff5b2'
    ctx.strokeStyle='#ffdf5a'
    ctx.lineWidth=1.1
    ctx.beginPath()
    ctx.ellipse(17,15.6,14,14,0,0,Math.PI*2)
    ctx.fill()
    ctx.stroke()
    ctx.strokeStyle='#d7aa24'
    for(const y of [17,20,23]) {
      ctx.beginPath()
      ctx.moveTo(7,y)
      ctx.quadraticCurveTo(9,y-1.8,12,y)
      ctx.quadraticCurveTo(15,y+1.7,18,y)
      ctx.quadraticCurveTo(21,y-1.9,24,y)
      ctx.quadraticCurveTo(27,y+1.4,29,y)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(6,10.5)
    ctx.lineTo(25,10.5)
    ctx.moveTo(7,7.9)
    ctx.lineTo(24,9.1)
    ctx.stroke()
    ctx.font='850 23px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.lineWidth=2.9
    ctx.strokeStyle='#852d17'
    ctx.strokeText('포포420',81,17.25,86)
    ctx.lineWidth=1.1
    ctx.strokeStyle='#f38a2e'
    ctx.strokeText('포포420',81,17.25,86)
    ctx.fillStyle='#ffe05d'
    ctx.fillText('포포420',81,16.7,86)
    return
  }

  const plaque=(inset:number)=>{
    ctx.beginPath()
    for(const [index,[x,y]] of [[6,8],[13,4],[51,4],[51,1.6],[76,1.6],[76,4],[113,4],[122,9],
      [122,25],[115,30],[12,30],[6,25]].entries()) {
      const a=64+(x-64)*(1-inset),b=16+(y-16)*(1-inset)
      if(index===0) ctx.moveTo(a,b)
      else ctx.lineTo(a,b)
    }
    ctx.closePath()
  }
  plaque(0)
  ctx.fillStyle='#771d31'
  ctx.fill()
  plaque(.043)
  ctx.fillStyle='#fff6ec'
  ctx.fill()
  plaque(.095)
  ctx.strokeStyle='#b7294d'
  ctx.lineWidth=.85
  ctx.stroke()
  ctx.strokeRect(58.4,3.8,11.2,6.4)
  ctx.fillStyle='#ae284c'
  ctx.font='750 5.8px serif'
  ctx.fillText('東京',64,7.3,9)
  ctx.font='860 16.8px system-ui, "Apple SD Gothic Neo", sans-serif'
  ctx.fillText('도쿄야',64,16.8,91)
  ctx.font='680 4.0px system-ui, sans-serif'
  ctx.fillText('TOKYO-YA YOSHOKU DINER',64,25.1,88)
}
