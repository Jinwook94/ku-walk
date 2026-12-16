// The portrait artwork uses the 128-pixel axis of the shared storefront atlas.
export function drawMemorialBanner(ctx:CanvasRenderingContext2D) {
  ctx.transform(0,-1,1,0,0,32)
  ctx.fillStyle='#e0dbe6'
  ctx.fillRect(0,0,32,128)
  ctx.fillStyle='#c9c6d8'
  ctx.fillRect(0,122,32,6)
  const oval=(x:number,y:number,w:number,h:number,color:string)=>{
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.ellipse(x,y,w,h,0,0,Math.PI*2)
    ctx.fill()
  }
  const text=(value:string,x:number,y:number,size:number,color:string)=>{
    ctx.fillStyle=color
    ctx.font='800 '+size+'px system-ui, sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText(value,x,y,29)
  }
  oval(15.5,12.2,11.4,7.6,'#702d47')
  oval(12.2,9.0,6.9,4.7,'#83364f')
  text('고려대학교',15,9.3,3.6,'#f3e5ed')
  text('취업은 SSC',15.8,14.1,5.4,'#f3d797')
  const mascot=(x:number,y:number,tiger:boolean)=>{
    const edge=tiger?'#6e4f39':'#45364a',skin=tiger?'#d9a95c':'#eee5dc'
    for(const side of [-1,1]) {
      oval(x+side*2.3,y-4.4,1.35,1.65,edge)
      oval(x+side*2.15,y-4.35,.61,.9,skin)
    }
    oval(x,y+4,3.0,4.8,edge)
    oval(x,y+3.85,2.3,4.08,skin)
    oval(x,y,4.25,4.58,edge)
    oval(x,y+.38,3.47,3.54,skin)
    if(tiger) {
      for(const side of [-1,1]) {
        oval(x+side*2.9,y-.73,.65,.39,edge)
        oval(x+side*2.95,y+1.03,.55,.42,edge)
      }
      oval(x,y-2.75,.52,.43,edge)
    }
    oval(x-1.14,y+.5,.37,.52,edge)
    oval(x+1.14,y+.5,.37,.52,edge)
    oval(x,y+1.50,.41,.26,edge)
  }
  for(const [i,y] of [36,69,106].entries()) {
    const left=i===1?18:i===2?14:6
    mascot(left,y,i!==0)
    mascot(left+7,y+2,i===0)
    const x=i===0?24:i===1?8:5
    text(['직무 준비','바로 여기!','나의'][i],x,y-3,2.9,'#493542')
    text(['SSC!','4.18기념관','미래를'][i],x,y+2,3.5,'#74324c')
    text(i===1?'3층':'♡',x,y+7,3.8,'#974d67')
  }
  text('취업은 SSC | Student Success Center',16,125,3.1,'#414a59')
}
