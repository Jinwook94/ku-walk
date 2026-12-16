import { bannerContact } from './ku-banner-contact'
// Two atlas cells per side keep the smaller Hangul legible across the long cloth.
function pair(title:string,id:string){
  return [0,1].map(i=>({text:title,ink:'#333230',artwork:'international-cloth-'+id+i}))
}
const [paperL,paperR]=pair('2012학년도 일반대학원 우수논문 공모','paper')
const [foodL,foodR]=pair('먹거리 위험성과 한국 농업의 길','food')
const [newsL,newsR]=pair('5월 주재현 JFKN','news')
const [cultureL,cultureR]=pair('최광식 장관, 한류 3.0 시대를 말하다','culture')
const [contactL,contactR]=pair(bannerContact,'contact')
const contactBack={text:bannerContact,ink:'#91213d',artwork:'international-cloth-back0'}
export const internationalClothSigns={contactBack,paperL,paperR,foodL,foodR,newsL,newsR,cultureL,cultureR,contactL,contactR}

export function drawInternationalCloth(ctx:CanvasRenderingContext2D,key:string){
  const id=key.slice('international-cloth-'.length,-1)
  const ink='#353137',white='#f9f8f4',maroon='#91213d'
  ctx.beginPath()
  ctx.rect(0,0,128,32)
  ctx.clip()
  ctx.translate(3.456-(key.endsWith('1')?121.088:0),1.28)
  ctx.scale(242.176/272,.92)
  function rect(x:number,y:number,w:number,h:number,fill:string){
    ctx.fillStyle=fill
    ctx.fillRect(x,y,w,h)
  }
  function text(t:string,x:number,y:number,size:number,color:string,max:number,weight=700){
    ctx.font=weight+' '+size+'px "Apple SD Gothic Neo",sans-serif'
    ctx.fillStyle=color
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText(t,x,y,max)
  }
  function wedge(x:number,y:number,w:number,h:number,color:string){
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x+w,y)
    ctx.lineTo(x,y+h)
    ctx.fill()
  }
  rect(-6,-4,286,40,white)
  if(id==='back' || id==='contact'){
    if(id==='back')ctx.scale(.5,1)
    text(bannerContact,136,16,16,maroon,250)
  }else if(id==='paper'){
    wedge(272,32,-34,-38,maroon)
    rect(260,-3,16,40,maroon)
    text('KOREA',257,25,4.3,white,25)
    text('高',10,14,13,maroon,12)
    text('2012학년도 일반대학원 우수논문 공모',130,11,14,ink,222)
    text('접수기간 2012.5.1(화) ~ 5.7(월)    ·    접수장소 대학원학사지원팀 (대학원도서관 127호)',129,21,4.7,maroon,213)
    text('대학원 홈페이지 및 지식포탈 공지사항',130,27,4.2,ink,150)
  }else if(id==='food'){
    const g=ctx.createLinearGradient(0,0,0,32)
    g.addColorStop(0,'#dbecf0');g.addColorStop(.48,'#63c8e5');g.addColorStop(1,'#dcebea')
    ctx.fillStyle=g
    ctx.fillRect(-6,-4,286,40)
    text('한국농촌사회학회 · SSK 공동심포지움',136,5.6,5.9,white,213)
    for(const dy of [.8,0])text('먹거리 위험성과 한국 농업의 길',136,16.6+dy,13.7,dy?'#367e9b':'#fff7ba',244)
    text('한국농촌사회학회   ·   SSK 먹거리 지속가능성 연구팀   ·   고려대학교 한국사회연구소       후원 한국연구재단',136,27,4.3,ink,258)
  }else if(id==='news'){
    rect(-5,-3,282,35,'#221a25')
    rect(-5,-3,282,4,'#92a647')
    rect(0,1,31,30,'#e5dfd4')
    wedge(30,31,-30,-27,'#9a392a')
    text('5월',47,15,17,white,29)
    text('ABC, NBC, CBS 최신뉴스종합청취 / 뉴욕현지 생중계!',155,8.1,8.3,white,178)
    text('speaking, writing, listening, reading',128,16,5.7,white,130,400)
    rect(70,20,127,5.8,'#e4b82d')
    text('5월 2일 개강    공개강의  4/27(금), 4/30(월), 5/2(수), 5/4(금)',133,23,4.2,ink,122)
    text('주재현 JFKN',235,20,10.5,white,65)
    rect(31,26,246,7,'#ebebe8')
    text('월, 수, 금   /   오전 8시 ~ 9시 45분, 오후 5시 ~ 6시 45분     강의실 국제관 321호',152,29.3,4.2,ink,228)
  }else if(id==='culture'){
    wedge(0,32,39,-31,maroon)
    wedge(246,32,-40,-41,maroon)
    rect(240,-3,37,40,maroon)
    text('고려대학교 학문소통연구회   5월 명사초청강연 및 세미나',97,5,5.2,'#275352',162)
    text('최광식 장관,',62,15.3,12.3,ink,70)
    text('한류 3.0',128,15.3,12.3,'#b02d30',56)
    text('시대를',175,15.3,12.3,'#236796',32)
    text('말하다',209,15.3,12.3,ink,34)
    text('한류 3.0 시대의 문화정책 · 전통과 현대적 창조적 융화',128,25.4,5.3,ink,174)
    text('고려대학교',253,9,5.9,white,32)
    text('2012. 5. 3',250,18,5.4,white,38)
  }
  for(let i=0;i<272;i+=2){
    ctx.fillStyle='rgba(49,38,24,'+(.032+.028*Math.sin(i*.65))+')'
    ctx.fillRect(i,0,2,32)
  }
}
