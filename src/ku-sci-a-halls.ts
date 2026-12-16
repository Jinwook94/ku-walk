import {roofPlant} from './ku-natural-08-roofs'
import {ShapeUtils,Vector2} from 'three'
import type {ScienceContext} from './ku-sci-types'
import {westBays,westDoorStart} from './ku-sci-a-entries'
import {letters} from './ku-sci-a-lettering'
import {cjDoorX,entrances,halls,eastDoor} from './ku-sci-a-layout'
import {frame,panel,pigment} from './ku-sci-a-shapes'

const trim='#d3d4cc',stone='#c4c1b9',slate='#777e81'
// Integration supplies a separate shadow/reflection batch for structures.
// Older scene loaders and the geometry probes only supply the base tile.
export function drawHalls(ctx:ScienceContext & {buildingTile?:ScienceContext['tile']}){
  const tile=ctx.buildingTile??ctx.tile
  for(const [index,{ring:r,rise,levels,floor}] of halls.entries()){
    const east=index===0,west=index===1,cj=index===2
    const mainRoof=floor+levels*rise+.48,wingRoof=floor+4*rise-.27
    const shape:Vector2[]=[]
    for(let i=0;i<r.length;i+=2)shape.push(new Vector2(r[i],r[i+1]))
    // The return behind the west hall has its own lower roof (A09).
    const cap=(shape:Vector2[],roof:number)=>{
      for(const indices of ShapeUtils.triangulateShape(shape,[])){
        const [a,b,c]=indices.map(i=>shape[i])
        tile(a.x,a.y).tri([a.x,roof,a.y],[c.x,roof,c.y],[b.x,roof,b.y],pigment('#8a9592'),[0,1,0],6)
      }
    }
    if(west){
      cap(shape.slice(0,8),mainRoof)
      cap([...shape.slice(7),shape[0]],wingRoof)
      const a=shape[7],b=shape[0]
      panel(tile(a.x,a.y),'#c2c1bc',[a.x,wingRoof,a.y],[b.x,wingRoof,b.y],
        [b.x,mainRoof,b.y],[a.x,mainRoof,a.y])
    }else cap(shape,mainRoof)
    if(east||west||cj)roofPlant({...ctx,tile},east?'east':west?'west':'cj',r,mainRoof,wingRoof)
    for(let i=0;i<shape.length;i++){
      const low=west&&i>=7,roof=low?wingRoof:mainRoof
      const {x,y:z}=shape[i],next=shape[(i+1)%shape.length],dx=next.x-x,dz=next.y-z
      const len=Math.hypot(dx,dz)
      const batch=tile(x+dx/2,z+dz/2)
      const {face,box,at}=frame(batch,x,z,dx/len,dz/len)
      const front=west&&i===2,court=east&&(i===2||i===5),curtain=cj&&i===8
      const count=front?westBays:court?8:Math.max(1,Math.round(len/(curtain?1.65:west?4.4:east?4:3.5)))
      const bay=len/count
      const skin=cj?'#c9caca':east?'#c3c3bf':west?'#ccc9c1':'#999c9b'
      const masonry=(bottom:number,top:number,color:string,style:number)=>{
        batch.quad(at(0,0,bottom),at(len,0,bottom),at(len,0,top),at(0,0,top),
          pigment(color),[-dz/len,0,dx/len],21,style,len,top-bottom)
      }
      if(east&&(i===3||i===4)){
        masonry(floor+3.45,roof,skin,.98)
        if(i===4)continue
        const {dx,dz,height}=eastDoor
        const door=frame(batch,-662.5,462.3,dx,dz)
        const sill=height(0)
        for(const side of [-1,1]){
          door.box(skin,side*3.85,-.16,30,3.2,.32,floor+3.45-30)
          door.box(slate,side*2.32,-.6,30,.14,1.2,floor+3.45-30)
          door.box(stone,side*2.95,2.95,floor-.42,.32,.32,3.87)
          door.box(slate,side*2.95,2.95,floor-.42,.4,.4,.57)
        }
        door.box(stone,0,-.435,36,7,1.53,sill-36)
        for(let j=0;j<3;j++){
          const v=.52+j*.38
          door.box('#aeaba4',0,v,36,7,.38,height(v)-36)
        }
        door.box('#25383c',0,-1.27,sill-.5,4.5,.14,3.56)
        for(const u of [-1.65,-.55,.55,1.65]){
          door.face('#436467',u,-1.18,sill+.09,1.04,2.19,22)
          door.face('#6a9297',u,-1.18,sill+2.36,1.04,.63,22)
          door.box(trim,u,-1.16,sill+.89,1.04,.04,.07)
        }
        for(const u of [-.12,.12])door.box(trim,u,-1.1,sill+.67,.044,.06,.61)
        door.box('#878882',0,1.08,floor+3.45,10.9,4.56,.42)
        for(let j=0;j<12;j++){
          const u=-5.5+(j+.5)*11/12
          const v=3.36+.72*(1-(u/5.5)**2)
          door.box(stone,u,(v+3.33)/2,floor+3.45,11/12,v-3.33,.42)
        }
        for(let j=0;j<3;j++){
          const y=floor+(j+1)*rise
          for(let k=-2;k<=2;k++){
            door.face('#35666c',2*k,.075,y+.18,1.93,3.56,22)
            door.face(slate,2*k,.1,y+1,1.93,.075)
          }
          door.box(stone,0,.1,y-.08,10.8,.29,.2)
        }
        continue
      }
      if(front){
        masonry(30,floor+1.68,'#c6c1b6',3.3)
        masonry(floor+1.68,floor+4.45,'#cbc3b1',8.64)
        masonry(floor+4.45,roof,skin,3.3)
      }else if(east||west&&(low||i<=1))masonry(30,roof,skin,.98)
      else if(!curtain)face(skin,len/2,0,30,len,roof-30)
      box(slate,len/2,0,roof,len+.08,.34,.15)
      // The return at the gate is one L-shaped footprint, not a second
      // shop. A02 and A03 show the north curtain and a stone-framed west bay.
      if(index===3&&(i===3||i===4)){
        const north=i===3
        const a=north?.48:.82,d=len-(north?.42:2.45),w=d-a,u=(a+d)/2
        const glass=(lo:number,hi:number,y:number,h:number)=>{
          batch.quad(at(lo,.042,y),at(hi,.042,y),at(hi,.042,y+h),at(lo,.042,y+h),
            pigment('#587580'),[-dz/len,0,dx/len],22,3,hi-lo,h)
        }
        glass(a,d,floor+.14,3.32)
        const panes=north?15:7
        for(let j=0;j<=panes;j++)face('#3d4a4d',a+w*j/panes,.072,floor+.14,.083,3.32)
        box('#53595a',u,.21,floor+3.46,w+.36,.69,.36)
        if(north){
          glass(a,d,floor+3.82,roof-floor-4.19)
          for(let j=0;j<=panes;j++)face('#4a5354',a+w*j/panes,.084,floor+3.82,.083,roof-floor-4.19)
          for(let j=1;j<=8;j++)face('#384448',u,.112,floor+3.77+j*.88,w,.102)
          for(const j of [3,10,14])box('#616466',a+w*j/panes,.21,floor+3.82,.19,.46,roof-floor-4.19)
        }else{
          for(const [y,h] of [[4.06,2.69],[8.1,2.64]]){
            glass(a,d,floor+y,h)
            for(let j=0;j<=panes;j++)face('#425052',a+w*j/panes,.081,floor+y,.085,h)
            face('#616968',u,.093,floor+y+.87,w,.066)
            box('#8c8c84',u,.35,floor+y-.13,w+.12,.8,.13)
          }
          for(let j=0;j<=panes;j++)face('#505759',a+w*j/panes,.77,floor+3.95,.044,1.09)
          face('#545e60',u,.78,floor+5.02,w,.063)
        }
        continue
      }
      if(east&&(i===0||i===1||i===10)){
        const u=i===1?len*.23:len*.18
        if(i===1){
          face('#437081',u,.032,floor,2.04,roof-floor,22)
          face(slate,u,.069,floor,.067,roof-floor)
          for(let f=0;f<levels;f++)face('#889199',u,.07,floor+rise*f+1.05,2.04,.51)
        }
        if(i===1)for(let k=0;k<levels*3;k++)face(slate,u,.05,floor+k*rise/3,2.05,.054)
        for(const y of [floor+rise,floor+rise*3.6])face('#858785',len/2,.014,y,len,.094)
        if(i===1){
          box(trim,.24,.19,floor,.47,.49,roof-floor)
          for(const y of [floor+.9,floor+rise,floor+rise*3.6])box(slate,len/2,.09,y,len,.18,.12)
        }

        continue
      }
      // A06 sees the return of the stair tower and the long teal laboratory
      // window bands behind the pines. Keep the opaque spandrels continuous.
      if(east&&i===9){
        for(let f=0;f<levels;f++){
          const y=floor+rise*f
          face('#45686f',len/2,.035,y+.56,len-.55,rise-1.04,22)
          for(const h of [.55,1.36,2.86,rise-.49])face('#637876',len/2,.071,y+h,len-.55,.072)
          face('#999d99',len/2,.055,y+rise-.16,len,.14)
        }
        for(let j=0;j<=count;j++){
          const u=.2+(len-.4)*j/count
          face('#b1b4b2',u,.18,floor,.45,roof-floor)
          if(j<count)face('#596c71',u+bay*.5,.052,floor,.085,roof-floor)
        }
        continue
      }
      if(len<4)continue
      if(west&&i===8){
        // Deep stone return, with the outer pier clear on the A09 side.
        for(let level=0;level<4;level++){
          const y=floor+level*rise+1.22
          for(const u of [3.5,8.4,14.6,len-5.3]){
            face('#545859',u,.035,y,1.69,1.53)
            face('#759292',u,.072,y+.09,1.47,1.15,22)
            face('#b3b5b0',u,.1,y+.41,1.5,.06)
          }
        }
        continue
      }
      if(west&&i===1){
        // Seen from the square (R4) and looking down the lane (R6).
        // The pair of small openings is set towards the north end.
        for(let level=0;level<levels;level++){
          const y=floor+level*rise+1.48
          for(const u of [len*.31,len*.43]){
            face('#494b44',u,.035,y,1.16,1.36)
            face('#648484',u,.065,y+.09,.96,1.04,22)
            face(trim,u,.09,y+.31,1.04,.054)
          }
        }
        continue
      }
      if(west&&(i===9||i===0)){
        // A09. Projecting sill and coping over the recessed sash pairs.
        box('#b6b5ac',len/2,.105,roof-.53,len,.23,.16)
        const pairs=i===9?5:2,w=i===9?3.86:3.21
        for(let j=0;j<pairs;j++){
          const u=len*(j+.5)/pairs
          for(let level=0;level<(low?4:levels);level++){
            const y=floor+level*rise+1.09,h=1.46
            face('#4a4b44',u,.035,y,w,h)
            face('#699293',u,.067,y+.095,w-.22,h-.36,22)
            face('#999e97',u,.094,y+.46,w-.15,.075)
            face(skin,u,.117,y,.62,h)
            // The first ground bay is behind the west service vestibule.
            if(i!==0||j!==0||level!==0)box('#a09f97',u,.107,y-.09,w+.22,.26,.09)
            face('#414949',u,.126,y+h-.1,w,.084)
            for(const side of [-1,1])face('#a4a59e',u+side*w*.27,.108,y+.1,.048,h-.21)
          }
        }
        if(low){
          face('#88969a',len/2,-.69,roof,len-1.6,.96)
          for(let j=1;j<len-1;j+=1.52)face('#c1c5bf',j,-.62,roof,.08,1.02)
          box(slate,len/2,-.69,roof+.96,len-1.5,.15,.08)
        }
        continue
      }
      // Service elevations facing paths 478 and 485. Keep the existing bay
      // and storey counts. Only the exposed stem wall follows the grade.
      if(cj&&i<=5||east&&(i===7||i===8)||west&&(i===6||i===7)){
        const sash=cj?'#5e7781':east?'#48696d':'#658080'
        const levelsHere=low?4:levels
        const ground=(u:number)=>ctx.geo?.meshHeight(x+(dx*u-dz*.12)/len,z+(dz*u+dx*.12)/len)??floor
        if(cj||east){
          face('#a4a49e',len/2,.025,33,len,floor-33)
          box('#858b8b',len/2,.071,floor-.14,len,.18,.16)
          for(let j=0;j<count;j++){
            const u=(j+.5)*bay
            if(ground(u)<floor-1.55){
              face('#71797a',u,.055,floor-1.11,1.26,.56)
              for(let k=0;k<5;k++)face('#adb0aa',u,.077,floor-1.07+k*.1,1.18,.04)
            }
          }
        }
        for(let f=0;f<levelsHere;f++){
          const y=floor+f*rise
          box(cj?'#c8caca':'#aaa9a2',len/2,.043,y+rise-.24,len,.136,.17)
          for(let j=0;j<count;j++){
            const u=(j+.5)*bay,w=bay*(cj?.9:east?.76:.62)
            const sill=y+(cj?.68:east?.85:1.11)
            const top=y+rise-(west?.89:.56)
            const lo=f===0?Math.max(sill,ground(u-w/2)+.13,ground(u+w/2)+.13):sill
            if(top-lo<.24)continue
            face('#494f50',u,.051,lo,w,top-lo)
            face(sash,u,.068,lo+.072,w-.15,top-lo-.15,22)
            face('#a1a7a2',u,.085,lo+.07,w-.14,.06)
            face('#899190',u,.089,lo+.06,.062,top-lo-.12)
            if(top-lo>1.24)face('#99a3a0',u,.093,top-.68,w-.11,.06)
            box('#939795',u,.094,lo-.094,w+.12,.24,.094)
          }
        }
        // The two downpipes end at grade, clear of the walking lines.
        if(len>18)for(const u of [.16,len-.16]){
          const start=ground(u)
          box('#898e8c',u,.086,start-.16,.113,.145,roof-start+.11)
          for(let y=start+.45;y<roof;y+=rise)box('#747875',u,.093,y,.178,.18,.067)
        }
        continue
      }
      if(curtain){
        // The food science department photo shows a projecting upper screen,
        // two recessed lower levels and a bridge-like cap over the open ends.
        const k=frame(batch,x,z,dx/len,dz/len)
        const door=(cjDoorX-x)*len/dx
        const ground=ctx.geo?.meshHeight(...k.point(door,.15))??floor
        const threshold=ground+.19,lintel=threshold+2.88
        const left=4*bay,right=len-2*bay,upper=floor+2*rise
        masonry(30,roof,'#ced0cf',1.75)
        face('#b3babc',door,.043,threshold,3*bay+.2,lintel-threshold)
        for(let j=4;j<count-2;j++){
          const u=(j+.5)*bay
          for(let f=0;f<levels;f++){
            if(!f&&Math.abs(door-u)<1.5*bay)continue
            const projection=f>=2?.79:.082
            const y=f===0?threshold:floor+f*rise
            const height=floor+(f+1)*rise-y
            face(f>=2?'#52849b':'#47707a',u,projection,y,bay-.028,height-.025,22)
            face('#37515b',u-bay/2,projection+.022,y,.056,height)
            for(const frac of f<2?[.31,.64,.96]:[.46,.99])
              face(f<2?'#b6c1c0':'#324c58',u,projection+.035,y+height*frac,bay,.052)
          }
        }
        for(const edge of [left,right]){
          panel(batch,'#4b7588',at(edge,.04,upper),at(edge,.79,upper),at(edge,.79,roof-.48),at(edge,.04,roof-.48),22)
          box('#405964',edge,.8,upper,.082,.1,roof-.48-upper)
        }
        box('#939d9e',(left+right)/2,.41,upper-.13,right-left,.84,.13)
        box('#d2d0c8',len/2,.57,roof+1.14,len+.36,1.64,.39)
        for(const u of [left,14*bay,23*bay,len])box('#c9caca',u,.31,roof,.38,.65,1.14)
        for(let j=0;j<6;j++)box('#929798',right+.29+j*.49,.55,upper,.149,1.44,.14)
        box('#c9caca',len-.16,.53,ground-.4,.38,1.6,roof-ground+1.55)
        for(let j=0;j<=levels;j++)face('#a3a9a9',left/2,.021,floor+j*rise,left,.038)
        letters(k,'고려대 CJ식품안전관',left/2,.062,roof-3.25,.425,'#35444a')
        box('#8a8a85',door,.52,lintel,5.32,1.06,.25)
        box('#c1c0b8',door,1.06,lintel,5.4,.085,.28)
        for(const d of [-1,1])box('#a1a29e',door+d*2.46,.14,ground-.32,.23,.28,lintel-ground+.34)
        for(const d of [-1,0,1])box('#d6cfad',door+d*bay,.62,lintel-.035,.57,.14,.035)
        face('#36474b',door,.08,threshold,4.64,2.88)
        for(let j=0;j<4;j++){
          const u=door+(j-1.5)*1.15
          face('#5a7479',u,.114,threshold+.08,1.09,2.13,22)
          face('#698287',u,.114,threshold+2.29,1.09,.52,22)
          box(trim,u-.575,.143,threshold,.056,.077,2.88)
          face(trim,u,.162,threshold+.93,1.12,.058)
        }
        for(const d of [-1,1])box(trim,door+d*.12,.192,threshold+.71,.042,.072,.61)
        continue
      }
      if(!(front||court)){
        // Reuse the lit window shader on repetitive rear elevations.
        const f=frame(tile(x+dx/2,z+dz/2),x,z,dx/len,dz/len)
        tile(x+dx/2,z+dz/2).quad(f.at(0,.032,floor),f.at(len,.032,floor),
          f.at(len,.032,roof-.48),f.at(0,.032,roof-.48),pigment(skin),
          [-dz/len,0,dx/len],1,cj?1:3,count,low?4:levels)
        continue
      }
      for(let f=0;f<levels;f++){
        const y=floor+f*rise,top=west&&f===levels-1
        const width=bay*(top?.49:court?.6:east?.67:.84)
        const height=top?1.52:west?1.84:court?rise-.59:2.1
        const sill=y+(court?.45:west?1.64:.9)
        if(!front){
          face('#9a9993',len/2,.012,y+.26,len,.038)
          face('#a9a9a5',len/2,.012,y+rise-.38,len,.023)
        }
        const offset=(level:number)=>level===0?.32:level===2?-.29:0
        if(front&&!top){
          // The lintel is a single beam spanning the piers, with a deep
          // soffit and a return to the sill of the storey above.
          const h=sill+offset(f)+height+.012,H=f?sill+rise+offset(f+1)-.07:floor+4.39
          const depth=f?.39:.23
          panel(batch,'#777469',at(0,0,h),at(len,0,h),at(len,depth,h),at(0,depth,h))
          batch.quad(at(0,depth,h),at(len,depth,h),at(len,depth,H),at(0,depth,H),
            pigment(f?skin:'#cbc3b1'),[-dz/len,0,dx/len],21,f?3.3:8.64,len,H-h)
          panel(batch,trim,at(0,0,H),at(len,0,H),at(len,depth,H),at(0,depth,H))
        }
        for(let j=0;j<count;j++){
          const u=(j+.5)*bay
          const door=f===0&&front&&j>=westDoorStart&&j<westDoorStart+3
          const w=door?bay-.13:front&&!f?width-.2:width,h=door?3.04:height
          const bottom=door?y+.06:sill+(front?offset(f):0)
          const tint=door?'#263940':east?'#49828c':west?['#5b8182','#719195','#63818a'][(j+f)%3]:'#465761'
          if(door)face('#383f41',u,.026,bottom-.065,w+.1,h+.13)
          face(tint,u,.046,bottom,w,h,22)
          const bars=top||front&&!door?2:3
          for(let m=1;m<bars;m++)face(trim,u-w/2+m*w/bars,.067,bottom,.055,h)
          if(front&&!door&&!top)for(const side of [-1,1])face(trim,u+side*w/4,.068,bottom,.075,h*.32)
          face(trim,u,.071,bottom+(door?2.23:h*.32),w,front?.092:.046)
          face('#dadad3',u,.07,bottom-.064,w+.1,.078)
          if(front&&!door&&!top)face('#888679',u,.062,bottom+h-.11,w,.116)
          if(door)for(const side of [-1,1])box(trim,u+side*.12,.098,y+1,.036,.07,.58)
        }
      }
      for(let j=0;j<=count;j++){
        if(front||court||west&&len>24){
          if(front){
            const a=j*bay-.32,d=j*bay+.32,y=floor+4.45
            face('#d7d3c7',j*bay,.48,y,.64,3*rise)
            for(const edge of [a,d])panel(batch,'#a6a499',at(edge,0,y),at(edge,.48,y),at(edge,.48,y+3*rise),at(edge,0,y+3*rise))
          }else box(skin,j*bay,.19,floor+rise-.15,court?.85:.59,.44,rise*(court?levels-1:levels-2)+.2)
          face('#989997',j*bay,.017,floor,.025,roof-floor)
        }
      }
      if(front){
        const porch=entrances[0]
        const u=(porch.cx-x)*dx/len+(porch.cz-z)*dz/len
        box(stone,u,1.63,floor+3.15,14,3.38,.46)
        for(const d of [-1,1])box(slate,u+d*(porch.half-.55),2.95,floor-1,.24,.24,4.15)
        box('#787d79',u,1.64,floor-1.28,14,3.38,1.31)
        for(let j=0;j<4;j++)box('#aca99e',u,3.51+j*.34,floor-1.28,porch.half*2,.34,porch.height(3.5+j*.34)-floor+1.28)
      }
      if(front){
        box('#c4bcae',len/2,.11,floor+4.39,len,.66,.11)
      }

    }
  }
}
