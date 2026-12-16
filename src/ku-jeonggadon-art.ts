export const jeongSigns={
  jeongMain:{text:'정가돈',artwork:'jgd-main',ink:'#271a17'},
  jeongMenu:{text:'정가돈',artwork:'jgd-menu',ink:'#33211c'},
  jeongBoard:{text:'정가돈',artwork:'jgd-board',ink:'#382622'},
  jeongPoster:{text:'정가돈',caption:'수제 돈카츠',ink:'#fffbed',background:'#342d36',width:.77,height:.56},
  bamPrint:{text:'밤새출력',artwork:'jgd-print',background:'#fcda4e',ink:'#1b2856',width:2.06,height:1.16},
  bamMono:{text:'흑백',artwork:'jgd-price',ink:'#231d15'},
  bamColor:{text:'칼라',artwork:'jgd-price',ink:'#231d15'},
} as const
export function jeongArtwork(ctx:CanvasRenderingContext2D,art:string,label:{text:string,ink:string}){
  ctx.save()
  const text=(s:string,x:number,y:number,size:number,width:number,color=label.ink)=>{
    ctx.fillStyle=color
    ctx.font='900 '+size+'px "Apple SD Gothic Neo",sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText(s,x,y,width)
  }
  const oval=(x:number,y:number,a:number,b:number,tint:string)=>{
    ctx.fillStyle=tint
    ctx.beginPath()
    ctx.ellipse(x,y,a,b,0,0,2*Math.PI)
    ctx.fill()
  }
  if(art==='jgd-print'){
    ctx.fillStyle='#efd854'
    ctx.fillRect(0,0,128,18)
    ctx.fillStyle='#1e2250'
    ctx.fillRect(0,18,128,14)
    text('밤새출력',64,9,18,116,'#1e2250')
    text('02.452.3838',64,25,14,118,'#fff8e7')
  }else if(art==='jgd-price'){
    ctx.fillStyle='#f7d64c'
    ctx.fillRect(0,0,128,32)
    text('밤새출력',48,6,9,69)
    text(label.text,25,21,13,43)
    text(label.text==='흑백'?'35':'120',79,21,24,64,'#c32a33')
    text('원',118,24,9,12)
  }else if(art==='jgd-main'){
    ctx.fillStyle='#f7eddd'
    ctx.fillRect(0,0,128,32)
    oval(21,14,13,9,'#463931')
    oval(21,14,12,8,'#f7eddd')
    oval(21,16,6,3,'#6e564a')
    for(const i of [-1,1]){
      oval(21+i*6,12,1,1,'#402f22')
      oval(21+i*2,16,.7,1,'#302223')
    }
    text('돈카츠 전문점',21,27,5,31)
    text('정 가 돈',79,17,24,79)
  }else{
    ctx.translate(0,32)
    ctx.rotate(-Math.PI/2)
    const tall=art==='jgd-menu'
    if(!tall)ctx.scale(1,3)
    ctx.fillStyle=tall?'#f5e7db':'#dea965'
    ctx.fillRect(0,0,32,128)
    text('정 가 돈',16,5,6,23)
    const dishes=['등심카츠','안심카츠','치즈카츠','카레카츠','카츠동','모둠카츠']
    for(let i=0;i<(tall?6:1);i++){
      const x=tall?(i%2?22:10):16,y=tall?19+i*15:25,r=tall?8:14
      oval(x,y,r,r,'#291e1c')
      oval(x,y,r*.81,r*.81,'#7e4123')
      oval(x-r*.3,y-r*.31,r*.43,r*.38,'#eae2cb')
      oval(x+r*.45,y-r*.35,r*.25,r*.27,'#739245')
      for(let k=-2;k<=2;k++)oval(x+k*r*.27,y+r*.27,r*.119,r*(.42-.035*k*k),'#e69a42')
      if(tall)text(dishes[i],32-x,y,3.1,12)
    }
    if(tall){
      ctx.fillStyle='#452c24'
      ctx.fillRect(0,102,32,10)
      text('❮ ❮ ❮ ❮',16,107,7,29,'#f8f5ec')
      text('고려대명물',16,117,5,29)
      text('돈가스맛집',16,123,5,29)
    }
  }
  ctx.restore()
}
