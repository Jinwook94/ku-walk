import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { politicsTreadHeight, sangnamSouth, southPorch } from './ku-politics-hall-layout'

const cut=new Color('#c9c6bd'),cap=new Color('#d8d4c9'),joint=new Color('#98968e')
const shadow=new Color('#666762'),metal=new Color('#8e9695'),black=new Color('#343b3c')
const glass=new Color('#53727c'),smoke=new Color('#36494c'),blind=new Color('#9c987d')
const cream=new Color('#ece6d2'),lamp=new Color('#fff1cb'),brass=new Color('#ac9057')
const blocks=['#a9a499','#b6b1a7','#b9b6af','#aaa9a2','#c1baaa'].map(c=>new Color(c))

function ashlar(w:Wall,x0:number,x1:number,y0:number,y1:number,rows:number){
  const h=(y1-y0)/rows
  w.surface(x0,x1,y0,y1,shadow,.002,21,3.34)
  for(let row=0;row<rows;row++){
    const y=y0+h*row
    for(let j=0;j<=Math.ceil((x1-x0)/.73);j++){
      const l=x0+(j-.5*(row%2))*.73
      if(l>=x1)break
      const a=Math.max(x0,l)+.007,b=Math.min(x1,l+.73)-.007
      if(b-a<.02)continue
      const n=(j*7+row*13)%5
      const depth=.065+n*.012
      const inset=.022+n*.003
      w.fixture(a,b,y+.007,y+h-.007,0,depth-.031,blocks[n],21,3.34)
      w.fixture(a+inset,b-inset,y+.034,y+h-.035,depth-.032,depth,blocks[n],21,3.34)
      w.ramp(a+inset,b-inset,depth-.031,depth,y+h-.007,y+h-.035,cap,1,a,b)
    }
  }
}

function grid(w:Wall,left:number,right:number,low:number,high:number,bays:number,shades:boolean){
  const stride=(right-left)/bays
  w.fixture(left-.045,right+.045,low-.05,high+.05,.005,.052,shadow)
  const rails=[low,low+(high-low)*.34,low+(high-low)*.55,high]
  for(let i=0;i<bays;i++){
    const x=left+i*stride
    for(let row=0;row<3;row++){
      const y=rails[row],top=rails[row+1]
      const closed=shades ? row===2 && i<3 : row===0
      w.surface(x+.012,x+stride-.012,y,top,closed ? blind : row===1 ? smoke : glass,.067,closed ? 6 : 17)
      if(closed)for(let h=y+.05;h<top;h+=.068)w.surface(x,x+stride,h,h+.012,joint,.071,6)
    }
  }
  for(let i=0;i<=bays;i++){
    const x=left+i*stride
    w.fixture(x-.026,x+.026,low,high,.05,.126,metal)
  }
  for(const y of rails)w.fixture(left-.033,right+.033,y-.027,y+.027,.049,.13,metal)
  w.fixture(left-.07,right+.07,low-.1,low-.031,0,.15,cut,21)
}

function recessedDoors(w:Wall,l:number,r:number,y:number){
  const d=southPorch.depth,top=y+southPorch.clear
  w.entrance(l,r,y,top,d,shadow,cut)
  w.surface(l,r,y,top,black,-d+.02,6)
  const span=(r-l)/4
  for(let i=0;i<4;i++){
    const x=l+i*span
    w.surface(x+.022,x+span-.022,y+.105,y+2.2,smoke,-d+.049,22,1.42)
    w.surface(x+.022,x+span-.022,y+2.265,top-.063,glass,-d+.047,22,1.12)
    w.fixture(x-.024,x+.024,y,top,-d+.04,-d+.092,metal)
    w.surface(x+.03,x+span-.03,y+.96,y+1.014,cream,-d+.095,6)
  }
  for(const h of [.05,2.21])w.fixture(l,r,y+h,y+h+.044,-d+.05,-d+.095,metal)
  for(const sign of [-1,1]){
    const x=(l+r)*.5+sign*.095
    w.round(x,-d+.16,y+.77,y+1.52,.016,.016,brass)
    for(const h of [.81,1.46])w.fixture(x-.018,x+.018,y+h,y+h+.036,-d+.052,-d+.16,brass)
  }
  for(let i=0;i<5;i++){
    const x=l+(r-l)*i/5
    w.deck(x,x+.013,top-.012,-d,0,black,6,[0,-1,0])
  }
  for(const depth of [-1.8,-.78]){
    const x=(l+r)/2
    w.deck(x-.254,x+.254,top-.019,depth,depth+.49,lamp,14,[0,-1,0])
  }
  for(let i=0;i<6;i++)w.deck(l+.04,r-.04,y+.008,-1.93+i*.04,-1.912+i*.04,black,6)
}

