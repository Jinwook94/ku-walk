// Geometry and lettering follow the September 2026 sign at 10 Bukaksan-ro 29-gil.
export function drawGodaeDiningSign(ctx: CanvasRenderingContext2D,blade:boolean) {
  ctx.fillStyle='#eee6dc'
  ctx.fillRect(0,0,128,32)
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  if(blade) {
    ctx.scale(4,.25)
    ctx.fillStyle='#703734'
    ctx.font='900 16px system-ui,sans-serif'
    for(const [i,letter] of Array.from('고대식당').entries()) ctx.fillText(letter,16,21+i*19,22)
    ctx.fillStyle='#4d5261'
    ctx.font='800 5.5px system-ui,sans-serif'
    ctx.fillText('한식뷔페',16,93,28)
    ctx.fillText('무한리필',16,101,26)
    ctx.fillStyle='#784441'
    ctx.fillRect(0,107,32,21)
    ctx.fillStyle='#f4cb64'
    ctx.font='800 6px system-ui,sans-serif'
    ctx.fillText('고대 하숙',16,114,28)
    ctx.fillText('원룸',16,122,26)
    return
  }

  const weekdays=['월요일','화요일','수요일','목요일','금요일']
  const dishes=['보쌈','닭볶음탕','생선조림','감자탕','제육쌈밥']
  const colors=[['#ac7864','#864b3b','#a16c38'],['#bc4829','#d77237','#7e3a37'],['#b84023','#a78152','#cf983f'],
    ['#773a24','#ab7349','#8b5c3e'],['#a74e38','#874435','#ad8355']]
  for(const [i,day] of weekdays.entries()) {
    const x=11+i*20.1
    ctx.fillStyle='#6e4f46'
    ctx.font='800 4px system-ui,sans-serif'
    ctx.fillText(day,x,3.4,18)
    ctx.fillStyle=i%2?'#897267':'#74695d'
    ctx.fillRect(x-8.70,6.2,17.4,14.9)
    ctx.fillStyle='#cec2aa'
    ctx.beginPath()
    ctx.ellipse(x,13.7,7.31,6.05,-.14,0,Math.PI*2)
    ctx.fill()
    for(let j=0;j<23;j++) {
      const angle=j*2.39
      const r=1.37+(j%7)*.57
      ctx.fillStyle=j%6===0?'#667346':colors[i][j%3]
      ctx.beginPath()
      ctx.ellipse(x+Math.cos(angle)*r,13.68+Math.sin(angle)*r*.78,1.27+j%3*.22,.74+j%2*.25,angle,0,Math.PI*2)
      ctx.fill()
    }
    ctx.font='800 3.25px system-ui,sans-serif'
    ctx.fillStyle='#465364'
    ctx.fillText(dishes[i],x,23.55,17)
  }
  ctx.font='650 3.1px system-ui,sans-serif'
  ctx.fillStyle='#735953'
  for(const [i,word] of ['고대 하숙','고대 원룸','고대식당'].entries()) ctx.fillText(word,114,9+i*5,23)
  ctx.fillStyle='#854941'
  ctx.fillRect(0,26.5,128,5.5)
  ctx.fillStyle='#fff2e4'
  ctx.font='850 3.9px system-ui,sans-serif'
  ctx.fillText('한식뷔페 무한리필 7,000원 / 점심특선 8,000원',62,29.14,114)
}
