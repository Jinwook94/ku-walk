import { InstancedMesh,LatheGeometry,Matrix4,Mesh,Vector2,Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { RowKit } from './ku-anam138'
import { salonStair,salonSeats,salonFloor } from './ku-vivas-layout'

export function drawVivas(k:RowKit){
  const {box,round,paint,glass,surface,lettering,gradient,silver,slate,ivory,dark,wood,lamp,grey}=k
  const red=paint('#9a2630'),burgundy=paint('#60202b'),white=paint('#e5e0dc'),soot=paint('#28242a')
  const s=salonStair,b=s.base,t=salonFloor
  const mid=(s.left+s.right)/2,w=s.right-s.left
  // Set the stairs back from the tile threshold. The white service door stays shut.
  box(red,23.45,3.8,b+3.73,.82,7.6,7.59)
  box(white,24.298,4.378,b+3.522,.871,6.487,7.1)
  box(slate,24.991,.577,b-.167,2.327,1.21,.334)
  box(white,24.294,1.097,b+1.097,.771,.081,2.193)
  box(dark,24.569,1.039,b+1.013,.15,.083,.037)
  box(white,26.274,2.763,b+3.5,.171,5.526,7.08)
  box(white,26.274,6.459,b+1.596,.171,1.879,3.192)
  box(red,26.28,.018,b+1.278,.187,.204,2.556)
  box(silver,24.724,.003,b+1.274,.063,.091,2.548)
  box(glass,24.296,.013,b+1.269,.813,.072,2.538)
  box(glass,26.108,.635,b+1.228,.048,1.213,2.456)
  box(silver,26.107,1.225,b+1.247,.058,.061,2.494)
  box(silver,26.046,1.107,b+1.093,.049,.061,.572)
  box(silver,25.023,-.032,b+2.492,2.327,.147,.091)
  for(let j=0;j<s.count;j++){
    const d=s.start+j*s.run,y=b+(j+1)*s.rise
    const depth=j===s.count-1?7.43-d:s.run
    box(slate,mid,d+depth*.5,y-.095,w,depth,.19)
    box(grey,mid,d+depth*.5,y-.025,w,depth,.049)
    box(silver,mid,d+.017,y-.007,w,.039,.013)
    box(burgundy,mid,d-.003,y-.106,w*.88,.009,.095)
    for(const sign of [-1,1]){
      const x=mid+sign*(w/2-.079)
      if(j%3===0)box(silver,x,d,y+.401,.042,.049,.803)
      box(silver,x,d+.5*s.run,y+.814,.049,s.run+.006,.061)
    }
  }
  box(white,30.2,7.516,b+3.6,14.32,.172,7.66)
  box(white,37.278,3.758,t+1.862,.142,7.516,3.725)
  box(white,30.2,3.8,t+3.733,14.32,7.6,.696)
  box(red,30.21,.012,t+3.292,14.323,.334,1.431)
  box(red,25.01,.01,t+1.435,3.51,.229,2.96)
  box(red,37.007,.01,t+1.428,.696,.219,2.949)
  box(red,31.64,.011,t+.175,9.988,.223,.349)
  box(glass,31.68,-.055,t+1.525,9.96,.041,2.345)
  for(let j=0;j<=5;j++)box(slate,26.701+j*1.991,-.093,t+1.501,.063,.109,2.354)
  for(const y of [.373,2.654])box(grey,31.68,-.094,t+y,9.994,.116,.061)
  for(const sign of [-1,1]){
    surface(24.71+sign*1.112,-.147,t+1.614,.689,2.822,c=>{
      // Mirrored line drawings on the narrow red panels beside the stairwell.
      if(sign>0){c.translate(.689,0);c.scale(-1,1)}
      c.strokeStyle='#edc8a2';c.lineWidth=.011
      for(let j=0;j<9;j++){
        c.beginPath();c.moveTo(.127+j*.033,.353)
        c.bezierCurveTo(.856,.892,-.181,1.212,.215+j*.029,1.772)
        c.bezierCurveTo(.558,2.139,.156+j*.037,2.21,.115+j*.04,2.51);c.stroke()
      }
      c.beginPath();c.moveTo(.491,.979);c.lineTo(.593,1.263);c.lineTo(.535,1.286)
      c.bezierCurveTo(.546,1.501,.46,1.548,.331,1.48);c.stroke()
    },.802)
  }
  for(const y of [4.778,5.341,5.91,6.473])box(silver,24.72,-.244,b+y,1.426,.061,.042)
  // Salon furniture is an interpretation of the visible second-floor use.
  box(wood,31.698,3.76,t-.132,11.075,7.52,.264)
  const tiles=['#bdaea1','#b2a599','#b6a99e','#b2a79e'].map(v=>paint(v))
  for(let j=0;j<12;j++)for(let i=0;i<18;i++){
    const a=(i*997+j*271+i*j)%4
    box(tiles[a],26.187+(i+.5)*.613,(j+.5)*.621,t-.012,.608,.616,.031)
  }
  const cushion=new RoundedBoxGeometry(1,1,1,3,.185)
  const bowl=new LatheGeometry([
    new Vector2(.001,-.148),new Vector2(.182,-.146),new Vector2(.255,-.102),
    new Vector2(.298,.019),new Vector2(.284,.052),new Vector2(.246,.043),
    new Vector2(.208,-.051),new Vector2(.142,-.092),new Vector2(.001,-.106)
  ],28)
  const leather=paint('#574a47'),pewter=paint('#887b6b')
  k.resources.push(cushion,bowl)
  const seats=new InstancedMesh(cushion,leather,salonSeats.length*2+12)
  const matrix=new Matrix4()
  let part=0
  const pad=(u:number,d:number,h:number,w:number,l:number,height:number,tilt:number)=>{
    matrix.makeRotationX(tilt).scale(new Vector3(w,height,l)).setPosition(u,t+h,-d)
    seats.setMatrixAt(part++,matrix)
  }
  k.g.add(seats);k.resources.push(seats)
  const shadow=surface(31.7,3.8,t+.006,10.94,7.237,c=>{
    const shade=(x:number,z:number,w:number,l:number)=>{
      c.save();c.translate(x-26.23,7.4185-z);c.scale(w,l)
      const fade=c.createRadialGradient(0,0,.22,0,0,1)
      fade.addColorStop(0,'#170d06ae');fade.addColorStop(.54,'#22181053');fade.addColorStop(1,'#251c1300')
      c.fillStyle=fade;c.fillRect(-1,-1,2,2);c.restore()
    }
    for(const u of salonSeats){shade(u,1.442,.73,.741);shade(u,.44,1.284,.638)}
    for(const u of [30.34,32.22,34.1])shade(u,4.244,1.036,1.209)
    shade(27.436,3.862,1.52,.906);shade(31.965,7.17,4.686,.928)
  },.98,1,81)
  shadow.rotation.x=-Math.PI/2
  for(const d of [1.594,3.879,6.164]){
    box(wood,37.181,d,t+1.805,.063,1.669,2.063)
    const artwork=surface(37.134,d,t+1.805,1.579,1.97,c=>{
      gradient(c,1.579,1.97,'#efdbbd','#be9079')
      c.fillStyle='#724a38';c.beginPath();c.arc(.789,.839,.578,0,Math.PI*2);c.fill()
      for(let i=0;i<23;i++){
        c.strokeStyle=i%2?'#efe5d9':'#261e14';c.lineWidth=.013
        c.beginPath();c.moveTo(.416+.026*i,.24)
        c.bezierCurveTo(1.411,.509,.169,1.073,.434+.025*i,1.542);c.stroke()
      }
      lettering(c,'VIVAs',.789,1.78,.139,1.052,'#473630')
    })
    artwork.rotation.y=-Math.PI/2
  }
  for(const u of salonSeats){
    box(soot,u,.478,t+.43,1.014,.431,.86)
    box(wood,u,.506,t+.888,1.038,.537,.057)
    box(silver,u,.353,t+1.539,.946,.079,1.244)
    box(glass,u,.397,t+1.539,.874,.036,1.152)
    for(const side of [-1,1]){
      box(lamp,u+side*.431,.414,t+1.539,.03,.039,1.154)
      box(soot,u+side*.337,1.466,t+.672,.078,.558,.137)
      box(silver,u+side*.332,1.437,t+.555,.039,.067,.249)
    }
    round(silver,u,1.479,t+.066,.341,.092)
    round(grey,u,1.479,t+.276,.083,.42)
    pad(u,1.467,.458,.641,.627,.152,0)
    pad(u,1.791,.783,.682,.142,.623,-.11)
    for(const side of [-1,1])box(side<0?ivory:burgundy,u+side*.341,.614,t+1.019,.078,.089,.204)
    box(lamp,u,1.104,t+3.353,1.193,.116,.043)
  }
  box(wood,27.435,3.862,t+.483,1.61,.84,.965)
  box(white,27.435,3.862,t+.992,1.66,.87,.061)
  box(soot,27.437,3.945,t+1.214,.611,.117,.368)
  box(soot,31.965,7.069,t+.967,6.15,.73,1.933)
  for(let j=0;j<5;j++){
    box(wood,31.965,6.823,t+.378+j*.355,6.149,.249,.043)
    for(let i=0;i<34;i++){
      const u=29.095+i*.174
      box([white,burgundy,grey,ivory][(i*3+j)%4],u,6.766,t+.515+j*.355,.109,.134,.226)
      box(slate,u,6.766,t+.64+j*.355,.053,.074,.036)
    }
  }
  for(const u of [30.34,32.22,34.1]){
    box(soot,u,4.413,t+.241,.553,.973,.482)
    pad(u,3.991,.472,.678,.683,.187,.083)
    pad(u,4.337,.712,.619,.183,.718,-.52)
    for(const sign of [-1,1])pad(u+.34*sign,4.003,.62,.127,.803,.284,-.069)
    const sink=new Mesh(bowl,white)
    sink.scale.set(1.24,1,.921);sink.position.set(u,t+.993,-4.707)
    k.g.add(sink)
    round(pewter,u,4.707,t+.897,.045,.018)
    round(silver,u,4.883,t+1.061,.028,.185)
    box(silver,u,4.82,t+1.153,.055,.153,.048)
    box(lamp,u,4.071,t+3.349,1.346,.147,.059)
  }
  surface(31.68,-.081,t+1.53,9.924,2.261,c=>{
    gradient(c,9.924,2.261,'#213a45','#7e918a')
    for(let j=0;j<28;j++){
      c.fillStyle='#1f32355e';c.fillRect(.417*j,.51+Math.cos(j)*.32,.392,1.99)
      c.fillStyle='#bdc6be54';c.fillRect(.417*j+.053,.963,.332,.37)
    }
  },.361,1,149)
  // Projecting scissors and lettering on the upper fascia.
  surface(31.73,-.231,t+3.361,10.47,1.277,c=>{
    gradient(c,10.47,1.277,'#9b2636','#782235')
    lettering(c,'VIVAs 헤어',4.79,.621,.817,6.98,'#dfc59c')
    c.save();c.translate(9.289,.524);c.rotate(-.787)
    c.fillStyle=c.strokeStyle='#dfd8c8';c.lineWidth=.038
    for(const sign of [-1,1]){
      c.beginPath();c.arc(sign*.121,.258,.083,0,Math.PI*2);c.stroke()
      c.beginPath();c.moveTo(sign*.143,.204);c.lineTo(-sign*.079,-.378)
      c.bezierCurveTo(-sign*.202,-.194,sign*.046,.077,sign*.079,.205);c.fill()
    }
    c.restore()
    lettering(c,'928 2890',9.302,1.062,.163,1.16,'#f9e6d4')
  })
}
