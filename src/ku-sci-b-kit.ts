import { scienceFace } from './ku-sci-signs'
import {Color} from 'three'
import type {ScienceContext} from './ku-sci-types'
import type {Axis} from './ku-sci-b-layout'

export const limestone='#deded9',white='#f2f1ec',shadow='#747779',frame='#465057',glass='#49718b'
const colors=new Map<string,Color>()
export function tint(s:string){
  if(!colors.has(s))colors.set(s,new Color(s))
  return colors.get(s)!
}
export type V=[number,number,number]
export function kit(c:ScienceContext,a:Axis){
  const {dx,dz,length}=a, batch=c.tile(...a.at(length/2))
  const p=(u:number,h:number,d:number):V=>[a.x+dx*u-dz*d,h,a.z+dz*u+dx*d]
  function face(l:number,r:number,b:number,h:number,d:number,color:string,kind=20,style=0){
    if(r<=l||h<=b)return
    batch.quad(p(l,b,d),p(r,b,d),p(r,h,d),p(l,h,d),tint(color),[-dz,0,dx],kind,style,r-l,h-b)
  }
  function flat(l:number,r:number,b:number,f:number,h:number,color:string,kind=20,down=false){
    const [v,w]=down?[b,f]:[f,b]
    batch.quad(p(l,h,v),p(r,h,v),p(r,h,w),p(l,h,w),tint(color),[0,down?-1:1,0],kind,0,r-l,f-b)
  }
  // For vertical frames bounded above and below by continuous slab faces.
  function pier(l:number,r:number,b:number,h:number,d:number,f:number,color:string,kind=20,style=0){
    const pigment=tint(color)
    face(l,r,b,h,f,color,kind,style)
    batch.quad(p(l,b,d),p(l,b,f),p(l,h,f),p(l,h,d),pigment,[-dx,0,-dz],20)
    batch.quad(p(r,b,f),p(r,b,d),p(r,h,d),p(r,h,f),pigment,[dx,0,dz],20)
  }
  function box(l:number,r:number,b:number,h:number,d:number,f:number,color:string,kind=20,closed=false,style=0){
    if(h<=b||r<=l||f<=d)return
    pier(l,r,b,h,d,f,color,kind,style)
    flat(l,r,d,f,h,color)
    flat(l,r,d,f,b,shadow,20,true)
    if(closed)batch.quad(p(r,b,d),p(l,b,d),p(l,h,d),p(r,h,d),tint(color),[dz,0,-dx],20)
  }
  function windows(l:number,r:number,b:number,h:number,d:number,n:number,color=glass,metal=frame,transom=.29){
    if(r-l<.12)return
    // Use the built-in curtain glass grid on a ribbon. One texture period
    // per surveyed pane keeps the splits aligned with solid end jambs.
    if(n>=8){
      batch.quad(p(l,b,d),p(r,b,d),p(r,h,d),p(l,h,d),tint(color),[-dz,0,dx],22,4.4,1.4*n,1.86)
    }else face(l,r,b,h,d,color,22,.65)
    for(let j=0;j<=n;j+=n>=8?n:1){
      const x=l+(r-l)*j/n
      face(x-.032,x+.032,b,h,d+.022,metal)
    }
    for(const y of [b,b+(h-b)*transom,h])face(l,r,y-.034,y+.034,d+.036,metal)
  }
  function lobby(u:number,w:number,h:number,d:number){
    const l=u-w/2,r=u+w/2
    windows(l,r,h,h+3.6,d,Math.round(w/1.08),'#233b44','#779197',.77)
    for(let x=l+.46;x<r;x+=1.08)face(x-.023,x+.023,h+.78,h+1.35,d+.065,'#ece5bd')
    box(l,r,h+3.57,h+3.84,d,d+.32,'#365058')
    for(let x=l+.6;x<r;x+=1.65)face(x-.16,x+.16,h+3.15,h+3.21,d+.02,white,14)
  }
  return {p,batch,face,flat,pier,box,windows,lobby,length}
}
export type Kit=ReturnType<typeof kit>

export function sign(k:Kit,text:string,u:number,y:number,d:number,size:number,spacing:number,color:string){
  const parts=text==='産學館'?[...text]:text==='한국기초과학지원연구원'?['한국기초','과학지원','연구원']:text.split(' ')
  let cursor=0
  for(const part of parts){
    const center=u+(cursor+(part.length-text.length)/2)*spacing
    const half=((part.length-1)*spacing+size)*.5
    const bottom=y-size*.53
    scienceFace(k.batch,part,color,k.p(center-half,bottom,d),k.p(center+half,bottom,d),size*1.06)
    cursor+=part.length+(text.includes(' ')?1:0)
  }
}
