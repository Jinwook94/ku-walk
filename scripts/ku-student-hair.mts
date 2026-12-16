// Store the strand axis as a double angle, so opposite tangent signs agree
// when filtering across multiple strands or downsampling mip levels.
export function encodeHair(data:Buffer,width:number){
  const count=data.length/4
  const xx=new Float32Array(count),xy=new Float32Array(count),energy=new Float32Array(count)
  const signal=Float32Array.from(energy,(_,i)=>data[i*4]*data[i*4+3]/255)
  for(let i=width;i<count-width;i++){
    if(i%width===0 || i%width===width-1)continue
    const gx=signal[i+1]-signal[i-1],gy=signal[i+width]-signal[i-width]
    xx[i]=gy*gy-gx*gx
    xy[i]=-2*gx*gy
    energy[i]=gx*gx+gy*gy
  }
  const encode=(v:number)=>Math.round(255*(1.055*Math.pow(.5+.47*v,1/2.4)-.055))
  for(let i=0;i<count;i++){
    let x=0,y=0,total=0,mean=0,weight=0
    for(let row=-2;row<=2;row++)for(let col=-2;col<=2;col++){
      const j=i+row*width+col
      if(j<0||j>=count||i%width+col<0||i%width+col>=width)continue
      const k=(3-Math.abs(row))*(3-Math.abs(col))
      x+=k*xx[j];y+=k*xy[j];total+=k*energy[j]
      mean+=k*signal[j];weight+=k*data[j*4+3]/255
    }
    // Green carries fine detail through WebP chroma subsampling.
    const value=data[i*4]
    data[i*4]=encode(x/(total+400))
    data[i*4+1]=Math.round(Math.max(0,Math.min(255,value+1.2*(value-mean/Math.max(.01,weight)))))
    data[i*4+2]=encode(y/(total+400))
    data[i*4+3]=Math.min(255,Math.round(data[i*4+3]*1.18))
  }
}
