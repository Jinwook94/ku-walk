export function drawLanguageAnniversaryBanner(ctx:CanvasRenderingContext2D) {
  ctx.save()
  ctx.scale(1,.25)
  ctx.fillStyle='#cb527b'
  ctx.fillRect(0,0,128,128)
  ctx.lineWidth=.9
  const disk=(x:number,y:number,rx:number,ry:number,ink:string)=>{
    ctx.beginPath()
    ctx.fillStyle=ink
    ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI)
    ctx.fill()
  }
  disk(51,46,8,10,'#e2a6bf')
  disk(71.5,44,8,12,'#f7d37b')
  disk(43,22,4.1,4.1,'#59404f')
  disk(58,22,4.1,4.1,'#59404f')
  disk(51,30,11,13,'#f4eee4')
  disk(71.5,28,10,12,'#f8da85')
  disk(64,18,3.4,4,'#dca862')
  disk(76.5,18,3.7,4.3,'#dca862')
  for(const [x,y] of [[47.3,30.8],[54.5,30.8],[68.3,28.8],[75.4,28.8]]) disk(x,y,1.05,1.44,'#624b48')
  disk(51,34.4,1.42,1.05,'#624b48')
  disk(72,32.7,1.48,1.06,'#8b624f')
  ctx.fillStyle='#fff4e9'
  ctx.textBaseline='middle'
  ctx.textAlign='center'
  ctx.font='800 17px system-ui, "Apple SD Gothic Neo", sans-serif'
  ctx.fillText('40',108,35,23)
  ctx.font='750 22px system-ui, "Apple SD Gothic Neo", sans-serif'
  ctx.fillText('한국어 주간',64,70,109)
  ctx.fillText('함께, 더',64,96,110)
  ctx.font='700 6px system-ui, "Apple SD Gothic Neo", sans-serif'
  ctx.fillText('고려대학교 한국어센터',64,116,93)
  ctx.restore()
}
