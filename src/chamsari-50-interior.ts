import type {RowKit} from './ku-anam138'

// Service fittings are estimates within the space behind the counter.
export function service(k:RowKit,b:number,w:number,d:number,soup:boolean){
  const {box,wood,grey,silver,dark,ivory,green,lamp,random,surface,lettering}=k
  const walnut=k.paint('#51362b'),steel=k.paint('#767673')
  const h=soup?3.48:2.81
  box(walnut,w/2,d+.957,b+h/2,w,.127,h)
  box(steel,w*.486,d+.789,b+1.633,w*.417,.145,1.279)
  box(dark,w*.486,d+.698,b+1.616,w*.392,.075,1.121)
  for(let i=0;i<7;i++){
    const u=w*(.329+i*.051)
    box(silver,u,d+.589,b+1.302,.401,.13,.277)
    box(steel,u,d+.589,b+1.465,.425,.153,.057)
    box(dark,u,d+.589,b+1.513,.091,.075,.042)
  }
  box(lamp,w*.486,d+.615,b+2.138,w*.383,.118,.054)
  for(const u of [w*.161,w*.836]){
    box(wood,u,d+.708,b+1.567,w*.203,.234,1.16)
    for(let row=0;row<3;row++){
      const t=b+1.121+row*.341
      box(walnut,u,d+.513,t,w*.205,.309,.055)
      for(let j=0;j<12;j++){
        const x=u+w*(j-5.5)*.0157
        if(row===2&&j<5){
          for(let i=0;i<5;i++)box(ivory,x,d+.481,t+.043+.038*i,.133,.141,.032)
        }else{
          box(row===1?green:dark,x,d+.468,t+.118,.076,.084,.194)
          box(row===1?green:dark,x,d+.468,t+.241,.041,.045,.072)
          box(row===1?ivory:k.gold,x,d+.418,t+.137,.079,.013,.081)
        }
      }
    }
  }
  box(dark,w*.809,d+.281,b+1.219,.092,.104,.305)
  box(dark,w*.809,d+.281,b+1.454,.566,.104,.351)
  box(grey,w*.809,d+.217,b+1.454,.515,.021,.303)
  for(let i=0;i<w-.738;i+=.623)box(walnut,i+.622,d-.006,b+.492,.016,.025,.918)
  const titles=soup?['태능감자탕','뼈해장국','뼈구이','뼈찜']:['꼬꼬아찌','숯불치킨','숯불양념','CHICKEN & BEER']
  for(let i=0;i<4;i++){
    const u=w*(i+.5)/4
    box(dark,u,d+.211,b+2.521,w*.236,.152,.576)
    surface(u,d+.123,b+2.521,w*.23,.544,c=>{
      k.gradient(c,w*.231,.55,soup?'#e1cab0':'#302a2c',soup?'#f8e7d4':'#13151a')
      lettering(c,titles[i],w*.115,.254,.267,w*.204,soup?'#432719':'#ffedd9')
    })
  }
  for(const x of [.171,w-.182]){
    box(walnut,x,d/2,b+.498,.081,d,.991)
    for(let i=.341;i<d;i+=.413)box(wood,x,i,b+.498,.107,.022,.96)
    for(let i=1.24;i<d;i+=2.385){
      box(walnut,x,i,b+1.89,.114,1.23,.932)
      box(soup?ivory:k.red,x+(x<1?.065:-.065),i,b+1.89,.026,1.14,.846)
      for(let j=0;j<5;j++)box(soup?wood:ivory,x+(x<1?.084:-.084),i,b+2.11-j*.117,.027,.49+random()*.32,.033)
    }
  }
  const floor=surface(w/2,d/2,b+.006,w,d,c=>{
    c.fillStyle='#494341';c.fillRect(0,0,w,d)
    const a=soup?.59:1.133,l=soup?.59:.194
    for(let i=0;i<d/l;i++)for(let j=-1;j<w/a;j++){
      const x=j*a+(i%2&&!soup?a*.5:0),z=i*l
      c.fillStyle=(soup?['#837b74','#817872','#786e6a']:['#75503f','#6b4a3c','#684a39'])[Math.floor(random()*3)]
      c.fillRect(x,z,a-.012,l-.009)
      for(let n=0;n<22;n++){
        c.fillStyle=n%2?'#251a161a':'#f7d3b018'
        c.fillRect(x+random()*a,z+random()*l,soup?.011:.157,.009)
      }
    }
  },1,1,82)
  floor.rotation.x=-Math.PI/2
}
