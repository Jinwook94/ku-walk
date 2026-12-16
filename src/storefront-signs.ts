import { drawInternationalCloth } from './ku-international-banners'
import { humanitiesArt } from './ku-humanities-art'
import { todamArtwork } from './ku-todam-art'
import { jeongArtwork } from './ku-jeonggadon-art'
import { bohemianArtwork } from './ku-bohemian-art'
import { sobaArtwork } from './ku-soba-art'
import { drawGateNotices } from './ku-gate-notice-art'
import { drawGodaeDiningSign } from './ku-godae-dining-sign'
import { drawMainHallFlag } from './ku-main-hall-flag-art'
import { drawCjLobbyScreen } from './ku-cj-lobby-screen'
import { drawCrimsonCounterSign } from './ku-crimson-sign-art'
import { drawCuSign } from './ku-cu-art'
import { drawPokeWindow } from './ku-poke-window-art'
import { drawLanguageAnniversaryBanner } from './ku-language-banner-art'
import { kuMarniSigns } from './ku-marni'
import { kuMammothSigns } from './ku-mammoth'
import { kuDarlingSigns } from './ku-darling'
import { kuPrintSigns } from './ku-print-house'
import { drawDakjangBanner } from './ku-dakjang-banner-art'
import { drawMemorialBanner } from './ku-memorial-banner-art'
import { drawStudentUnionBanner } from './ku-student-union-banner-art'
import { scienceCellCount, scienceLabels, scienceSlot } from './ku-sci-signs'
import { drawScienceSign } from './ku-sci-sign-art'
import { koreaUniversityLabels } from './anam-signs'
import { CanvasTexture, SRGBColorSpace } from 'three'
import type { Region, Storefront } from './geo'
import { naksLabels, neighborhoodLabels } from './neighborhood-labels'
import { storefrontColumns as columns, storefrontLayout } from './storefront-layout'

const palettes = [
  ['#742d21','#fff1d9'],
  ['#39372e','#f4e7ca'],
  ['#e4e6d8','#175747'],
  ['#293e4e','#ecf4ed'],
  ['#ece1cc','#292f32'],
]

