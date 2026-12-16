type Point = [number,number]

export function drawWheelchairRoadMark(
  transform:(x:number,y:number)=>Point,
  polygon:(vertices:Point[])=>void,
  line:(start:Point,end:Point,width:number)=>void,
) {
  const wheel=(angle:number)=>transform(-.14+Math.cos(angle)*.31,-.14+Math.sin(angle)*.31)
  for(let j=0;j<23;j++) line(wheel(.48+j*.236),wheel(.48+(j+1)*.236),.073)
  polygon(Array.from({length:14},(_,j)=>transform(
    -.10+Math.cos(j*Math.PI/7)*.104,.445+Math.sin(j*Math.PI/7)*.104,
  )))
  line(transform(-.10,.31),transform(-.063,.03),.086)
  line(transform(-.091,.20),transform(.23,.20),.071)
  line(transform(-.063,.03),transform(.29,.03),.082)
  line(transform(.29,.03),transform(.43,-.26),.077)
  line(transform(.43,-.26),transform(.59,-.19),.075)
}
