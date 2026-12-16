export function drawStudentUnionBanner(
  ctx:CanvasRenderingContext2D,artwork:string,label:{text:string;ink:string;caption?:string;background?:string},
) {
  if(artwork==='kuUnionName') {
    ctx.fillStyle=label.background ?? '#302526'
    ctx.fillRect(0,0,128,32)
    ctx.textAlign='left'
    ctx.textBaseline='middle'
    ctx.fillStyle=label.ink
    ctx.font='800 15px system-ui, sans-serif'
    ctx.fillText(label.text,8,16,72)
    ctx.font='bold 7px Arial'
    ctx.fillText(label.caption ?? '',82,12,42)
    ctx.font='600 6px system-ui, sans-serif'
    ctx.fillText('학생회관',82,21)
    return
  }
  // The banner uses the atlas cell on its side, keeping 128 pixels along its height.
  ctx.transform(0,-1,1,0,0,32)
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  const text=(value:string,y:number,font:string,ink=label.ink) => {
    ctx.font=font
    ctx.fillStyle=ink
    ctx.fillText(value,16,y,28)
  }
  const stack=(value:string,top:number,step:number,font:string) => {
    for (const [i,glyph] of Array.from(value).entries()) text(glyph,top+i*step,font)
  }
  const hangul='system-ui, "Apple SD Gothic Neo", sans-serif'
  const stripe=(top:number,height:number,tint:string) => {
    ctx.fillStyle=tint
    ctx.fillRect(0,top,32,height)
  }

  ctx.fillStyle=label.background ?? '#807874'
  ctx.fillRect(0,0,32,128)
  ctx.fillStyle='#ffffff14'
  ctx.fillRect(3,0,2,128)
  ctx.fillStyle='#29272c17'
  ctx.fillRect(27,0,3,128)
  switch (artwork) {
    case 'kuUnionBagel':
    case 'kuUnionPizza':
    case 'kuUnionChicken':
    case 'kuUnionMenu': {
      const bagel=artwork==='kuUnionBagel'
      const menu=artwork==='kuUnionMenu'
      const oval=(x:number,y:number,w:number,h:number,tint:string)=>{
        ctx.fillStyle=tint
        ctx.beginPath()
        ctx.ellipse(x,y,w,h,0,0,Math.PI*2)
        ctx.fill()
      }
      text(bagel?'ROUTINE COFFEE':label.text,12,'bold 6px Arial')
      oval(16,43,14,19,'#e5d7be')
      oval(16,42,12,16,'#a65426')
      oval(16,40,11.4,14,'#da984f')
      if(bagel) oval(16,40,4.4,6,'#8e482b')
      for(let j=0;j<12;j++) {
        const t=j*Math.PI/6
        oval(16+Math.sin(t)*8,40+Math.cos(t)*10,bagel ? .65 : 2,bagel?1:3,
          bagel?'#ffe6b4':j%3===0?'#516131':'#86381c')
      }
      text(bagel?label.text:label.caption ?? '',70,'900 10px Arial')
      if(bagel) text('ALL DAY',80,'bold 7px Arial')
      stripe(90,27,'#f6f2e6')
      for(let i=0;i<4;i++) {
        ctx.fillStyle='#444342'
        ctx.fillRect(4,95+i*5,16+i%2*3,1.2)
        ctx.fillRect(23,95+i*5,5,1.2)
      }
      if(menu) text('1F',81,'bold 8px Arial')
      return
    }
  }
  // The seven cloth banners, from the west end of the balcony. Coordinates
  // are in the rotated atlas cell, with the mounting bar at y=0.
  const path=(d:string,color:string,width=0)=>{
    const shape=new Path2D(d)
    if(width) {
      ctx.strokeStyle=color
      ctx.lineWidth=width
      ctx.stroke(shape)
    } else {
      ctx.fillStyle=color
      ctx.fill(shape)
    }
  }
  const oval=(x:number,y:number,w:number,h:number,color:string)=>{
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.ellipse(x,y,w,h,0,0,Math.PI*2)
    ctx.fill()
  }
  const column=(x:number,word:string,y:number,step:number,size:number,color=label.ink)=>{
    ctx.save()
    ctx.translate(x-16,0)
    ctx.fillStyle=color
    for(const [i,ch] of Array.from(word).entries()) text(ch,y+i*step,'bold '+size+'px '+hangul,color)
    ctx.restore()
  }
  const ink='#372831',ivory='#ece6db',wine='#662c40'
  const tiger=(x:number,y:number,size:number)=>{
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(size,size)
    const fur='#d4a461'
    for(const side of [-1,1]) {
      oval(7*side,-4,4.8,4.4,ink)
      oval(7*side,-4,4.4,4,fur)
      oval(7*side,-4,3,2.8,'#ebd2ca')
    }
    oval(0,1,11.7,7.9,ink)
    oval(0,1,11.3,7.5,fur)
    oval(0,5.2,5.8,2.8,ivory)
    for(const side of [-1,1]) {
      oval(3*side,.5,.46,.7,ink)
      oval(6.1*side,3.1,2,.84,'#cd846e')
      for(const dy of [0,1.8]) path('M'+11*side+' '+(1+dy)+'l'+(-4*side)+' .5',ink,.38)
    }
    path('M-3 3Q-2 4.6 0 3Q2 4.6 3 3M-3 -4L0 -5L3 -4M-2 -2.6L0 -3.3L2 -2.6',ink,.52)
    oval(0,2.6,.67,.4,ink)
    ctx.restore()
  }
  switch(artwork) {
    case 'kuUnionCcc':
      for(let i=0;i<5;i++) {
        oval(i%2?19:26,3+i*7,4.8,4.4,'#efd2c43e')
        oval(i%2?19:26,3+i*7,1.4,1.6,'#af634e66')
      }
      column(4,'Jesus Loves',4,3.2,3.7,'#efcabc')
      path('M16 36V63M9 44H23','#f2dfc5',1.7)
      text(label.text,72,'bold 14px Arial')
      text('고려대 중앙',85,'bold 6px '+hangul)
      text('기독교 선교회',92,'bold 6px '+hangul)
      text('@koreaunivccc',100,'bold 4px Arial')
      break
    case 'kuUnionTea':
      stripe(0,19,'#9eb3b4')
      for(let i=0;i<8;i++) {
        ctx.fillStyle=i%2?'#698782':'#bed1cb'
        ctx.fillRect(3+(i%4)*7,3+Math.floor(i/4)*7,5,5)
        oval(5.5+(i%4)*7,5+Math.floor(i/4)*7,1.5,1.6,'#527272')
      }
      for(let y=21;y<126;y+=3) for(let x=1;x<32;x+=3) oval(x,y,.36,.36,'#d9e9da50')
      text('고려대학교 유일 차문화 동아리',22,'bold 3.5px '+hangul)
      for(let i=0;i<4;i++) {
        ctx.fillStyle='#284746'
        ctx.beginPath()
        ctx.roundRect(6,26+i*17,20,15,2)
        ctx.fill()
      }
      stack(label.text,34,17,'900 14px '+hangul)
      text('◎ kuteaclub',98,'bold 4px Arial')
      path('M25 117C34 110 32 125 24 126',ink,3)
      path('M27 116L29 118M29 122L31 123','#d9b06d',2)
      tiger(14,117,1)
      path('M14 111V106Q10 102 8 105Q11 107 14 106Q19 102 21 104Q19 107 14 106','#7da371')
      path('M14 111V106M8 105Q11 102 14 106Q18 102 21 104',ink,.48)
      ctx.fillStyle='#d2d2c7'
      ctx.fillRect(1,124,25,4)
      for(const x of [5,20]) oval(x,124,2,2.2,'#d6ab72')
      break
    case 'kuUnionFolk':
      text('高大農樂隊',5,'bold 5px serif')
      path('M32 15C21 6 3 11 6 17S19 19 7 16S-2 36 9 27',ivory,.68)
      stack(label.text,29,16,'italic 800 16px "Nanum Brush Script",serif')
      column(3,'한투스퀘어학생회관515호',32,3,3)
      column(29,'9월까지신입부원상시모집',54,3,3)
      // Stripes taper down the flanks and curl around the tiger's head.
      path('M1 128Q-2 99 11 104Q29 103 30 116L27 123L21 120L19 128H16L15 121H8L7 128Z','#a6a4ae')
      for(let i=0;i<9;i++) {
        const x=3+i*2
        path('M'+x+' 105q-4 7 2 16q-4 -9 0 -16','#302f39')
      }
      oval(23,114,6.6,6.3,'#32303b')
      for(const side of [-1,1]) {
        oval(23+side*4,108,1.7,1.6,'#b2b0b9')
        oval(23+side*2.6,113,1,.5,ivory)
        oval(23+side*1.5,116,1.6,1.3,'#cecbd0')
      }
      path('M19 112L23 110L27 112M20 110L23 109L26 110M18 114L21 115M28 114L25 115',ivory,.55)
      break
    case 'kuUnionNavigator':
      stripe(0,20,wine)
      for(const [i,line] of ['To Know','Christ','And','To Make','Him Known'].entries()) text(line,3+i*3.5,'bold 3px Arial',ivory)
      path('M6 35L24 35L20 39H10ZM15 34V22L23 33ZM13 25L7 33H13Z','#483a40')
      path('M6 39Q10 42 16 40T25 40','#3b607a',1.3)
      column(10,label.text,49,10.3,11,'#251e30')
      column(23,'고려대학교기독교동아리',48,4.1,4.9,wine)
      path('M0 107Q17 96 30 109V127H0ZM30 20H32V128H30Z',wine)
      oval(6,125,15,15,'#d8d2dd')
      tiger(15,102,.56)
      break
    case 'kuUnionCritic':
      oval(16,11,6,6,'#cbbaca')
      text('예',11,'6px '+hangul)
      text('예 술',26,'500 9px '+hangul)
      text('비 평',37,'500 9px '+hangul)
      text('연구회',48,'500 9px '+hangul)
      text('신입회원',59,'600 5px '+hangul)
      text('상시모집',65,'600 5px '+hangul)
      for(let i=0;i<9;i++) {
        ctx.fillStyle='#806d876b'
        ctx.fillRect(3,81+i*3,26-i%3*2,.8)
      }
      text('학생회관 208호',117,'600 4px '+hangul)
      break
    case 'kuUnionArts':
      text('고려대 유일',12,'600 5px '+hangul)
      text('댄스 스포츠',18,'600 5px '+hangul)
      text('중앙 동아리',24,'600 5px '+hangul)
      text('불타는',34,'5px '+hangul)
      text('아름다움',40,'5px '+hangul)
      text('댄스 스포츠',46,'5px '+hangul)
      oval(24,52,1.8,2,ink)
      path('M29 52L24 56L18 54L13 50L16 55L22 58L20 62L28 72L26 60Z',ink)
      oval(16,56,1.9,1.8,wine)
      path('M4 52L14 58L20 57L29 54L21 60L15 66Q10 69 0 66L0 79Q24 83 30 69Q19 70 19 61L12 60Z','#aa717d')
      for(let i=0;i<10;i++) {
        ctx.beginPath()
        ctx.moveTo(18,60)
        ctx.bezierCurveTo(8+i*2,70,-12+i*5,65+i*2,4+i*2,89-i*.63)
        ctx.strokeStyle=i%2?'#ecbdbd':wine
        ctx.lineWidth=.78
        ctx.stroke()
      }
      text('신입부원 모집중',113,'bold 4px '+hangul)
      break
    case 'kuUnionOrchestra':
      stripe(0,26,wine)
      stripe(124,4,wine)
      path('M2 17L16 6L30 17M3 20Q16 25 29 20',ivory,.6)
      text('K.U.O.',15,'bold 6px Georgia',ivory)
      text('Korea University',29,'italic 4px Georgia')
      column(7,'고려대학교',37,9,8.5)
      column(22,'관현악부',59,9,9)
      path('M13 46L29 36L26 47Q19 52 13 46ZM16 46L26 42L21 50',wine,.86)
      text('학생회관 401호',103,'bold 4px '+hangul)
      break
  }
  // Light and dark pleats run from the upper clips to the weighted hem.
  const folds=ctx.createLinearGradient(0,0,32,0)
  for(let i=0;i<=32;i++) folds.addColorStop(i/32,i%5===0?'#14102326':i%3===1?'#fff9ed17':'#14102302')
  ctx.fillStyle=folds
  ctx.fillRect(0,0,32,128)
}
