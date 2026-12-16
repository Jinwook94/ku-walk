// The street panorama resolves paper sizes, colours and blocks of print,
// but not the copy. Do not attribute made-up statements to student groups.
export function drawGateNotices(ctx:CanvasRenderingContext2D,art:string) {
  ctx.scale(1,.3125)
  const blue=art==='gate-flyers-blue',crimson=art==='gate-flyers-crimson'
  const inks=['#391f28','#5f87a8','#ac3843','#313345','#c69f55','#353234','#684674']
  function rect(x:number,y:number,w:number,h:number,color:string) {
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
  }
  function page(x:number,y:number,w:number,h:number,n:number) {
    const ink=inks[n%inks.length]
    rect(x+.7,y+1,w,h,'#201f2080')
    rect(x,y,w,h,n%4===2?'#ede4cf':'#f3f1eb')
    if(n%3===0){
      rect(x,y,w,h*.48,ink)
      ctx.fillStyle='#f3ebde'
      ctx.beginPath()
      ctx.arc(x+w*.52,y+h*.23,Math.min(w*.27,h*.18),0,Math.PI*2)
      ctx.fill()
      rect(x+w*.24,y+h*.32,w*.53,h*.05,ink)
    }else{
      rect(x+1,y+2,w-2,h*.08,ink)
      rect(x+w*.15,y+h*.22,w*.7,h*.2,n%2?'#cddade':ink)
    }
    for(let j=0;j<6;j++)rect(x+1.5,y+h*(.55+j*.067),w*(.64+.18*Math.sin(j*3+n)),h*.024,j===0?ink:'#807975')
    rect(x+w*.4,y-.6,w*.2,2,'#d7d1bc')
  }
  if(art.startsWith('gate-flyers-woodang-')){
    // Lavender boards in the plaza. The posters are on the right of the first board.
    rect(0,0,128,103,'#c5bddb')
    if(art.endsWith('-a')){
      page(55,12,27,62,1)
      page(88,9,29,73,2)
      rect(58,25,21,24,'#81bbce')
      rect(91,21,23,22,'#b58791')
    }else if(art.endsWith('-b')){
      page(32,16,29,66,6)
      page(66,11,28,63,3)
    }else{
      page(10,8,27,64,4)
      page(42,12,25,62,2)
      page(88,10,29,66,1)
    }
    return
  }
  if(art==='gate-flyers'){
    rect(1,2,126,98,'#f6f3ec')
    for(let i=0;i<7;i++)for(let j=0;j<9;j++){
      const x=7+i*9,y=10+j*9
      for(let k=0;k<4;k++)rect(x+Math.sin(i+j+k)*1.7,y+k*1.39,3+Math.cos(j*k)*1.8,1,'#48433f')
    }
    for(let j=0;j<12;j++)rect(77,15+j*5,39-7*(j%4),j===0?3:1.2,j===0?'#25242b':'#807770')
  }else{
    for(let i=0;i<6;i++){
      const x=i*21+1,n=(blue?1:4)+i
      const y=3+(i*7%13)
      page(x,y,20,37,n)
      page(x+.3,y+38,20,41,n+2)
      if(i%2===0)page(x+4,69,18,32,n+1)
    }
    if(crimson)page(43,6,39,55,2)
    if(blue)page(21,2,28,50,1)
  }
}
