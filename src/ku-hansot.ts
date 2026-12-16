import { Mesh } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { RowKit } from './ku-anam138'
import { tacoGrade,tacoUnits } from './ku-goryeodae-100-layout'

export function drawHansot(k:RowKit){
  const {box,surface,lettering,gradient,paint,random,ivory,slate,silver,dark}=k
  const b=tacoUnits[1].y
  const grout=paint('#736860'),ceramic=paint('#c4bbb1'),yellow=paint('#ebab19')
  box(grout,18.46,-.098,b+3.31,5.95,.084,1.236)
  for(let i=0;i<8;i++)for(let j=0;j<4;j++)
    box(ceramic,15.852+i*.745,-.139,b+2.845+j*.31,.738,.037,.305)
  box(yellow,18.46,-.171,b+2.765,5.96,.092,.104)
  box(ivory,18.37,-.186,b+3.345,4.71,.066,.255)
  for(const [x,width,m] of [[17.095,1.853,yellow],[18.575,.658,yellow],[19.329,.663,paint('#d76334')],[20.081,.663,paint('#b6353e')]] as const){
    const panel=new Mesh(new RoundedBoxGeometry(width,.641,.207,3,.102),m)
    panel.position.set(x,b+3.346,.262);k.g.add(panel);k.resources.push(panel.geometry)
  }
  surface(18.46,-.369,b+3.346,5.95,.937,c=>{
    lettering(c,'따끈한도시락',1.268,.619,.164,1.19,'#842d19')
    lettering(c,'한',3.843,.482,.509,.512,'#f5c698')
    lettering(c,'솥',4.596,.482,.501,.519,'#f0c4a2')
    lettering(c,'T.927-1830',1.271,.872,.136,1.112,'#281c17')
    lettering(c,'고대안암점',4.447,.872,.136,1.047,'#281c17')
  },.999)
  // Separate glass leaves keep the swung-open entrance clear.
  for(const [i,x] of [16.349,18.704,19.784,20.366].entries()){
    const w=i===3?.499:.577
    surface(x,-.134,b+1.145,w,1.028,c=>{
      gradient(c,w,1.028,['#4c96b8','#a1ba72','#efcd64','#382a21'][i],['#e2e1d8','#e7e0ca','#d6a547','#f1e4c8'][i])
      lettering(c,['한솥도시락','덮밥','한솥','도시락'][i],w/2,.104,.095,w*.9,'#fff9e4')
      for(const y of i===3?[.334,.739]:[.49]){
        c.beginPath();c.ellipse(w/2,y,w*.446,w*.342,0,0,2*Math.PI);c.fillStyle='#eee5dc';c.fill()
        for(let j=0;j<170;j++){
          const a=random()*6.283,r=Math.sqrt(random())*.365*w
          c.fillStyle=['#8a431b','#c09260','#66311c','#758439','#faf0c8','#ac6735'][j%6]
          c.beginPath();c.ellipse(w/2+Math.cos(a)*r,y+Math.sin(a)*r*.734,.03,.016,a,0,6.284);c.fill()
        }
      }
      if(i!==3)lettering(c,'한솥',w/2,.894,.117,.378,'#37231a')
    })
  }
  const y=tacoGrade(13.24,-.55)
  box(slate,13.24,-.55,y+.052,.68,.438,.104)
  box(dark,13.24,-.55,y+1.052,.752,.052,1.932)
  surface(13.24,-.582,y+1.052,.701,1.89,c=>{
    gradient(c,.701,1.89,'#f6c4de','#d36596')
    lettering(c,'여성전용 헬스장 &',.35,.18,.077,.605,'#893b55')
    lettering(c,'전문 PT',.35,.309,.089,.396,'#893b55')
    c.fillStyle='#aa2448';c.beginPath();c.roundRect(.095,.449,.51,1.324,.085);c.fill()
    lettering(c,'LIMITED OFFER',.35,.61,.054,.432,'#fff2f2')
    for(const [i,line] of ['기 특','간 별','한 가','정 격'].entries())
      lettering(c,line,.35,.824+i*.194,.144,.421,'#fff6ec')
  })
  for(const x of [12.884,13.596])box(silver,x,-.55,y+1.03,.021,.061,1.983)
}
