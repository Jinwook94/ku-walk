const letter=(text:string)=>({text,artwork:'ku18-letter',ink:'#eee6d7'})
export const bohemianSigns={
  coffeeC:letter('C'),coffeeO:letter('O'),coffeeF:letter('F'),coffeeE:letter('E'),
  pluma:{text:'la Pluma',artwork:'ku18-pluma',ink:'#ede5db'},
  bohemian:{text:'보헤미안',caption:'COFFEE HOUSE',ink:'#e6d9bc',background:'transparent',width:.96,height:.29},
  bornAgain:{text:'Born again',artwork:'ku18-born',ink:'#fffbf3'},
  yoga:{text:'그룹 요가',artwork:'ku18-yoga',ink:'#fffbf3'},
  house18:{text:'18',caption:'고려대로27길',ink:'#ffffff',background:'#26457d',width:.29,height:.21},
} as const
export function bohemianArtwork(ctx:CanvasRenderingContext2D,art:string,label:{text:string,ink:string}){
  ctx.save()
  ctx.clearRect(0,0,128,32)
  ctx.fillStyle=label.ink
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  if(art==='ku18-letter'){
    ctx.translate(0,32)
    ctx.rotate(-Math.PI/2)
    ctx.font='166px "Times New Roman",serif'
    ctx.fillText(label.text,16,71,30)
  }else if(art==='ku18-yoga'){
    ctx.font='10px sans-serif'
    ;['1:5  그룹 요가','1:5  그룹 필라','1:1  개인 필라'].forEach((line,i)=>ctx.fillText(line,64,6+i*10))
  }else{
    ctx.font='32px "Times New Roman",serif'
    ctx.fillText(label.text,64,17,126)
  }
  ctx.restore()
}
