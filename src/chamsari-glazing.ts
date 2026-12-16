import type {RowKit} from './ku-anam138'

export function frontage(k:RowKit,l:number,r:number,door:number,y:number,top:number){
  const {box,glass,silver,dark,f}=k
  const h=top-y
  for(const [a,b] of door===0?[[l,r]]:[[l,door-.75],[door+.75,r]]){
    box(glass,(a+b)/2,.076,y+h/2,b-a,.018,h)
    const n=Math.ceil((b-a)/1.83)
    for(let i=0;i<=n;i++)box(silver,a+i*(b-a)/n,.072,y+h/2,.069,.12,h)
    for(const t of [.09,h-.04])box(dark,(a+b)/2,.08,y+t,b-a,.11,.078)
  }
  if(!door)return
  box(dark,door,.085,y+2.25,1.5,.12,.072)
  if(h>2.3)box(glass,door,.085,(top+y+2.29)/2,1.5,.02,h-2.29)
  for(const s of [-1,1]){
    const u=door+.69*s
    f.box(glass,u,y+1.13,-.46,.73,2.16,.026,s*1.44)
    for(const t of [.12,2.18])f.box(silver,u,y+t,-.46,.74,.07,.05,s*1.44)
    box(silver,u-.05*s,.82,y+1.12,.042,.04,2.13)
    box(silver,u-.095*s,.7,y+1.17,.042,.035,.59)
  }
}
