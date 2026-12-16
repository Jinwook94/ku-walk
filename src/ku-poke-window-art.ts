const windowColors = ['#f5ab35','#d87737','#5aab82','#ecb795','#e3cf8b','#ca6b4e']

// The top windows carry long vinyl ribbons; the lower right pair has outlined food motifs.
export function drawPokeWindow(ctx:CanvasRenderingContext2D,artwork:string) {
  ctx.beginPath()
  ctx.rect(1,1,126,30)
  ctx.clip()
  if (artwork === 'politicalPokeIllustrations') {
    const shapes = [[12,8,-.48],[26,24,.36],[44,7,-.20],[58,22,.26],[73,8,.27],
      [89,24,-.32],[102,8,.33],[118,21,-.35]] as const
    for (const [i,[x,y,angle]] of shapes.entries()) {
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate(angle)
      ctx.fillStyle=windowColors[i%windowColors.length]
      ctx.strokeStyle='#f5e5c5'
      ctx.lineWidth=1
      ctx.beginPath()
      if (i%3===0) {
        ctx.moveTo(-6,-2)
        ctx.quadraticCurveTo(0,-9,6,-2)
        ctx.lineTo(4,4)
        ctx.quadraticCurveTo(0,7,-4,4)
      } else if (i%3===1) {
        ctx.moveTo(-6,3)
        ctx.bezierCurveTo(-9,-1,-4,-6,1,-5)
        ctx.quadraticCurveTo(8,-5,6,0)
        ctx.quadraticCurveTo(7,4,-2,5)
      } else {
        ctx.moveTo(-5,-5)
        ctx.lineTo(5,-5)
        ctx.lineTo(4,4)
        ctx.quadraticCurveTo(0,7,-4,4)
      }
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.restore()
    }
    return
  }
  const west = artwork === 'politicalPokeWaveWest'
  ctx.lineCap='round'
  ctx.lineWidth=2.5
  ctx.strokeStyle=west ? '#d96a53' : '#e69b36'
  ctx.beginPath()
  ctx.moveTo(-5,west ? 2 : 13)
  ctx.bezierCurveTo(18,west ? 31 : -10,29,west ? -7 : 3,44,west ? 8 : 15)
  ctx.bezierCurveTo(62,west ? 23 : 32,90,west ? 11 : 34,132,west ? 1 : 19)
  ctx.stroke()
  ctx.strokeStyle='#65b293'
  ctx.beginPath()
  ctx.moveTo(-7,24)
  ctx.bezierCurveTo(31,4,57,34,89,24)
  ctx.bezierCurveTo(110,18,117,10,132,14)
  ctx.stroke()
}