function storefrontArtwork(ctx:CanvasRenderingContext2D,artwork:string,label:{text:string;ink:string;caption?:string;background?:string},
  x:number,y:number,width:number,height:number) {
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(width/128,height/32)
  if(artwork.startsWith('international-cloth-')){
    drawInternationalCloth(ctx,artwork)
    ctx.restore()
    return
  }
  if(artwork.startsWith('humanities-')){
    humanitiesArt(ctx,artwork)
    ctx.restore()
    return
  }
  if(artwork==='lyceum-scent' || artwork==='lyceum-shade') {
    const shade=artwork==='lyceum-shade'
    ctx.fillStyle=ctx.strokeStyle=label.ink
    ctx.lineWidth=shade?1.15:1.7
    ctx.lineCap='round'
    ctx.font='600 9px sans-serif'
    ctx.textBaseline='alphabetic'
    ctx.textAlign='left'
    ctx.fillText('CAFE',shade?31:5,shade?7:17,24)
    ctx.translate(shade?16:31,shade?9:6)
    ctx.scale(.97,shade?.89:1)
    ctx.beginPath()
    ctx.moveTo(15,0)
    ctx.lineTo(6,0)
    ctx.bezierCurveTo(-1,0,-1,9,6,9)
    ctx.lineTo(10,9)
    ctx.bezierCurveTo(17,9,17,18,10,18)
    ctx.lineTo(1,18)
    ctx.moveTo(34,0)
    ctx.bezierCurveTo(11,-3,11,21,34,18)
    ctx.moveTo(38,-4)
    ctx.lineTo(54,-4)
    ctx.moveTo(38,22)
    ctx.lineTo(54,22)
    ctx.moveTo(39,0)
    ctx.bezierCurveTo(61,-3,61,21,39,18)
    ctx.moveTo(45,9)
    ctx.lineTo(63,9)
    ctx.moveTo(60,18)
    ctx.lineTo(60,0)
    ctx.lineTo(74,18)
    ctx.lineTo(74,0)
    ctx.lineTo(94,0)
    ctx.moveTo(85,0)
    ctx.lineTo(85,18)
    ctx.stroke()
    ctx.restore()
    return
  }
  if (artwork==='wonhwa-residence') {
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='bold 26px "AppleMyungjo","Noto Serif CJK KR",serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,16,116)
    ctx.restore()
    return
  }
  if (artwork==='wonhwa-kmart') {
    const fade=ctx.createLinearGradient(0,0,0,32)
    fade.addColorStop(0,'#c8c5bf')
    fade.addColorStop(.43,'#c3847e')
    fade.addColorStop(.78,'#b3534a')
    fade.addColorStop(1,'#b36a53')
    ctx.fillStyle=fade
    ctx.fillRect(0,0,128,32)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillStyle='#a39686'
    ctx.fillRect(1,1,126,.65)
    ctx.font='700 29px Georgia,serif'
    ctx.strokeStyle='#343937'
    ctx.lineWidth=2.10
    ctx.strokeText(label.text,69,14.7,71.5)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,69,14.7,71.5)
    ctx.font='900 9px system-ui,sans-serif'
    ctx.fillStyle='#59826a';ctx.fillText('365',11.7,8.8,20)
    ctx.fillStyle='#efdbbf';ctx.fillText('성',28.4,9.6,9);ctx.fillText('북',28.4,21.8,9)
    ctx.font='800 4.8px system-ui,sans-serif'
    ctx.fillText('할인마트',11.7,18.2,20)
    for(const [index,shop] of ['야채·청과','생필품','농산물'].entries())
      ctx.fillText(shop,114.2,7.2+index*7,24)
    ctx.restore()
    return
  }
  if (artwork==='jongam-villa') {
    ctx.font='bold 17px "AppleMyungjo","Noto Serif CJK KR",serif'
    ctx.textAlign='center'
    ctx.textBaseline='alphabetic'
    ctx.fillStyle='#56463b'
    ctx.fillText(label.text,63.5,16.5,115)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,62,14.5,115)
    ctx.font='800 10px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',63,27,43)
    ctx.restore()
    return
  }
  if (artwork==='jungang-achim' || artwork==='jungang-mua' || artwork==='jungang-menu') {
    ctx.fillStyle=label.background ?? '#beaa84'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    if(artwork==='jungang-achim') {
      ctx.font='700 20px "AppleMyungjo","Noto Serif CJK KR",serif'
      ctx.fillText(label.text,64,17,119)
      ctx.font='650 5px system-ui,sans-serif'
      ctx.fillText('부대찌개 · 낙지볶음 · 전골',64,4.9,113)
      ctx.fillText('한식 전문   아침바다',64,28.5,110)
    } else if(artwork==='jungang-mua') {
      ctx.font='750 18px "AppleMyungjo","Noto Serif CJK KR",serif'
      ctx.fillText('국 수 집',64,15,75)
      ctx.font='650 6px system-ui,sans-serif'
      ctx.fillText('무 아',26,15,24)
    } else {
      ctx.font='700 7px system-ui,sans-serif'
      ctx.fillText(label.text,30,6,54)
      ctx.fillText(label.caption ?? '',92,6,54)
      const dishes=label.text==='국수류' ? ['멸치국수','비빔국수','열무국수','보쌈정식','제육정식','불고기정식'] :
        ['부대찌개','김치찌개','제육볶음','낙지볶음','불낙전골','아구찜']
      ctx.font='650 4.1px system-ui,sans-serif'
      for(const [index,menu] of dishes.entries()) {
        const col=index<3?27:91
        ctx.fillText(menu,col,14+index%3*6.8,49)
      }
    }
    ctx.restore()
    return
  }
  if (artwork==='home-n-name' || artwork==='home-n-pilates') {
    const home=artwork==='home-n-name'
    if (home && label.background) {
      ctx.fillStyle=label.background
      ctx.fillRect(0,0,128,32)
    }
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillStyle=label.ink
    if (home) {
      ctx.font='750 21px system-ui,sans-serif'
      ctx.fillText('home',50,16,55)
      ctx.fillRect(78,8,24,16)
      ctx.fillStyle=label.background ?? '#454544'
      ctx.font='800 14px system-ui,sans-serif'
      ctx.fillText('N',90,16,17)
    } else {
      ctx.font='850 23px system-ui, "Apple SD Gothic Neo", sans-serif'
      ctx.fillText(label.text,64,11,123)
      ctx.font='750 6px system-ui,sans-serif'
      ctx.fillText('NEW YORK CLASSICAL PILATES',64,25,54)
    }
    ctx.restore()
    return
  }
  if (artwork==='tlj-letters' || artwork==='tlj-blade') {
    const blade=artwork==='tlj-blade'
    if (blade) {
      ctx.fillStyle=label.background ?? '#28443a'
      ctx.fillRect(0,0,128,32)
    }
    ctx.textBaseline='alphabetic'
    const lettering=(x:number,y:number)=>{
      ctx.font='bold 28px Georgia, serif'
      ctx.fillText('TOUS',x+1,y,44)
      ctx.font='italic bold 23px Georgia, serif'
      ctx.fillText('les',x+50,y,21)
      ctx.font='bold 28px Georgia, serif'
      ctx.fillText('JOURS',x+75,y,50)
    }
    ctx.textAlign='left'
    if (!blade) {
      ctx.fillStyle='#555046'
      lettering(2,27.5)
    }
    ctx.fillStyle=label.ink
    lettering(0,24.5)
    ctx.restore()
    return
  }
  if (artwork==='seven-seongbuk-letters') {
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='950 27px system-ui,sans-serif'
    ctx.fillStyle='#393d3b'
    ctx.fillText(label.text,65,18.1,126)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,63,15.8,124)
    ctx.restore()
    return
  }
  if (artwork==='seven-seongbuk-window') {
    ctx.fillStyle='#dfddd4'
    ctx.fillRect(0,0,128,32)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='800 3.3px system-ui,sans-serif'
    for(let row=0;row<5;row++) for(let col=0;col<9;col++) {
      ctx.fillStyle=(row+col)%2?'#c2b9ae':'#b7bba9'
      ctx.fillText('7',9+col*13.7+(row%2)*2.7,4.1+row*5.86,4)
    }
    ctx.font='850 4.8px system-ui,sans-serif'
    ctx.fillStyle='#527768'
    ctx.fillText(label.text,64,15.6,29)
    ctx.restore()
    return
  }
  if (artwork==='seven-seongbuk-badge') {
    ctx.scale(4,1)
    ctx.fillStyle='#dce4da'
    ctx.fillRect(0,0,32,32)
    ctx.fillStyle='#d78a4d'
    ctx.beginPath()
    ctx.moveTo(6,5);ctx.lineTo(27,5);ctx.lineTo(21,11);ctx.lineTo(6,11);ctx.fill()
    ctx.fillStyle='#b84441'
    ctx.beginPath()
    ctx.moveTo(27,5);ctx.lineTo(27,13);ctx.quadraticCurveTo(20,17,20,26);ctx.lineTo(14,26)
    ctx.quadraticCurveTo(14,12,27,5);ctx.fill()
    ctx.fillStyle='#e0e8df'
    ctx.fillRect(5,15,23,6)
    ctx.fillStyle='#2e6144'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='900 5.7px system-ui,sans-serif'
    ctx.fillText('ELEVEN',16.5,18.45,22)
    ctx.restore()
    return
  }
  if (artwork==='godae-dining-week' || artwork==='godae-dining-blade') {
    drawGodaeDiningSign(ctx,artwork==='godae-dining-blade')
    ctx.restore()
    return
  }
  if (artwork==='ku-main-national-flag' || artwork==='ku-main-university-flag') {
    drawMainHallFlag(ctx,artwork)
    ctx.restore()
    return
  }
  if(artwork==='ku-toto-tea') {
    ctx.scale(.50,1)
    ctx.fillStyle='#dfdcd0'
    ctx.fillRect(0,0,256,32)
    ctx.strokeStyle=label.ink
    ctx.fillStyle='#e9e3d7'
    ctx.lineWidth=1.5
    ctx.beginPath()
    ctx.arc(57,16,12,0,Math.PI*2)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(49,17)
    ctx.quadraticCurveTo(57,27,65,17)
    ctx.lineTo(50,17)
    ctx.moveTo(58,17)
    ctx.lineTo(61,8)
    ctx.stroke()
    ctx.fillStyle=label.ink
    ctx.textAlign='left'
    ctx.textBaseline='middle'
    ctx.font='800 12px Arial, sans-serif'
    ctx.fillText(label.text,92,14,135)
    ctx.font='700 5.6px sans-serif'
    ctx.fillText('투투티',94,23)
    ctx.restore()
    return
  }
  if(artwork==='ku-toto-menu' || artwork==='ku-toto-notes') {
    const menu=artwork==='ku-toto-menu'
    ctx.fillStyle=menu?'#e2ddcb':'#9a896c'
    ctx.fillRect(0,0,128,32)
    ctx.textAlign='center'
    ctx.fillStyle=label.ink
    ctx.font='800 5px sans-serif'
    if(menu) ctx.fillText('투투티   밀크티 · 버블티',64,4,115)
    const swatches=['#d8cdb1','#c6ac9b','#9cb2ad','#e3d9bd','#ad9e92']
    const columns=menu?4:9,rows=menu?6:5
    for(let r=0;r<rows;r++) for(let c=0;c<columns;c++) {
      const x=4+c*(120/columns),y=(menu?6.1:2.0)+r*(25/rows)
      ctx.fillStyle=swatches[(c*7+r*3)%swatches.length]
      ctx.fillRect(x,y,menu?24:11,3.0)
      ctx.fillStyle='#6b6660'
      ctx.fillRect(x+1,y+1,menu?17:8,.44)
      ctx.fillRect(x+1,y+2.15,menu?14:7,.32)
    }
    ctx.restore()
    return
  }
  if(artwork==='ku-bongousse-sign') {
    ctx.scale(.38,1)
    ctx.fillStyle='#c1b8a7'
    ctx.fillRect(0,0,340,32)
    ctx.fillStyle='#7098a2'
    ctx.beginPath()
    ctx.ellipse(22,24,15.2,6.1,0,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#e7c7a9'
    ctx.beginPath()
    ctx.ellipse(22,14.7,12.5,11.1,0,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#8f5747'
    ctx.beginPath()
    ctx.moveTo(9.5,14.8)
    ctx.quadraticCurveTo(9,4.8,16.8,4.2)
    ctx.quadraticCurveTo(28.9,1.9,35,11.9)
    ctx.lineTo(31.5,16.5)
    ctx.lineTo(27.5,12.0)
    ctx.lineTo(20.9,15.1)
    ctx.lineTo(16.3,12.6)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle='#eee9dd'
    ctx.beginPath()
    ctx.ellipse(23,24.7,8.3,5.0,0,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#424747'
    for(const x of [18.5,26.6]) ctx.fillRect(x,16.7,1.25,1.6)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='900 23px system-ui, sans-serif'
    for(const [i,glyph] of [...label.text].entries()) {
      const x=66+43.0*i
      ctx.lineWidth=2.45
      ctx.strokeStyle='#f1dfba'
      ctx.strokeText(glyph,x,15.8)
      ctx.fillStyle=label.ink
      ctx.fillText(glyph,x,15.8)
    }
    ctx.font='700 6px Arial, sans-serif'
    ctx.fillText('BonGousse',23.5,30)
    ctx.fillText('Tel. 928-4420',287,28.7)
    ctx.restore()
    return
  }
  if(artwork==='ku-juniper-alpha') {
    const gradient=ctx.createLinearGradient(0,0,0,32)
    gradient.addColorStop(0,'#d4b858')
    gradient.addColorStop(1,'#b26349')
    ctx.fillStyle=gradient
    ctx.fillRect(0,0,128,32)
    ctx.textAlign='left'
    ctx.fillStyle=label.ink
    ctx.font='800 18px Arial, sans-serif'
    ctx.fillText('Alpha',10,15,73)
    ctx.fillStyle='#72364b'
    ctx.fillRect(86,8,22,13)
    ctx.fillStyle='#e1ce9d'
    ctx.font='italic 800 12px Arial, sans-serif'
    ctx.fillText('α',90,15)
    ctx.fillStyle='#f1dbbb'
    ctx.font='700 5.6px sans-serif'
    ctx.fillText('고대안암점  ·  지하 1층',12,26,105)
    ctx.restore()
    return
  }
  if(artwork==='ku-saramin-sign') {
    ctx.scale(.4,1)
    ctx.fillStyle='#eee7d8'
    ctx.beginPath()
    ctx.arc(16,16,11.5,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#db938f'
    ctx.beginPath()
    ctx.moveTo(8,17)
    ctx.quadraticCurveTo(16,22,24,16)
    ctx.quadraticCurveTo(23,25,19,25)
    ctx.quadraticCurveTo(16,23,13,25)
    ctx.quadraticCurveTo(9,25,8,17)
    ctx.fill()
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='800 20px system-ui, sans-serif'
    for(const [i,glyph] of [...label.text].entries()) {
      const x=39+i*23
      ctx.fillStyle='#5c5750'
      ctx.fillText(glyph,x+1.5,17.8)
      ctx.fillStyle=['#82aeba','#dd9c64','#e7c644'][i] ?? label.ink
      ctx.fillText(glyph,x,16)
    }
    ctx.fillStyle='#e6e4d5'
    ctx.fillRect(192,9,77,14)
    ctx.fillStyle='#414946'
    ctx.font='700 12px Arial, sans-serif'
    ctx.fillText('929-2857',231,16.6)
    ctx.fillStyle='#4b9cbb'
    ctx.beginPath()
    ctx.arc(288,16,13.9,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#e8f2ed'
    ctx.font='700 16px Arial, sans-serif'
    ctx.fillText('4F',288,16.7)
    ctx.restore()
    return
  }
  if(artwork==='ku-napori-sign') {
    ctx.scale(1/3,1)
    ctx.save()
    ctx.translate(29,16)
    ctx.rotate(-.36)
    ctx.fillStyle='#153946'
    ctx.strokeStyle='#eae8dc'
    ctx.lineWidth=2.4
    for(const x of [-12,12]) {
      ctx.beginPath()
      ctx.ellipse(x,0,9.9,6.0,0,0,Math.PI*2)
      ctx.fill()
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(-2,0)
    ctx.quadraticCurveTo(0,-2,2,0)
    ctx.stroke()
    ctx.restore()
    ctx.font='800 20px system-ui, sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    for(const [index,glyph] of [...label.text].entries()) {
      const x=71+30.2*index
      ctx.fillStyle='#25415d'
      ctx.fillText(glyph,x+1.6,18.7)
      ctx.fillStyle=label.ink
      ctx.fillText(glyph,x,16.7)
    }
    ctx.textAlign='left'
    ctx.font='700 6px Arial, sans-serif'
    ctx.fillStyle='#d5e8ee'
    ctx.fillText('R.G.P',349,12,28)
    ctx.fillText('콘택트렌즈',342,20,36)
    ctx.restore()
    return
  }
  if(artwork==='ku-napori-guide' || artwork==='ku-napori-campaign') {
    ctx.scale(4,1)
    ctx.fillStyle=artwork==='ku-napori-guide'?'#bbdce0':'#52949f'
    ctx.fillRect(0,0,32,32)
    ctx.fillStyle=label.ink
    ctx.font='700 3px sans-serif'
    ctx.textAlign='left'
    ctx.fillText(label.text,3,5,26)
    for(let row=0;row<5;row++) for(let col=0;col<3;col++) {
      const x=3.4+8.8*col,y=7.8+3.85*row
      ctx.fillStyle=['#668b99','#d5e3df','#f0ddd6'][(row+col)%3]
      ctx.fillRect(x,y,6.1,2.1)
      ctx.fillStyle='#244756'
      ctx.fillRect(x,y+2.55,5.5,.34)
    }
    ctx.restore()
    return
  }
  if(artwork==='ku-napori-frames') {
    for(let i=0;i<7;i++) {
      const center=9+i*18.5,y=19+(i%2)*1.4
      ctx.strokeStyle=['#302e2b','#605343','#38525b','#835446'][i%4]
      ctx.lineWidth=1.05
      for(const dx of [-3.4,3.4]) {
        ctx.beginPath()
        ctx.ellipse(center+dx,y,2.9+.25*(i%3),3.4+.26*(i%2),0,0,Math.PI*2)
        ctx.stroke()
      }
      ctx.beginPath()
      ctx.moveTo(center-1.05,y-.8)
      ctx.quadraticCurveTo(center,y-2.1,center+1.05,y-.8)
      ctx.stroke()
    }
    ctx.restore()
    return
  }
  if(artwork==='ku-salon-a-portal' || artwork==='ku-salon-a-poster') {
    if(artwork==='ku-salon-a-portal') {
      ctx.fillStyle='#444648'
      ctx.fillRect(0,0,128,32)
      ctx.textAlign='left'
      ctx.textBaseline='middle'
      ctx.fillStyle='#c0b5a3'
      ctx.font='400 6px Arial, sans-serif'
      ctx.fillText('AMOS PROFESSIONAL',7,13,62)
      ctx.fillText('CONCEPT SALON',18,20,51)
      ctx.fillStyle=label.ink
      ctx.font='400 20px Georgia, serif'
      ctx.fillText('salon a',72,17,49)
    } else {
      ctx.scale(8,32/72)
      ctx.fillStyle='#e1ded4'
      ctx.fillRect(0,0,16,72)
      ctx.textBaseline='middle'
      ctx.textAlign='center'
      ctx.fillStyle=label.ink
      ctx.font='800 3.3px sans-serif'
      ctx.fillText('살롱에이',8,7)
      ctx.font='800 5.9px sans-serif'
      for(const [i,glyph] of ['미','용','실'].entries()) ctx.fillText(glyph,8,15+i*7)
      ctx.beginPath()
      ctx.ellipse(8,38,4,5,0,0,Math.PI*2)
      ctx.fill()
      ctx.fillStyle='#f1ede4'
      ctx.font='700 5.6px Arial, sans-serif'
      ctx.fillText('2F',8,38)
      ctx.fillStyle='#8d7c95'
      ctx.fillRect(0,45,16,27)
      ctx.fillStyle='#bcadc0'
      ctx.fillRect(0,58,16,14)
      ctx.fillStyle='#ded1ca'
      for(const x of [1,6.1,11.2]) ctx.fillRect(x,48,3.7,8)
      ctx.fillStyle='#6f6574'
      for(const x of [1.8,6.9,12]) ctx.fillRect(x,54.2,2.3,3.1)
    }
    ctx.restore()
    return
  }
  if (artwork==='ku-rear-six-paiks') {
    const blue='#204981',yellow='#f3ce34'
    ctx.fillStyle=blue
    ctx.beginPath()
    ctx.arc(13,16,12.1,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle=yellow
    ctx.beginPath()
    ctx.arc(13,16,10.5,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle=blue
    ctx.beginPath()
    ctx.moveTo(3.8,24)
    ctx.quadraticCurveTo(5.8,20,10.3,19.1)
    ctx.lineTo(10.3,16.1)
    ctx.bezierCurveTo(8.2,14.7,7.5,12.5,8.2,9.7)
    ctx.bezierCurveTo(8.2,6.2,14.1,5.9,16.8,8.5)
    ctx.bezierCurveTo(18.2,10.9,17.2,14.3,15.9,16.2)
    ctx.lineTo(15.8,19)
    ctx.quadraticCurveTo(20.3,19.8,22.2,23.9)
    ctx.quadraticCurveTo(13,31.3,3.8,24)
    ctx.fill()
    ctx.strokeStyle=yellow
    ctx.lineWidth=1.1
    ctx.beginPath()
    ctx.moveTo(10.0,12.2)
    ctx.lineTo(11.3,11.6)
    ctx.moveTo(14.3,11.6)
    ctx.lineTo(15.8,12.1)
    ctx.moveTo(10.1,14.8)
    ctx.quadraticCurveTo(13.1,17.4,16.1,14.8)
    ctx.moveTo(8.7,21)
    ctx.lineTo(13,26)
    ctx.lineTo(18.1,20.9)
    ctx.stroke()
    ctx.fillStyle=blue
    ctx.font='900 24px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.strokeStyle='#f3e5a6'
    ctx.lineWidth=2.4
    ctx.strokeText(label.text,76,16.5,95)
    ctx.fillText(label.text,76,16.5,95)
    ctx.restore()
    return
  }
  if (artwork==='old-law-road-legend') {
    ctx.fillStyle=label.ink
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='750 27px system-ui, "Apple SD Gothic Neo", sans-serif'
    for(const [i,letter] of [...label.text].entries()) ctx.fillText(letter,17.5+i*31,16,27)
    ctx.restore()
    return
  }
  if (artwork==='cj-lobby-screen') {
    drawCjLobbyScreen(ctx)
    ctx.restore()
    return
  }
  if (artwork==='west-anniversary-ko' || artwork==='west-anniversary-en') {
    ctx.translate(0,32)
    ctx.rotate(-Math.PI/2)
    ctx.scale(1,128/77)
    ctx.fillStyle=label.background ?? '#902446'
    ctx.fillRect(0,0,32,77)
    ctx.fillStyle=label.ink
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    const line=(text:string,y:number,size:number)=>{
      ctx.font='bold '+size+'px sans-serif'
      ctx.fillText(text,16,y,29)
    }
    line('1946 – 2026',12,4)
    if(artwork==='west-anniversary-ko'){
      line(label.text,28,6)
      line('설립',39,6)
      line('80주년',50,7)
    } else {
      line('College of',27,5)
      line('Liberal Arts',34,5)
      line('80th',46,6)
      line('Anniversary',53,5)
    }
    line('고려대학교',68,4)
    ctx.restore()
    return
  }
  if (artwork==='language-anniversary') {
    drawLanguageAnniversaryBanner(ctx)
    ctx.restore()
    return
  }
  if (artwork==='crimson-pho' || artwork==='crimson-tokyo') {
    drawCrimsonCounterSign(ctx,artwork)
    ctx.restore()
    return
  }
  if(artwork==='lane-stencil'){
    ctx.beginPath()
    ctx.rect(2,1,124,30)
    ctx.clip()
    ctx.fillStyle=label.ink
    ctx.font='900 31px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    const pitch=117/label.text.length
    Array.from(label.text).forEach((letter,i)=>ctx.fillText(letter,5.5+pitch*(i+.5),17,pitch-.6))
    // Small breaks in the paint. Fixed positions keep the stencil stable across reloads.
    for(let i=0;i<158;i++){
      const x=64+60*Math.sin(17.32*i),y=16+14*Math.cos(2.36*i)
      ctx.clearRect(x,y,.33+.13*(i%4),.26+.09*(i%5))
    }
    ctx.restore()
    return
  }
  if (artwork.startsWith('politicalCu')) {
    drawCuSign(ctx,artwork)
    ctx.restore()
    return
  }
  if (artwork.startsWith('politicalPoke')) {
    drawPokeWindow(ctx,artwork)
    ctx.restore()
    return
  }
  if (artwork.startsWith('dakjang-')) {
    drawDakjangBanner(ctx,artwork,label)
    ctx.restore()
    return
  }
  if (artwork === 'kuMemorialSscBanner') {
    drawMemorialBanner(ctx)
    ctx.restore()
    return
  }
  if (artwork.startsWith('kuUnion')) {
    drawStudentUnionBanner(ctx,artwork,label)
    ctx.restore()
    return
  }
  if (artwork.startsWith('flower-')) {
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    if(artwork==='flower-todam'){
      ctx.fillStyle='#abc184'
      ctx.fillRect(0,0,128,32)
      ctx.fillStyle='#f5efe4'
      ctx.fillRect(1,1.2,126,29.6)
      ctx.fillStyle=label.ink
      ctx.font='italic 22px AppleMyungjo,serif'
      ctx.fillText('토 담',32,16,56)
      ctx.font='bold 12px AppleMyungjo,serif'
      ctx.fillText('김치찌개',84,11,46)
      ctx.fillText('& 깡장',104,23,39)
      ctx.fillStyle='#818f5f'
      ctx.font='bold 6px sans-serif'
      ctx.fillText('3291-0600',70,24,29)
    }else if(artwork==='flower-glass'){
      ctx.fillStyle=label.ink
      ctx.font='bold 10px Georgia,serif'
      ctx.fillText('G.STAR',64,7)
      ctx.fillText('FLOWER',64,17)
    }else{
      ctx.font='bold 31px Georgia,"Times New Roman",serif'
      ctx.fillStyle='#947749'
      ctx.fillText(label.text,65,18,123)
      ctx.fillStyle=label.ink
      ctx.fillText(label.text,64,16,123)
    }
    ctx.restore()
    return
  }
  if (artwork.startsWith('gate-flyers')) {
    drawGateNotices(ctx,artwork)
    ctx.restore()
    return
  }
  if (artwork.startsWith('chunja-')) {
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    const line=(text:string,x:number,y:number,size:number,color:string,width:number) => {
      ctx.fillStyle=color
      ctx.font=`bold ${size}px AppleMyungjo, "Noto Serif CJK KR", serif`
      ctx.fillText(text,x,y,width)
    }
    if(artwork==='chunja-age'){
      ctx.scale(10,1)
      ctx.fillStyle='#435e90'
      ctx.fillRect(0,0,13,32)
      line('본 업소는',6.4,3.1,2,'#f2efdb',10)
      line('청소년',6.4,6.2,2.3,label.ink,10)
      line('출입금지',6.4,9.2,2.3,label.ink,10)
      ctx.strokeStyle='#d24f47'
      ctx.lineWidth=1.1
      ctx.beginPath()
      ctx.arc(6.4,16.7,4.6,0,Math.PI*2)
      ctx.stroke()
      line('19',6.4,16.7,5,label.ink,7.3)
      line('신분증 확인',6.4,24.3,1.9,'#fffde8',11)
      ctx.fillStyle=label.ink
      ctx.fillRect(0,27,13,5)
      line('미성년자 금지',6.4,29.5,1.6,'#263953',11)
    }else if(artwork==='chunja-toilet'){
      ctx.scale(10,1)
      ctx.fillStyle='#9b293c'
      ctx.fillRect(0,0,13,32)
      line('춘자',4.1,3.4,3.1,label.ink,7)
      for(let i=0;i<3;i++){
        line('생일빵'[i],3.2,9+i*5,3.3,'#f1ddc7',4)
        line('화장실'[i],9.4,9+i*5,3.3,label.ink,4)
      }
      ctx.fillStyle='#3885ad'
      ctx.fillRect(0,24,13,8)
      line('←',6.4,27.7,6,'#fffbe6',10)
    }else if(artwork==='chunja-poster'){
      ctx.scale(3.2,1)
      const paper=ctx.createLinearGradient(0,26,40,1)
      paper.addColorStop(0,'#a53b46')
      paper.addColorStop(1,'#709543')
      ctx.fillStyle=paper
      ctx.fillRect(0,0,40,32)
      line('이제는',10,11,5,label.ink,18)
      line('처음처럼',21,18,5.2,label.ink,26)
      ctx.fillStyle='#365633'
      ctx.fillRect(32,14,5,16)
      ctx.fillRect(33.4,10,2.2,5)
      ctx.fillStyle='#f5f2d8'
      ctx.fillRect(32,19,5,7)
    }else if(artwork==='chunja-menu'){
      ctx.fillStyle='#eeeae1'
      ctx.fillRect(0,0,128,32)
      line('춘자',64,3,4,label.ink,46)
      ctx.fillStyle='#635a4c'
      for(let i=0;i<17;i++){
        ctx.fillRect(13,6+i*1.4,27+(i%4)*9,.38)
        ctx.fillRect(91,6+i*1.4,21,.38)
      }
    }else if(artwork==='chunja-blade'){
      ctx.scale(4,1)
      ctx.fillStyle='#722f3e'
      ctx.beginPath()
      ctx.arc(16,16,15.6,0,Math.PI*2)
      ctx.fill()
      line('춘 자',16,15,10,label.ink,24)
      line('안암동',16,23,3,label.ink,16)
    }else if(artwork==='chunja-seal'){
      ctx.scale(4,1)
      ctx.fillStyle='#e9e5da'
      ctx.beginPath()
      ctx.arc(16,16,15.8,0,2*Math.PI)
      ctx.fill()
      ctx.strokeStyle=label.ink
      ctx.lineWidth=1.15
      ctx.beginPath()
      ctx.arc(16,16,14.7,-1.2,4.85)
      ctx.stroke()
      line('春',12,12,16,label.ink,15)
      line('子',20,19,16,label.ink,13)
      line('춘자',10,23,4,label.ink,9)
      line('✦',23,9,6,'#ac7534',6)
    }else if(artwork==='chunja-board'){
      ctx.fillStyle='#813542'
      ctx.fillRect(0,0,128,32)
      line('春',12,15,15,label.ink,17)
      line('안암동',39,18,10,label.ink,32)
      line('춘 자',88,14,22,'#3c1e27',61)
      line('www.choonja.co.kr',77,27,5,label.ink,75)
    }else{
      ctx.scale(6,1)
      ctx.fillStyle='#efe9de'
      ctx.fillRect(0,0,22,32)
      line('춘자',10.6,4,4,'#a33328',15)
      line('20주년',10.6,9,5,label.ink,18)
      line('특 쏜 다',10.6,15,5,label.ink,20)
      line('3,000원',10.6,23,6,'#a33328',20)
    }
    ctx.restore()
    return
  }
  if (artwork==='jjokki-channel-lettering') {
    ctx.textBaseline='middle'
    ctx.textAlign='center'
    ctx.font='900 26px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.lineJoin='round'
    ctx.lineWidth=2.8
    ctx.strokeStyle='#343336'
    ctx.strokeText('쪼끼 쪼끼',65,17.7,122)
    ctx.fillStyle='#8c888e'
    ctx.fillText('쪼끼 쪼끼',65,18.3,119)
    ctx.fillStyle=label.ink
    ctx.fillText('쪼끼 쪼끼',63.5,15.3,119)
    ctx.restore()
    return
  }
  if (artwork==='jjokki-bina-board') {
    ctx.fillStyle='#e2ded2'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.textAlign='left'
    ctx.textBaseline='middle'
    ctx.font='900 16.5px Arial, sans-serif'
    ctx.fillText(label.text,5,10.5,103)
    ctx.fillStyle='#a64f4b'
    ctx.font='750 7.4px Arial, sans-serif'
    ctx.fillText(label.caption ?? '',8,22,92)
    ctx.fillStyle='#343536'
    ctx.font='700 5.6px system-ui, sans-serif'
    ctx.fillText('인도전통음식전문점 · 2호점',12,28.3,85)
    const dishes=['#c17653','#916247','#c68d64','#9e4e4f','#c7a87c','#9e5b42']
    for(const [i,tone] of dishes.entries()){
      const x=109+i%2*11,y=5.5+Math.floor(i/2)*10.25
      ctx.fillStyle='#eae6d4'
      ctx.beginPath()
      ctx.ellipse(x,y,4.5,4.1,0,0,Math.PI*2)
      ctx.fill()
      ctx.fillStyle=tone
      ctx.beginPath()
      ctx.ellipse(x,y,3.65,3.18,0,0,Math.PI*2)
      ctx.fill()
      ctx.fillStyle='#ccab78'
      ctx.fillRect(x-1.5,y-.9,2.85,.94)
    }
    ctx.restore()
    return
  }
  if (artwork==='dear-bread-lettering') {
    ctx.fillStyle='#262728'
    ctx.fillRect(0,0,128,32)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='bold 21px Georgia, serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,17,113)
    ctx.restore()
    return
  }
  if (artwork==='seoul-noodles-orange' || artwork==='seoul-noodles-blade') {
    ctx.fillStyle='#d8833c'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#efb96d'
    ctx.strokeRect(3,2,122,28)
    const colors=['#274962','#284a64','#39805b','#963443','#963443']
    const isBlade=artwork==='seoul-noodles-blade'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    if(isBlade) ctx.scale(4,.25)
    ctx.font='900 '+(isBlade?18:23)+'px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.lineJoin='round'
    ctx.lineWidth=1.7
    ctx.strokeStyle=label.ink
    for(const [i,letter] of Array.from(label.text).entries()){
      const x=isBlade?16:24+i*15.4
      const y=isBlade?15+i*19.1:15.4
      ctx.fillStyle=colors[i]
      ctx.strokeText(letter,x,y,19)
      ctx.fillText(letter,x,y,19)
    }
    ctx.fillStyle='#392917'
    if(isBlade){
      ctx.font='750 5.5px system-ui, sans-serif'
      ctx.fillText('냉면 주문시',16,110.5,25)
      ctx.fillText('숯불고기',16,119.0,25)
    }else{
      ctx.fillStyle='#813930'
      ctx.beginPath()
      ctx.ellipse(10.8,17,6,3,0,0,Math.PI*2)
      ctx.fill()
      ctx.font='750 5.3px system-ui, sans-serif'
      ctx.fillStyle='#392917'
      ctx.fillText('냉면 주문시 숯불고기',109,24.5,31)
    }
    ctx.restore()
    return
  }
  if(artwork.startsWith('chamsari-banner-')) {
    const isNearest=artwork==='chamsari-banner-second-place'
    const ground=ctx.createLinearGradient(0,0,128,12)
    ground.addColorStop(0,'#e88d92')
    ground.addColorStop(.12,'#ce4d55')
    ground.addColorStop(.60,'#bd313e')
    ground.addColorStop(1,'#cf4650')
    ctx.fillStyle=ground
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#f4b7b8'
    ctx.beginPath()
    ctx.moveTo(0,0)
    ctx.lineTo(15,0)
    ctx.lineTo(9,5)
    ctx.lineTo(14,11)
    ctx.lineTo(10,20)
    ctx.lineTo(14,32)
    ctx.lineTo(0,32)
    ctx.fill()
    ctx.fillStyle='#f9d0c44d'
    ctx.fillRect(0,1.2,128,.52)
    ctx.fillRect(0,30.4,128,.53)

    const headline = isNearest ? ['연세대학교, ','고연전 2등','을 축하드립니다!'] :
      artwork==='chamsari-banner-encore' ? ['고대는 ','윙크ㅋ!',' 연대는 징크ㅋ!'] :
      ['',label.text,'']
    ctx.textBaseline='middle'
    ctx.textAlign='left'
    ctx.font='900 12px system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    const lengths=headline.map(chunk=>ctx.measureText(chunk).width)
    const textSpace=92
    ctx.save()
    ctx.translate(12,label.caption ? 12.4 : 15.8)
    ctx.scale(textSpace/lengths.reduce((a,b)=>a+b,0),1)
    let at=0
    for(const [i,chunk] of headline.entries()){
      ctx.fillStyle=i===1 && (isNearest || artwork==='chamsari-banner-encore')?'#ffd167':label.ink
      ctx.fillText(chunk,at,0)
      at+=lengths[i]
    }
    ctx.restore()

    ctx.fillStyle='#f8e2d2'
    ctx.textAlign='center'
    if(label.caption){
      ctx.font='800 6px system-ui, "Apple SD Gothic Neo", sans-serif'
      ctx.fillText(label.caption,57,23.55,42)
    }
    ctx.strokeStyle='#f3b69a'
    ctx.lineWidth=.85
    ctx.beginPath()
    ctx.ellipse(116.6,14.4,6.45,10.1,0,0,Math.PI*2)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(112.7,7.4)
    ctx.lineTo(115.8,9.4)
    ctx.lineTo(118.3,8.5)
    ctx.lineTo(120.7,6.7)
    ctx.lineTo(120.4,11.4)
    ctx.quadraticCurveTo(120.5,15.5,118.1,20.3)
    ctx.lineTo(115.8,22.0)
    ctx.lineTo(113.2,16.0)
    ctx.lineTo(112.7,7.4)
    ctx.stroke()
    ctx.font='700 3.3px system-ui, sans-serif'
    ctx.fillText('고려대학교 응원단',115.8,27.6,17.9)
    ctx.restore()
    return
  }
  if (artwork === 'hanaGsCampus') {
    ctx.font = '800 24px Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#edf4ef'
    ctx.fillText('GS',41,24,46)
    ctx.fillStyle = '#6fcce8'
    ctx.fillText('25',85,24,40)
    ctx.restore()
    return
  }
  if (artwork === 'hanaPlazaGsStreet') {
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'center'
    ctx.font = '800 19px Arial, sans-serif'
    ctx.fillStyle = '#eff4ef'
    ctx.fillText('GS',45,21,37)
    ctx.fillStyle = '#60c8f0'
    ctx.fillText('25',80,21,35)
    ctx.fillStyle = '#e4e9e3'
    ctx.font = '600 5.5px Arial, sans-serif'
    ctx.fillText('Lifestyle Platform',63,28,93)
    ctx.restore()
    return
  }
  if (artwork === 'yeopsari-no-right') {
    ctx.scale(4,1)
    ctx.beginPath()
    ctx.arc(16,16,14.8,0,Math.PI*2)
    ctx.fillStyle = '#e9e7e1'
    ctx.fill()
    ctx.strokeStyle = '#b82b35'
    ctx.lineWidth = 3.2
    ctx.stroke()
    ctx.strokeStyle = '#202520'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(12,24)
    ctx.lineTo(12,14)
    ctx.quadraticCurveTo(12,11,15,11)
    ctx.lineTo(22,11)
    ctx.stroke()
    ctx.fillStyle = '#202520'
    ctx.beginPath()
    ctx.moveTo(18,7)
    ctx.lineTo(24,11)
    ctx.lineTo(18,15)
    ctx.fill()
    ctx.strokeStyle = '#b82b35'
    ctx.lineWidth = 3.1
    ctx.beginPath()
    ctx.moveTo(6,6)
    ctx.lineTo(26,26)
    ctx.stroke()
    ctx.restore()
    return
  }
  if (artwork === 'ku-gate-parking') {
    ctx.fillStyle = '#f1eee3'
    ctx.fillRect(0,0,128,32)
    ctx.scale(4,.4)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '800 18px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.fillStyle = '#a43d40'
    for (const [i,letter] of [...'주차금지'].entries()) ctx.fillText(letter,16,11+i*19)
    ctx.restore()
    return
  }
  if (artwork === 'meokgeori-vertical') {
    ctx.fillStyle = '#ddbb48'
    ctx.fillRect(0,0,128,32)
    ctx.scale(4,.25)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '900 17px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.fillStyle = '#243236'
    for (const [i,symbol] of [...'먹거리집'].entries()) ctx.fillText(symbol,21,20+i*29,18)
    ctx.font = '700 9px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.fillStyle = '#a33837'
    for (const [i,symbol] of [...'고대인의↓'].entries()) ctx.fillText(symbol,6,17+i*24,9)
    ctx.restore()
    return
  }
  if (artwork === 'meokgeori-notes') {
    ctx.fillStyle = '#e8e5db'
    ctx.fillRect(0,0,128,32)
    ctx.textAlign = 'center'
    const notes = ['또 올게요', '고대', '맛있어요', '안암', '최고', '잘 먹었습니다', '감사합니다', '화이팅']
    for (let i=0;i<37;i++) {
      ctx.save()
      ctx.translate((i*83+6)%126,(i*13+5)%33)
      ctx.rotate(((i*7)%11-5)*.077)
      ctx.font = (i%4===0 ? '700 5px' : '500 3.4px')+' cursive'
      ctx.fillStyle = ['#383c36','#3b5070','#854d49'][i%3]
      ctx.fillText(notes[i%notes.length],0,0)
      ctx.restore()
    }
    ctx.restore()
    return
  }
  const oval=(x:number,y:number,rx:number,ry:number,color:string,angle=0)=>{
    ctx.beginPath()
    ctx.ellipse(x,y,rx,ry,angle,0,2*Math.PI)
    ctx.fillStyle=color
    ctx.fill()
  }
  if (artwork === 'gaeunsa-adana') {
    ctx.fillStyle='#b82130'
    ctx.fillRect(0,0,128,32)
    ctx.textBaseline='middle'
    ctx.textAlign='center'
    ctx.font='900 17px Georgia, serif'
    ctx.fillStyle='#f1e8d2'
    ctx.fillText('ADANA',37,15,47)
    ctx.fillStyle='#eacc52'
    ctx.fillText('KEBAB',86,15,47)
    oval(113,15,7,10,'#f1e8d2')
    oval(116,15,5.2,7,'#b82130')
    ctx.fillStyle='#f1e8d2'
    ctx.font='bold 7px system-ui'
    ctx.fillText('★',119.4,15)
    ctx.restore()
    return
  }
  if (artwork === 'tea98-panda' || artwork === 'tea98-fruit') {
    if(artwork==='tea98-panda') {
      ctx.scale(4,1)
      oval(16,16,15.1,15.1,'#285a9d')
      oval(8.6,9.2,3.6,3.3,'#f1f2e8')
      oval(23.4,9.2,3.6,3.3,'#f1f2e8')
      oval(16,16.5,9.6,8.5,'#f1f2e8')
      oval(12.2,15.5,2.45,2.9,'#2c5594',.30)
      oval(19.9,15.5,2.45,2.9,'#2c5594',-.30)
      oval(16,19.2,1.4,.87,'#2c5594')
    } else {
      ctx.fillStyle='#dfd7b2'
      ctx.fillRect(0,0,128,32)
      ctx.fillStyle='#3e80a6'
      ctx.fillRect(2,1,27,22)
      ctx.fillStyle='#e2e9e5'
      ctx.font='bold 6px sans-serif'
      ctx.fillText('茶百道',15,6)
      oval(87,23.5,38,7,'#edac49')
      for(const [x,y,r] of [[73,17,9],[105,15,13],[92,21,9],[121,21,8]]) {
        oval(x,y,r,r*.42,'#eba13e',-.10)
        oval(x-2,y-1,r*.65,r*.23,'#f5c567')
      }
      oval(48,23.2,13,4.5,'#d17b47')
      oval(53,19,10.2,4,'#edaf55')
    }
    ctx.restore()
    return
  }
  const burger=(u:number,v:number,rx:number,ry:number)=>{
    oval(u,v+ry*.67,rx,ry*.40,'#c48338')
    oval(u,v+ry*.28,rx*1.01,ry*.38,'#664232')
    oval(u,v+ry*.03,rx*1.07,ry*.20,'#8b9e48')
    oval(u,v-ry*.13,rx*.94,ry*.21,'#b34e3f')
    oval(u,v-ry*.51,rx*.93,ry*.56,'#e8a852')
    for(const [x,y] of [[-.48,-.56],[-.22,-.80],[.02,-.42],[.25,-.78],[.55,-.58]]) {
      oval(u+x*rx,v+y*ry,rx*.050,ry*.049,'#f3d299')
    }
  }
  if (artwork.startsWith('td-')) {
    todamArtwork(ctx,artwork)
  } else if (artwork.startsWith('jgd-')) {
    jeongArtwork(ctx,artwork,label)
  } else if (artwork.startsWith('ku18-')) {
    bohemianArtwork(ctx,artwork,label)
  } else if (artwork.startsWith('ku17-')) {
    sobaArtwork(ctx,artwork,label)
  } else if (artwork==='elim-mega') {
    ctx.fillStyle='#b7afaa'
    ctx.fillRect(0,0,128,32)
    ctx.save()
    ctx.scale(.58,1)
    ctx.font='900 18px system-ui'
    for(const [x,word] of [[79,'MEGA'],[166,'COFFEE']] as const){
      ctx.fillStyle='#725e4c'
      ctx.fillText(word,x+1,15,65)
      ctx.fillStyle=label.ink
      ctx.fillText(word,x,14,65)
    }
    ctx.restore()
    ctx.fillStyle='#efa914'
    ctx.beginPath()
    ctx.moveTo(65,3);ctx.lineTo(77,6);ctx.lineTo(75,29);ctx.lineTo(66,29);ctx.closePath();ctx.fill()
    ctx.fillStyle='#532d18'
    ctx.font='1000 11px sans-serif'
    ctx.fillText('M',71,12,10)
    ctx.fillText('GC',70.6,23,8)
    ctx.fillStyle='#fff9e8'
    ctx.font='bold 5px sans-serif'
    ctx.fillText('B I G   S I Z E',49,26,29)
    ctx.fillText('2  S H O T',88,26,24)
  } else if (artwork==='elim-church') {
    ctx.fillStyle='#81283e'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='bold 14px sans-serif'
    ctx.fillText(label.text,64,17,62)
    ctx.font='600 4px sans-serif'
    ctx.fillText('고려대학교회',16,6,28)
    ctx.fillText('Korea University Church',16,10,28)
    ctx.fillText('www.kuchurch.org',110,6,29)
  } else if (artwork==='elim-menu') {
    ctx.fillStyle='#ebdfce'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='bold 4px sans-serif'
    ctx.fillText('MEGA COFFEE',64,3)
    for(let i=0;i<12;i++){
      const a=12+i%4*30,b=6+8*Math.floor(i/4)
      ctx.fillStyle=['#7e452b','#d5ae7d','#c87756','#58452f','#7d9052'][i%5]
      ctx.fillRect(a,b,15,5)
      ctx.fillStyle='#544034'
      ctx.fillRect(a-1,b-.5,17,.7)
      ctx.fillRect(a-2,b+6,19,.4)
    }
  } else if (artwork==='kuMarniMain') {
    ctx.fillStyle='#354d90'
    ctx.fillRect(0,10,128,12)
    ctx.fillStyle='#f2ece0'
    ctx.font='900 20px system-ui,sans-serif'
    ctx.fillText(label.text,38,15.6,70)
  } else if (artwork==='kuDaeshinMain') {
    ctx.fillStyle='#a66c83'
    ctx.fillRect(0,16,128,15)
    ctx.fillStyle='#c9c5b2'
    ctx.font='900 17px system-ui,sans-serif'
    ctx.fillText(label.text,26,15.7,48)
    ctx.fillStyle='#4c68a6'
    ctx.fillText(label.text,25.8,14.7,47)
    ctx.fillStyle='#f0ddbd'
    ctx.font='750 6.2px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',90,22.7,70)
    ctx.fillStyle='#7ea4a5'
    ctx.font='700 5.2px system-ui,sans-serif'
    ctx.fillText('www.docuplaza.com',102,28.4,49)
  } else if (artwork==='kuAcademyPoster') {
    ctx.fillStyle='#a4403b'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#e5bc86'
    ctx.lineWidth=.35
    ctx.strokeRect(1,.5,126,31)
    ctx.font='bold 7px sans-serif'
    ctx.save()
    ctx.scale(1.82,1)
    ctx.fillStyle='#591e21'
    ctx.fillText(label.text,35,6.2)
    ctx.fillStyle='#fff4d7'
    ctx.fillText(label.text,35,5.6)
    ctx.restore()
    for(const [i,title] of ['85折','80折','50元','考过退'].entries()) {
      const x=6+i*30
      ctx.fillStyle='#f6e6cd'
      ctx.fillRect(x,10,26,7)
      ctx.fillStyle='#e9b564'
      ctx.fillRect(x,17,26,1.7)
      ctx.fillStyle='#963e32'
      ctx.font='bold 6px sans-serif'
      ctx.fillText(title,x+13,13.8,24)
    }
    for(const [i,title] of ['雅思','托福','专业','TOPIK'].entries()) {
      const x=6+i%2*30,y=20+Math.floor(i/2)*5.3
      ctx.fillStyle='#ebc389'
      ctx.fillRect(x,y,27,4.8)
      ctx.fillStyle='#382628'
      ctx.font='bold 4.4px sans-serif'
      ctx.fillText(title,x+13,y+2.6)
    }
    // Decorative marks only, no live QR destination.
    for(const x of [69,96]) {
      ctx.fillStyle='#f2e5df'
      ctx.fillRect(x,20,22,10)
      ctx.fillStyle='#55474a'
      for(let i=0;i<11;i++) for(let j=0;j<11;j++) {
        if((i*13+j*7+i*j)%9<4) ctx.fillRect(x+2+i*1.62,21+j*.71,1.62,.71)
      }
    }
  } else if (artwork==='kuDaeshinVinyl') {
    ctx.fillStyle='#eee5d9'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#a85370'
    ctx.fillRect(0,0,128,5.4)
    ctx.fillRect(0,27.5,128,4.5)
    ctx.fillStyle=label.ink
    ctx.font='900 12px system-ui,sans-serif'
    ctx.fillText(label.text,64,13.5,117)
    ctx.font='750 5.7px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',64,22.6,113)
  } else if (artwork==='kuPedestrianPriority') {
    ctx.fillStyle='#1c6ba9'
    ctx.fillRect(0,0,128,32)
    ctx.beginPath()
    ctx.strokeStyle='#e1e9e7'
    ctx.lineWidth=1
    ctx.strokeRect(3,1,122,29.5)
    ctx.fillStyle='#e7ece7'
    ctx.font='800 4.5px system-ui,sans-serif'
    ctx.fillText(label.text,64,26.2,114)
    oval(35,6,4.4,2,'#e7ece7')
    oval(61,11,3.5,1.6,'#e7ece7')
    ctx.lineWidth=2.1
    for (const [x,y,scale] of [[35,9,1],[61,13,.66]]) {
      ctx.beginPath()
      ctx.moveTo(x-9*scale,y+5*scale);ctx.lineTo(x,y)
      ctx.lineTo(x+8*scale,y+4*scale)
      ctx.moveTo(x,y);ctx.lineTo(x,y+7*scale)
      ctx.lineTo(x-7*scale,y+12*scale)
      ctx.moveTo(x,y+7*scale);ctx.lineTo(x+6*scale,y+12*scale)
      ctx.stroke()
    }
    for (const x of [86,106]) {
      ctx.beginPath()
      ctx.ellipse(x,14.4,7,3.1,0,0,Math.PI*2)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(86,14.4);ctx.lineTo(95,10);ctx.lineTo(102,14.4);ctx.lineTo(106,10);ctx.lineTo(106,14.4)
    ctx.stroke()
  } else if (artwork==='kuPriorityEnd') {
    ctx.fillStyle='#e9e5d6'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#26292a'
    ctx.font='800 7.4px system-ui,sans-serif'
    ctx.fillText(label.text,61,7,109)
    ctx.font='700 5.3px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',62,26,95)
    ctx.fillStyle='#ba412d'
    ctx.fillRect(29,14,54,4)
    ctx.beginPath()
    ctx.moveTo(100,16);ctx.lineTo(76,11.4);ctx.lineTo(76,21);ctx.fill()
  } else if (artwork==='kuMammothCoffee') {
    ctx.fillStyle='#e8dfcc'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#3c302f'
    ctx.fillRect(0,11,128,11)
    ctx.font='900 20px system-ui,sans-serif'
    ctx.fillStyle='#513d42'
    ctx.fillText(label.text,64.8,17.3,121)
    ctx.fillStyle='#b9b0d9'
    ctx.fillText(label.text,64,15.1,121)
  } else if (artwork==='kuDarlingVinyl') {
    ctx.fillStyle='#9eb6d2'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#2d447f'
    ctx.fillRect(0,0,128,6)
    ctx.font='700 3.9px system-ui,sans-serif'
    ctx.fillStyle='#eae9f0'
    ctx.fillText(label.text,64,3.4,118)
    ctx.fillStyle='#536780'
    ctx.font='500 4.7px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',62,18.5,113)
    ctx.fillStyle='#d8deeb'
    ctx.fillRect(16,15,8,11)
    ctx.fillRect(99,17,7,9)
  } else if (artwork==='kuDarlingAddress') {
    ctx.fillStyle='#294269'
    ctx.fillRect(0,0,128,32)
    ctx.lineWidth=.9
    ctx.strokeStyle='#e9e9e5'
    ctx.strokeRect(3,1.8,122,28.4)
    ctx.fillStyle='#f4f1e8'
    ctx.font='700 6.2px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',64,8,115)
    ctx.font='800 16px system-ui,sans-serif'
    ctx.fillText(label.text,64,22,100)
  } else if (artwork==='kuDarlingSteak' || artwork==='kuDarlingPrint' || artwork==='kuDarlingCafe') {
    const steak=artwork==='kuDarlingSteak',print=artwork==='kuDarlingPrint'
    ctx.fillStyle=steak?'#434c51':'#e3dedc'
    ctx.fillRect(0,0,128,32)
    if(steak) {
      ctx.fillStyle='#e0cdb3'
      ctx.fillRect(8,2,79,28)
      ctx.lineWidth=.52
      ctx.strokeStyle='#a46654'
      ctx.strokeRect(10,3.4,75,25.3)
      ctx.font='900 13.5px system-ui,sans-serif'
      ctx.fillStyle='#793f30'
      ctx.strokeStyle='#df9b58'
      ctx.lineWidth=.65
      ctx.fillText(label.text,48,16,70)
      ctx.strokeText(label.text,48,16,70)
      ctx.font='italic 700 6.6px Georgia,serif'
      ctx.fillStyle='#e7b6af'
      ctx.fillText('Cube Steak',106,11,35)
      ctx.fillText('Pizza & Beer',106,21,35)
    } else if(print) {
      for(const [i,ink] of ['#3076a1','#65a7a2','#f1bb6a','#b7787d','#c7555e'].entries()) {
        ctx.fillStyle=ink
        ctx.beginPath()
        ctx.moveTo(3+i*3,4)
        ctx.lineTo(5+i*4,25)
        ctx.lineTo(7+i*4,27-i*.51)
        ctx.lineTo(7+i*5,4)
        ctx.fill()
      }
      ctx.fillStyle='#29282b'
      ctx.font='900 12.8px system-ui,sans-serif'
      ctx.fillText(label.text,63,12.4,69)
      ctx.font='750 5.5px system-ui,sans-serif'
      ctx.fillText(label.caption ?? '',63,24,77)
      ctx.font='600 3.5px system-ui,sans-serif'
      ctx.fillText('옵셋인쇄 / 편집',111,11,31)
      ctx.fillText('대형칼라출력',111,19,31)
    } else {
      ctx.lineWidth=1.5;ctx.strokeStyle='#2d2b2a'
      ctx.beginPath()
      ctx.ellipse(61,8.4,9,4.2,0,0,Math.PI)
      ctx.lineTo(51,5.8);ctx.lineTo(70,5.8);ctx.stroke()
      oval(60.2,3.5,1.7,1.9,'#302e2a')
      ctx.font='900 8.5px system-ui,sans-serif'
      ctx.fillStyle='#2d2b2a'
      ctx.fillText(label.text,61,19.5,108)
      ctx.font='650 4.9px system-ui,sans-serif'
      ctx.fillText(label.caption ?? '',62,27,96)
      ctx.fillStyle='#963243'
      ctx.fillRect(113,16,5,7)
    }
  } else if (artwork==='kuRico' || artwork==='kuRicoSide') {
    const vertical=artwork==='kuRicoSide'
    if(vertical) {
      ctx.translate(0,32)
      ctx.rotate(-Math.PI/2)
    }
    const w=vertical?32:128,h=vertical?128:32
    for(const [margin,tint] of [[0,'#62c7dc'],[1.6,'#663a63'],[2.6,'#89d0da'],[3.3,label.background ?? '#b54e90']] as const){
      ctx.fillStyle=tint
      ctx.fillRect(margin,margin,w-2*margin,h-2*margin)
    }
    ctx.fillStyle='#fff1d8'
    ctx.font='bold 4px Georgia'
    ctx.fillText('RICO',vertical?16:20,vertical?20:10)
    ctx.fillText('QUEEN',vertical?16:20,vertical?25:14)
    ctx.font='bold 6px sans-serif'
    ctx.fillText('리코퀸',vertical?16:20,vertical?33:21)
    ctx.fillText('연습장',vertical?16:110,vertical?83:19)
    ctx.font='bold 4px sans-serif'
    ctx.fillText(vertical?'B1':'고대점',vertical?16:114,vertical?104:25)
    if(vertical) ctx.fillText('open',16,8)
    for(const [i,word] of ['코인','노래'].entries()) {
      ctx.save()
      ctx.translate(vertical?16:49+i*33,vertical?48+i*18:16)
      ctx.scale(vertical?.88:1.16,1)
      ctx.font='1000 14px sans-serif'
      ctx.strokeStyle='#fff0db'
      ctx.lineWidth=2.1
      ctx.strokeText(word,0,0)
      ctx.fillStyle=i?'#e47825':'#459fc3'
      ctx.fillText(word,0,0)
      ctx.restore()
    }
  } else if (artwork==='kuGongLeaf') {
    ctx.fillStyle='#872d2a'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.background ?? '#ddd2bd'
    ctx.fillRect(3,1,122,30)
    ctx.fillStyle=label.ink
    ctx.translate(0,32)
    ctx.rotate(-Math.PI/2)
    ctx.font='900 25px sans-serif'
    for(const [i,ch] of [...label.text].entries()) ctx.fillText(ch,16,23+41*i)
  } else if (artwork==='kuPrintModern' || artwork==='kuPrintGong' || artwork==='kuPrintDining') {
    const modern=artwork==='kuPrintModern',gong=artwork==='kuPrintGong'
    ctx.fillStyle=modern?'#e5d8da':gong?'#d8d2c6':'#222734'
    ctx.fillRect(0,0,128,32)
    if (modern) {
      ctx.fillStyle='#aa6078'
      ctx.font='600 4.5px Georgia,serif'
      ctx.fillText('—  Copy & Print  —',64,5.0,116)
      ctx.font='800 16px system-ui,sans-serif'
      ctx.fillText(label.text,64,15.4,119)
      ctx.font='650 4.45px system-ui,sans-serif'
      ctx.fillText(label.caption ?? '',64,27.1,113)
    } else if (gong) {
      ctx.fillStyle='#2e65ab'
      ctx.fillRect(0,7,128,19.5)
      ctx.fillStyle='#2f2d27'
      ctx.font='900 3.35px system-ui,sans-serif'
      for(const [i,pair] of ['복사','인쇄','논문','출력','제본'].entries()) {
        for(let row=0;row<2;row++) ctx.fillText(pair[row],22+i*21,1.95+3.17*row)
      }
      ctx.fillStyle='#f4efda'
      ctx.font='900 15.7px system-ui,sans-serif'
      ctx.fillText(label.text,64,16.9,117)
      ctx.fillStyle='#292825'
      ctx.font='800 4.4px system-ui,sans-serif'
      ctx.fillText(label.caption ?? '',64,29.2,120)
    } else {
      ctx.fillStyle='#e1dfda'
      ctx.fillRect(0,0,62,32)
      ctx.fillRect(64,0,18,32)
      ctx.fillStyle='#202737'
      ctx.font='italic 900 16px system-ui,sans-serif'
      ctx.fillText(label.text,31,17,58)
      ctx.font='900 4.7px system-ui,sans-serif'
      for (const [i,line] of ['SEOUL','MEAT','BALL'].entries()) ctx.fillText(line,73,9+i*7,18)
      ctx.fillStyle='#e0d9d1'
      ctx.font='700 5.9px system-ui,sans-serif'
      ctx.fillText(label.caption ?? '',105,22,43)
      ctx.fillText('2F',121,5,8)
    }
  } else if (artwork === 'kuCafeteriaMemorial') {
    ctx.fillStyle='#c6a16b'
    ctx.fillRect(0,0,128,32)
    oval(64,12,25,4.5,'#715032')
    oval(64,8,13.4,5.7,'#795539')
    oval(64,7.2,9.8,4.8,'#b78d5c')
    oval(64,4.7,13.3,2.1,'#463424')
    ctx.fillStyle='#4c3523'
    ctx.font='700 3.5px system-ui,sans-serif'
    ctx.fillText(label.text,64,17.4,107)
    for (let i=0;i<6;i++) ctx.fillRect(14,20+i*1.18,i===5?72:100,.29)
  } else if (artwork === 'kuPapaJohns') {
    ctx.fillStyle=label.ink
    ctx.font='950 23px system-ui,sans-serif'
    ctx.fillText(label.text,64,12.5,122)
    ctx.fillStyle='#f1eee0'
    ctx.fillRect(5,23,118,8)
    ctx.fillStyle='#383b34'
    ctx.font='700 7.1px system-ui,sans-serif'
    ctx.fillText(label.caption ?? '',64,27,111)
  } else if (artwork === 'kuMamaChicken') {
    ctx.fillStyle=label.ink
    ctx.font='bold 23px Georgia, serif'
    ctx.fillText(label.text,64,16,123)
  } else if (artwork === 'kuMamaBadge') {
    oval(64,16,60,15,'#dadcd4')
    ctx.fillStyle=label.ink
    ctx.font='bold 13px Georgia,serif'
    ctx.fillText(label.text,64,13,84)
    ctx.font='bold 7px Georgia,serif'
    ctx.fillText('CHICKEN',64,23,80)
  } else if (artwork === 'routineCoffee') {
    ctx.fillStyle='#f4f2e9'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='500 16px Georgia, serif'
    ctx.fillText('ROUTINE',34,16,58)
    ctx.fillText('COFFEE',96,16,54)
    for (let i=0;i<4;i++) {
      const w=7.2-i*1.35
      ctx.fillRect(64-w/2,10+i*3.3,w,1.53)
    }
  } else if(artwork==='routineMenu') {
    ctx.fillStyle='#ac4655'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='italic 16px Georgia, serif'
    ctx.fillText(label.text,64,11,112)
    ctx.font='600 7px system-ui, sans-serif'
    ctx.fillText('ROUTINE COFFEE',64,24,100)
  } else if (artwork==='routinePoster') {
    const tones=label.text.startsWith('JEJU') ? ['#273f32','#92a05e'] : label.text.startsWith('SESAME') ?
      ['#715b47','#c8a279'] : ['#32261f','#ad7554']
    ctx.fillStyle=tones[0]
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=tones[1]
    ctx.beginPath()
    ctx.moveTo(28,9)
    ctx.lineTo(100,9)
    ctx.lineTo(85,24)
    ctx.lineTo(42,24)
    ctx.closePath()
    ctx.fill()
    oval(64,9,35,2.4,'#d6c1a2')
    ctx.fillStyle=label.ink
    ctx.font='700 7px system-ui, sans-serif'
    ctx.fillText(label.text,64,28.5,117)
  } else if (artwork === 'stacked') {
    ctx.fillStyle=label.ink
    ctx.font='700 13px system-ui, sans-serif'
    ctx.translate(64,0)
  } else if (artwork === 'noBrandWordmark') {
    ctx.fillStyle=label.ink
    ctx.font='900 24px system-ui, sans-serif'
    ctx.fillText(label.text,64,16.5,120)
  } else if (artwork === 'seongyeonMark') {
    oval(64,11,13,10,'#e2d0c8')
    oval(64,11,11,8.5,'#743533')
    ctx.fillStyle='#eee3d5'
    ctx.font='900 13px system-ui, sans-serif'
    ctx.fillText(label.text,64,11)
    ctx.font='600 8px system-ui, sans-serif'
    ctx.fillText('Chinese restaurant',64,26,123)
  } else if (artwork === 'samsungWell') {
    ctx.fillStyle='#568667'
    ctx.fillRect(5,11,22,9)
    ctx.fillRect(11.5,5,9,21)
    ctx.font='850 24px system-ui, sans-serif'
    ctx.fillStyle='#437782'
    ctx.fillText('삼성',45,16,37)
    ctx.fillStyle='#eaeee3'
    ctx.fillText('웰',70,16,22)
    ctx.fillStyle='#bc454e'
    ctx.fillText('약',91,16,22)
    ctx.fillStyle='#39796d'
    ctx.fillText('국',113,16,22)
  } else if (artwork === 'seongeunOptical') {
    oval(13,15,9,11,'#dbded0')
    oval(13,15,7.5,9.5,'#5b9eb5')
    oval(32,15,9,11,'#dbded0')
    oval(32,15,7.5,9.5,'#5b9eb5')
    ctx.fillStyle='#ddbf93'
    ctx.font='900 24px system-ui, sans-serif'
    ctx.fillText(label.text,83,16.4,74)
  } else if (artwork === 'seongeunEyewear') {
    oval(33,16,25,11,'#baceca')
    oval(33,16,23,9,'#375352')
    oval(94,16,25,11,'#baceca')
    oval(94,16,23,9,'#375352')
    ctx.strokeStyle='#baceca'
    ctx.lineWidth=1.6
    ctx.beginPath()
    ctx.moveTo(57,15)
    ctx.quadraticCurveTo(64,11,70,15)
    ctx.stroke()
  } else if (artwork === 'usongKaraoke') {
    ctx.fillStyle=label.ink
    ctx.font='900 10px system-ui, sans-serif'
    ctx.translate(64,0)
    ctx.scale(6.5,1)
    for(const [i,glyph] of [...label.text].entries()) ctx.fillText(glyph,0,6+i*10)
  } else if (artwork === 'edenSubwayMenu') {
    ctx.fillStyle='#427c50'
    ctx.fillRect(0,0,128,9)
    ctx.font='900 7px system-ui, sans-serif'
    ctx.fillStyle='#f8f4e7'
    ctx.fillText(label.text,64,4.8,109)
    for(const [i,x] of [22,64,106].entries()) {
      oval(x,17.8,12.5,4.1,'#ad7943',-.08)
      oval(x,16.9,11.8,2.5,['#67864a','#96764c','#887048'][i],-.08)
      oval(x,15.2,12.1,2.2,'#ddae68',-.08)
      ctx.fillStyle='#6e7461'
      ctx.fillRect(x-10,23,20,1.2)
      ctx.fillRect(x-7,26.4,14,1.0)
    }
    ctx.scale(4.0,1)
    for (const [i,glyph] of [...label.text].entries()) ctx.fillText(glyph,0,8+i*14)
  } else if (artwork === 'dongdongBrand') {
    ctx.fillStyle='#eadcc8'
    ctx.fillRect(1,0,126,32)
    ctx.strokeStyle='#765636'
    ctx.lineJoin='round'
    ctx.lineWidth=1.05
    ctx.beginPath()
    ctx.moveTo(4,16);ctx.quadraticCurveTo(11,32,25,27)
  } else if (artwork === 'wowButcher') {
    ctx.fillStyle='#f0f0e9';ctx.fillRect(0,0,128,32)
    ctx.font='950 22px system-ui, sans-serif'
    ctx.fillStyle='#1d2b54'
    ctx.fillText('와 우',24,12.7,42)
    ctx.fillStyle='#be1829'
    ctx.fillText('정 육 식 당',84,12.7,77)
    ctx.fillStyle='#343031'
    ctx.font='700 7px system-ui, sans-serif'
    ctx.fillText('단체석 70석 완비  ·  883-1213',89,25.7,70)
  } else if (artwork === 'wowButcherVertical' || artwork === 'gopchangBlade') {
    const wow=artwork==='wowButcherVertical'
    const glyphs=[...(wow?'정육식당':'왕곱창')]
    ctx.fillStyle=wow?'#ede9e1':'#58224a';ctx.fillRect(0,0,128,32)
    ctx.fillStyle=wow?'#192947':'#f5e5e9'
    ctx.font='850 4px system-ui, sans-serif'
    ctx.fillText(wow?'와 우':'낙성대',64,3.2,107)
    ctx.fillStyle=wow?'#a5262e':'#efe1e8'
    ctx.save()
    ctx.translate(64,0)
    ctx.scale(8.9,1)
    for(const [index,glyph] of glyphs.entries()) {
      ctx.font='950 5.7px system-ui, sans-serif'
      ctx.fillText(glyph,0,7.3+index*(wow?5.1:6.45))
    }
    ctx.restore()
    ctx.font='850 4px system-ui, sans-serif'
    ctx.fillText(wow?'883-1213':'877-2534',64,29.4,110)
  } else if (artwork === 'gopchangName') {
    ctx.fillStyle='#f8e4ed'
    ctx.font='900 16.5px system-ui, sans-serif'
    ctx.fillText('낙성대',25,16,46)
    ctx.font='900 22px system-ui, sans-serif'
    ctx.fillText('왕 곱 창',91,12.5,66)
    ctx.beginPath()
    ctx.moveTo(46,10);ctx.lineTo(50,13);ctx.lineTo(56,12);ctx.lineTo(60,9)
    ctx.lineTo(58,14);ctx.lineTo(55.8,14.1);ctx.lineTo(55,22);ctx.lineTo(50.5,22);ctx.lineTo(49,14)
    ctx.fill()
    ctx.font='700 6px system-ui, sans-serif'
    ctx.fillText('877-2534',110,26,32)
  } else if (artwork === 'wowGlass') {
    ctx.fillStyle='#edece4';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#527167';ctx.fillRect(0,0,128,7)
    ctx.fillStyle='#bd2930';ctx.fillRect(0,7,128,3.2)
    ctx.fillStyle='#f1e8d6';ctx.font='700 4.5px system-ui, sans-serif'
    ctx.fillText('좋은 고기가 행복한 식탁을 만듭니다',64,4.4,123)
    ctx.fillStyle='#33413a';ctx.font='900 10px system-ui, sans-serif'
    ctx.fillText('사실 때도 만족!',64,16.5)
    ctx.fillText('드실 때도 만족!',63,25.4)
  } else if (artwork === 'wowMeatPoster') {
    ctx.fillStyle='#3d2b2b';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#a62932';ctx.fillRect(0,0,128,7)
    ctx.fillStyle='#f4e5c8';ctx.font='900 5px system-ui, sans-serif'
    ctx.fillText(label.text,65,3.6,113)
    oval(64,19,54,9.3,'#d2b79b')
    oval(64,18.7,48,7.9,'#7a4a39')
    for(let index=0;index<8;index++){
      const x=23+index*10.8
      oval(x,19+Math.sin(index)*3.2,12,3.7,index%2?'#bc6661':'#9a484b',-.15)
      oval(x-2,18.9+Math.sin(index)*3.2,10,.47,'#e6b69c',-.15)
    }
  } else if (artwork === 'yeokgilMenu') {
    ctx.fillStyle='#f0e7d4';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#9e3d38'
    ctx.font='850 7px system-ui, sans-serif'
    ctx.fillText(label.text,64,5.6,121)
    ctx.fillStyle='#443733'
    ctx.font='600 4px system-ui, sans-serif'
    for(const [i,text] of ['꽃등심     안창살      모듬구이','차돌박이   구이       전골','식사류     냉면      된장찌개','포장 가능   국내산  ·  대표 메뉴'].entries()){
      ctx.fillText(text,64,12.3+i*4.7,112)
    }
  } else if (artwork === 'yeokgilSchool' || artwork === 'yeokgilSchoolWarn') {
    const warn=artwork==='yeokgilSchoolWarn'
    const shift=warn?-5:-2
    if(!warn){
      ctx.fillStyle='#e8b33b';ctx.fillRect(0,0,128,32)
    }
    ctx.fillStyle=warn?'#a82f25':'#2f4e8a'
    ctx.beginPath();ctx.moveTo(64,1+shift);ctx.lineTo(119,26+shift);ctx.lineTo(8,26+shift);ctx.closePath();ctx.fill()
    if(warn){
      ctx.fillStyle='#eeb544'
      ctx.beginPath();ctx.moveTo(64,-.7);ctx.lineTo(103,18);ctx.lineTo(25,18);ctx.closePath();ctx.fill()
    }
    ctx.fillStyle=warn?'#3d3027':'#e8e6dd'
    for(let i=0;i<3;i++) ctx.fillRect(31+i*23,19+shift,14,1.42)
    oval(64,9+shift,6,1.91,ctx.fillStyle)
    ctx.fillRect(62,11.2+shift,4,5.2)
    if(!warn){
      ctx.fillStyle='#282823'
      ctx.font='950 5.6px system-ui, sans-serif'
      ctx.fillText('어린이 보호구역',63,28.1,116)
    }
  } else if (artwork === 'yeokgilLimit') {
    ctx.strokeStyle='#e8e6d9'
    ctx.lineWidth=1.25
    ctx.beginPath();ctx.ellipse(64,16,55,14,0,0,Math.PI*2);ctx.stroke()
    ctx.fillStyle='#e8e6d9'
    ctx.font='850 22px system-ui, sans-serif'
    ctx.fillText('30',64,16.1,101)
  } else if (artwork === 'dongaFresh') {
    ctx.fillStyle='#e8ecde'
    ctx.font='650 16.5px system-ui, sans-serif'
    ctx.fillText('GS THE FRESH',71,15,103)
    ctx.font='650 6px system-ui, sans-serif'
    ctx.fillText('GS 더프레시',17,14,32)
  } else if (artwork === 'dongaAima') {
    ctx.fillStyle='#a63035'
    ctx.fillRect(3,5,25,21)
    ctx.fillStyle='#f1e1d3'
    ctx.font='800 7px system-ui, sans-serif'
    ctx.fillText('아이마',15.5,15.9,23)
    ctx.font='900 22px system-ui, sans-serif'
    ctx.fillText('회전초밥',77,12.9,88)
    ctx.font='700 6px system-ui, sans-serif'
    ctx.fillText('TAKE OUT',81,25)
  } else if (artwork === 'dongaPharmacy') {
    ctx.font='900 22px system-ui, sans-serif'
    ctx.fillStyle='#ac332a'
    ctx.fillText('365',27,16,43)
    ctx.fillStyle='#f5efdf'
    ctx.strokeStyle='#56352b'
    ctx.lineWidth=2
    ctx.strokeText('동아약국',82,16,83)
    ctx.fillText('동아약국',82,16,83)
  } else if (artwork === 'dongaUdon') {
    ctx.font='900 21px system-ui, sans-serif'
    ctx.fillStyle='#32695c'
    ctx.fillText('낙성대',40,16,57)
    ctx.fillStyle='#942f35'
    ctx.fillText('우동',78,16,32)
    ctx.fillStyle='#36312c'
    ctx.fillRect(98,8,27,15)
    ctx.fillStyle='#f1e4ce'
    ctx.font='700 8px system-ui, sans-serif'
    ctx.fillText('포장마차',111,15.6,25)
  } else if (artwork === 'phoneLove') {
    ctx.font='900 22px system-ui, sans-serif'
    for(const [i,glyph] of [...'폰&LOVE'].entries()){
      ctx.fillStyle=['#b75d9b','#2584b6','#dec43d','#dec43d','#dec43d','#dec43d'][i]
      const x=[14,38,58,77,96,115][i]
      ctx.strokeStyle='#28252b'
      ctx.lineWidth=2
      ctx.strokeText(glyph,x,16.8,22)
      ctx.fillText(glyph,x,16.8,22)
    }
  } else if (artwork === 'daemyeongParking') {
    ctx.font='900 26px system-ui, sans-serif'
    ctx.strokeStyle='#865042'
    ctx.lineWidth=2.1
    ctx.strokeText(label.text,64,16,121)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,16,121)
  } else if (artwork === 'tapeoFront' || artwork === 'tapeoMenu' || artwork === 'tapeoName') {
    const korean=artwork==='tapeoFront'
    const row=artwork==='tapeoName'
    ctx.fillStyle=label.ink
    ctx.font=row?'800 8px Georgia, serif':'750 4.4px system-ui, sans-serif'
    ctx.fillText(korean?'에스빠냐 식당':'Restaurante Español',64,row?6.8:4.0,119)
    ctx.font=row?'800 20px Georgia, serif':'850 7.4px Georgia, serif'
    ctx.fillText(korean?'엘 따뻬오':'El Tapeo',64,row?19:9.0,119)
    if(!row) {
      ctx.textAlign='left'
      ctx.font='700 3.5px system-ui, sans-serif'
      const lines=korean?['하몽','빠에야','따빠스','상그리아','발렌시아','생맥주']:['Jamón','Paella','Tapas','Sangría','Agua de Valencia','Cerveza']
      for(const [index,line] of lines.entries()) ctx.fillText(line,korean?25:23,13.7+index*3.0)
      ctx.textAlign='center'
    }
  } else if (artwork === 'bongcheonSteel') {
    ctx.fillStyle='#597b9c'
    ctx.font='850 19px system-ui, sans-serif'
    ctx.fillText('스텐',24,14,40)
    ctx.fillText('공사전문',97,14,58)
    ctx.fillStyle='#a76257'
    ctx.fillText('샷시',58,14,32)
    ctx.font='600 4.5px system-ui, sans-serif'
    ctx.fillText('건축 · 금속 인테리어',64,26,115)
  } else if (artwork === 'naksWBar') {
    ctx.fillStyle='#99c8cb'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#c7528b'
    ctx.lineWidth=2
    ctx.strokeRect(2,2,124,28)
    ctx.fillStyle='#586284'
    ctx.font='900 22px system-ui, sans-serif'
    ctx.fillText('W BAR',46,15,77)
    ctx.fillStyle='#ab527a'
    ctx.font='800 9px system-ui, sans-serif'
    ctx.fillText('더블유 바',105,15,36)
    ctx.font='700 5px system-ui, sans-serif'
    ctx.fillText('3F',102,24,30)
  } else if (artwork === 'blueRealtyMain' || artwork === 'blueRealtyCorner') {
    const main=artwork==='blueRealtyMain'
    ctx.fillStyle='#214568'
    ctx.font=main?'850 21px system-ui, sans-serif':'850 10px system-ui, sans-serif'
    if(main) ctx.fillText('낙성대',27,13.4,39)
    else for(const [i,glyph] of [...'낙성대'].entries()) ctx.fillText(glyph,12,6+i*10,20)
    ctx.fillStyle='#ac2e42'
    ctx.font='900 22px system-ui, sans-serif'
    if(main){
      ctx.fillText('부동산',61,13,32)
      ctx.font='900 20px system-ui, sans-serif'
      ctx.strokeStyle='#294045'
      ctx.lineWidth=1.8
      ctx.strokeText('888–0909',104.5,14,41)
      ctx.fillStyle='#e7db63'
      ctx.fillText('888–0909',104.5,14,41)
      ctx.fillStyle='#335d7d'
      ctx.font='700 5px system-ui, sans-serif'
      ctx.fillText('공인중개사 사무소',85,25.6,67)
    } else {
      ctx.fillText('부 동 산',73,8.2,103)
      ctx.font='950 16px system-ui, sans-serif'
      ctx.strokeStyle='#23434f'
      ctx.lineWidth=2.0
      ctx.strokeText('888–0909',74,23,98)
      ctx.fillStyle='#e7da63'
      ctx.fillText('888–0909',74,23,98)
    }
  } else if (artwork === 'blueRealtyListings') {
    for(let row=0;row<3;row++) for(let column=0;column<5;column++){
      const left=3+column*24.9,top=2+row*10
      ctx.fillStyle='#e7e8dd'
      ctx.fillRect(left,top,22.8,8.9)
      ctx.fillStyle='#4f7881'
      ctx.fillRect(left+1.1,top+.8,20.6,1.4)
      for(let j=0;j<3;j++){
        ctx.fillStyle=j===0?'#8b9390':'#b2b7b1'
        ctx.fillRect(left+1.9,top+3.1+j*1.53,18.4-j*1.5,.49)
      }
    }
  } else if (artwork === 'bluePhotoDirectory') {
    ctx.fillStyle='#e4e5d1'
    ctx.fillRect(0,0,128,32)
    const items=['낙성대 사진관','증명사진','여권 비자','사진 인화','필름 스캔']
    for(const [i,word] of items.entries()){
      ctx.fillStyle=['#d6bd70','#5e8168','#455f88','#d7cb63','#7e597d'][i]
      ctx.fillRect(6,1.6+i*5.9,116,5.3)
      ctx.fillStyle=i%3===0?'#333a37':'#f1e7dd'
      ctx.font='850 4.1px system-ui, sans-serif'
      ctx.fillText(word,64,4+i*5.9,111)
    }
  } else if (artwork === 'beautySunday') {
    ctx.font='800 22px system-ui, sans-serif'
    ctx.fillStyle='#403633'
    ctx.fillText(label.text,65.1,17.2,122)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,15.3,122)
  } else if (artwork === 'jangDonkkaseu') {
    ctx.fillStyle=label.ink
    ctx.font='italic 850 29px serif'
    ctx.fillText('장',22,15.2,43)
    ctx.font='italic 800 22px serif'
    ctx.fillText('돈까스',79,18.1,88)
    ctx.save()
    ctx.translate(39,5.5)
    ctx.rotate(-.24)
    ctx.fillStyle='#ba777b'
    ctx.fillRect(-4,-4.2,8,8.4)
    ctx.font='700 4.5px system-ui, sans-serif'
    ctx.fillStyle='#f0d8d0'
    ctx.fillText('수제',0,.3,7.2)
    ctx.restore()
  } else if (artwork === 'jangFood') {
    ctx.fillStyle='#d8c4ac'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#785c4b'
    ctx.font='650 6px system-ui, sans-serif'
    ctx.fillText(label.text,25,16,42)
    for(const [x,y] of [[54,18],[75,15],[96,17],[117,16]]) {
      oval(x,y,14,11,'#ece4d1')
      oval(x,y,10,7,'#b17e45',-.13)
      oval(x+4,y-5,5,2.7,'#8c925e')
      oval(x+1.5,y+4,7,2.1,'#a3663f')
    }
  } else if (artwork === 'jangMenu') {
    ctx.fillStyle='#bf9b87'
    ctx.fillRect(0,0,128,32)
    const sections=[
      ['돈까스','수제돈까스','치즈돈까스','생선까스'],
      ['냉면','물냉면','비빔냉면','냉모밀','쫄면'],
      ['덮밥','제육덮밥','오므라이스','김치볶음밥'],
      ['세트메뉴','수제돈까스 + 물냉','수제돈까스 + 비냉','수제돈까스 + 칼국수','수제돈까스 + 냉모밀'],
    ]
    for(const [column,lines] of sections.entries()){
      const x=column*32
      ctx.fillStyle='#765a50'
      ctx.fillRect(x+1,1.6,30.4,3.4)
      ctx.fillStyle='#eee0d3'
      ctx.font='700 2.8px system-ui, sans-serif'
      ctx.fillText(lines[0],x+15.5,3.3,28)
      for(const [row,name] of lines.slice(1).entries()){
        ctx.fillStyle='#40332c'
        ctx.font='600 3px system-ui, sans-serif'
        ctx.fillText(name,x+11.2,8+row*5.4,21)
        const price=column===3?'11,000':column===0&&row===0?'9,000':''
        ctx.fillText(price,x+26,8+row*5.4,10)
        ctx.fillStyle='#9e7b68'
        ctx.fillRect(x+2,10.4+row*5.4,28.5,.2)
      }
    }
  } else if (artwork === 'gukminUdon') {
    ctx.fillStyle=label.ink
    ctx.font='850 23px system-ui, sans-serif'
    ctx.fillText('국민',27,16,43)
    ctx.fillText('우동',93,16,43)
    ctx.fillRect(50,3.5,17,15.5)
    ctx.fillRect(48,4,23,2.2)
    ctx.strokeStyle='#c9c3bb'
    ctx.lineWidth=.75
    for(let j=0;j<3;j++){
      ctx.beginPath()
      const x=52+j*2.75
      ctx.moveTo(x,7)
      ctx.bezierCurveTo(x-3,10,x+3,12,x,15)
      ctx.stroke()
    }
    for(const [i,ink] of ['#a76b68','#a88076','#86997a','#9b9c79'].entries()){
      ctx.strokeStyle=ink
      ctx.beginPath()
      ctx.ellipse(59,26,7.4-i*1.3,4.4-i*.84,0,Math.PI,2*Math.PI)
      ctx.stroke()
    }
    ctx.fillStyle='#302d28'
    ctx.font='700 4px system-ui, sans-serif'
    ctx.fillText('낙성대점',116,25,18)
  } else if (artwork === 'gukminMenu') {
    ctx.fillStyle='#ece7df'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#b27779'
    ctx.lineWidth=.34
    ctx.strokeRect(.9,.85,126.2,30.1)
    ctx.fillStyle=label.ink
    ctx.font='800 4px system-ui, sans-serif'
    ctx.fillText(label.text,65,3.35,53)
    const rows=['국민우동','냉우동','돈까스','제육덮밥','순두부','국민김밥']
    for(let i=0;i<18;i++){
      const x=11+(i%6)*21.1,y=8.9+Math.floor(i/6)*8.05
      oval(x,y,7.3,2.63,'#414442')
      oval(x,y-.09,6.18,1.98,['#a4784b','#d4b08a','#b25440'][i%3])
      for (const [a,b] of [[-2.9,.40],[-.95,-.60],[.81,.59],[2.72,-.32]]){
        oval(x+a,y+b,.81,.30,i%2?'#7d874e':'#e4cd88')
      }
      ctx.fillStyle=label.ink
      ctx.font='600 2.15px system-ui, sans-serif'
      ctx.fillText(rows[i%rows.length],x,y+3.63,19)
    }
  } else if (artwork === 'finehouse') {
    ctx.fillStyle='#79a1c2'
    ctx.beginPath()
    ctx.moveTo(2,15)
    ctx.lineTo(14,3)
    ctx.lineTo(27,14)
    ctx.lineTo(27,28)
    ctx.lineTo(2,28)
    ctx.fill()
    ctx.fillStyle='#e9e5d7'
    ctx.fillRect(6,15,17,10)
    ctx.fillStyle='#69433a'
    ctx.font='700 4px system-ui, sans-serif'
    ctx.fillText('고시텔',14.5,21,14)
    ctx.fillStyle=label.ink
    ctx.font='850 21px system-ui, sans-serif'
    ctx.fillText(label.text,75,16,88)
  } else if (artwork === 'myeonName' || artwork === 'myeonMark') {
    const wordmark=artwork==='myeonName'
    ctx.save()
    ctx.translate(wordmark?17:64,16)
    ctx.scale(wordmark?.93:4,1)
    oval(0,0,14.3,14.3,'#1b1a26')
    oval(0,0,13,13,'#e8e7ee')
    ctx.fillStyle='#201e31'
    ctx.beginPath()
    ctx.moveTo(-9,3)
    ctx.lineTo(9,3)
    ctx.quadraticCurveTo(7,11,0,11)
    ctx.quadraticCurveTo(-7,11,-9,3)
    ctx.fill()
    ctx.strokeStyle='#201e31'
    ctx.lineWidth=1.1
    for(const x of [-5,-1,3]) {
      ctx.beginPath()
      ctx.moveTo(x+2,-9)
      ctx.bezierCurveTo(x-4,-5,x+4,-4,x,1)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(-7,-9)
    ctx.lineTo(9,-12)
    ctx.stroke()
    ctx.fillStyle='#ab525c'
    ctx.fillRect(6,-3,4,4)
    ctx.restore()
    if(wordmark) {
      ctx.font='800 26px serif'
      ctx.fillStyle='#777986'
      ctx.fillText('면 식 당',80.8,17.1,86)
      ctx.fillStyle=label.ink
      ctx.fillText('면 식 당',80,15.8,86)
    }
  } else if (artwork === 'saligoName') {
    ctx.fillStyle='#f0d4c1'
    ctx.fillRect(2,2,124,28)
    ctx.strokeStyle='#a78365'
    ctx.lineWidth=.55
    ctx.strokeRect(4,3,120,26)
    ctx.fillStyle=label.ink
    ctx.font='italic 750 12px serif'
    ctx.fillText('살리고',49,10.2,64)
    ctx.fillText('카레야',76,21.8,68)
    for(const [x,y] of [[112,12],[117,16],[110,20]]) oval(x,y,1.66,.76,'#b46938')
  } else if (artwork === 'saligoMenu' || artwork === 'saligoKiosk') {
    const kiosk=artwork==='saligoKiosk'
    ctx.fillStyle=kiosk?'#e9ede8':'#f0cf68'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=kiosk?'#5c74a2':'#684b2e'
    ctx.fillRect(2,2,124,3.3)
    for(const [i,meal] of ['카레','카레우동','규동','카츠동','소고기우동','계란 카레'].entries()) {
      const x=33+(i%2)*63,y=8.4+Math.floor(i/2)*6.2
      oval(x,y,21,2.55,'#ebe5d2')
      oval(x-3,y,15.3,1.72,'#a16429')
      oval(x+5,y+.05,5.3,1.2,'#e0d7ab')
      ctx.fillStyle=label.ink
      ctx.font='750 2.6px system-ui, sans-serif'
      ctx.fillText(meal,x,y+3.2)
    }
    ctx.fillStyle=kiosk?'#a6a8be':'#95783c'
    ctx.fillRect(8,27,112,1.1)
  } else if (artwork === 'tongdakName') {
    ctx.fillStyle='#eabf3c'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#856232'
    ctx.strokeRect(1.4,1.3,125,29.4)
    for(const [x,y] of [[10,10],[21,10],[10,20],[21,20]]) {
      oval(x,y,4.76,3.75,'#f0e1b2')
      oval(x,y-.2,2.91,2.1,'#995138')
    }
    ctx.font='700 4.4px system-ui, sans-serif'
    ctx.fillStyle='#233d65'
    ctx.fillText('옛날 통닭',40,8.2)
    ctx.fillText('국내산 생닭',40,24)
    ctx.fillStyle='#315477'
    ctx.fillRect(51,8.7,7.6,9.1)
    ctx.fillStyle='#fff3d2'
    ctx.font='800 6.1px system-ui, sans-serif'
    ctx.fillText('신',54.8,13.75)
    ctx.strokeStyle='#f1ac52'
    ctx.lineWidth=.69
    ctx.font='italic 900 16px serif'
    ctx.strokeText('한국통닭',93,15.3,64)
    ctx.fillStyle=label.ink
    ctx.fillText('한국통닭',93,15.3,64)
    ctx.font='650 5px system-ui, sans-serif'
    ctx.fillText('낙성대점',109,26)
  } else if (artwork === 'tongdakMenu') {
    ctx.fillStyle='#e8ce51'
    ctx.fillRect(0,0,128,32)
    for(const [i,[name,price]] of [['1마리','5,500'],['2마리','10,000'],['3마리','14,500'],['닭똥집','6,000']].entries()) {
      ctx.fillStyle='#38496c'
      ctx.font='750 5px system-ui, sans-serif'
      ctx.fillText(name,32,5.9+i*6.6)
      ctx.fillStyle='#ae4e30'
      ctx.fillText(price,93,5.9+i*6.6)
    }
  } else if (artwork === 'tugariName') {
    ctx.fillStyle='#284a7a'
    ctx.font='650 22px system-ui, sans-serif'
    ctx.fillText('24시',29,16.5,43)
    ctx.fillStyle='#bc4637'
    ctx.font='650 25px system-ui, sans-serif'
    ctx.fillText('투 가 리',86,16.3,74)
  } else if (artwork === 'tugariWindow') {
    ctx.translate(64,0)
    ctx.scale(3.55,1)
    ctx.font='800 5.9px system-ui, sans-serif'
    ctx.lineWidth=.52
    ctx.strokeStyle='#eee6d7'
    for(const [i,glyph] of ['24시','투','가','리'].entries()) {
      ctx.fillStyle=i ? '#ad4036' : '#385c82'
      ctx.strokeText(glyph,0,5+i*7.5)
      ctx.fillText(glyph,0,5+i*7.5)
    }
  } else if (artwork === 'tugariBoard') {
    ctx.fillStyle='#eee6d7'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#857968'
    ctx.lineWidth=.7
    ctx.strokeRect(6,2,116,28)
    ctx.fillStyle='#383633'
    ctx.font='750 6.4px system-ui, sans-serif'
    ctx.fillText('투가리',64,6,94)
    for(let y=11;y<27;y+=2.5) {
      ctx.fillRect(16,y,60+(y*5)%21,.42)
      ctx.fillRect(95,y,13,.42)
    }
  } else if (artwork === 'tugariMenu') {
    const dishes=[['김치찌개','7,900'],['제육볶음','7,900'],['비빔밥','6,900'],['순두부찌개','6,900'],['청국장','6,900']]
    for(const [i,[dish,price]] of dishes.entries()) {
      const x=2+i*25
      ctx.fillStyle='#eeeee6'
      ctx.fillRect(x,1+i*.46,23,30)
      ctx.fillStyle=label.ink
      ctx.font='800 4.3px system-ui, sans-serif'
      ctx.save()
      ctx.translate(x+11.6,5+i*.37)
      ctx.scale(1.78,1)
      for(const [j,glyph] of [...dish].entries()) ctx.fillText(glyph,0,4.0*j)
      ctx.restore()
      ctx.fillStyle='#b64236'
      ctx.font='800 5.4px system-ui, sans-serif'
      ctx.fillText(price,x+11.6,27.0)
    }
  } else if (artwork === 'burnettName') {
    oval(64,7.8,3.5,4.9,'#b58146',.46)
    ctx.beginPath()
    ctx.moveTo(60.8,11.3)
    ctx.quadraticCurveTo(66.4,10.5,67.1,4.6)
    ctx.strokeStyle='#e4b87b'
    ctx.lineWidth=.74
    ctx.stroke()
    ctx.fillStyle=label.ink
    ctx.font='750 12px system-ui, sans-serif'
    ctx.fillText(label.text,64,17,76)
    ctx.font='650 5px system-ui, sans-serif'
    ctx.fillText('COFFEE BURNETT',64,27)
  } else if (artwork === 'burnettHours') {
    ctx.fillStyle='#273129'
    ctx.fillRect(2,2,124,28)
    ctx.fillStyle='#f2eee1'
    for(const [i,text] of ['맛있는 커피','열려있어요','09:00 – 22:00'].entries()) {
      ctx.font=(i===1?'750 ':'650 ')+'8px system-ui, sans-serif'
      ctx.save()
      ctx.translate(64,7+9*i)
      ctx.scale(2.6,1)
      ctx.fillText(text,0,0)
      ctx.restore()
    }
  } else if (artwork === 'burnettBoard') {
    ctx.fillStyle='#dadbd5'
    ctx.fillRect(3,2,122,28)
    ctx.strokeStyle='#4d504b'
    ctx.lineWidth=.535
    ctx.strokeRect(8,4,112,24)
    ctx.fillStyle='#363a30'
    ctx.font='750 7px system-ui, sans-serif'
    ctx.save()
    ctx.translate(64,8)
    ctx.scale(3,.9)
    ctx.fillText(label.text,0,0)
    ctx.restore()
    for (let y=13;y<26;y+=2) {
      ctx.fillRect(19,y,78-Math.abs(Math.sin(y*1.8))*14,.35)
      ctx.fillRect(103,y,7,.35)
    }
  } else if (artwork === 'burnettFlower') {
    ctx.fillStyle='#ebd9b3'
    ctx.fillRect(0,0,128,32)
    for(let i=0;i<17;i++) {
      const a=(i-8)*.18
      const radius=28+.4*i
      oval(64+Math.sin(a)*radius,17-Math.cos(a)*7.6,8.2,5.6,i%3===0?'#dc7e66':'#dfa074',a*.42)
    }
    ctx.fillStyle='#667e4a'
    ctx.fillRect(61,19,6,11)
    oval(48,23,16,1.6,'#7c9657',.25)
    oval(80,23,16,1.6,'#829655',-.24)
  } else if (artwork === 'burnettMountains') {
    ctx.fillStyle='#d0bca2'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#2f414e'
    ctx.beginPath()
    ctx.moveTo(0,16)
    for(let x=0;x<=132;x+=6) ctx.lineTo(x,10+3*Math.sin(x*.15)+2*Math.sin(x*.43))
    ctx.lineTo(128,32)
    ctx.lineTo(0,32)
    ctx.fill()
    ctx.strokeStyle='#c79862'
    ctx.lineWidth=1.0
    ctx.beginPath()
    ctx.moveTo(65,29)
    ctx.quadraticCurveTo(53,24,68,20)
    ctx.stroke()
  } else if (artwork === 'milhyanggi') {
    ctx.fillStyle='#365a46'
    ctx.fillRect(1,1,126,1)
    ctx.fillRect(1,30,126,1)
    ctx.font='750 5px system-ui, sans-serif'
    ctx.fillText('30년 전통',43,6.7)
    ctx.fillStyle='#a26748'
    oval(11.5,12.0,6,2.2,'#a26748')
    oval(11.5,11.1,4.7,1.3,'#eae9e3')
    ctx.fillRect(6.1,12.3,10.7,1.95)
    ctx.fillRect(8.7,14.1,5.6,1.4)
    ctx.font='700 3.6px system-ui, sans-serif'
    ctx.fillText('우리밀',11.5,20)
    ctx.font='900 16px system-ui, sans-serif'
    ctx.fillStyle='#2d4839'
    ctx.fillText('밀향기',43,17.6,49)
    ctx.fillStyle='#97392c'
    ctx.fillText('손',75,17.6,13.4)
    ctx.fillStyle='#262421'
    ctx.fillText('칼국수',103,17.6,41)
    ctx.font='740 4px system-ui, sans-serif'
    ctx.fillText('낙성대역점',112,26)
  } else if (artwork === 'milWindow') {
    for(let i=0;i<37;i++) {
      ctx.fillStyle=i%3 ? '#72988a' : '#456c60'
      ctx.fillRect(i*3.55,10+(i*7)%5,.48,17+(i*11)%5)
    }
    ctx.fillStyle='#e7eadc'
    ctx.fillRect(0,1,128,7)
    ctx.fillStyle='#284d3d'
    ctx.font='750 6.6px system-ui, sans-serif'
    ctx.fillText(label.text,64,5.1,120)
  } else if (artwork === 'milMenu') {
    const meals=['해물칼국수','바지락칼국수','들깨칼국수','수제만두','김치전']
    for(const [i,meal] of meals.entries()) {
      const u=13+25.5*i
      oval(u,14,10.5,8.4,'#533f35')
      oval(u,13.4,8.7,6.7,i%2 ? '#c98f51' : '#b29862')
      for(let j=0;j<8;j++) oval(u+Math.sin(j*8)*6,13.5+Math.cos(j*7)*3,1.4,1,j%2?'#ded1a4':'#647445')
      ctx.fillStyle=label.ink
      ctx.font='750 4.6px system-ui, sans-serif'
      ctx.fillText(meal,u,26,23)
    }
  } else if (artwork === 'milBlade') {
    oval(64,16,59,14.3,'#f1e2b5')
    oval(64,16,53,12.7,'#c18d31')
    ctx.fillStyle='#fff6d3'
    ctx.font='800 10px system-ui, sans-serif'
    ctx.translate(64,0)
    ctx.scale(3.1,1)
    ctx.fillText('밀향기',0,16,36)
  } else if (artwork === 'hyeongjeRealtor') {
    for(const [u,v,tint] of [[8,8,'#c36b2e'],[13,5,'#b74232'],[6,13,'#2a5583'],[13,14,'#548442'] ] as const) {
      ctx.fillStyle=tint
      ctx.fillRect(u,v,6,5)
    }
    ctx.fillStyle=label.ink
    ctx.font='850 16px system-ui, sans-serif'
    ctx.fillText(label.text,66,15.2,87)
    ctx.font='650 5px system-ui, sans-serif'
    ctx.fillText('www.oneroomshop.com',67,25)
    ctx.fillText('사무소',112,22)
  } else if (artwork === 'hyeongjeSkincare' || artwork === 'hyeongjeKaraoke') {
    const skincare=artwork==='hyeongjeSkincare'
    ctx.font='850 13px system-ui, sans-serif'
    ctx.fillStyle='#f2eee9'
    ctx.fillText(skincare?'유채경':'청개구리',skincare?28:64,skincare?16:9,skincare?43:100)
    ctx.fillStyle=label.ink
    ctx.fillText(skincare?'피부관리':'노 래 방',skincare?84:64,skincare?16:23,skincare?60:99)
  } else if (artwork === 'kyungdongTrainingEmblem') {
    oval(64,16,54,14.6,'#ac4851')
    oval(64,16,49,12.9,'#244777')
    oval(64,16,34,8.7,'#ebe8e4')
    ctx.fillStyle='#2c4c7e'
    ctx.font='950 12px Arial, sans-serif'
    ctx.fillText('F45',64,16,52)
    ctx.fillStyle='#f4eae7'
    ctx.font='900 4.1px Arial, sans-serif'
    ctx.fillText('TRAINING',64,5.1,58)
    ctx.fillText('NAKSEONGDAE',64,26.9,65)
  } else if (artwork === 'kyungdongF45') {
    ctx.fillStyle='#333740'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#377eb6'
    ctx.fillRect(3,5,122,14)
    ctx.fillStyle='#bc4247'
    ctx.fillRect(3,19,122,5)
    ctx.fillStyle='#f0ecdf'
    ctx.fillRect(3,24,122,2)
    ctx.fillRect(45,3,38,26)
    ctx.fillStyle='#417eaa'
    ctx.font='900 24px Arial, sans-serif'
    ctx.fillText('F45',64,16.3,34)
  } else if (artwork === 'kyungdongDaebak' || artwork === 'kyungdongDaebakBlade') {
    const blade=artwork==='kyungdongDaebakBlade'
    ctx.fillStyle='#bd5846'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#eee7df'
    ctx.fillRect(blade?8:1,blade?1:2.7,blade?112:126,blade?30:26.6)
    ctx.fillStyle=label.ink
    ctx.font='900 24px "Nanum Myeongjo","AppleMyungjo",serif'
    if(blade) {
      ctx.font='900 9px "Nanum Myeongjo","AppleMyungjo",serif'
      ctx.save()
      ctx.translate(64,0)
      ctx.scale(7,1)
      for(const [i,glyph] of [...label.text].entries()) ctx.fillText(glyph,0,5.1+i*8.0,12)
      ctx.restore()
    } else {
      ctx.fillText('대 박 집',29,15.5,52)
      oval(64,15,10.5,10.5,'#69372f')
      for(let i=0;i<9;i++) oval(59+(i%3)*4,9+Math.floor(i/3)*5,3,2.4,i%2?'#c28578':'#e2a394',-.28)
      ctx.font='800 6.7px system-ui, sans-serif'
      ctx.fillStyle='#44413b'
      ctx.fillText('대패삼겹살',96.5,10,48)
      ctx.fillStyle=label.ink
      ctx.font='900 11px system-ui, sans-serif'
      ctx.fillText('무한리필',97,20.2,47)
    }
  } else if (artwork === 'kyungdongDaebakFood') {
    ctx.fillStyle='#382823'
    ctx.fillRect(0,0,128,32)
    oval(64,9,44,6.5,'#cda894')
    for(let i=0;i<7;i++) oval(37+i*8.4,8+Math.sin(i)*1.55,8.2,3.54,i%2?'#b17b74':'#dcaa97',-.06)
    oval(64,23,43,6.8,'#3b3030')
    oval(65,22.3,34,5.4,'#9d5838')
    for(let i=0;i<5;i++) oval(42+i*10.5,23-Math.sin(i)*1.5,8,1.8,'#dfae51',.12)
  } else if (artwork === 'kyungdongDaebakMenu') {
    ctx.fillStyle='#b86246'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#eee8da'
    ctx.fillRect(2,1,124,30)
    ctx.fillStyle=label.ink
    ctx.font='900 5px system-ui, sans-serif'
    ctx.fillText('메뉴  MENU',64,5,92)
    for(const [index,menu] of ['대박삼겹살','차돌우삼겹','물냉면','무한리필 A','무한리필 B','계란찜'].entries()) {
      const x=index<3?33:94,y=11+(index%3)*5
      ctx.fillStyle=index>=3?'#57715c':label.ink
      ctx.font='700 3.9px system-ui, sans-serif'
      ctx.fillText(menu,x,y,53)
      ctx.fillRect(x-24,y+2.8,48,.31)
    }
    ctx.quadraticCurveTo(33,25,35,16);ctx.closePath()
    ctx.stroke()
    for(const [x,y,r] of [[13,15,5],[19,15,8],[26,15,6]]){
      ctx.beginPath()
      ctx.ellipse(x,y,r,r*.80,0,Math.PI,2*Math.PI)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(9,21);ctx.lineTo(27,21)
    ctx.moveTo(13,24);ctx.lineTo(23,24)
    ctx.stroke()
    ctx.font='850 23px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,81,19,82)
    ctx.font='750 7px system-ui, sans-serif'
    ctx.fillText('우동 국밥 전문점',81,6,68)
  } else if (artwork === 'dongdongMenu') {
    ctx.fillStyle='#f0e6d7'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#54351e'
    ctx.fillRect(0,0,128,8)
    ctx.font='800 6px system-ui, sans-serif'
    ctx.fillStyle='#fff6e8'
    ctx.fillText(label.text,64,4.6,116)
    ctx.fillStyle=label.ink
    for(const [i,menu] of ['동동국밥','얼큰우동국밥','수제고기만두'].entries()){
      const x=22+i*42
      oval(x,18,10,4,'#8c652f')
      oval(x,17,7,2.6,'#b49a66')
      ctx.fillStyle=label.ink
      ctx.fillText(menu,x,27,38)
    }
  } else if (artwork === 'exitSixRealty') {
    ctx.fillStyle='#dbb342'
    ctx.fillRect(0,0,128,16)
    ctx.fillStyle='#2a6744'
    ctx.fillRect(0,16,128,16)
    ctx.font='900 15px system-ui, sans-serif'
    ctx.strokeStyle='#faf6d7'
    ctx.lineWidth=1.5
    ctx.strokeText(label.text,64,9.4,123)
    ctx.fillText(label.text,64,9.4,123)
    ctx.fillStyle=label.ink
    ctx.fillText(label.caption ?? '',65,25,117)
  } else if (artwork === 'exitSixSilo') {
    ctx.fillStyle='#7c4434'
    ctx.fillRect(0,0,128,32)
    ctx.font='800 12px system-ui, sans-serif'
    ctx.fillStyle='#ece8dd'
    ctx.fillText('실로',16,10,25)
    ctx.font='850 21px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText('코인노래',60,19,70)
    ctx.font='700 11px system-ui, sans-serif'
    ctx.fillStyle='#f1e8df'
    ctx.fillText('연습장',109,21,33)
    ctx.font='800 16px system-ui, sans-serif'
    ctx.fillStyle='#b2cc59'
    ctx.fillText('♫',40,8,17)
  } else if (artwork === 'exitSixSiloRate') {
    ctx.fillStyle='#e8cb5d'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='900 6px system-ui, sans-serif'
    for(const [i,glyph] of [...label.text].entries()){
      ctx.fillText(glyph,65,4+i*6,94)
    }
    ctx.fillStyle='#fcf0db'
    ctx.fillText(label.caption ?? '',65,28,108)
  } else if (artwork === 'gateLunaSign' || artwork === 'gateLunaVinyl' || artwork === 'gateLunaDoor') {
    const vinyl=artwork==='gateLunaVinyl', door=artwork==='gateLunaDoor'
    const moon=(x:number,y:number,rx:number,ry:number)=>{
      oval(x,y,rx,ry,'#61a5ca')
      oval(x-1,y,rx*.72,ry*.76,'#f5d15b')
      oval(x+2,y-1,rx*.57,ry*.59,'#fbf1cf')
      oval(x+.8,y-1,rx*.07,ry*.09,'#344251')
      oval(x+4,y-1,rx*.07,ry*.09,'#344251')
    }
    if(vinyl||door){
      const blue=ctx.createLinearGradient(0,0,0,32)
      blue.addColorStop(0,'#b0d9eb')
      blue.addColorStop(.49,'#82bde5')
      blue.addColorStop(1,'#185595')
      ctx.fillStyle=blue
      ctx.fillRect(0,0,128,32)
      for(const [x,y] of [[7,8],[32,26],[54,7],[72,27],[96,7],[118,25]]){
        ctx.fillStyle='#fae08b'
        ctx.beginPath()
        ctx.moveTo(x,y-4);ctx.lineTo(x+2,y-1);ctx.lineTo(x+6,y)
        ctx.lineTo(x+2,y+1);ctx.lineTo(x,y+4);ctx.lineTo(x-2,y+1);ctx.lineTo(x-6,y);ctx.lineTo(x-2,y-1)
        ctx.fill()
      }
      moon(door ? 65 : 15,door ? 8 : 16,door ? 34 : 11,door ? 6 : 10)
    } else {
      ctx.fillStyle='#171a27'
      ctx.fillRect(3,5,122,24)
      ctx.fillStyle='#f6d651'
      ctx.fillRect(1,10,4,12)
      ctx.fillRect(123,10,4,12)
    }
    ctx.font=door ? '900 9px system-ui, sans-serif' : '900 26px system-ui, sans-serif'
    ctx.strokeStyle='#283c59'
    ctx.lineWidth=door ? .9 : 2.1
    const yText=door ? 17 : 16
    const xText=vinyl ? 70 : 64
    ctx.strokeText(label.text,xText,yText,vinyl ? 108 : 121)
    ctx.fillStyle=door ? '#fff4e0' : label.ink
    ctx.fillText(label.text,xText,yText,vinyl ? 108 : 121)
    if(door){
      ctx.fillStyle='#f7e4ad'
      ctx.font='750 6px system-ui, sans-serif'
      ctx.fillText('쿠지 · 애니 · 가챠 · 굿즈',64,25,113)
    }
  } else if (artwork === 'gateRealty') {
    const plaque=!label.caption
    if(plaque){
      ctx.fillStyle='#1b1816'
      ctx.fillRect(0,0,128,32)
      ctx.strokeStyle='#b4a17b'
      ctx.lineWidth=.9
      ctx.strokeRect(3,2,122,28)
      ctx.beginPath()
      ctx.moveTo(52,12);ctx.lineTo(52,7);ctx.lineTo(64,4)
      ctx.lineTo(75,7);ctx.lineTo(75,12);ctx.closePath()
      ctx.stroke()
    } else {
      ctx.fillStyle='#a69b70'
      ctx.fillRect(1,0,15,32)
    }
    ctx.fillStyle=label.ink
    ctx.font=plaque ? '750 14px system-ui, sans-serif' : '800 29px system-ui, sans-serif'
    ctx.fillText(label.text,plaque ? 64 : 54,plaque ? 21 : 15,plaque ? 112 : 70)
    if(!plaque){
      ctx.font='600 11px system-ui, sans-serif'
      ctx.fillText(label.caption ?? '',109,17,35)
    }
  } else if (artwork === 'gateSoba') {
    ctx.fillStyle='#e8e3dc'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#482d37'
    ctx.fillRect(3,3,20,26)
    ctx.fillRect(106,3,19,26)
    ctx.fillStyle=label.ink
    ctx.font='850 25px system-ui, sans-serif'
    ctx.fillText('ㅅㅂ',63,14,51)
    ctx.font='650 9px system-ui, sans-serif'
    ctx.fillText('SOBA TENDON',63,26,45)
  } else if (artwork.startsWith('gateRound')) {
    const base=artwork==='gateRoundWhite' ? '#253c83' : artwork==='gateRoundSoba' ? '#d4b397' :
      artwork==='gateRoundJoy' ? '#343f45' : '#61496a'
    oval(64,16,62,15.3,'#a8a5a4')
    oval(64,16,59,14.5,base)
    ctx.fillStyle=label.ink
    ctx.font='850 12px system-ui, sans-serif'
    ctx.fillText(label.text,64,label.caption ? 17 : 16,97)
    if(label.caption){
      ctx.font='750 7px system-ui, sans-serif'
      ctx.fillText(label.caption,64,8.8,83)
    }
  } else if (artwork === 'solCity') {
    oval(13,16,8,12,'#b69451',.18)
    oval(12,16.6,6.2,10.1,'#3776ae',.24)
    oval(9,12.8,2.8,6.5,'#ddbb61',.36)
    ctx.font = '700 30px Arial, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillStyle = '#433928'
    ctx.fillText(label.text,26,17.4,101)
    ctx.fillStyle = label.ink
    ctx.fillText(label.text,25,15.6,101)
  } else if (artwork === 'solGym') {
    ctx.fillStyle = '#aab3bc'
    ctx.fillRect(2,1,124,30)
    ctx.fillStyle = '#181b28'
    ctx.fillRect(7,1.6,114,28.8)
    ctx.fillStyle = label.ink
    ctx.font = '850 28px system-ui, sans-serif'
    for(const [i,glyph] of [...label.text].entries()){
      ctx.save()
      ctx.translate(64,8.9+i*7.12)
      ctx.scale(3.1,.27)
      ctx.fillText(glyph,0,0,31)
      ctx.restore()
    }
  } else if (artwork === 'socratesPub') {
    ctx.font='850 17px system-ui,sans-serif'
    ctx.fillStyle='#f2ebe0'
    ctx.fillText('역전',22,15,34)
    ctx.fillStyle='#d87c68'
    ctx.fillText('할',47,15,16)
    ctx.fillStyle='#f2ebe0'
    ctx.fillText('머니맥주',78,15,49)
    ctx.font='800 11px system-ui,sans-serif'
    ctx.fillText('1982',116,16,22)
  } else if (artwork === 'sadangArtistsBusRoutes') {
    ctx.fillStyle='#314a57'
    ctx.fillRect(2,1,124,3.2)
    const routes=['461','641','643','5413','5524','5528','5530','8541','N15','N61','N75','9-3']
    for(const [i,route] of routes.entries()){
      const x=3+i%4*31,y=6+Math.floor(i/4)*8.2
      const paint=i<3||i===7?'#315da0':i>=8?'#907749':'#487449'
      ctx.fillStyle='#f6f4e9'
      ctx.fillRect(x,y,28.5,7.0)
      ctx.fillStyle=paint
      ctx.fillRect(x,y,28.5,2.3)
      ctx.font='900 4.9px system-ui,sans-serif'
      ctx.fillText(route,x+10.4,y+4.77,20)
      ctx.fillStyle='#8d918b'
      ctx.fillRect(x+21,y+4.3,5.7,.38)
    }
  } else if (artwork === 'sadangBridgeLettering') {
    const star=[[8,1],[9.5,9],[15.8,6],[12.7,12],[17,20],[10.7,17],[9.8,29],[6.3,18],[1,22],[4.8,13],[1.6,9],[6.5,8]]
    ctx.beginPath()
    for(const [i,[x,y]] of star.entries()){
      if(i===0) ctx.moveTo(x,y)
      else ctx.lineTo(x,y)
    }
    ctx.closePath()
    ctx.fillStyle='#70acc9'
    ctx.fill()
    ctx.strokeStyle='#e3eced'
    ctx.lineWidth=1
    ctx.stroke()
    ctx.font='900 23px serif'
    ctx.lineWidth=1.45
    for(const [text,x,width] of [['더불어',37,37],['으뜸',77,25],['관악구',108,33]] as const){
      ctx.strokeText(text,x,17,width)
      ctx.fillStyle=text==='관악구'?'#376f94':label.ink
      ctx.fillText(text,x,17,width)
    }
    oval(59,13,6.2,10.2,'#216eaa')
    oval(57.7,8.6,3.8,4.2,'#75a9ca')
    oval(59.6,24.4,5.0,1.78,'#54954c',-.12)
  } else if (artwork === 'dolSushi') {
    oval(24,16,16,13,'#2e2c27')
    oval(24,16.8,14.3,11.1,'#ede2ce',.24)
    oval(24,13.6,15,9.0,'#bd6f4e',.31)
    ctx.strokeStyle='#e6ab83'
    ctx.lineWidth=1.35
    for(let i=0;i<4;i++){
      ctx.beginPath()
      ctx.moveTo(16+i*4.7,6.4+i*.48)
      ctx.lineTo(16.7+i*4.7,19.7+i*.28)
      ctx.stroke()
    }
    ctx.strokeStyle='#282720'
    ctx.lineWidth=2.6
    ctx.font='900 25px serif'
    ctx.strokeText(label.text,83,15.4,91)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,83,15.4,91)
  } else if (artwork === 'spaghettiStory') {
    ctx.strokeStyle='#efe2d0'
    ctx.lineWidth=1.2
    ctx.beginPath()
    ctx.moveTo(9,23);ctx.lineTo(11,14);ctx.bezierCurveTo(1,12,9,6,14,9)
    ctx.bezierCurveTo(14,4,21,5,21,9);ctx.bezierCurveTo(28,6,33,11,25,15)
    ctx.lineTo(25,22);ctx.closePath();ctx.stroke()
    const colors=['#d28665','#d7a768','#aabd9a','#b6cbb2','#e2b596','#d2bbbb','#e7dccc']
    ctx.font='850 17px system-ui,sans-serif'
    for(const [i,glyph] of [...label.text].entries()){
      ctx.fillStyle=colors[i]
      ctx.fillText(glyph,38+i*13,16.5,13)
    }
  } else if (artwork === 'pastaMural') {
    ctx.fillStyle='#cab78c'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#616d48'
    ctx.fillRect(0,27,128,3.5)
    ctx.fillStyle='#bda45d'
    ctx.fillRect(10,15,64,7)
    ctx.fillRect(13,21,4,5)
    ctx.fillRect(68,21,4,5)
    ctx.strokeStyle='#8e7947'
    ctx.lineWidth=.55
    for(let x=16;x<70;x+=17)ctx.strokeRect(x,16.4,15,4.3)
    oval(30,8,6.4,3.1,'#586c7d')
    oval(30,8,5.1,2.5,'#e2cc91')
    ctx.fillStyle='#a26848'
    ctx.fillRect(97,21,13,6)
    ctx.strokeStyle='#627747'
    ctx.beginPath();ctx.moveTo(104,22);ctx.lineTo(102,12);ctx.lineTo(111,9)
    ctx.moveTo(103,18);ctx.lineTo(93,13);ctx.stroke()
    for(let i=0;i<17;i++){
      const x=103+Math.cos(i*2.39)*(6+i*.23),y=10+Math.sin(i*2.39)*(1.3+i*.10)
      oval(x,y,1.72,.66,i%2===0?'#a26e79':'#8d787a')
    }
  } else if (artwork === 'ahnmillMark') {
    ctx.strokeStyle=label.ink
    ctx.lineWidth=.76
    ctx.strokeRect(22,3,84,11)
    ctx.beginPath()
    ctx.moveTo(22,13);ctx.lineTo(93,3);ctx.moveTo(43,3);ctx.lineTo(43,13)
    ctx.moveTo(45,9);ctx.lineTo(106,9);ctx.stroke()
    ctx.font='650 7px system-ui,sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText('안 安',64,20,99)
    ctx.fillText('밀 謐',64,27,99)
  } else if (artwork === 'daangnLeaflet') {
    ctx.fillStyle='#fff9f2'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.fillRect(0,0,128,4)
    ctx.globalAlpha=.18
    ctx.fillRect(0,4,128,19)
    ctx.globalAlpha=1
    ctx.save()
    ctx.translate(64,9)
    ctx.scale(2.65,1)
    ctx.font='850 7px system-ui, sans-serif'
    ctx.fillText(label.text,0,0,44)
    ctx.restore()
    oval(64,17.6,24,4.8,label.ink)
    oval(64,17.6,9,1.8,'#fff9f2')
    ctx.fillStyle='#928780'
    for(let i=0;i<3;i++) ctx.fillRect(19,25+i*1.65,90-i*13,.62)
  } else if (artwork === 'ganggamchanBrown') {
    ctx.fillStyle='#684738';ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#e9dfcc';ctx.lineWidth=1.05;ctx.strokeRect(4,2,120,28)
    ctx.font='900 16px system-ui, sans-serif';ctx.fillStyle=label.ink
    ctx.fillText(label.text,49,11.3,83)
    ctx.font='650 8px system-ui, sans-serif';ctx.fillText(label.caption??'',49,23.6,83)
    ctx.fillStyle='#d5c4a5'
    ctx.beginPath();ctx.moveTo(104,5);ctx.lineTo(112,5);ctx.lineTo(114,11)
    ctx.lineTo(120,13);ctx.lineTo(113,15);ctx.lineTo(116,19);ctx.lineTo(118,26)
    ctx.lineTo(99,26);ctx.lineTo(101,19);ctx.lineTo(104,15);ctx.lineTo(98,13);ctx.lineTo(103,11)
    ctx.closePath();ctx.fill()
    oval(108.5,16,4.5,4.3,'#f2ddbd')
    ctx.fillStyle='#655245';ctx.fillRect(106,18,5,3.5)
  } else if (artwork === 'towZone') {
    ctx.fillStyle='#edf0ed';ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#353e3e';ctx.lineWidth=.58;ctx.strokeRect(4,1.3,120,29.4)
    ctx.font='900 11px system-ui, sans-serif';ctx.fillStyle=label.ink
    ctx.save();ctx.translate(64,0);ctx.scale(2.45,1);ctx.fillText(label.text,0,8.1,45);ctx.restore()
    ctx.fillStyle=label.ink
    ctx.fillRect(17,22,47,4.2)
    ctx.fillRect(19,17.9,14,5.7)
    ctx.beginPath();ctx.moveTo(33,23);ctx.lineTo(65,14.5);ctx.lineTo(69,16.3)
    ctx.lineTo(55,23.2);ctx.closePath();ctx.fill()
    ctx.fillRect(67,15.8,2,7.6)
    ctx.beginPath();ctx.moveTo(73,25);ctx.lineTo(80,20.3);ctx.lineTo(89,20.8);ctx.lineTo(106,23.6)
    ctx.lineTo(114,24.7);ctx.lineTo(112,28.6);ctx.lineTo(72,27.5);ctx.closePath();ctx.fill()
    for(const [x,y] of [[27,26],[53,26],[83,27.1],[103,28]]) {
      oval(x,y,6,2.3,label.ink);oval(x,y,2.8,1,'#a3a8a4')
    }
  } else if (artwork === 'sleeveSymbols') {
    const triangle=(y:number,size:number,color:string)=>{
      ctx.fillStyle=color;ctx.beginPath()
      ctx.moveTo(64-size,y-3);ctx.lineTo(64+size,y-3);ctx.lineTo(64,y+3.2);ctx.closePath();ctx.fill()
    }
    triangle(5,50,'#c4523e');triangle(4.8,34,'#f4d5bd')
    oval(64,16,45,3.4,'#bc4941');oval(64,16,35,2.7,'#485f8b')
    ctx.strokeStyle='#bd5344';ctx.lineWidth=.6
    ctx.beginPath();ctx.moveTo(41,14.5);ctx.lineTo(86,17.7);ctx.moveTo(86,14.5);ctx.lineTo(41,17.7);ctx.stroke()
    oval(64,26,44,3.5,'#f0d067')
    oval(64,25.5,18,1,'#4a5042')
  } else if (artwork === 'sleeveZone') {
    ctx.fillStyle='#3c6090';ctx.fillRect(16,2,96,4)
    ctx.font='900 3px system-ui, sans-serif'
    ctx.fillStyle='#e9eded';ctx.fillText('♿',64,4,66)
    ctx.fillStyle=label.ink
    ctx.save();ctx.translate(64,0);ctx.scale(10,1)
    for(const [i,glyph] of [...label.text].entries())ctx.fillText(glyph,0,8.4+i*2.83)
    ctx.restore()
  } else if (artwork === 'daangnMeeting') {
    const orange='#ff6f0f', green='#389e52'
    ctx.fillStyle='#fff8f0'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle=orange
    ctx.lineWidth=.85
    ctx.beginPath()
    ctx.roundRect(4.5,2.3,119,27.4,2.6)
    ctx.stroke()
    ctx.save()
    ctx.translate(1.2,-.5)
    ctx.scale(.83,.70)
    ctx.fillStyle=orange
    ctx.beginPath()
    ctx.moveTo(32,42)
    ctx.bezierCurveTo(27,37.3,21.6,32.5,21.6,25.5)
    ctx.bezierCurveTo(21.6,19.9,26.2,16,32,16)
    ctx.bezierCurveTo(37.9,16,42.4,19.9,42.4,25.5)
    ctx.bezierCurveTo(42.4,32.5,37,37.3,32,42)
    ctx.fill()
    oval(32,25.6,4.1,4.1,'#fff8f0')
    ctx.fillStyle=green
    ctx.beginPath()
    ctx.moveTo(32,17)
    ctx.bezierCurveTo(28.5,14.1,25.5,12.5,26.6,9.3)
    ctx.bezierCurveTo(27.6,6.4,31.5,7.3,32,10.1)
    ctx.bezierCurveTo(33.3,7.3,36.9,6.7,38,9.6)
    ctx.bezierCurveTo(39.2,12.7,35.7,15.1,32,17)
    ctx.fill()
    ctx.restore()
    const words=label.text.split(' ')
    ctx.font='850 12px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(words.slice(0,2).join(' '),78,10.5,75)
    ctx.fillText(words[2],78,22.2,75)
  } else if (artwork === 'hojeonHair') {
    ctx.font='850 26px system-ui, sans-serif'
    ctx.save();ctx.translate(64,0);ctx.scale(1.2,1)
    ctx.fillStyle='#2b2d31';ctx.fillText(label.text,0,18,100)
    ctx.fillStyle=label.ink;ctx.fillText(label.text,0,15.5,100)
    ctx.restore()
  } else if (artwork === 'hojeonMedicine') {
    ctx.save();ctx.translate(64,0);ctx.scale(3.6,1)
    ctx.font='900 24px system-ui, sans-serif';ctx.lineWidth=1.25;ctx.strokeStyle='#e3eef0'
    ctx.strokeText(label.text,0,14)
    ctx.fillStyle=label.ink;ctx.fillText(label.text,0,14)
    ctx.restore()
    ctx.font='800 5px system-ui, sans-serif';ctx.fillStyle='#deeaf0'
    ctx.fillText('ONNURI',64,27,63)
  } else if (artwork === 'hojeonTenant') {
    const tint=label.caption==='7F'?'#d1a2af':label.caption==='5F'?'#a6b9c3':'#ce8452'
    ctx.font='850 19px system-ui, sans-serif'
    ctx.fillStyle='#33393f';ctx.fillText(label.text,60,18,111)
    ctx.fillStyle=label.ink;ctx.fillText(label.text,59,15,111)
    ctx.fillStyle=tint;ctx.font='900 13px system-ui, sans-serif'
    ctx.fillText(label.caption??'',118,8,14)
  } else if (artwork === 'hojeonPizzaFascia') {
    ctx.fillStyle='#eee6d6';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#c37a45';ctx.fillRect(0,27,128,5)
    ctx.strokeStyle='#7982a0';ctx.lineWidth=1.08;ctx.beginPath()
    ctx.moveTo(10,21);ctx.lineTo(18,8);ctx.lineTo(28,21);ctx.closePath();ctx.stroke()
    oval(18,13.04,2.8,2.18,'#7982a0')
    ctx.font='800 6px system-ui, sans-serif';ctx.fillStyle='#535181'
    ctx.fillText(label.caption??'',81,7,89)
    ctx.font='900 15px system-ui, sans-serif';ctx.fillText(label.text,78,18,89)
  } else if (['hojeonPizzaWindow','hojeonPizzaMenu','hojeonPizzaScreen','hojeonPizzaPoster'].includes(artwork)) {
    const poster=artwork==='hojeonPizzaMenu'
    const screen=artwork==='hojeonPizzaScreen', wallPoster=artwork==='hojeonPizzaPoster'
    if(poster||screen||wallPoster) {
      ctx.fillStyle=wallPoster?'#43362a':'#fff7e6';ctx.fillRect(0,0,128,32)
    }
    ctx.font='850 4px system-ui, sans-serif';ctx.fillStyle='#ad5b2b'
    ctx.fillText(poster||screen?label.text:'Premium Take-out Pizza',wallPoster?34:64,5.2,93)
    const pies=poster?[[35,11],[91,11],[35,22],[91,22]]:screen?[[21,16],[51,16],[80,16],[108,16]]:wallPoster?[[87,20]]:[[64,25]]
    for(const [x,y] of pies) {
      const r=screen?11:poster?13:wallPoster?29:55,q=screen?5:poster?4.0:11
      oval(x,y,r,q,'#b6692a');oval(x,y,r*.89,q*.83,'#e0ae52')
      for(let i=0;i<17;i++) {
        const angle=i*2.4,radius=.22+(i%5)*.137
        oval(x+r*Math.cos(angle)*radius,y+q*Math.sin(angle)*radius,r*.067,q*.073,
          i%3===0?'#7e5732':i%3===1?'#ac4331':'#7a8046')
      }
    }
  } else if (artwork === 'samhoVertical') {
    ctx.fillStyle=label.text==='삼호맨션'?'#536e59':'#16738b'
    ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#bbc9b8';ctx.strokeRect(9,1,110,30)
    ctx.save()
    ctx.translate(64,0);ctx.scale(10,1)
    ctx.font='800 6px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    for(const [i,char] of [...label.text].entries()) ctx.fillText(char,0,5+i*(24/(label.text.length-1)))
    ctx.restore()
  } else if (artwork === 'samilRealty') {
    ctx.fillStyle='#16738b';ctx.fillRect(0,0,128,32)
    ctx.strokeStyle='#bcdee0';ctx.lineWidth=.75;ctx.strokeRect(2.75,2.2,122.5,27.6)
    ctx.font='900 24px system-ui, sans-serif';ctx.fillStyle=label.ink
    ctx.fillText(label.text,58,15.4,111)
    ctx.font='850 8px system-ui, sans-serif'
    for(const [i,char] of [...'사무소'].entries()) ctx.fillText(char,119,7.1+i*8.2)
  } else if (artwork === 'samilWindow') {
    ctx.fillStyle='#83c2d1';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#1d3667';ctx.fillRect(0,0,128,7.1)
    ctx.font='800 6.7px system-ui, sans-serif';ctx.fillStyle='#f5edf1'
    ctx.fillText(label.text,64,3.8,122)
    for(const [i,u] of [0,17,35,58,77,98,122].entries()){
      const ground=31.8-i%3*2.55, w=i%2===0?13:18, roof=ground-10-i%3
      oval(u,ground-1,w*1.12,3.9,i%2===0?'#5fae9f':'#3c9695')
      ctx.fillStyle='#eae3e2';ctx.fillRect(u-w*.5,roof,w,ground-roof)
      ctx.fillStyle='#b35d79'
      ctx.beginPath();ctx.moveTo(u-w*.64,roof);ctx.lineTo(u,roof-3.2);ctx.lineTo(u+w*.64,roof)
      ctx.fill()
      ctx.fillStyle='#6897af'
      for(const x of [-.26,0,.26]) for(const row of [2,5,8]) ctx.fillRect(u+w*x-.61,roof+row,1.35,1.63)
    }
  } else if (artwork === 'gimbapWordmark') {
    oval(16,16,13,12,'#ebddd1')
    oval(16,16,10,9,'#356a6a')
    oval(16,16,6.6,5.9,'#eb955c',-.2)
    oval(15,14,3.7,2.8,'#ede2ac',.24)
    ctx.font='900 22px system-ui, sans-serif'
    ctx.fillStyle='#5ab0c7'
    ctx.fillText('싸다',52,16.5)
    ctx.fillStyle=label.ink
    ctx.fillText('김밥',96,16.5)
  } else if (artwork === 'bukgyeongLetters') {
    ctx.fillStyle='#d2cdc8'
    ctx.fillRect(11,6,31,18)
    ctx.fillRect(85,6,27,18)
    ctx.font='700 9px system-ui, sans-serif';ctx.fillStyle='#2b2c30'
    ctx.fillText('중 화 요 리',26,15,29)
    ctx.fillText('878-8608',96,15,21)
    oval(108,15,3.1,7,'#665941')
    ctx.fillStyle='#f0d9a1';ctx.fillText('2F',108,15,5.2)
    ctx.font='900 25px system-ui, sans-serif'
    ctx.strokeStyle='#f2dbd6';ctx.lineWidth=1.1;ctx.fillStyle=label.ink
    for(const [i,at] of [6,47,76,120].entries()) {
      const glyph=[...label.text.replaceAll(' ','')][i]
      ctx.strokeText(glyph,at,15,6.0);ctx.fillText(glyph,at,15,6.0)
    }
  } else if (artwork === 'bukgyeongSide') {
    ctx.fillStyle='#ded4d5';ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink;ctx.font='900 6.8px system-ui, sans-serif'
    ctx.save();ctx.translate(64,0);ctx.scale(7.2,1)
    ctx.fillText('북경',0,6,15);ctx.fillText('반점',0,14,15)
    ctx.restore()
    ctx.fillStyle='#ba765a';ctx.fillRect(0,19,128,13)
    ctx.fillStyle='#f4ddcb';ctx.font='800 4.5px system-ui, sans-serif'
    ctx.save();ctx.translate(64,0);ctx.scale(5.7,1)
    ctx.fillText('아침 10시',0,22,21);ctx.fillText('새벽 3시',0,28,21)
    ctx.restore()
  } else if (artwork === 'bukgyeongDoor') {
    ctx.fillStyle='#e4e0dc';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#1e1e20';ctx.font='800 4px system-ui, sans-serif'
    ctx.save();ctx.translate(64,0);ctx.scale(5,1);ctx.fillText('중화요리',0,3.6,22);ctx.restore()
    ctx.font='900 6px system-ui, sans-serif';ctx.lineWidth=.8;ctx.strokeStyle='#25201f';ctx.fillStyle=label.ink
    ctx.save();ctx.translate(64,0);ctx.scale(7,1)
    for(const [i,glyph] of ['북','경','반','점'].entries()) {
      ctx.strokeText(glyph,0,8.1+i*5.15);ctx.fillText(glyph,0,8.1+i*5.15)
    }
    ctx.restore()
    oval(64,28.6,35,2.10,'#25201f')
    ctx.fillStyle='#f2c666';ctx.font='900 3.6px system-ui, sans-serif'
    ctx.save();ctx.translate(64,0);ctx.scale(5,1);ctx.fillText('2F',0,28.65);ctx.restore()
  } else if (artwork === 'bukgyeongMenu') {
    ctx.fillStyle='#dfe9ea';ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#aa334d';ctx.font='900 4px system-ui, sans-serif';ctx.fillText('차림표',64,3)
    const groups=[['짜장','짬뽕','우동','울면'],['볶음밥','짜장밥','짬뽕밥','잡채밥'],['탕짜면','탕짬면','짬짜면'],['탕수육','깐쇼새우','양장피']]
    ctx.font='700 2.65px system-ui, sans-serif'
    for(const [i,lines] of groups.entries())for(const [j,line] of lines.entries()) {
      ctx.fillStyle='#303438';ctx.fillText(line,12+i*31,9+j*5.1,21)
      ctx.fillStyle='#ae334b';ctx.fillText(i===0&&j===0?'5,500':i===0&&j===1?'6,500':'',26+i*31,9+j*5.1,10)
    }
  } else if (artwork === 'moafit') {
    ctx.font='900 22px system-ui, sans-serif'
    ctx.fillStyle='#262624';ctx.fillText(label.text,56,18,101)
    ctx.fillStyle=label.ink;ctx.fillText(label.text,55,15,101)
    ctx.font='900 15px system-ui, sans-serif';ctx.fillStyle='#d6bb7a'
    ctx.fillText('3F',117,15,16)
  } else if (artwork === 'namjeongDisc') {
    ctx.font='900 10px system-ui, sans-serif';ctx.fillStyle=label.ink
    const [first,second]=label.text.split(' ')
    ctx.fillText(first,64,10,86);ctx.fillText(second,64,21,85)
  } else if (artwork === 'bukgyeongPrices') {
    ctx.fillStyle='#2f292a';ctx.fillRect(0,0,128,32)
    ctx.font='800 8px system-ui, sans-serif'
    for(const [i,text] of [label.text,'짬뽕 6,500','탕수육 12,000'].entries()) {
      ctx.fillStyle=i===0?label.ink:'#e6ac9a';ctx.fillText(text,64,6+i*9.55,108)
    }
  } else if (artwork === 'artboxFacade') {
    // Compress the lettering vertically in the atlas to preserve its physical proportions.
    for (const [at,color] of [[8,'#cac68a'],[16,'#b6a9b0'],[112,'#c4b390'],[120,'#a6b5c2']] as const) {
      oval(at,17,3.6,10.8,'#555754')
      oval(at,16.1,3.44,9.6,color)
      oval(at-1.45,8.5,1.19,5.1,color)
      oval(at+1.45,8.5,1.19,5.1,color)
      oval(at-.63,17.0,.20,1.26,'#454748')
      oval(at+.63,17.0,.20,1.26,'#454748')
    }
    ctx.font='900 24px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText('A R T B O',62,17,58)
    ctx.lineWidth=2.3
    ctx.strokeStyle=label.ink
    ctx.beginPath()
    ctx.moveTo(92.8,9);ctx.lineTo(98.0,25);ctx.moveTo(98,9);ctx.lineTo(92.8,25)
    ctx.stroke()
    ctx.strokeStyle='#342b2b'
    ctx.lineWidth=2.1
    ctx.beginPath();ctx.moveTo(94.9,17);ctx.lineTo(100.4,17);ctx.stroke()
  } else if (artwork === 'hongEntry') {
    oval(13,16,12,13,'#992d27')
    oval(13,15,8.5,9.1,'#d8b98b')
    oval(12.7,14.4,3.1,4.0,'#573930')
    oval(12.7,15.3,2.4,3.5,'#d2a771')
    ctx.fillStyle='#f0e5ca';ctx.font='700 3px system-ui, sans-serif'
    ctx.fillText('SINCE 2006',13,24,17)
    ctx.font='900 24px system-ui, sans-serif'
    ctx.fillStyle='#502724';ctx.fillText(label.text,76,17.1,96)
    ctx.fillStyle=label.ink;ctx.fillText(label.text,74.5,15.6,96)
    ctx.fillStyle='#3c302c';ctx.font='750 4.2px system-ui, sans-serif'
    ctx.fillText('낙성대역점',110,28,28)
  } else if (artwork === 'hongDoor') {
    oval(64,5.3,36,4.9,'#8e2926')
    oval(64,5.3,20,3.0,'#dcc3a2')
    ctx.translate(64,0);ctx.scale(4.55,1)
    ctx.lineWidth=.34;ctx.strokeStyle='#ead2af';ctx.fillStyle=label.ink
    ctx.font='900 5.9px system-ui, sans-serif'
    for(const [i,glyph] of [...label.text].entries()) {
      ctx.strokeText(glyph,0,12.2+i*5.0);ctx.fillText(glyph,0,12.2+i*5.0)
    }
  } else if (artwork === 'hongDishes') {
    const trio=label.text.startsWith('홍콩')
    const dish=label.text==='짜장면'?0:label.text==='짬뽕'?1:2
    ctx.fillStyle='#302c29';ctx.fillRect(0,0,128,32)
    ctx.fillStyle=trio||dish===1?'#9a3731':dish===0?'#d6c597':'#99b6b0'
    ctx.fillRect(2,1,124,30)
    ctx.font=trio?'850 7px system-ui, sans-serif':'900 9px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,trio?64:27,trio?6.7:11.1,trio?110:45)
    for (const [kind,x,rx] of trio?[[0,26,16],[1,64,16],[2,102,16]]:[[dish,82,34]]) {
      oval(x,21.2,rx,9.8,kind===1?'#eae3d3':'#e7dcbc')
      oval(x,20.3,rx*.874,7.9,['#bc9a50','#aa4d32','#b97a45'][kind])
      if(kind===0)oval(x+rx*.27,19.5,rx*.52,7.16,'#4d342a')
      for(let j=0;j<20;j++) {
        const theta=j*2.4, r=.18+(j%9)*.077
        const dyes=kind===0 ? ['#67462f','#d4a253','#77864a','#aa7e55'] : ['#e1ba6c','#b7693a','#bdc27a','#d6905b']
        oval(x+rx*.85*r*Math.cos(theta),20.3+7.1*r*Math.sin(theta),rx*(.071+j%4*.018),.52+j%3*.40,dyes[j%4],theta)
      }
    }
  } else if (artwork === 'kyungdongRoof') {
    oval(15,16,13,12,'#418074')
    oval(17.5,14.8,7.7,6.3,'#82a28a')
    ctx.fillStyle=label.ink
    ctx.font='900 23px system-ui, sans-serif'
    ctx.fillText(label.text,76,17,99)
  } else if (artwork === 'donglimGukbap') {
    ctx.beginPath()
    ctx.moveTo(6,15)
    for(const [u,v] of [[11,4],[27,4],[35,15],[29,28],[13,28]]) ctx.lineTo(u,v)
    ctx.closePath()
    ctx.fillStyle='#c5c8df'
    ctx.fill()
    ctx.strokeStyle='#616984'
    ctx.lineWidth=1
    ctx.stroke()
    ctx.fillStyle='#515b78'
    ctx.font='900 7.6px system-ui, sans-serif'
    ctx.fillText('낙 성',20,11,24)
    ctx.fillText('국 밥',20,19,24)
    ctx.font='900 23px "Nanum Myeongjo","AppleMyungjo",serif'
    ctx.fillStyle='#332923'
    ctx.fillText('낙 성 국 밥',81,18.4,87)
    ctx.fillStyle=label.ink
    ctx.fillText('낙 성 국 밥',80,15.7,87)
  } else if (artwork === 'donglimGukbapKinds') {
    ctx.fillStyle='#b13139'
    ctx.fillRect(5,1,118,30)
    ctx.font='900 8px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    for(const [i,name] of ['순대국밥','수육국밥','소머리국밥'].entries()) ctx.fillText(name,64,7.1+i*8.7,111)
  } else if (artwork === 'donglimGukbapPoster' || artwork === 'donglimGukbapMenu' || artwork === 'donglimGukbapWallPoster') {
    const menu=artwork==='donglimGukbapMenu'
    const wall=artwork==='donglimGukbapWallPoster'
    ctx.fillStyle=menu?'#f2ede2':wall?'#d9c4a8':'#985348'
    ctx.fillRect(2,1,124,30)
    if(menu) {
      ctx.fillStyle='#373a36'
      ctx.fillRect(2,1,124,2.7)
      ctx.fillStyle='#8b877f'
      ctx.fillRect(54,5,.42,23)
    }
    ctx.fillStyle=label.ink
    ctx.font='900 4.5px system-ui, sans-serif'
    ctx.fillText(label.text,menu?31:63,4.4,99)
    for(const [i,name] of ['순대국밥','수육국밥','소머리국밥','짬뽕순대국밥'].entries()) {
      const u=menu?93:(i%2===0?41:91), v=menu?7+i*6.7:11.7+Math.floor(i/2)*12.8
      oval(u,v,menu?13:22,menu?2.7:4.9,'#39352f')
      oval(u,v-.26,menu?10:17,menu?1.9:3.6,i%2===0?'#c6a183':'#a16550')
      for(const n of [-1,0,1]) oval(u+n*4.3,v-.3,2.4,.58,'#65704f',-.22)
      ctx.fillStyle=label.ink
      ctx.font='700 3.25px system-ui, sans-serif'
      ctx.fillText(name,menu?31:u,menu?v:v+5.0,55)
    }
  } else if (artwork === 'donglimGym' || artwork === 'donglimGymEntry') {
    const combined=artwork==='donglimGymEntry'
    ctx.font='italic 950 28px Arial, sans-serif'
    const center=combined?40:64
    const wordWidth=combined?72:118
    ctx.fillStyle='#561d26'
    ctx.fillText(label.text,center+1,18.5,wordWidth)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,center,15.7,wordWidth)
    if(combined) {
      ctx.fillStyle='#f0eee5'
      ctx.font='900 14px system-ui, sans-serif'
      ctx.fillText('짐박스피트니스',99,15,42)
      ctx.font='800 8px Arial, sans-serif'
      ctx.fillText('B3',121,25,10)
    }
  } else if (artwork === 'donglimAguSign') {
    ctx.strokeStyle=label.ink
    ctx.lineWidth=1.82
    ctx.beginPath()
    ctx.moveTo(33,20)
    ctx.bezierCurveTo(23,28,6,23,6,15)
    ctx.quadraticCurveTo(6,12,12,13)
    ctx.bezierCurveTo(8,5,19,7,29,11)
    ctx.lineTo(37,8)
    ctx.lineTo(34,18)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(14,11)
    ctx.quadraticCurveTo(7,1,4,8)
    ctx.stroke()
    oval(15,13,1.7,1.3,label.ink)
    oval(4,8,1.35,1.0,'#e79c4f')
    ctx.font='750 15px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,81,16,80)
  } else if (artwork === 'donglimAguMenu') {
    ctx.strokeStyle='#8dacab'
    ctx.strokeRect(2,1,124,29)
    ctx.fillStyle=label.ink
    ctx.font='900 5.1px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.fillText(label.text,58,6,99)
    for(const [row,item] of ['아구찜','해물찜','아구탕','해물탕'].entries()) {
      const y=11+row*4.1
      ctx.font='600 3.4px system-ui, "Apple SD Gothic Neo", sans-serif'
      ctx.fillText(item,32,y,42)
      ctx.fillRect(53,y-.37,32,.5)
    }
    oval(103,19,16,9,'#bbb09e')
    oval(103,19,12,6.9,'#ad5739')
    oval(105,18,5,3.6,'#646a3d')
  } else if (artwork === 'lensmeSign') {
    const face=ctx.createLinearGradient(0,0,0,32)
    face.addColorStop(0,'#c3a5df')
    face.addColorStop(.22,'#8566ac')
    face.addColorStop(.77,'#9479b5')
    face.addColorStop(1,'#a78ec3')
    ctx.fillStyle=face
    ctx.fillRect(1,1,126,30)
    ctx.strokeStyle='#cdb4e3'
    ctx.lineWidth=.52
    ctx.strokeRect(2,1.9,124,28.1)
    ctx.font='700 12px system-ui, sans-serif'
    ctx.fillStyle='#493660'
    ctx.fillText(label.text,64.36,16.92,88)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,15.75,88)
    ctx.font='500 2px system-ui, sans-serif'
    ctx.fillText('콘택트렌즈 전문점',110,27.1,26)
  } else if (artwork === 'lensmePoster') {
    ctx.fillStyle='#a991bc'
    ctx.fillRect(8,3,112,19)
    oval(62,13,42,7.25,'#e3d7ec')
    oval(62,13,15.5,7,'#795d85')
    oval(62,13,7.3,4.8,'#393047')
    oval(64.5,10.5,4.6,1.2,'#e7daee')
    ctx.font='800 6.7px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,26,109)
  } else if (artwork === 'lensmeChart') {
    ctx.font='800 6px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,5.6,118)
    for(let row=0;row<3;row++) for(let column=0;column<6;column++) {
      const x=15+column*19.4,y=12.6+row*6.5
      oval(x,y,7.3,2.15,'#c1adbf')
      oval(x,y,2.82,1.99,['#71638b','#83684f','#8c747b','#4b545f'][(row+column)%4])
      oval(x,y,1.17,1.20,'#3b3942')
    }
  } else if (artwork === 'kyungdongKB') {
    ctx.fillStyle='#ecb949'
    ctx.font='900 21px system-ui, sans-serif'
    ctx.fillText('✦',12,16)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,73,16,103)
  } else if (artwork === 'kyungdongPilates') {
    oval(10,16,8.4,9,'#cd8897')
    ctx.font='900 21px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,74,16,101)
  } else if (artwork === 'kyungdongDental') {
    ctx.font='900 21px system-ui, sans-serif'
    ctx.fillStyle='#407f88'
    ctx.fillText('♥',9,16,16)
    ctx.fillStyle=label.ink
    ctx.fillText('바른',32,16,28)
    ctx.fillStyle='#af8d2f'
    ctx.fillText('치과',58,16,29)
    ctx.fillStyle=label.ink
    ctx.fillText('의원 2F',95,16,41)
  } else if (artwork === 'twosomeWindow') {
    ctx.font='800 6px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,7,122)
    ctx.font='700 4px system-ui, sans-serif'
    ctx.fillText('COFFEE & DESSERT',64,13.2,112)
    ctx.strokeStyle=label.ink
    ctx.lineWidth=1
    ctx.beginPath()
    ctx.moveTo(47,20)
    ctx.lineTo(52,28)
    ctx.lineTo(77,28)
    ctx.lineTo(81,21)
    ctx.closePath()
    ctx.stroke()
    for(const x of [51,60,69,77]) {
      ctx.beginPath()
      ctx.moveTo(x,20)
      ctx.lineTo(x,27)
      ctx.stroke()
    }
  } else if (artwork === 'twosomeScript') {
    ctx.font='italic 14px "Snell Roundhand", cursive'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,16,123)
  } else if (artwork === 'twosomeMenu') {
    ctx.fillStyle='#211f1d'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#b34442'
    ctx.fillRect(2,2,124,2)
    ctx.font='900 6px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,8)
    for(const x of [7,40,73,103]) for(let line=0;line<5;line++) {
      ctx.fillRect(x,13+line*3.1,23-line%3*3.0,.66)
    }
  } else if (artwork === 'seaSpeed50') {
    ctx.translate(64,16)
    ctx.scale(4,1)
    oval(0,0,15.6,15.6,'#e7e7df')
    oval(0,0,14.3,14.3,'#ac302d')
    oval(0,0,11.25,11.25,'#f0eee3')
    ctx.font='800 11.8px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,0,.5)
  } else if (artwork === 'seaCrest') {
    ctx.translate(64,0)
    ctx.scale(4,1)
    ctx.strokeStyle=label.ink
    ctx.lineWidth=1.1
    ctx.beginPath()
    ctx.arc(0,5,2.2,0,Math.PI*2)
    ctx.moveTo(0,7)
    ctx.lineTo(0,23)
    ctx.moveTo(-5,11)
    ctx.lineTo(5,11)
    ctx.moveTo(-8,16)
    ctx.quadraticCurveTo(0,30,8,16)
    ctx.stroke()
    ctx.fillStyle=label.ink
    ctx.font='700 2.8px system-ui, sans-serif'
    ctx.fillText(label.text,0,28,30)
  } else if (artwork === 'seaDental') {
    ctx.font='900 20px system-ui, sans-serif'
    ctx.fillStyle='#493b29'
    ctx.fillText(label.text,64,16.9,123)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,15.7,123)
    ctx.fillStyle='#e6ab2c'
    ctx.fillRect(9,26,110,1.5)
  } else if (artwork === 'seaTooth') {
    ctx.translate(64,16)
    ctx.scale(4,1)
    ctx.fillStyle=label.ink
    ctx.beginPath()
    ctx.moveTo(0,-6)
    ctx.bezierCurveTo(-14,-16,-13,0,-8,7)
    ctx.bezierCurveTo(-5,17,-2,9,0,5)
    ctx.bezierCurveTo(3,9,6,17,9,7)
    ctx.bezierCurveTo(15,-10,7,-10,0,-6)
    ctx.fill()
    for(const [x,y] of [[-8,-10],[-13,-9],[-11,-14],[-8,-15]]) oval(x,y,2.5,2.3,label.ink)
  } else if (artwork === 'seaListings') {
    for(let i=0;i<4;i++) {
      ctx.fillStyle='#dadaba'
      ctx.fillRect(i*32+1,1,29,30)
      ctx.fillStyle=label.ink
      ctx.fillRect(i*32+4,4,22,4)
      ctx.fillRect(i*32+4,12,15,9)
      ctx.fillRect(i*32+4,25,18,2)
    }
  } else if (artwork === 'wtowerRound') {
    ctx.translate(64,16)
    ctx.scale(4,1)
    oval(0,0,15,15,'#e4eae3')
    oval(0,0,14,14,'#087451')
    for (const side of [-1,1]) {
      for (let wave=0;wave<3;wave++) {
        ctx.beginPath()
        ctx.moveTo(3*side,11-wave*3.2)
        ctx.bezierCurveTo(9*side,10-wave*3.2,10*side,3-wave*2.7,11.9*side,1.9-wave*2)
        ctx.lineWidth=1.3
        ctx.strokeStyle=label.ink
        ctx.stroke()
      }
    }
    oval(0,-1.2,3.6,5.0,label.ink)
    oval(-1.15,-1.9,.45,.34,'#087451')
    oval(1.15,-1.9,.45,.34,'#087451')
    oval(0,.7,1,.31,'#087451')
    ctx.fillStyle=label.ink
    ctx.font='700 9px system-ui, sans-serif'
    ctx.fillText('★',0,-8)
  } else if (artwork === 'wtowerCafeMenu') {
    ctx.fillStyle='#333932'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='800 5px system-ui, sans-serif'
    ctx.fillText(label.text,64,5)
    for (const x of [11,42,74,103]) {
      for (let row=0;row<5;row++) {
        ctx.fillStyle=row===0?'#dcaf79':'#b9b7a9'
        ctx.fillRect(x,11+row*3.2,17-row%3*2.9,.7)
      }
    }
  } else if (artwork === 'wtowerHarvest' || artwork === 'wtowerCoffeeArt') {
    const harvest=artwork==='wtowerHarvest'
    ctx.fillStyle=harvest?'#cdb58e':'#d9c7a2'
    ctx.fillRect(0,0,128,32)
    if (harvest) {
      oval(98,8,9,4,'#f1db92')
      oval(42,17,58,9,'#8a9163',.024)
      oval(101,22,51,9,'#586b51',-.05)
      oval(38,30,68,10,'#7a633e',-.04)
      for (let i=0;i<7;i++) oval(23+i*13,23+i%3*1.9,7,1.4,'#b8a269',-.16)
    } else {
      ctx.beginPath()
      ctx.moveTo(35,29)
      ctx.quadraticCurveTo(63,15,88,4)
      ctx.lineWidth=1.2
      ctx.strokeStyle='#77684a'
      ctx.stroke()
      for (let i=0;i<5;i++) {
        const x=44+i*10,y=24-i*4.3
        oval(x-5,y-2.1,11,2.6,label.ink,.24)
        oval(x+6,y+1.8,11,2.5,'#617060',-.22)
        oval(x+2,y,2.8,1.9,'#954c38')
      }
    }
  } else if (artwork === 'banaWordmark') {
    ctx.font='900 24px "Arial Rounded MT Bold", system-ui, sans-serif'
    ctx.fillStyle='#2f202a'
    ctx.fillText(label.text,64,17.9,117)
    ctx.fillStyle='#efc4d6'
    ctx.fillText(label.text,64,16.6,117)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,15.4,117)
  } else if (artwork === 'banaPink') {
    ctx.font='900 9px "Arial Rounded MT Bold", system-ui, sans-serif'
    for(const [i,word] of ['PINK','ME','UP'].entries()) {
      ctx.fillStyle=i===1 ? '#fff0e2' : label.ink
      ctx.fillText(word,64,6.5+9.4*i,109)
    }
  } else if (artwork === 'banaKiosk' || artwork === 'banaMenu') {
    const narrow=artwork==='banaKiosk'
    ctx.fillStyle='#ede3ec'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#d3498a'
    ctx.fillRect(1,2,126,narrow ? 3 : 5)
    ctx.fillStyle='#f9eaf5'
    ctx.font='800 4px system-ui, sans-serif'
    ctx.fillText(label.text,64,narrow?3.6:4.5,95)
    const wide=narrow?37:18
    for(let i=0;i<(narrow?3:6);i++) {
      const u=8+wide*i
      ctx.fillStyle=i%2===0?'#bb8b63':'#e094ad'
      ctx.fillRect(u+4,10,wide-8,8)
      ctx.fillStyle='#f2c3d5'
      ctx.fillRect(u+3,9,wide-6,1)
      ctx.fillStyle='#5e525d'
      ctx.fillRect(u+2,20,wide-4,1)
      ctx.fillStyle='#a7678a'
      ctx.fillRect(u+3,22,wide-7,1.4)
    }
    ctx.fillStyle='#d64a8e'
    ctx.fillRect(4,26,120,4)
  } else if (artwork === 'daeyeongTelecom') {
    ctx.fillStyle='#e9ebe7'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#ac423f'
    ctx.fillRect(6,6,15,5.6)
    ctx.fillStyle='#fff6eb'
    ctx.font='800 3.2px system-ui, sans-serif'
    ctx.fillText('SK telecom',13.5,9,14)
    ctx.fillStyle=label.ink
    ctx.font='900 20px system-ui, sans-serif'
    ctx.fillText('T',64,16)
  } else if (artwork === 'clinicClock') {
    ctx.fillStyle='#e4e2d7'
    ctx.fillRect(0,0,128,32)
    oval(64,16,48,12,'#a9a79b')
    oval(64,16,44,11,'#edece1')
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6
      oval(64+Math.cos(a)*37,16+Math.sin(a)*9.4,1.8,.47,'#544e43')
    }
    ctx.strokeStyle='#4d4a43'
    ctx.lineWidth=.9
    ctx.beginPath()
    ctx.moveTo(53,10.3)
    ctx.lineTo(64,16)
    ctx.lineTo(87,11.6)
    ctx.stroke()
  } else if (artwork === 'sunwooWak') {
    ctx.fillStyle='#f1e5d2'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#a43e38'
    ctx.fillRect(3,4,122,24)
    ctx.fillStyle='#eee5d3'
    ctx.fillRect(5,6,118,20)
    ctx.fillStyle='#293a55'
    for(const u of [7,104]) for(let row=0;row<6;row++) ctx.fillRect(u,7+row*3,17,1.8)
    ctx.fillStyle=label.ink
    ctx.font='900 14px system-ui, sans-serif'
    ctx.fillText(label.text,64,16,77)
  } else if (artwork === 'centralWordmark') {
    ctx.fillStyle='#f0f4e8'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#289b4d'
    ctx.fillRect(6,9,16,19)
    oval(14,17,5.2,6.2,'#eadd3b')
    oval(12.5,16.2,1.4,3.1,'#5eae46',-.55)
    oval(15.6,15.7,1.3,3.4,'#5eae46',.48)
    ctx.fillStyle='#43854d'
    ctx.font='700 7px serif'
    ctx.fillText('소문난',40,8.4,21)
    ctx.fillStyle=label.ink
    ctx.font='900 18px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.fillText(label.text,77,20.2,96)
  } else if (artwork === 'centralMenu') {
    ctx.fillStyle='#ece2d0'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#6b694c'
    ctx.fillRect(0,0,128,1.8)
    ctx.font='900 9px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,64,6.8,107)
    oval(64,20,55,9.5,'#8b5439')
    oval(64,19.6,48,7.8,'#f0e8d6')
    oval(64,19.4,40,6.2,'#bf9470')
    for(let i=0;i<10;i++) {
      const u=33+(i%5)*15,v=17.6+Math.floor(i/5)*3.1
      oval(u,v,8.4,.53,'#e4ca95',.085*Math.sin(i))
    }
    for(const [u,v] of [[48,19.4],[58,18.2],[65,20],[77,17.3],[81,20.2]]) {
      oval(u,v,3.3,.50,'#697345')
    }
  } else if (artwork === 'centralKitchen') {
    ctx.fillStyle='#ded8bc'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#4f7253'
    ctx.font='700 9px system-ui, sans-serif'
    ctx.fillText(label.text,64,8,115)
    ctx.fillStyle='#bc701e'
    ctx.font='900 15px system-ui, sans-serif'
    ctx.fillText('맛있어져라, 맛있어져라!',64,21.1,120)
  } else if (artwork === 'woori1940') {
    oval(7,16,5.2,11.2,'#589cca')
    oval(6.5,19,3.8,4.2,'#cfe4ee',.25)
    ctx.fillStyle=label.ink
    ctx.font='800 20px system-ui, sans-serif'
    ctx.fillText('우리은행',27,16,30)
    ctx.font='800 12px system-ui, sans-serif'
    ctx.fillText('WOORI BANK',67,16,44)
    ctx.font='700 11px system-ui, sans-serif'
    ctx.fillText('낙성대역지점',108,16,34)
  } else if (artwork === 'clinic1940') {
    const blue=ctx.createLinearGradient(0,0,128,18)
    blue.addColorStop(0,'#88bde6')
    blue.addColorStop(.53,'#e0ecff')
    blue.addColorStop(1,'#a0c2ec')
    ctx.fillStyle=blue
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#1f3144'
    ctx.font='800 8px system-ui, sans-serif'
    ctx.fillText('진료의 가치를 공유하는 부원장님',64,7.6,119)
    ctx.fillStyle=label.ink
    ctx.font='900 12px system-ui, sans-serif'
    ctx.fillText(label.text,64,18,119)
    ctx.fillStyle='#5285b8'
    ctx.fillRect(0,25,128,7)
    ctx.fillStyle='#e2ecff'
    ctx.font='750 5px system-ui, sans-serif'
    ctx.fillText('낙성대성모이비인후과',64,28.5,95)
  } else if (artwork === 'champGolf') {
    ctx.fillStyle='#203227'
    ctx.fillRect(0,0,128,32)
    ctx.font='900 14px system-ui, sans-serif'
    ctx.fillStyle='#edcd64'
    ctx.fillText('골프',34,14,34)
    ctx.fillStyle='#e4eee0'
    ctx.fillText('연습장',83,14,58)
    ctx.font='800 6px system-ui, sans-serif'
    ctx.fillStyle='#dce7e0'
    ctx.fillText('챔프',10,15,18)
    ctx.fillText('874.0287',28,26)
    ctx.fillStyle='#e7bf43'
    ctx.fillText('B1',111,26)
  } else if (artwork === 'restaurantTablet') {
    ctx.fillStyle='#24303a'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle='#333947'
    ctx.fillRect(3,2,123,5)
    ctx.font='750 3.6px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,18,4.7,27)
    for(const v of [9,14,19,24]) {
      ctx.fillStyle='#e3bd52'
      ctx.fillRect(2,v,22,3.8)
    }
    for(const [k,u] of [43,74,106].entries()) {
      ctx.fillStyle='#c9d9eb'
      ctx.fillRect(u-15,8,29,18)
      oval(u,16,12.8,6.3,'#f2eee1')
      oval(u,16,9.8,4.7,['#a85130','#694436','#b66d37'][k])
      for(const [x,y] of [[-6,-1],[0,1],[1,-2],[4,1]]) oval(u+x,16+y,2.1,.5,'#f7c673')
      ctx.fillStyle='#57617e'
      ctx.fillRect(u-9,22,18,2)
    }
  } else if (artwork === 'drinksCabinet') {
    ctx.fillStyle='#4c666d'
    ctx.fillRect(1,1,126,30)
    ctx.fillStyle='#81939e'
    ctx.fillRect(4,2,121,29)
    ctx.fillStyle='#426170'
    ctx.fillRect(7,5,114,25)
    for(let row=0;row<4;row++) {
      const y=5+row*5.8
      for(let j=0;j<10;j++) {
        const u=9+j*11
        ctx.fillStyle=['#51815e','#d98d41','#8facb7','#a9514a'][(j+row*2)%4]
        ctx.fillRect(u,y+.72,7,4.3)
        ctx.fillStyle='#d5d8cc'
        ctx.fillRect(u+1,y+.20,5,1.44)
      }
      ctx.fillStyle='#bdc8c5'
      ctx.fillRect(7,y+5.3,113,.64)
    }
    ctx.fillStyle='#b4d3e8'
    ctx.fillRect(9,4.8,2,23.6)
    ctx.fillRect(114,4.8,2,23.6)
  } else if (artwork === 'gamsungWordmark') {
    ctx.fillStyle='#af3039'
    ctx.beginPath()
    ctx.moveTo(1,25)
    ctx.lineTo(101,25)
    ctx.lineTo(110,7)
    ctx.lineTo(127,7)
    ctx.lineTo(127,29)
    ctx.lineTo(1,29)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle=label.ink
    ctx.font='700 20px "AppleMyungjo","Noto Serif CJK KR",serif'
    ctx.fillText(label.text,63,15,78)
  } else if (artwork === 'acropolis') {
    ctx.fillStyle='#353636'
    ctx.fillRect(1,12,126,17)
    ctx.font='900 18px system-ui, sans-serif'
    ctx.fillStyle='#c6c7c1'
    ctx.fillText('아크로폴리스',39,12,72)
    ctx.fillStyle=label.ink
    ctx.fillText('HOF Ⅱ',104,11,41)
    ctx.font='600 7px system-ui, sans-serif'
    ctx.fillStyle='#ede6d5'
    ctx.fillText('889-8301    2F',105,24,46)
  } else if (artwork === 'cafePoster' || artwork === 'cafeKiosk') {
    const poster=artwork==='cafePoster'
    ctx.fillStyle=poster?'#ccebf1':'#f4efdc'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=poster?'#5b9c68':'#93677c'
    ctx.fillRect(0,0,128,6)
    ctx.font='900 5px system-ui, sans-serif'
    ctx.fillStyle=poster?label.ink:'#f5f0e6'
    ctx.fillText(label.text,64,poster?9:3,96)
    const xs=poster?[64]:[31,94]
    for(const cx of xs) {
      const w=poster?31:18
      ctx.fillStyle=poster?'#ba5962':cx===31?'#bf6a7e':'#aa8d58'
      ctx.beginPath()
      ctx.moveTo(cx-w,15)
      ctx.lineTo(cx+w,15)
      ctx.lineTo(cx+w*.71,29)
      ctx.lineTo(cx-w*.76,29)
      ctx.closePath()
      ctx.fill()
      oval(cx,15,w,2.4,'#eab7a7')
      ctx.fillStyle='#f4efe0'
      ctx.fillRect(cx-w*.32,19,w*.64,2.5)
    }
  } else if (artwork === 'cafeMenu') {
    ctx.fillStyle='#81bce3'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=label.ink
    ctx.font='800 6px system-ui, sans-serif'
    ctx.fillText(label.text,64,5)
    for(let i=0;i<6;i++) {
      const y=10+i*3
      ctx.fillRect(9,y,15+i%3*5,.68)
      ctx.fillRect(44,y,10,.68)
      ctx.fillRect(71,y,22-i%3*3,.68)
      ctx.fillRect(109,y,10,.68)
    }
  } else if (artwork === 'pcWindow') {
    ctx.translate(64,16)
    ctx.scale(2.25,1)
    ctx.font='900 24px system-ui, sans-serif'
    ctx.lineWidth=.76
    ctx.strokeStyle=label.ink
    ctx.strokeText(label.text,0,0)
  } else if (artwork === 'pcArena') {
    ctx.font='900 15px system-ui, sans-serif'
    ctx.fillStyle='#d56065'
    ctx.fillText('RF',10,14,20)
    ctx.font='900 20px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,74,15,105)
    ctx.font='600 5px system-ui, sans-serif'
    ctx.fillText('REDFORCE',70,26,72)
  } else if (artwork === 'burgerBadge') {
    oval(64,16,60,15.8,'#f8e9c8')
    oval(64,16,56,14.98,'#ac5c39')
    oval(64,16,52.8,13.7,'#f1d69c')
    oval(64,8,37,3.7,'#e6a654')
    oval(64,24,37,3.4,'#e6a654')
    ctx.translate(64,16)
    ctx.scale(3.8,1)
    ctx.font='900 5.8px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText('BURGER',0,-2.8)
    ctx.fillText('KING',0,3.0)
  } else if (artwork === 'burgerMenu' || artwork === 'burgerMenuDark') {
    const dark=artwork==='burgerMenuDark'
    ctx.fillStyle=dark?'#483533':'#fcf1d9'
    ctx.fillRect(1,1,126,30)
    for(let i=0;i<3;i++) {
      const x=25+i*39
      ctx.fillStyle=dark?'#eddeaa':'#773e29'
      ctx.fillRect(x-18,4,36,3)
      burger(x,17,dark?10+i*2:12,7)
      ctx.fillStyle=dark?'#cfb98d':'#977751'
      ctx.fillRect(x-12,26,24,1)
    }
  } else if (artwork === 'burgerPoster' || artwork === 'burgerKiosk') {
    const kiosk=artwork==='burgerKiosk'
    ctx.fillStyle=kiosk?'#ece5d4':'#64342b'
    ctx.fillRect(0,0,128,32)
    ctx.fillStyle=kiosk?'#ba5034':'#edcf8b'
    ctx.fillRect(0,1,128,3)
    burger(kiosk?36:64,14,kiosk?21:41,7)
    if(kiosk) burger(91,14,22,7)
    ctx.fillStyle=kiosk?'#ba5034':'#eee0bb'
    ctx.fillRect(11,24,106,6)
    ctx.font='800 4.4px system-ui, sans-serif'
    ctx.fillStyle=kiosk?'#faf0d6':'#7b3c2f'
    ctx.fillText(kiosk?'ORDER HERE':'WHOPPER',64,27.2,103)
  } else if (artwork === 'bakeryLettering') {
    ctx.font='800 24px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.fillStyle='#60574a'
    ctx.fillText(label.text,51,18.2,91)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,50.4,16,91)
    ctx.font='700 6.4px system-ui, sans-serif'
    ctx.fillText('889–5170',111,21,27)
  } else if (artwork === 'bakeryPoster') {
    ctx.fillStyle='#eae4db'
    ctx.fillRect(5,1,118,30)
    ctx.fillStyle='#c7dadd'
    ctx.fillRect(8,2,112,7)
    ctx.fillStyle=label.ink
    ctx.font='800 3.9px system-ui, sans-serif'
    ctx.fillText(label.text,64,5.6,113)
    for(let i=0;i<4;i++) {
      const x=25+(i%2)*67
      const y=14+Math.floor(i/2)*9
      oval(x+8,y,25,3.7,['#ac653e','#c99051','#a97645','#d0a66e'][i],i%2 ? .048 : -.039)
      oval(x+5,y-.73,17,1.31,'#e2bb86')
    }
  } else if (artwork === 'churchLettering') {
    ctx.font='650 24px system-ui, "Apple SD Gothic Neo", sans-serif'
    const letters=[...label.text]
    const step=124/letters.length
    for(const [i,letter] of letters.entries()) {
      const x=2+(i+.5)*step
      ctx.fillStyle='#6e655c'
      ctx.fillText(letter,x+.8,17.7,step*.79)
      ctx.fillStyle=label.ink
      ctx.fillText(letter,x,16,step*.79)
    }
  } else if (artwork === 'edenSubway') {
    ctx.font='italic 1000 27px system-ui, sans-serif'
    ctx.fillStyle='#ffcd1d'
    ctx.fillText('SUB',30,17,48)
    ctx.fillStyle=label.ink
    ctx.fillText('WAY',85,17,63)
    for(const [tip,direction,tint] of [[3,-1,'#ffcd1d'],[125,1,label.ink]] as const) {
      const rise=direction>0 ? 12 : 21
      ctx.fillStyle=tint
      ctx.beginPath()
      ctx.moveTo(tip,rise)
      ctx.lineTo(tip-direction*8,rise-5.8)
      ctx.lineTo(tip-direction*8,rise-2.3)
      ctx.lineTo(tip-direction*13,rise-2.3)
      ctx.lineTo(tip-direction*13,rise+2.3)
      ctx.lineTo(tip-direction*8,rise+2.3)
      ctx.lineTo(tip-direction*8,rise+5.8)
      ctx.closePath()
      ctx.fill()
    }
  } else if (artwork === 'geumgangMoms') {
    ctx.font='750 27px system-ui, sans-serif'
    ctx.fillStyle='#735437'
    ctx.fillText(label.text,64.2,18,124)
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,63.8,15.5,124)
  } else if (artwork === 'geumgangJeonju') {
    ctx.font='900 21px system-ui, "Apple SD Gothic Neo", sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText('본가전주옥',11,17,20)
    ctx.fillText('전주콩나물국밥',61,16,84)
    ctx.fillStyle='#e25756'
    ctx.fillText('24시',112,14,29)
    ctx.fillStyle='#f1eee5'
    ctx.font='700 4.5px system-ui, sans-serif'
    ctx.fillText('낙성대점 02-875-6333',113,27,27)
  } else if (artwork === 'geumgangOpen') {
    oval(64,16,15,15,'#ad292e')
    ctx.fillStyle=label.ink
    ctx.font='900 13px system-ui, sans-serif'
    ctx.fillText('24',64,12,24)
    ctx.font='700 5px system-ui, sans-serif'
    ctx.fillText('OPEN',64,22,24)
  } else if (artwork === 'geumgangMenu') {
    for(let i=0;i<12;i++) {
      const x=9+i%6*11.6,y=8+Math.floor(i/6)*13
      oval(x,y,4.8,3.1,'#746553')
      oval(x,y,3.6,2.3,['#daae58','#986747','#b88967'][i%3])
      oval(x+.63,y-.39,1.22,.70,'#788e62')
      ctx.fillStyle='#5b5141'
      ctx.fillRect(x-3.01,y+4,5.72,.53)
    }
    for(let i=0;i<3;i++) {
      const x=82+i*16.1
      oval(x,17,7,7,'#6f6252')
      oval(x,17,5.4,5.2,i===1?'#a9895f':'#bb834f')
      oval(x,17,2.6,1.67,'#899560')
    }
  } else if (artwork === 'speedEnd') {
    ctx.fillStyle='#e3e4d8'
    ctx.fillRect(1,1,126,30)
    oval(64,12.3,51.3,10.25,'#a82f3a')
    oval(64,12.3,41.6,8.15,'#e9e9dd')
    ctx.save()
    ctx.translate(64,12.75)
    ctx.scale(4.4,1)
    ctx.font='800 12px system-ui, sans-serif'
    ctx.fillStyle=label.ink
    ctx.fillText(label.text,0,0)
    ctx.restore()
    ctx.strokeStyle='#343635'
    ctx.lineWidth=.77
    for(let i=0;i<4;i++) {
      ctx.beginPath()
      ctx.moveTo(13+i*4.9,24)
      ctx.lineTo(101+i*4.9,2)
      ctx.stroke()
    }
    ctx.fillStyle=label.ink
    ctx.font='800 5.3px system-ui, sans-serif'
    ctx.fillText('해   제',63,27.6)
  } else if (artwork === 'accessEnd') {
    ctx.fillStyle='#e6e3d4'
    ctx.fillRect(1,1,126,30)
    ctx.fillStyle='#244ba0'
    ctx.beginPath()
    ctx.moveTo(63,2.6)
    ctx.lineTo(114,22.4)
    ctx.lineTo(15,22.4)
    ctx.closePath()
    ctx.fill()
    oval(60,7.3,4.3,1.0,'#fffaf3')
    ctx.save()
    ctx.translate(60,13)
    ctx.scale(4.2,1)
    ctx.strokeStyle='#fffaf3'
    ctx.lineWidth=.48
    ctx.beginPath()
    ctx.arc(-.9,1.8,2.8,.06,4.16)
    ctx.moveTo(0,-3.9)
    ctx.lineTo(.23,-.22)
    ctx.lineTo(2.93,-.02)
    ctx.lineTo(4.37,3.06)
    ctx.stroke()
    ctx.restore()
    ctx.font='700 3.2px system-ui, sans-serif'
    ctx.fillStyle='#fffaf3'
    ctx.fillText(label.text,63,20)
    ctx.strokeStyle='#343a3b'
    ctx.lineWidth=.81
    for(let i=0;i<4;i++) {
      ctx.beginPath()
      ctx.moveTo(23+i*4.6,22)
      ctx.lineTo(104+i*4.6,3)
      ctx.stroke()
    }
    ctx.fillStyle='#35332d'
    ctx.font='800 5.3px system-ui, sans-serif'
    ctx.fillText('해   제',63,27.6)
  } else {
    ctx.fillStyle='#202a32'
    ctx.fillRect(2,2,124,28)
    for (const [px,py,rx,ry,angle,tones] of [
      [19,17,15,10,-.20,['#d9c6bd','#52282e','#8b5260']],
      [47,20,14,9,.42,['#d5c8bf','#35313b','#b57063']],
      [76,11,11,8,-.27,['#cfbca9','#64443e','#c68573']],
      [108,18,15,10,-.34,['#e0d1c3','#393034','#a9615f']],
    ] as const) {
      oval(px,py,rx,ry,tones[0],angle)
      oval(px,py,rx*.84,ry*.81,tones[1],angle)
      for(let i=0;i<5;i++) {
        const a=i*2.3
        const u=px+Math.cos(a)*rx*.46,v=py+Math.sin(a)*ry*.45
        oval(u,v,rx*.21,ry*.24,tones[2],a)
        oval(u-.35,v-.42,rx*.09,ry*.11,'#dec0a1',a)
      }
    }
  }
  ctx.restore()
}

