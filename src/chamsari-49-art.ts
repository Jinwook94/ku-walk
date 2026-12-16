// Original illustration for the tiled end wall. Coordinates are in metres.
export function chickenArt(c:CanvasRenderingContext2D){
  let seed=493
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const disc=(x:number,y:number,r:number,fill:string|CanvasGradient)=>{
    c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  const shade=(x:number,y:number,r:number,a:string,b:string)=>{
    const g=c.createRadialGradient(x-r*.243,y-r*.293,.02*r,x,y,r)
    g.addColorStop(0,a);g.addColorStop(1,b)
    disc(x,y,r,g)
  }
  c.fillStyle='#3f241c';c.fillRect(0,0,3.72,2.64)
  for(let i=0;i<580;i++){
    c.fillStyle=i%2?'#fbbb7324':'#1e040550'
    c.fillRect(random()*3.72,random()*2.64,random()*.95,.002+random()*.014)
  }
  for(const [x,y,r] of [[.37,1.48,.723],[1.913,1.409,.961],[3.56,2.379,.673]]){
    disc(x+.081,y+.08,r,'#1e0a09aa')
    shade(x,y,r,'#ebd7be','#9a7d61')
    shade(x,y,r*.94,'#3e1c0d','#5e321a')
    for(let i=0;i<27;i++){
      const t=random()*6.283,a=Math.sqrt(random())*r*.72
      const u=x+a*Math.cos(t),v=y+a*Math.sin(t),s=r*(.13+.113*random())
      shade(u,v,s,'#e69941','#6c2811')
      for(let j=0;j<94;j++){
        const angle=random()*6.283,l=Math.sqrt(random())*s
        const dx=l*Math.cos(angle),dy=l*Math.sin(angle)
        disc(u+dx,v+dy,s*(.034+.11*random()),['#ffcd7da6','#d57b28bb','#932c0daa','#62200da9'][Math.min(3,Math.floor((1+dy/s)*1.43+random()))])
      }
    }
    for(let j=0;j<85;j++){
      const a=random()*6.283,t=Math.sqrt(random())*r*.788
      c.fillStyle=j%4?'#ffdf96':'#697631'
      c.fillRect(x+Math.cos(a)*t,y+Math.sin(a)*t,.032,.013)
    }
  }
  for(const [x,y] of [[.789,.457],[2.584,.293],[3.198,1.055]]){
    disc(x+.092,y+.07,.382,'#130d09aa')
    shade(x,y,.356,'#fbf0d0','#8a654a')
    shade(x,y,.311,'#d48317','#78421c')
    shade(x,y-.03,.266,'#fffcf4','#e6dccb')
    for(let j=0;j<80;j++){
      const a=random()*6.283,t=Math.sqrt(random())*.254
      disc(x+Math.cos(a)*t,y-.03+Math.sin(a)*t,.013*random(),'#cdb0856a')
    }
  }
  c.fillStyle='#140c164d';c.fillRect(0,0,3.72,2.64)
}