export function sangnamSouthFacade(w:Wall,y:number,label:number){
  const {center:c}=sangnamSouth
  const {jamb,post,clear}=southPorch
  const l=c-jamb,r=c+jamb,top=y+clear,lintel=top+1.16
  const band=lintel+3.03
  const base=y-4.25
  w.surface(0,l,base,lintel,cut,0,21,.16)
  w.surface(r,w.width,base,lintel,cut,0,21,.16)
  w.surface(l,r,top,lintel,cut,0,21,.16)
  w.fixture(c-post+.008,c+post-.008,base,top,-southPorch.depth,.025,cut,21,.16)
  for(const [a,b] of [[l,c-post],[c+post,r]])recessedDoors(w,a,b,y)
  w.signFace(label,5.96,.77,c,top+.55,.054)
  for(const [a,b] of [[1.49,l-.13],[r+.13,w.width-1.51]]){
    grid(w,a,b,y+.02,top-.04,5,a>c)
    ashlar(w,a-.06,b+.06,base+.02,y-.1,13)
  }
  for(let h=y+.37;h<lintel;h+=.51){
    for(const [a,b] of [[0,1.41],[w.width-1.41,w.width],[c-post,c+post]])w.surface(a,b,h,h+.008,joint,.032,6)
  }
  // Louvres and air-conditioning units below the five-light west bay.
  w.fixture(1.86,5.89,y-1.38,y-.46,.08,.14,black)
  for(let i=0;i<12;i++)w.fixture(1.88,5.87,y-1.37+i*.075,y-1.33+i*.075,.14,.19,metal)
  for(const x of [3.38,4.44]){
    w.fixture(x,x+.99,y-1.42,y-.52,.19,.64,joint)
    w.disc(x+.44,y-.96,.65,.347,black)
    for(let i=-6;i<=6;i++){
      const h=i*.049,dx=Math.sqrt(.346**2-h*h)
      w.surface(x+.44-dx,x+.44+dx,y-.967+h,y-.951+h,metal,.656,6)
    }
  }
  w.fixture(0,w.width,lintel-.09,lintel+.055,0,.19,joint,21)
  ashlar(w,0,w.width,lintel+.05,band,8)
  for(const [a,b] of [[0,c-1.3],[c+1.3,w.width]])w.fixture(a,b,band-.04,band+.105,0,.189,cap,21)
  w.surface(0,w.width,band,w.height,cut,0,21,3.34)
  for(let row=0,h=band+.47;h<w.height;h+=.47,row++){
    w.surface(0,w.width,h,h+.012,joint,.022,6)
    for(let x=.61*(1+row%2);x<w.width;x+=1.22)w.surface(x,x+.012,h-.46,h,joint,.021,6)
  }
  // Continuous stairwell glazing rises above the nameplate.
  const sill=lintel+.13,head=w.height-1.91
  w.fixture(c-1.32,c+1.32,sill,head,.082,.136,black)
  for(let i=0;i<3;i++){
    const x=c-1.25+i*2.5/3
    w.surface(x,x+.794,sill+.044,head-.05,glass,.159,17)
    w.fixture(x-.036,x+.01,sill,head,.134,.212,metal)
  }
  for(let h=sill+.12;h<head;h+=1.05)w.fixture(c-1.27,c+1.27,h,h+.046,.14,.215,metal)
  for(const x of [c-1.35,c+1.26])w.fixture(x,x+.093,sill-.13,head+.13,.08,.239,joint,21)
  for(const h of [w.height-1.56,w.height-.18])w.fixture(0,w.width,h,h+.134,0,.184,cap,21)
}

export function sangnamStairWalls(batch:GeometryBatch,terrain:(x:number,z:number)=>number){
  const entry=sangnamSouth
  const {half,point,reach,tangent}=entry
  const foot=politicsTreadHeight(entry,entry.steps,terrain)
  const top=politicsTreadHeight(entry,0,terrain)
  for(const side of [-1,1]){
    const [x,z]=point(half*side,0),[ex,ez]=point(half*side,reach)
    const w=new Wall(batch,[x,foot,z],[ex,foot,ez],[side*tangent[0],0,side*tangent[1]],top-foot+1)
    const run=reach-.5
    const level=(d:number)=>.79+(top-foot)*Math.min(1,(reach-d)/run)
    for(let i=0;i<=entry.steps;i++){
      const a=i===0 ? 0 : .5+(i-1)*run/entry.steps,b=.5+i*run/entry.steps
      const h=level(a),k=level(b)
      w.fixture(a,b,-.92,k-.05,0,southPorch.wall,cut,21,3.34)
      for(const offset of [0,southPorch.wall]){
        w.face([[a,k-.05],[b,k-.05],[b,k],[a,h]],offset,cut,20)
        const outer=offset===0 ? -.006 : offset+.006
        for(let y=.08;y<k-.05;y+=.53)w.surface(a,b,y,y+.009,joint,outer,6)
        if(i%2===0)w.surface(a,a+.01,-.2,k-.05,joint,outer,6)
      }
      const edge=w.segment([a,-.034],[a,southPorch.wall+.034])
      // segment normal depends on which return this is.
      const direction=edge.normal[0]*entry.normal[0]+edge.normal[2]*entry.normal[1]>0 ? 1 : -1
      const start=direction===1 ? edge : w.segment([a,southPorch.wall+.034],[a,-.034])
      start.ramp(0,start.width,0,b-a,h+.073,k+.073,cap)
      for(const d of [-.034,southPorch.wall+.034])w.face([[a,h-.06],[b,k-.06],[b,k+.073],[a,h+.073]],d,cap,21)
    }
    w.fixture(reach-.12,reach+.035,.72,.865,-.034,southPorch.wall+.034,cap,21)
  }
}

