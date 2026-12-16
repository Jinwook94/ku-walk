import type {RowKit} from './ku-anam138'

export function stone(k:RowKit,l:number,r:number,base:number,top:number,granite=false){
  const {random,box,surface}=k
  const w=r-l,h=top-base
  box(granite?k.slate:k.wall,(l+r)/2,.08,(base+top)/2,w,.156,h)
  surface((l+r)/2,-.009,(base+top)/2,w,h,c=>{
    c.fillStyle=granite?'#958b85':'#939399';c.fillRect(0,0,w,h)
    const colors=granite?['#514546','#564b4b','#4e4444']:['#c1c1bf','#c9c8c6','#c4c4c5','#bfbfc2']
    const tw=granite?.933:1.029,th=granite?.617:.54
    for(let i=0;i<w/tw;i++)for(let j=0;j<h/th;j++){
      c.fillStyle=colors[Math.floor(random()*colors.length)]
      c.fillRect(i*tw,j*th,tw-.008,th-.009)
    }
    for(let i=0;i<w*h*(granite?1300:380);i++){
      c.fillStyle=i%2?granite?'#f8e4d33a':'#fff8ea52':'#15132847'
      c.fillRect(random()*w,random()*h,.006+random()*.013,.011)
    }
  },1,1,granite?145:85)
}
