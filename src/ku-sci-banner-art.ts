import { bannerContact } from './ku-banner-contact'
import {sections,type Print} from './ku-sci-banners'

// Draw in one print coordinate system, then clip at the four cloth folds.
// November 2025 east gate and May 2026 north walk / anniversary flags.
export function bannerArt(c:CanvasRenderingContext2D,name:Print,section:number,
  x:number,y:number,width:number,height:number){
  c.save()
  const dx=Math.round(width*.027),dy=Math.round(height*.042)
  c.translate(x+dx,y+dy)
  c.beginPath()
  c.rect(0,0,width-2*dx,height-2*dy)
  c.clip()
  c.scale((width-2*dx)*sections/960,(height-2*dy)/90)
  c.translate(-section*960/sections,0)
  c.textAlign='center'
  c.textBaseline='middle'
  const wine='#782338',white='#fff8f2',black='#222333',gold='#b99048'
  function fill(color:string|CanvasGradient,x=0,y=0,w=960,h=90){
    c.fillStyle=color
    c.fillRect(x,y,w,h)
  }
  function grad(...colors:string[]){
    const g=c.createLinearGradient(0,0,960,0)
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
    fill(g)
  }
  function text(str:string,x:number,y:number,size:number,w:number,color=black,weight=800){
    c.font=weight+' '+size+'px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
    c.fillStyle=color
    c.fillText(str,x,y,w)
  }
  function swoop(color:string){
    c.fillStyle=color
    c.beginPath()
    c.moveTo(0,0);c.lineTo(90,0);c.quadraticCurveTo(93,58,180,90);c.lineTo(0,90);c.fill()
    c.strokeStyle='#ffffff9c';c.lineWidth=2;c.stroke()
  }
  function seal(x:number,y:number,color:string){
    c.save()
    c.translate(x,y)
    c.beginPath()
    c.moveTo(-24,-25);c.lineTo(24,-25);c.quadraticCurveTo(25,18,0,28)
    c.quadraticCurveTo(-25,18,-24,-25);c.closePath()
    c.strokeStyle=color;c.lineWidth=2;c.stroke()
    fill(color,-23,-8,46,2)
    text('KOREA',0,-16,11,42,color)
    text('KU',0,6,20,33,color,900)
    c.restore()
  }
  switch(name){
    case 'notice':
      grad('#f0e3f2','#fffefd','#ece8ee')
      swoop('#ae5884');seal(128,36,wine)
      text('고려대학교',486,23,28,600,black)
      fill('#af5a72',220,43,559,29)
      text('K O R E A    U N I V E R S I T Y',500,58,18,525,white)
      text('120',865,26,33,80,wine)
      break
    case 'ideas':
      grad('#e9c1cb','#fff0e9','#f4d4dc')
      seal(57,38,wine)
      text('2025 제5회 학부대학 에세이 공모전',465,32,48,731,wine,900)
      text('고려대학교 학부대학     |     2025학년도 2학기     ·     일반 부문    /    외국인 부문',451,69,18,774,'#523243')
      c.save();c.translate(866,51);c.rotate(-.3)
      for(let i=0;i<3;i++)fill(['#a64d69','#cc8e9b','#fffafa'][i],-41+i*7,-35+i*3,77,58)
      text('Essay',10,0,22,64,wine);c.restore()
      break
    case 'prize':
      fill('#fcfcfb')
      for(const x of [82,878]){
        for(const side of [-1,1])for(let i=-4;i<=4;i++){
          c.beginPath();c.ellipse(x+side*(48-i*i),45+i*8,6,2.3,side*.9,0,Math.PI*2)
          c.fillStyle=gold;c.fill()
        }
        text(x===82?'경':'축',x,47,40,40,gold)
      }
      text('고려대학교 전기전자공학부 이인규 교수님',480,16,18,630)
      text('제70회 대한민국학술원 학술상 (공학부문) 수상',480,46,34,658)
      text('고려대학교 공과대학',480,76,16,440,wine)
      break
    case 'eastContact':
    case 'slopeContact':
      fill(white)
      text(bannerContact,480,45,54,890,wine)
      break
    case 'civil':
    case 'tech': {
      const tech=name==='tech',ink=tech?white:black
      grad(...(tech?['#411321','#8a3242','#591630']:['#ebdfed','#fff','#f6ece9']))
      swoop(tech?'#42132b':'#982f51');seal(48,44,white)
      text(tech?'2025년 행정고시 기술직렬 최종합격을 축하합니다':'2025년 5급 행정고시 (기술직) 최종합격을 축하합니다',525,25,37,817,ink,900)
      text(tech?'고려대학교 공과대학':'생명과학대학 고시실',527,59,22,680,ink)
      text('K O R E A    U N I V E R S I T Y',530,79,11,660,ink)
      break
    }
    case 'startup':
      fill('#f5f1f0')
      fill('#702733',0,0,104,90)
      ;['CHOO','CHOO','DAY—'].forEach((s,i)=>text(s,51,17+i*28,26,95,white,900))
      text('2025 FALL 고려대학교 학생창업가 데모데이',483,35,36,708)
      text('2025. 11. 07. (금)     서울캠퍼스     |     고려대학교 경영대학 스타트업연구원',484,66,17,700)
      // Decorative mosaic only, no active QR destination.
      for(let i=0;i<17;i++)for(let j=0;j<17;j++)
        if(Math.sin(i*128+j*317+i*j)>0)fill(black,868+4*i,8+4*j,4,4)
      break
    case 'summit':
      grad('#2853c5','#bd377e','#64247e','#98236a')
      seal(57,45,white)
      text('QS Higher Ed Summit: Asia Pacific 2025',468,23,39,734,white)
      text('Advancing Generational Potential: Skills and Purpose in the Asia Pacific',467,50,18,728,white,600)
      text('2025년 11월 4일(화) – 6일(목)    |    고려대학교 서울캠퍼스',461,75,17,700,white)
      text('120',895,42,48,105,white,900)
      break
    case 'slopeTop':
      grad('#a4b8ef','#c1ecff','#86cadd')
      seal(73,46,wine)
      text('고려대학교',440,32,39,470,'#235687')
      text('2026',701,30,41,150,'#973973')
      text('K O R E A    U N I V E R S I T Y',472,67,19,685)
      break
    case 'slopeMiddle':
      fill('#fff7e8');fill(wine,721,0,239,90)
      text('2026학년도 1학기',372,16,18,590,wine)
      text('총장님과의 대화',372,57,55,605,'#491827',900)
      text('6월 2일 (화) 16:00',839,33,22,211,white)
      text('SK미래관 512·513호',839,61,18,217,white)
      break
    case 'pennant':
      grad('#87162e','#c42f51','#f0b6ce','#fffafa')
      c.translate(0,90);c.rotate(-Math.PI/2);c.scale(1,3.2)
      seal(45,39,white)
      text('개교 121주년',45,106,16,85,white)
      text('기념식 및',45,130,16,78,white)
      text('고대인의 날',45,154,16,83,white)
      text('2026. 5. 5.',45,211,12,79,wine)
      text('고려대학교',45,267,10,70,wine)
      break
  }
  c.restore()
}