// The first return on the poster walk shares its sill and stone band with
// the entrance. The climbing ground gradually hides the lower glazing.
export function sangnamWestFacade(w:Wall,y:number,grade:(u:number)=>number){
  const top=y+southPorch.clear+1.16
  const band=top+3.03
  const span=w.width/18
  w.surface(0,w.width,y-4.35,w.height,cut,0,21,.16)
  w.fixture(0,w.width,top-.09,top+.055,0,.19,joint,21)
  w.fixture(0,w.width,band-.04,band+.105,0,.189,cap,21)
  for(let bay=0;bay<18;bay++){
    const x=w.width-(bay+.5)*span
    const base=grade(x)
    const sill=Math.max(y,base+.23)
    const wide=bay===0
    const left=x-(wide?1.14:.92),right=x+(wide?1.14:.92)
    if(sill<top-2.1)grid(w,left,right,sill,top-1.17,wide?3:2,false)
    if(base<y-.16){
      w.surface(left,right,base-.19,y-.08,blocks[2],.014,21,9.35)
      if(wide){
        w.fixture(left+.07,right-.07,base-.22,y-.34,0,.063,black)
        for(let h=base+.05;h<y-.35;h+=.089)w.surface(left+.09,right-.09,h,h+.048,metal,.079,6)
      }
    }
    w.surface(x-span/2,x+span/2,top+.055,band-.04,blocks[bay%5],.009,21,9.35)
    // The street reaches the second-storey stone band at the Tiger Plaza end.
    // The April panorama shows paired narrow lights and one taller glazed bay.
    if(bay>=10){
      const lintel=band-.42,sill=top+.31
      if(bay===15){
        w.fixture(x-1.49,x+1.49,top+.11,band-.14,.012,.055,black)
        for(let i=0;i<4;i++){
          const u=x-1.45+.73*i
          w.glass(u,u+.688,top+.14,band-.18,smoke,4,.075,1.68)
        }
      }else{
        for(const side of [-1,1]){
          const u=x+side*.62
          w.fixture(u-.485,u+.485,sill-.08,lintel+.08,.012,.055,shadow)
          w.surface(u-.418,u+.418,sill,lintel,black,.068,6)
          w.glass(u-.384,u+.384,sill+.055,lintel-.04,smoke,3,.082,1.67)
          w.fixture(u-.53,u+.53,sill-.102,sill+.034,.015,.231,cap,21,3.34)
          w.fixture(u-.51,u+.51,lintel-.04,lintel+.115,.011,.159,cut,21,3.34)
        }
      }
      w.fixture(x-span/2,x+span/2,top-.38,top-.27,.02,.25,shadow)
      w.fixture(x-span/2,x+span/2,top-.31,top-.258,.19,.274,metal)
      for(const u of [x-span*.25,x+span*.25])w.fixture(u-.039,u+.039,top-.65,top-.29,.02,.226,black)
    }else for(let i=0;i<3;i++){
      const u=x+(i-1)*.88
      w.fixture(u-.365,u+.365,top+.135,band-.19,.01,.093,blocks[(bay+i)%5],21,9.35)
    }
    const low=band+.38,high=w.height-.66
    const pitch=(high-low)/4
    w.fixture(x-1.03,x+1.03,low-.12,high,0,.048,joint,21)
    for(let i=0;i<4;i++){
      const a=low+i*pitch,b=a+pitch*.69
      if(b<=base+.41)continue
      w.surface(x-.87,x+.87,a,b,black,.061,6)
      for(const u of [x-.82,x+.03])w.glass(u,u+.79,a+.05,b-.05,glass,2,.082,1.6)
      w.fixture(x-.968,x+.968,a-.08,a+.015,.05,.18,metal,21)
    }
    for(const side of [-1,1]){
      const u=x+side*1.11
      w.fixture(u-.094,u+.094,band+.09,w.height-.44,0,.162,cut,21,.16)
    }
  }
  w.fixture(0,w.width,w.height-.22,w.height-.073,0,.17,joint,21)
}
