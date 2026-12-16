const ink='#322726'
export const todamSigns={
  todamSmall:{text:'토담',artwork:'td-sign',ink},
  todamMenu:{text:'토담 메뉴',artwork:'td-menu',ink},
  sunnyPrice:{text:'1,400원',artwork:'td-price',ink},
  sunnyMenu:{text:'SUNNYSIDE COFFEE ROASTERS',artwork:'td-coffee',ink},
  sunnyFlag:{text:'自家焙煎',artwork:'td-flag',ink},
  bamRed:{text:'밤새출력',artwork:'td-red',ink},
} as const
export function todamArtwork(ctx:CanvasRenderingContext2D,art:string){
  ctx.save()
  const rect=(x:number,y:number,w:number,h:number,tint:string)=>{
    ctx.fillStyle=tint
    ctx.fillRect(x,y,w,h)
  }
  const oval=(x:number,y:number,w:number,h:number,tint:string)=>{
    ctx.fillStyle=tint
    ctx.beginPath()
    ctx.ellipse(x,y,w,h,0,0,Math.PI*2)
    ctx.fill()
  }
  const text=(s:string,x:number,y:number,size:number,width:number,tint=ink)=>{
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='900 '+size+'px "Apple SD Gothic Neo",sans-serif'
    ctx.fillStyle=tint
    ctx.fillText(s,x,y,width)
  }
  if(art==='td-sign'){
    rect(0,0,128,32,'#eadbd3')
    text('B1',9,25,7,13)
    text('토담',49,18,20,30)
    rect(65,12,6,6,'#aa4432')
    text('印',68,15,4,5,'#f4e6cc')
    text('김치찌개 & 깡장',81,22,5,32)
    text('02-929-0600',113,26,4,25)
    ctx.strokeStyle=ink
    ctx.lineWidth=.8
    for(let j=0;j<4;j++){
      ctx.beginPath()
      ctx.moveTo(42+j*2,3)
      ctx.lineTo(37+j*3,7)
      ctx.lineTo(50+j*2,7)
      ctx.stroke()
    }
  }else if(art==='td-red'){
    rect(0,0,128,32,'#93392e')
    rect(1,18,126,13,'#e2b54d')
    text('24시간',17,6,8,29,'#f5cb57')
    text('무인 출력',17,13,7,29,'#f5cb57')
    text('밤새출력',80,9,17,87,'#f6e2d0')
    text('010.XXXX.XXXX',64,25,14,113,'#7f392b')
  }else{
    ctx.translate(0,32)
    ctx.rotate(-Math.PI/2)
    rect(0,0,32,128,'#fff8ed')
    if(art==='td-menu'){
      rect(0,0,32,128,'#f0c545')
      rect(2,3,28,14,'#fff2d1')
      text('토담',16,10,8,20)
      for(let i=0;i<9;i++){
        const x=i%2*15+8,y=27+Math.floor(i/2)*21
        rect(x-7,y-8,14,16,'#674e42')
        oval(x,y,6.3,6.3,'#2e211c')
        oval(x,y,5.4,5.4,i%2?'#b95928':'#ca8d52')
        for(let k=0;k<9;k++)rect(x+Math.cos(k*7)*3,y+Math.sin(k*5)*3,1.5,1.3,k%3?'#e9d294':'#668839')
        text(['김치찌개','된장찌개','순두부','제육볶음','비빔밥','깡장','뚝배기','불고기','오늘의 메뉴'][i],x,y+10,2.8,14)
      }
      text('↘',24,109,9,11)
      text('B1',24,118,7,12,'#962e24')
    }else if(art==='td-price'){
      text('HAPPY HOUR',16,8,4,28)
      for(const x of [3,29])oval(x,7,2,2,'#ffab33')
      rect(1,15,30,11,'#ffcf54')
      text('아이스 커피',16,29,5,28)
      text('only iced',21,39,3,17)
      for(const x of [12,20]){
        rect(x-3,48,6,18,'#833820')
        oval(x,48,3,2,'#ba8654')
        rect(x,42,.6,9,ink)
      }
      text('1,400원',16,72,12,31,'#d62d44')
      text('SUNNYSIDE',16,107,4,28)
      text('COFFEE ROASTERS',16,113,3,29)
    }else if(art==='td-flag'){
      rect(0,0,32,128,'#436076')
      text('써니사이드커피',16,6,6,30,'#f5a57a')
      text('로스터스',16,13,5,21,'#f5a57a')
      Array.from('自家焙煎').forEach((s,i)=>text(s,16,26+i*10,8,14,'#f3e8ce'))
      oval(16,100,15,21,'#212331')
      oval(16,105,11,13,'#efd7c9')
      oval(12,97,10,5,'#262231')
      for(const x of [12,21])oval(x,106,1.2,2.4,ink)
      rect(9,115,14,12,'#b9b7a8')
    }else{
      for(const [i,s] of ['SUNNYSIDE','COFFEE','ROASTERS'].entries())text(s,16,5+i*5,5,31)
      for(let i=0;i<4;i++){
        const y=31+i*24
        rect(1,y-10,30,21,i%2?'#d4c3a1':'#977769')
        oval(16,y,11,8,'#f8ead8')
        oval(16,y,8,6,'#603121')
        oval(15,y,6,4,'#c3905f')
      }
    }
  }
  ctx.restore()
}
