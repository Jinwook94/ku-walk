import {Color} from 'three'
import {anamSign} from './anam-signs'
import type {Wall} from './gwanak-facades'

const grout=new Color('#92897b'),ceramic=new Color('#c8bead')
const walnut=new Color('#572f20'),oak=new Color('#854127'),black=new Color('#221f20')
const fabric=['#522c31','#673339','#82373e','#973e45','#873943'].map(hex=>new Color(hex))

function lattice(wall:Wall,l:number,r:number,y:number,h:number,cols:number,rows:number){
  for(let i=0;i<=cols;i++){
    const x=l+(r-l)*i/cols
    wall.panel(x-.024,x+.024,y,h,walnut,.156)
  }
  for(let i=0;i<=rows;i++){
    const t=y+(h-y)*i/rows
    wall.panel(l,r,t-.026,t+.026,oak,.163)
  }
}

// The north window band is split by a tiled pier. Keep the panes open to
// the existing transparent shop shell so the booths remain visible.
export function chunjaNorth(wall:Wall,offset:number,edge:number){
  const left=.56,right=8.12
  for(const [l,r,y,h] of [[0,right,.3,1.04],[0,right,2.21,2.65],[0,left,1.04,2.21],
    [3.83,4.61,1.04,2.21],[7.82,right,1.04,2.21],[9.46,10.27,.3,2.65]]){
    wall.panel(l,r,y,h,ceramic,.117)
    for(let t=y+.123;t<h;t+=.123)wall.surface(l,r,t-.005,t,grout,.12,6)
    for(let x=l+.123;x<r;x+=.123)wall.surface(x-.005,x,y,h,grout,.121,6)
  }
  lattice(wall,left,3.83,1.04,2.21,10,2)
  lattice(wall,4.61,7.82,1.04,2.21,12,2)
  lattice(wall,10.27,edge,.33,2.62,6,5)
  wall.panel(right,9.46,.31,2.65,walnut,.122)
  for(let i=0;i<12;i++)wall.surface(right+i*.11,right+i*.11+.012,.34,2.62,black,.129,6)
  wall.panel(9.19,9.24,1.18,1.59,grout,.191)
  wall.surface(8.53,9.08,1.65,1.96,black,.14,6)
  for(let i=0;i<5;i++)wall.signFace(anamSign('chunjaPoster',offset),.628,.504,4.94+i*.639,.726,.139)
  for(let i=0;i<6;i++)for(let j=0;j<3;j++)if((i+j)%2===0)
    wall.signFace(anamSign('chunjaTerra',offset),.204,.107,7.98+j*.206,2.36-i*.112,.179)
  wall.signFace(anamSign('chunjaToilet',offset),.573,1.443,9.85,1.192,.173)
  wall.signFace(anamSign('chunjaAge',offset),.59,1.57,4.215,1.122,.179)
  wall.signFace(anamSign('chunjaMenu',offset),.57,1.482,10.75,1.166,.19)
  wall.deck(9.49,19.78,.323,.01,1.49,walnut,20)
  for(let i=0;i<10;i++)wall.deck(9.49,19.78,.328,i*.146,i*.146+.01,black,6)
  wall.surface(9.49,19.78,.02,.322,walnut,1.49,20)
  // Sun-faded fabric with water marks below the seams.
  wall.panel(0,edge,3.924,4.026,fabric[1],.228)
  for(let j=0;j<5;j++){
    const a=j/5,b=(j+1)/5
    wall.ramp(0,edge,.18+a*.746,.18+b*.746,3.93-1.31*a,3.93-1.31*b,fabric[4-j])
  }
  for(let i=1;i<9;i++){
    const x=edge*i/9
    wall.ramp(x-.012,x+.012,.188,.932,3.93,2.62,fabric[0])
    if(i%3===0)continue
    const spread=.077+.079*Math.cos(i*2)**2
    for(let j=0;j<3;j++){
      const t=.52+.15*Math.sin(i*4)+j*.08
      wall.ramp(x-spread+j*.028,x+spread-j*.028,.194+t*.746+j*.003,.941+j*.003,
        3.93-t*1.31,2.62,fabric[1].clone().multiplyScalar(.76-j*.158),1,x-.032,x+.024)
    }
  }
  wall.surface(0,edge,2.535,2.62,fabric[0],.927,6)
  wall.signFace(anamSign('chunjaSince',offset),2.17,.268,edge-1.184,2.744,.965)
  wall.signFace(anamSign('chunjaSeal',offset),1.812,1.812,8.945,3.475,1.022)
}
