// Original park scene composed to match the scale and colors of the installed display.
export function drawCjLobbyScreen(ctx:CanvasRenderingContext2D) {
  ctx.scale(.8,1/3)
  let state=1905
  const sample=()=>{
    state=(Math.imul(state,1664525)+1013904223)>>>0
    return state/4294967296
  }
  const sky=ctx.createLinearGradient(0,0,0,71)
  sky.addColorStop(0,'#4cb5ed')
  sky.addColorStop(1,'#d1e7e4')
  ctx.fillStyle=sky
  ctx.fillRect(0,0,160,96)
  const cloud=ctx.createRadialGradient(64,31,0,64,31,25)
  cloud.addColorStop(0,'rgba(255,248,236,.82)')
  cloud.addColorStop(1,'rgba(255,248,236,0)')
  ctx.fillStyle=cloud
  ctx.fillRect(38,10,52,46)
  const rect=(x:number,y:number,w:number,h:number,fill:string)=>{
    ctx.fillStyle=fill
    ctx.fillRect(x,y,w,h)
  }
  for(const [x,y,w,h] of [[6,46,24,25],[26,42,22,27],[49,41,22,28],[66,36,19,35],[102,44,21,25],[119,48,30,20]]) {
    rect(x,y,w,h,'#ae8279')
    rect(x+w*.69,y,w*.31,h,'#87646d')
    for(let floor=y+3;floor<y+h-1;floor+=2.1) {
      rect(x+.4,floor-.44,w-.8,.36,'#ceb2a8')
      for(let col=x+1.4;col<x+w-1;col+=1.7) {
        rect(col,floor,.71,.83,sample()>.23 ? '#695968' : '#bf9c88')
      }
    }
  }
  // The red-tan towers rise above the canopy line just right of center.
  for(const [x,y,w] of [[78,26,10],[89,22,12],[100,33,7]]) {
    rect(x,y,w,65-y,'#ac6e62')
    rect(x+w*.73,y,w*.27,65-y,'#854e50')
    rect(x-.22,y-.56,w+.52,.72,'#aa6662')
    rect(x+w*.27,y-2.4,w*.48,2.4,'#a06565')
    for(let floor=y+3;floor<64;floor+=2.78) for(let col=x+.85;col<x+w-.42;col+=1.5) {
      rect(col,floor,.64,1.48,'#f2c1ae')
      rect(col+.18,floor+.12,.48,1.18,'#6d5865')
    }
  }

  const lawn=ctx.createLinearGradient(0,68,0,96)
  lawn.addColorStop(0,'#355a32')
  lawn.addColorStop(.4,'#779339')
  lawn.addColorStop(1,'#8ea544')
  ctx.fillStyle=lawn
  ctx.fillRect(0,67,160,29)
  const tones=['#203a21','#294621','#315325','#466230','#567137','#667d38','#849044']
  for(let tree=0;tree<29;tree++) {
    const x=tree*5.65+sample()*4
    const y=60+sample()*8+Math.sin(tree*.57)*4
    for(let leaf=0;leaf<72;leaf++) {
      const angle=sample()*2*Math.PI,r=Math.sqrt(sample())
      const tone=tones[Math.floor(sample()*tones.length)]
      rect(x+Math.cos(angle)*r*5.1,y+Math.sin(angle)*r*7, .42+sample()*1.42,.38+sample()*1.23,tone)
    }
  }
  for(let i=0;i<370;i++) {
    const x=sample()*160,y=77+sample()*19
    rect(x,y,.30+sample()*1.5,.23+sample()*.42,sample()>.49?'#688139':'#a0b055')
  }
  // Near branches partially frame the sky in the installation's park image.
  ctx.strokeStyle='#3a3e24'
  ctx.lineWidth=.92
  ctx.beginPath()
  ctx.moveTo(-5,1)
  ctx.quadraticCurveTo(24,8,54,4)
  ctx.quadraticCurveTo(65,4,81,-1)
  ctx.moveTo(22,5)
  ctx.quadraticCurveTo(22,17,43,24)
  ctx.moveTo(49,5)
  ctx.quadraticCurveTo(55,12,72,18)
  ctx.stroke()
  for(let i=0;i<325;i++) {
    const x=sample()*84,y=sample()*(7+(1-x/94)*14)
    if (y<5 || Math.sin(x*.31+y*.44)+Math.cos(x*.24-y*.43)>.27) {
      rect(x,y,.33+sample()*1.31,.33+sample()*1.08,tones[Math.floor(sample()*4)])
    }
  }
}