export function storefrontSigns(storefronts: Storefront[],maxTextureSize: number,region: Region) {
  const extras = region === 'nakseongdae' ? [...neighborhoodLabels,...Object.values(naksLabels)] : [...koreaUniversityLabels,...kuPrintSigns,...kuDarlingSigns,...kuMammothSigns,...kuMarniSigns]
  const base=storefronts.length+extras.length
  const rows = Math.ceil((base+(region==='korea-university'?scienceCellCount:0))/columns)
  if (!rows) return undefined
  const {cellWidth,cellHeight,width,height}=storefrontLayout(rows,maxTextureSize,region)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined

  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const paint = (index:number,name:string,aspect:number,background:string,ink:string,caption?:string) => {
    const x = index%columns*cellWidth
    const y = Math.floor(index/columns)*cellHeight
    const size = caption ? 15 : name.length > 13 ? 15 : name.length > 8 ? 19 : 22
    ctx.fillStyle = background
    ctx.fillRect(x,y,cellWidth,cellHeight)
    ctx.fillStyle = ink
    ctx.font = '700 '+Math.round(size*cellHeight/32)+'px system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    const scale = cellWidth/(cellHeight*aspect)
    ctx.save()
    ctx.translate(x+cellWidth*.5,y+cellHeight*.52)
    ctx.scale(scale,1)
    ctx.fillText(name,0,caption ? -cellHeight*.18 : 0,(cellWidth-12)/scale)
    if (caption) {
      ctx.font = '500 '+Math.round(8*cellHeight/32)+'px system-ui, sans-serif'
      ctx.fillText(caption,0,cellHeight*.22,(cellWidth-15)/scale)
    }
    ctx.restore()
  }
  for (const [index,[, , , , width,storey,palette,name]] of storefronts.entries()) {
    const [background,ink] = region === 'korea-university' && name === '오리날닭' ? ['#efa327','#281b10'] :
      region === 'korea-university' && name === 'OLIVE YOUNG' ? ['#555650','#f4f4ea'] :
      region === 'korea-university' && name === '오징어바다' ? ['#b0ae9c','#202c2d'] : palettes[palette]
    paint(index,name,(width*.95-.10)/(storey*.22-.07),background,ink)
  }
  for (const [index,label] of extras.entries()) {
    const cell=storefronts.length+index
    if ('artwork' in label) storefrontArtwork(ctx,label.artwork,label,cell%columns*cellWidth,Math.floor(cell/columns)*cellHeight,cellWidth,cellHeight)
    else paint(cell,label.text,label.width/label.height,label.background,label.ink,
      'caption' in label ? label.caption : undefined)
  }
  if(region==='korea-university')scienceLabels.forEach((label,i)=>{
    const {cell,half,parts}=scienceSlot(base,i)
    const width=cellWidth/parts
    drawScienceSign(ctx,label,cell%columns*cellWidth+half*width,Math.floor(cell/columns)*cellHeight,width,cellHeight)
  })
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return { texture, rows }
}
