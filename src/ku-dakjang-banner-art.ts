// Draw in the shared 128 × 32 sign cell. The cloth stretches to about 11:1.
export function drawDakjangBanner(ctx:CanvasRenderingContext2D,style:string,
  {text,caption,ink,background}:{text:string;caption?:string;ink:string;background?:string}) {
  ctx.beginPath()
  ctx.rect(0,0,128,32)
  ctx.clip()
  const box=(x:number,y:number,w:number,h:number,c:string)=>{
    ctx.fillStyle=c
    ctx.fillRect(x,y,w,h)
  }
  function lettering(value:string,x:number,y:number,size:number,width:number,color=ink) {
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(.38,1)
    ctx.font='800 '+size+'px system-ui, sans-serif'
    ctx.fillStyle=color
    ctx.fillText(value,0,0,width/.38)
    ctx.restore()
  }
  function polygon(color:string,...points:[number,number][]) {
    ctx.beginPath()
    for(const [x,y] of points) ctx.lineTo(x,y)
    ctx.fillStyle=color
    ctx.fill()
  }
  const cloth=background ?? '#fff'
  box(0,0,128,32,cloth)
  if(style==='dakjang-exit') {
    polygon(ink,[36,0],[92,0],[81,32],[47,32])
    for(const side of [-1,1]) {
      const x=64+side*46
      for(const offset of [30,33]) {
        const a=64+side*offset,b=a-side*11
        polygon(ink,[a,0],[a+1.6,0],[b+1.6,32],[b,32])
      }
      lettering(caption ?? '',x,7,6,32)
      lettering(side<0?'⊖ OUT':'OUT ⊖',x,21,15,32)
    }
    lettering(text,64,13,16,28,cloth)
    lettering('EXIT',64,26,6,16,cloth)
    return
  }
  const shield=()=>{
    polygon('#f1dacf',[4,6],[12,6],[12,17],[11,22],[8,27],[5,22],[4,17])
    lettering('KOREA',8,10,4,7,cloth)
    lettering('高',8,18,8,5,cloth)
  }
  switch(style) {
    case 'dakjang-contact':
      lettering(text,64,16,15,117)
      break
    case 'dakjang-tech':
      for(let i=0;i<82;i++) box(i*37%128,i*i*3%31,.43,.85,'#84bdec')
      polygon('#4878b2',[0,30],[19,3],[34,12],[19,5])
      polygon('#649be2',[93,19],[111,2],[127,9],[111,4])
      shield()
      lettering(text,55,11,15,58)
      lettering('2026',96,11,15,21,'#e5dfab')
      lettering(caption ?? '',65,24,5,88)
      break
    case 'dakjang-emart':
      lettering(text,53,10,10,101)
      for(const x of [4,49]) for(const y of [19,26]) {
        box(x,y-2,10,4,'#584226')
        box(x+12,y-.5,25,1,'#ad8630')
      }
      polygon('#f5ad53',[99,31],[109,8],[115,31])
      for(const x of [107,110]) box(x,18,.8,2,'#63432b')
      break
    case 'dakjang-lecture':
    case 'dakjang-award':
    case 'dakjang-rank': {
      shield()
      const award=style==='dakjang-award'
      polygon('#ffffff19',[105,0],[128,0],[128,32],[115,32])
      lettering(text,66,award?21:10,award?13:10,102)
      lettering(caption ?? '',66,award?7:23,award?8:6,101)
      break
    }
    case 'dakjang-career':
      box(2,4,1,24,'#7591aa')
      lettering(text,40,17,11,69)
      lettering(caption ?? '',39,6,5,66)
      if(caption) for(const y of [10,18]) {
        box(79,y,6,5,'#719ab6')
        box(87,y+1,24,1.5,'#aeafb3')
      }
      break
    case 'dakjang-degree':
      lettering(caption ?? '',48,7,7,90)
      lettering(text,49,19,11,91)
      for(const y of [6,13,20,27]) box(97,y,21,.9,'#977280')
      break
    default:
      box(0,25,128,7,'#ffffff85')
      lettering(text,64,15,12,118)
      lettering(caption ?? '',64,28,5,96)
  }
  // Folds and stitched hems stay confined to this atlas cell.
  for(let i=0;i<13;i++) {
    const x=i*10
    polygon('#0000000c',[x,0],[x+1,0],[x+3,32])
    polygon('#ffffff12',[x+1,0],[x+2,0],[x+3,32])
  }
  for(const y of [1,30]) box(0,y,128,.6,'#ffffff59')
}
