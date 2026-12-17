import {bankEnd,forkBed,labBank,labGuide,labStands,entrancePots,terraces,terrace,picnicTables,bankEdge,industryPlanters,industryFrames,industryBikes,industryBeds,industryCones,garage,asanEnd,smokingShelter,loadingBike,loadingPot,loadingSteps,loadingLobby,loadingPorch,porchLevel,serviceBay,courtGarden,endBed,signalU,signalV,deckSurface,markers,markerV,farMarkers,junction,upperPosts,mediHedge,stairGarden,hanaEntry,hanaTread,hanaLevel,hanaCycles,hanaApron,apronLevel,deckEdge,parapet,wallHeight,boothAxis,lane,slope,lawn,greenwayBeds,gardenLamp,pathEnd,pathPosts,deckTop,rect,axis,tech,lab,labEntry,labEnd,north,east,science,west,planting,type Axis} from './ku-sci-b-layout'
import {streetShrub} from './kkachigogae-street'
import {drawSpreadingPine} from './pruned-pines'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'
import type {GeometryBatch,Vertex} from './meshes'
import {kit,type Kit,sign,limestone,tint,white,frame,shadow} from './ku-sci-b-kit'
import type {ScienceContext} from './ku-sci-types'

// Pad-trained pines on the plaza side and taller trees beside the road.
function canopy(batch:GeometryBatch,root:Vertex,h:number,seed:number,low:boolean){
  const at=(x:number,y:number,z:number):Vertex=>[root[0]+h*x,root[1]+h*y,root[2]+h*z]
  const bark=tint('#574639'),fork=at(.025,.38,-.021)
  tube(batch,at(0,-.03,0),fork,h*.023,bark,h*.016,7)
  const palette=['#30462a','#3e542d','#425f37','#496039']
  for(let j=0;j<7;j++){
    const angle=j*2.4+seed*.81,r=(low?.37:.255)*(1-j*.087)
    const x=Math.cos(angle)*r,z=Math.sin(angle)*r
    const knee=at(x*.65,.4+j*.05,z*.65),tip=at(x,.58+j*.061,z)
    tube(batch,fork,knee,h*.011,bark,h*.006,5)
    tube(batch,knee,tip,h*.006,bark,h*.003,4)
    const width=h*(low?.25:.2)*(1+.16*Math.sin(seed+j))
    cluster(batch,tip,width,h*(low?.083:.165),width*.83,tint(palette[(seed+j)%4]),seed*9+j)
  }
  return fork
}

// The deciduous row along the Asan plaza has lost its leaves by December.
// Open fork tips keep the two window columns visible from across the plaza.
function plazaTree(batch:GeometryBatch,[x,y,z]:Vertex,h:number,seed:number){
  const limb=(a:number,r:number,t:number):Vertex=>[x+h*r*Math.cos(a),y+h*t,z+h*r*Math.sin(a)]
  const bark=tint('#58483d')
  const fork=limb(seed,.024,.4)
  tube(batch,[x,y-.16,z],fork,.165,bark,.107,7)
  for(let j=0;j<6;j++){
    const yaw=seed+2.4*j
    const elbow=limb(yaw,.12+.02*(j%3),.57+.045*j)
    tube(batch,fork,elbow,.062,bark,.038,5)
    for(const side of [-1,1]){
      const angle=yaw+side*.43
      const tip=limb(angle,.29-.021*j,.77+.042*j)
      tube(batch,elbow,tip,.039,bark,.018,4)
      tube(batch,tip,limb(angle+side*.27,.35-.022*j,.87+.032*j),.018,bark,.006,4)
    }
  }
}

// Reuse the B04 frame on the three bikes at the foot of the east stairs.
// Both wheels rest on the local crossfall, independent of frame colour.
function parkedBike(k:Kit,s:number,height:(t:number)=>number,paint:string){
  const {back,front,radius}=loadingBike
  const metal=tint('#7b8285'),black=tint('#202629'),blue=tint(paint)
  const p=(t:number,y:number,offset=0)=>k.p(s+offset,height(t)+y,t)
  for(const t of [back,front]){
    const hub=p(t,radius)
    const rim=(j:number):Vertex=>k.p(s,hub[1]+(radius-.022)*Math.cos(j*Math.PI/8),t+(radius-.022)*Math.sin(j*Math.PI/8))
    for(let j=0;j<16;j++){
      tube(k.batch,rim(j),rim(j+1),.022,black,.022,5)
      if(j%2===0)tube(k.batch,hub,rim(j),.004,metal,.004,3)
    }
    tube(k.batch,p(t,radius,-.055),p(t,radius,.055),.026,black,.026,6)
  }
  const crank=p(4.98,.28),seat=p(4.86,.66),neck=p(5.32,.57)
  for(const [a,b] of [[p(back,radius),crank],[crank,seat],[seat,p(back,radius)],[neck,crank],[neck,p(front,radius)]])
    tube(k.batch,a,b,.029,blue,.029,6)
  tube(k.batch,seat,p(4.83,.81),.019,metal,.019,5)
  tube(k.batch,neck,p(5.26,.98),.027,black,.027,6)
  tube(k.batch,p(5.26,.98,-.215),p(5.26,.98,.215),.023,black,.023,6)
  k.box(s-.081,s+.081,height(4.83)+.79,height(4.83)+.86,4.73,4.96,'#25272a',20,true)
  tube(k.batch,crank,p(4.83,.06,.15),.014,metal,.014,4)
}

function loadingDetails(k:Kit,podium:Kit){
  const s=loadingPorch.origin-loadingBike.x
  parkedBike(k,s,t=>porchLevel(s,t),'#265582')
  const pot=loadingPot
  const center=(h:number)=>k.p(loadingPorch.origin-pot.x,38.14+h,pot.t)
  tube(k.batch,center(-.02),center(.4),.145,tint('#d9d9cf'),pot.radius,10)
  tube(k.batch,center(.37),center(.43),pot.radius+.01,tint('#bcbeb4'),pot.radius+.01,10)
  cluster(k.batch,center(.46),.19,.12,.19,tint('#465636'),29)
  // Preserve the gap at the centre of the tactile warning strip for the mat.
  for(const u of [72.17,74.97]){
    k.flat(u,u+.6,5.27,5.56,38.151,'#bea568')
    for(let i=0;i<8;i++)for(let j=0;j<4;j++){
      const a=u+.025+i*.074,d=5.29+j*.07
      k.flat(a,a+.034,d,d+.034,38.158,'#e4c884')
    }
  }
  sign(podium,'KOREA UNIVERSITY',8.06,39.23,-1.558,.055,.05,'#eee9df')
  for(const u of [8.33,10.9]){
    podium.face(u-.079,u+.079,38.81,38.93,-1.56,'#445771')
    podium.face(u-.041,u+.041,38.85,38.87,-1.551,'#c8ccd0')
  }
  podium.box(9.5,9.72,40.16,40.25,-1.56,-1.488,'#613f41',20,true)
  podium.face(9.57,9.7,40.175,40.23,-1.48,'#c6c2b7')
  for(const u of [6.78,9.64,12.46])podium.flat(u-.086,u+.086,-.93,-.76,loadingPorch.underside-.015,'#e5e2d7',14,true)
}

// Bay0 shows the second pair through the open outer doors. Avoid a
// continuous glass ribbon across the pedestrian opening.
function loadingVestibule(k:Kit){
  const {left,right,front,rear,head}=loadingLobby
  const mid=(left+right)/2,back=4.04-rear,lip=4.04-front
  const trim='#858685'
  k.flat(left,right,back,lip,head,'#726e66',20,true)
  k.flat(left,right,back,lip-.64,38.14,'#494743')
  k.flat(left,right,lip-.64,lip,38.16,'#303236')
  for(const d of [lip-.06,lip-.14,back+.04,back+.12])
    k.flat(left,right,d-.025,d,38.166,trim)
  for(const a of [left-.06,right]){
    k.box(a,a+.06,38.14,head,back,lip-.03,'#555c5a',20,true)
  }
  k.windows(left,right,38.19,head,back-.025,2,'#1a2527','#777b78',.73)
  for(const x of [left,mid]){
    k.face(x+.035,x+.95,38.17,38.27,back+.024,trim)
    k.face(x+.035,x+.95,39.17,39.29,back+.024,'#bdb9ad')
    k.face(x+.035,x+.95,39.19,39.27,back+.034,'#622e38')
  }
  // Unreadable notices are represented by their paper and mounting colours.
  k.face(9.92,10.17,39.4,39.72,back+.04,'#c3ab84')
  k.face(11.03,11.41,39.51,39.91,lip+.006,'#326c5e')
  k.face(11.04,11.4,39.52,39.73,lip+.012,'#e1e0d7')
  k.flat(9.34,9.88,back+.68,back+.75,head-.009,'#d5ceaf',14,true)
}

// B04, looking right (L2). Dark glass against the first stone pier.
// Use the observed pictogram without inventing the small notice text.
function drawShelter(k:Kit){
  const {left,right,front,back,top}=smokingShelter
  const d=4.04-front,b=4.04-back,base=deckTop(loadingPorch.origin-left)
  const black='#222829'
  k.box(left,right,base-.14,base+.082,b,d,black,20,true)
  k.box(left+.02,right-.02,base+.08,top-.15,b,d-.025,'#203234',22,true)
  for(const x of [left+.05,right-.05]){
    for(const v of [b,d-.09])k.box(x-.05,x+.05,base+.06,top-.14,v,v+.09,black,20,true)
  }
  k.box(left,right,top-.16,top,b,d+.01,'#918e84',20,true)
  k.face(left,right,top-.194,top-.155,d+.013,black)
  k.face(right-.49,right-.22,base+1.17,base+1.43,d,'#4d7841')
  k.box(left-.013,left+.005,base+1.15,base+1.48,b+.49,b+.74,'#508448',20,true)
  const icon=(j:number)=>k.p(left+.51+.206*Math.cos(j*Math.PI/10),base+1.28+.206*Math.sin(j*Math.PI/10),d+.005)
  for(let j=0;j<20;j++)tube(k.batch,icon(j),icon(j+1),.013,tint(white),.013,4)
  k.face(left+.39,left+.598,base+1.22,base+1.257,d+.009,white)
  k.face(left+.61,left+.633,base+1.22,base+1.257,d+.009,white)
  for(let j=0;j<5;j++){
    const line=(i:number)=>k.p(left+.62+.014*Math.sin(i*1.3),base+1.284+i*.021,d+.009)
    tube(k.batch,line(j),line(j+1),.007,tint(white),.007,4)
  }
}

function structure(c:ScienceContext){
  const k=kit(c,lane)
  const terrain=(x:number,z:number)=>c.geo.meshHeight(x,z)
  const level=(u:number,v:number)=>deckSurface(u,v,terrain)
  const at=(u:number,v:number,dy=0)=>k.p(u,level(u,v)+dy,v)
  const apron=(u:number,v:number)=>k.p(u,apronLevel(u,v,terrain),v)
  // Subdivide at the two paint edges and at each change in crossfall.
  const rows=[parapet,-1.33,-.53,2.96,hanaApron.edge]
  for(let i=0;i<8;i++)rows.push(-1.55+.63*i,-1.225+.63*i)
  rows.sort((a,b)=>a-b)
  const columns=[0,1,2,3,3.87,4.4,5.3,6.17,7]
  for(let j=1;j<rows.length;j++){
    const a=rows[j-1],b=rows[j],stripe=((a+b)/2+1.55)/.63
    for(let i=1;i<columns.length;i++){
      const x=columns[i-1],y=columns[i]
      const mark=x>=3.87&&y<=6.17&&stripe>=0&&stripe<8&&stripe%1<.325/.63
      const color=mark?Math.floor(stripe)%2?'#c4bfb5':'#d1cbc0':'#85837f'
      k.batch.quad(apron(x,b),apron(y,b),apron(y,a),apron(x,a),tint(color),[0,1,0],mark?20:47,0,y-x,b-a)
    }
  }
  for(const [l,r] of [[7,12],[12,19],[19,68],[68,83.5],[83.5,87]]){
    function strip(v:number,w:number,dy:number,color:string,kind=20){
      const rise=(level(r,v)-level(l,v))/(r-l),side=w>v?1:-1
      const cross=(level(l,w)-level(l,v)+level(r,w)-level(r,v))/(2*(w-v))
      k.batch.quad(at(l,w,dy),at(r,w,dy),at(r,v,dy),at(l,v,dy),
        tint(color),[(lane.dz*cross-lane.dx*rise)*side,side,(-lane.dx*cross-lane.dz*rise)*side],kind,0,r-l,Math.abs(w-v))
    }
    function wall(v:number,lo:number,hi:number,colour:string,reverse=false){
      const [x,z]=reverse?[r,l]:[l,r],side=reverse?-1:1
      k.batch.quad(at(x,v,lo),at(z,v,lo),at(z,v,hi),at(x,v,hi),
        tint(colour),[-lane.dz*side,0,lane.dx*side],21,0,(r-l)*1.7,hi-lo)
    }
    if(l===7){
      // Share every seam vertex with the approach across the crest.
      strip(deckEdge,parapet,0,'#85837f',47)
      for(let j=1;j<rows.length;j++)strip(rows[j-1],rows[j],0,'#85837f',47)
      strip(hanaApron.edge,4.6,0,'#85837f',47)
    }else if(r===87){
      // Narrow strips keep the projected cross-slope close to the walking height.
      for(let i=0;i<16;i++)strip(deckEdge+(4.6-deckEdge)*i/16,deckEdge+(4.6-deckEdge)*(i+1)/16,0,'#85837f',47)
    }else strip(deckEdge,4.6,0,'#85837f',47)
    strip(4.6,deckEdge,-.53,'#787671')
    wall(4.6,-.53,0,shadow)
    wall(deckEdge,-.53,wallHeight,'#a39f98',true)
    wall(parapet,0,wallHeight,'#c1b9ad')
    strip(deckEdge-.04,parapet+.04,wallHeight,'#cec8bf',21)
    wall(parapet+.04,wallHeight-.08,wallHeight,'#aaa59b')
    strip(parapet+.02,parapet+.39,.016,'#646363')
    strip(parapet+.41,parapet+.54,.019,white)
    for(let x=l+.9;x<r;x+=.9){
      const a=Math.min(x+.014,r)
      k.batch.quad(at(x,parapet+.013,0),at(a,parapet+.013,0),at(a,parapet+.013,wallHeight-.09),at(x,parapet+.013,wallHeight-.09),
        tint('#827f79'),[-lane.dz,0,lane.dx],20)
      k.batch.quad(at(x,parapet+.04,wallHeight+.006),at(a,parapet+.04,wallHeight+.006),at(a,deckEdge-.04,wallHeight+.006),
        at(x,deckEdge-.04,wallHeight+.006),tint('#94918c'),[0,1,0],20)
    }
    strip(3.61,3.71,.012,white)
    strip(3.75,3.98,.018,frame)
  }
  for(let u=7;u<87;u++){
    for(const d of [u+.26,u+.6,u+.9])k.flat(d,d+.042,3.75,3.98,level(d,3.87)+.029,'#868681')
    if(u===10||u===58)for(let j=0;j<12;j++){
      const v=-1.35+j*.405
      // Split the paint across the warped approach so it does not
      // vanish into the asphalt towards the drain.
      for(let i=0;i<4;i++){
        const a=u+i*.25,b=a+.25
        k.batch.quad(at(a,v+.405,.039),at(b,v+.405,.039),at(b,v,.039),at(a,v,.039),
          tint(j%2?white:'#d6a853'),[0,1,0],20)
      }
    }
  }
  // Near0. A slotted catch basin interrupts the uphill kerb stripe.
  for(const [a,b,h,color] of [[8.05,8.85,.032,'#99968e'],[8.1,8.8,.038,'#383a3b']] as const)
    k.batch.quad(at(a,-1.08,h),at(b,-1.08,h),at(b,-1.56,h),at(a,-1.56,h),tint(color),[0,1,0],20)
  for(let i=0;i<14;i++){
    const u=8.114+i*.049
    k.batch.quad(at(u,-1.08,.047),at(u+.023,-1.08,.047),at(u+.023,-1.56,.047),at(u,-1.56,.047),
      tint('#898783'),[0,1,0],20)
  }
  for(const [row,v] of [[markers,markerV],[farMarkers,3.14]] as const)for(const u of row){
    const y=level(u,v)
    const point=(h:number)=>k.p(u,y+h,v)
    tube(k.batch,point(.012),point(.067),.119,tint('#ac4726'),.099,8)
    tube(k.batch,point(.067),point(.76),.056,tint('#da6028'),.048,8)
    for(const h of [.39,.52,.65])tube(k.batch,point(h),point(h+.055),.057,tint(white),.057,8)
  }
  const {origin,start,end,underside,cap}=loadingPorch
  const podium=kit(c,axis(...lane.at(origin,4.04),...lane.at(52,4.04)))
  podium.box(0,31.5,underside,cap,-2.3,0,limestone,21,true)
  for(let u=.4;u<31.5;u+=1.21)podium.face(u,u+.019,underside,cap-.07,.012,'#999898')
  podium.box(0,31.5,cap-.07,cap+.01,-.04,.07,'#b6b1a9')
  podium.face(0,31.5,underside+.07,underside+.1,.018,'#868583')
  podium.box(0,start,33,underside,-2.1,0,limestone,21)
  podium.face(start-.28,start-.09,39.31,39.53,.025,'#ac3a3d')
  for(let j=0;j<3;j++)podium.face(start-.25,start-.12,39.35+j*.06,39.37+j*.06,.03,white)
  // The lane ends at v=4.6. Start the apron on that edge, with no flat
  // overlap through the sloping deck. Split it at the change of longitudinal grade.
  // Match the mat's triangle diagonal through the twisted crossfall.
  const matLeft=72.83,matRight=74.93
  for(const [l,r] of [[52,68],[68,70],[70,matLeft],[matLeft,matRight],[matRight,origin-start]]){
    const vertex=(s:number,t:number)=>k.p(s,l<70?deckTop(s):porchLevel(s,t),t)
    for(const [v,w] of [[4.6,5.26],[5.26,6.24]]){
      k.batch.quad(vertex(l,w),vertex(r,w),vertex(r,v),vertex(l,v),tint('#8a8580'),[0,1,0],20)
    }
  }

  podium.box(start,start+.09,38,underside,-2.1,0,limestone,21,true)
  for(const [l,r] of [[start+.09,7.55],[11.67,end]]){
    podium.face(l,r,35,underside,-1.95,shadow)
    podium.windows(l,r,38.2,underside-.04,-1.85,2,'#303d41','#939b9a',.67)
  }
  loadingVestibule(podium)
  podium.box(7.56,11.68,40.08,40.23,-1.84,-1.54,'#92908a')
  podium.windows(7.56,11.68,40.24,underside-.03,-1.64,5,'#807d67','#a8a89d',.93)
  for(const x of [7.55,8.58,10.64,11.67])podium.box(x-.045,x+.045,38.12,40.12,-1.82,-1.59,'#717879')
  for(let i=0;i<loadingSteps.count;i++){
    const {front,run,rise,right}=loadingSteps
    const v=front+i*run,y=38.14+rise*(i+1)
    k.box(origin-right,origin-start-.09,38,y,v,v+run,'#87847e',20,true)
    k.flat(origin-right,origin-start-.09,v,v+.035,y+.005,'#b4afa3')
  }
  // B04, May. The sliders stand forward of the fixed lights. Keep the
  // jambs on the surveyed line and follow the apron crossfall with the mat.
  for(const x of [7.55,10.64]){
    podium.face(x+.045,x+.985,38.14,40.08,-1.62,'#29393a',22,.65)
    podium.face(x+.045,x+.985,38.15,38.26,-1.58,'#96958d')
    podium.face(x+.045,x+.985,39.16,39.31,-1.58,'#bcbcb1')
    podium.face(x+.045,x+.985,39.19,39.27,-1.57,'#782f40')
  }
  loadingDetails(k,podium)
  drawShelter(podium)
  for(const [v,w] of [[4.16,4.6],[4.6,5.26],[5.26,5.59]]){
    const mat=(u:number,d:number)=>k.p(u,porchLevel(u,d)+.017,d)
    k.batch.quad(mat(matLeft,w),mat(matRight,w),mat(matRight,v),mat(matLeft,v),tint('#383b3c'),[0,1,0],20)
  }
  for(const y of [38.42,39.38,40.34])podium.face(0,start,y,y+.018,.011,'#a29e96')
  for(let u=.41;u<start;u+=1.21)podium.face(u,u+.016,38,underside,.014,'#aba8a2')
  podium.box(0,start,38.05,38.47,0,.05,'#9c9891')
  for(let u=start+.3;u<end;u+=1.2)podium.flat(u,u+.023,-1.84,0,underside-.012,'#64615a',20,true)
  podium.box(start,end,36,38.12,-2,-1.36,limestone,21)
  podium.box(end,31.5,33,underside,-2.3,-1.3,limestone,21)
  for(let x=end;x<31.5;x+=3){
    podium.box(x,x+.9,34,underside,-1.36,0,limestone,21)
    podium.windows(x+.91,x+2.95,37.87,underside-.04,-1.26,2,'#24373b')
    podium.flat(x+.9,x+3,-1.35,0,underside-.02,shadow,20,true)
    podium.face(x+.91,x+2.95,39.97,40.05,-1.19,frame)
  }

  k.flat(12,22,deckEdge,4.6,33.05,'#83817a')
  // Retaining panels face the lower lane. Leave a real aperture under the deck.
  for(const [l,r] of [[7,12],[22,68],[68,83.5],[83.5,87]]){
    const side=kit(c,axis(...lane.at(r,deckEdge),...lane.at(l,deckEdge)))
    side.batch.quad(side.p(0,30.5,0),side.p(r-l,30.5,0),side.p(r-l,level(l,deckEdge)-.53,0),side.p(0,level(r,deckEdge)-.53,0),
      tint(limestone),[lane.dz,0,-lane.dx],21,0,r-l,level(l,deckEdge)-31.03,level(r,deckEdge)-31.03)
    for(let x=1;x<r-l-1;x+=2.8)side.windows(x,x+1.32,33.5,36.21,.07,2)
  }
  k.box(12,22,33,37,3.7,4.5,'#555960',21,true)
  for(const u of [12,22]){
    k.box(u-.09,u+.09,32.8,37.3,deckEdge,3.7,limestone,21,true)
    k.box(u-.08,u+.08,32.95,35.55,-10.5,deckEdge,limestone,21,true)
  }
  for(let u=12;u<22;u++){
    const at=(x:number)=>k.p(x,c.geo.meshHeight(...lane.at(x,-10.5))+.08,-10.5)
    k.batch.quad(k.p(u,33.05,deckEdge),k.p(u+1,33.05,deckEdge),at(u+1),at(u),tint('#807f7a'),[0,.94,.33],20)
    if(u===14||u===19)k.flat(u,u+.68,-2,-1.8,deckTop(u)-.55,white,14,true)
  }
}

// Outline a wheelchair in pavement coordinates. Each stroke follows the grade.
function accessMark(c:ScienceContext,a:Axis,u:number,v=5){
  const batch=c.tile(...a.at(u,v))
  const stroke=(x:number,y:number,X:number,Y:number,width=.105)=>{
    const m=width/(2*Math.hypot(X-x,Y-y)),dx=(X-x)*m,dy=(Y-y)*m
    const p=(l:number,d:number):Vertex=>{
      const [x,z]=a.at(u+l,v+d)
      return [x,c.geo.meshHeight(x,z)+.252,z]
    }
    batch.quad(p(x-dy,y+dx),p(X-dy,Y+dx),p(X+dy,Y-dx),p(x+dy,y-dx),tint(white),[0,1,0],5)
  }
  for(let j=0;j<15;j++){
    const t=.24+j*.34
    stroke(-.21+.43*Math.cos(t),.16+.43*Math.sin(t),-.21+.43*Math.cos(t+.34),.16+.43*Math.sin(t+.34))
  }
  stroke(-.23,-.42,-.14,.025)
  stroke(-.19,0,.31,0)
  stroke(.28,0,.49,.46)
  stroke(.46,.46,.69,.38)
  stroke(-.24,-.68,-.24,-.54,.17)
}

function streetName(c:ScienceContext){
  const k=kit(c,north),u=signalU,v=signalV,x=u-1.47,y=48.89
  const base=c.geo.meshHeight(...north.at(u,v)),metal=tint('#898d92')
  tube(k.batch,k.p(u,base+3.08,v),k.p(u,50.64,v),.076,metal,.061,8)
  tube(k.batch,k.p(u,y+.29,v),k.p(u-2.23,y+.29,v),.036,metal)
  for(const l of [x-.58,x+.58])k.box(l-.017,l+.017,y+.13,y+.29,v-.03,v+.03,'#85878b')
  k.box(x-.86,x+.86,y-.21,y+.21,v-.04,v+.04,white,20,true)
  k.face(x-.842,x+.842,y-.19,y+.19,v+.05,'#165496')
  sign(k,'고려대로',x,y+.069,v+.06,.13,.175,white)
  sign(k,'GORYEODAE-RO',x,y-.093,v+.06,.073,.08,white)
  for(const [d,text] of [[-.66,'56'],[.66,'52']] as const)sign(k,text,x+d,y,v+.06,.12,.117,white)
  const h=c.geo.meshHeight(...north.at(u-.94,v-.41))+.16
  k.box(u-1.24,u-.64,h-.22,h+1.12,v-.71,v-.11,'#777880',20,true)
  k.box(u-1.27,u-.61,h+1.12,h+1.18,v-.73,v-.09,'#a2a2a7')
  for(const offset of [.18,.65,.92])k.face(u-1.12,u-.76,h+offset,h+offset+.046,v-.1,white)
}

function labGarage(c:ScienceContext){
  const {back,mouth,near,far,bed}=garage
  // Front faces +lab.u. The trees sit on a raised island next to the ramp.
  const a=axis(...lab.at(mouth,far),...lab.at(mouth,near)),k=kit(c,a)
  const w=a.length,d=back-mouth,h=c.geo.meshHeight(...lab.at(mouth,near))+.17
  k.batch.quad(k.p(0,h,0),k.p(w,h,0),k.p(w,h-1.24,d),k.p(0,h-1.24,d),
    tint('#565458'),[-lab.dx*.17,.985,-lab.dz*.17],47)
  k.box(0,w,h-1.48,h+.77,d-.18,d,'#8c8983',20,true)
  for(const x of [0,w]){
    k.box(x-.12,x+.12,h-1.42,h+.76,d,0,limestone,20,true)
    k.box(x-.13,x+.13,h+.76,h+.83,d,0,white,20,true)
    k.box(x-.13,x+.13,h+.33,h+.4,d,0,'#a04b47',20,true)
    k.box(x-.055,x+.055,h+.75,h+2.52,-.15,-.04,frame,20,true)
  }
  k.box(-.18,w+.18,h+2.15,h+2.55,-.19,.01,'#983c35',20,true)
  for(const x of [.65,w-.65])sign(k,'2.15m',x,h+2.35,.025,.26,.21,'#ffdf83')
  sign(k,'차량통과높이',w/2,h+2.35,.025,.265,.375,'#e6e3d9')
  // CourtWest0, May. A channel crosses the foot of the red-striped
  // sidewalls. Its grate follows the visible ramp, not the terrain above.
  const drain=(x:number,v:number,lift:number)=>k.p(x,h+1.24*v/-d+lift,v)
  const bar=(l:number,r:number,lift:number,color:string)=>{
    k.batch.quad(drain(l,-.04,lift),drain(r,-.04,lift),drain(r,-.31,lift),drain(l,-.31,lift),tint(color),[0,1,0],20)
  }
  bar(.13,w-.13,.008,'#393a36')
  for(let x=.14;x<w-.17;x+=.104)bar(x,x+.033,.016,'#8c8882')
  for(const x of [.18,w-.18]){
    k.box(x-.066,x+.066,h-.22,h+.19,-.39,-.07,'#79766e',20,true)
    k.box(x-.091,x+.091,h+.19,h+.23,-.42,-.04,'#a5a19a',20,true)
  }
  k.box(.11,w-.11,h+.33,h+.4,d,d+.014,'#a04b47',20,true)
  k.box(.1,w-.1,h+.61,h+1.28,d-.36,d-.19,'#b4b2a5',21,true)
  for(let i=0;i<6;i++)cluster(k.batch,k.p(.45+.82*i,h+1.31,d-.68),.75,.55,.59,
    tint(i%2?'#495d35':'#536331'),174+i,81,1.14)
  garageIsland(k,h,far-bed,d)
}

export function drawGround(c:ScienceContext){
  streetName(c)
  structure(c)
  hanaLanding(c)
  function pave(a:Axis,l:number,r:number,b:number,f:number,color:string,kind=60,lift=.17){
    c.pave(c.tile(...a.at((l+r)/2)),rect(a,l,r,b,f),lift,tint(color),kind)
  }
  const road=axis(-883.5,388,-881.7,410.6),turn=axis(-881.7,410.6,-871.9,429.6)
  for(const a of [road,turn]){
    pave(a,0,a.length,-3.65,3.65,'#757475',47)
    pave(a,0,a.length,-6,-3.65,'#b77467')
    pave(a,0,a.length,-3.8,-3.55,'#cbc9be',20,.21)
    pave(a,0,a.length,3.65,5.3,'#b1ada6')
    for(let u=1;u<a.length;u+=4)pave(a,u,u+2,-.06,.06,'#e3c055',5,.21)
  }

  for(let j=-6;j<6;j++)pave(turn,10,12,j*.57,j*.57+.56,j%2?white:'#d8ad4c',5,.23)
  const booth=kit(c,boothAxis)
  booth.box(1.6,3.4,39.2,40.79,-.61,.61,'#dfb43f',20,true)
  booth.box(1.8,3.2,40.79,42.64,-.57,.57,'#38434b',20,true)
  booth.box(1.63,3.37,42.6,42.78,-.72,.72,'#596169',20,true)
  booth.windows(1.9,3.1,41.3,42.4,.61,2)
  // Round the brick path into the pale crosswalk at the lower end.
  // Adjacent strips meet at their edges rather than layering two walk surfaces.
  const strip=(u:number,x:number,v:number,w:number)=>{
    const batch=c.tile(...slope.at(u))
    const section=(l:number,r:number,L:number,R:number,color:string)=>{
      if(l===r&&L===R)return
      const corners=[slope.at(u,l),slope.at(x,L),slope.at(x,R),slope.at(u,r)]
      if(L===R)corners.splice(2,1)
      c.pave(batch,corners,.19,tint(color),60)
    }
    section(-4.5,v,-4.5,w,'#c8c4b9')
    section(v,9,w,9,'#ae6e59')
  }
  // May A09. The pale paving fans out at the head of the slope.
  // The brick planting apron curves away before the pale cross path.
  // The crossing continues past the north wall of Mediheal.
  strip(0,5.9,3.35,3.35)
  for(let i=0;i<6;i++){
    const arc=(n:number)=>[5.9+2.65*Math.sin(n*Math.PI/12),6-2.65*Math.cos(n*Math.PI/12)]
    const [u,v]=arc(i),[x,w]=arc(i+1)
    strip(u,x,v,w)
    c.pave(c.tile(...slope.at(u)),[slope.at(u,v),slope.at(x,w),slope.at(x+.145,w-.145),slope.at(u+.145,v-.145)],
      .212,tint('#a1998f'),20)
  }
  strip(8.55,8.56,6,9)
  strip(8.56,13.82,9,9)
  pave(slope,5.7,13.85,9,12.7,'#c8c4b9',60,.19)
  strip(13.82,21,4.12,3.6)
  strip(21,32,3.6,1.1)
  strip(32,68,1.1,1.1)
  // Near0 and HanaSouth0. Carry the lane up to the end of the deck.
  // Its uphill side meets the toe of the entrance and the drain line.
  pave(lane,.07,7,hanaApron.edge,4.53,'#777574',47,.226)
  pave(lane,5.47,7,3.61,3.71,'#d5cfbc',20,.242)
  pave(lane,5.47,7,3.75,3.98,frame,20,.244)
  for(let i=0;i<10;i++){
    const s=5.5+.15*i
    pave(lane,s,s+.046,3.75,3.98,'#868681',20,.25)
  }
  const curve=(n:number)=>[68+6.4*Math.sin(n*Math.PI/16),7.5-6.4*Math.cos(n*Math.PI/16)] as const
  for(let i=0;i<8;i++){
    const [u,v]=curve(i),[x,w]=curve(i+1)
    strip(u,x,v,w)
  }
  strip(74.4,74.56,7.5,9)
  strip(74.56,pathEnd,9,9)
  // B06, westbound from the two September panoramas. Keep the dropped
  // kerb continuous with C's plaza and the clear space between bollards.
  pave(slope,75.45,79.65,-4.5,13,'#817b77',47,.221)
  for(const u of [75.26,79.65]){
    for(const [v,w] of [[-4.5,-3.75],[.1,13]])
      pave(slope,u,u+.19,v,w,'#ccc8bf',20,.24)
  }
  for(let i=0;i<5;i++){
    const x=75.64+i*.82
    pave(slope,x,x+.43,-3.75,.1,'#d5d1c7',5,.243)
  }
  for(const v of [-4.3,.68])pave(slope,75.55,79.55,v,v+.22,'#dedacf',5,.242)
  for(let i=0;i<8;i++){
    const x=75.45+i*.525
    pave(slope,x,x+.525,6.5,8.1,i%2?'#d8d3c6':'#dda934',5,.25)
  }
  for(let i=1;i<49;i+=3){
    const line=i<8?4.55:i<21?4.24:2.3+Math.max(0,(32-i)*.19)
    if(i<8||i>13)pave(slope,i,i+.31,line,line+.3,'#ddc696',20,.23)
    for(const v of [-3.98,-2.64,-1.89])pave(slope,i,i+.29,v,v+.19,'#918b83',20,.216)
    for(const v of [3.8,5.41,7.02])pave(slope,i+.75,i+1,v,v+.21,'#8e7e72',20,.216)
  }
  for(let i=0;i<12;i++){
    const u=.72+1.86*i
    for(let j=0;j<4;j++){
      const v=-1.31+j*1.32,x=u+.4*((i+j)%2)
      pave(slope,x,x+.26,v,v+.21,(i+j)%3?'#a49d95':'#8f8b84',20,.215)
    }
  }
  // M0. Small dark inserts run to the line of the two steel bollards.
  // Follow the changing colour boundary around the rounded brick corner.
  for(let i=0;i<21;i++){
    const x=49.28+1.24*i
    const edge=7.5-Math.sqrt(Math.max(0,6.4**2-Math.max(0,x-68)**2))
    for(let j=0;j<10;j++){
      const v=-4.2+1.31*j
      if(x<lawn.end&&v>lawn.right-.23&&v<lawn.left)continue
      if(Math.abs(v-edge)<.28)continue
      const u=x+.21*(j%2)
      const color=v<edge?'#938e86':(i+j)%3?'#a39185':'#d7be9f'
      pave(slope,u,u+.22,v,v+.18,color,20,.211)
    }
  }
  pave(north,0,north.length,-2,5.1,'#b7b2ad')
  pave(north,17,24,-19,-2,'#b7b2ad')
  pave(north,17,24,-1.4,4.6,'#b7b2ad',60,.21)
  pave(north,0,35,3.25,3.57,'#d8a94f',20,.245)
  // Paint the short border outside the rail, clear of the three bikes.
  pave(east,-.8,-.69,-3.54,-.23,'#d5cfbc',20,.237)
  pave(east,0,23.4,-3.5,5.9,'#b8b4ad')
  const border=kit(c,east)
  for(let j=14;j<28;j++){
    const y=c.geo.meshHeight(...east.at(j,3.1))
    border.box(j,j+1,y-.32,y+.27,3,3.14,limestone,21,true)
    border.box(j,j+.055,y+.1,y+1.04,3,3.08,'#6a706d',20,true)
    const end=c.geo.meshHeight(...east.at(j+1,3.1))
    for(const h of [.77,1])tube(border.batch,border.p(j,y+h,3.04),border.p(j+1,end+h,3.04),.027,tint('#a2a9a6'),.027,5)
  }
  // The tables sit level on a sloping grass strip. Each trestle ends at
  // its own ground height so the downhill feet do not float.
  const greenway=kit(c,slope)
  const turf=(u:number,v:number)=>c.geo.meshHeight(...slope.at(u,v))+.224
  pave(slope,lawn.start,lawn.end,lawn.right,lawn.left,'#92905c',20,.224)
  for(const v of [lawn.left,lawn.right])pave(slope,lawn.start,lawn.end,v-.07,v+.07,'#a19c90',20,.239)
  // Low stone edging on the two outer banks, broken before the crossing.
  // Sample both ends so individual slabs descend with the red paving.
  // The balcony return cuts diagonally across the last half metre.
  pave(slope,50,66,9,greenwayBeds[0].edge,'#ae6e59',60,.19)
  for(const {start,end,edge:v,side} of greenwayBeds){
    const back=v+side*1.09
    pave(slope,start,end,Math.min(v,back),Math.max(v,back),'#656235',20,.198)
    for(let u=start;u<end;u++){
      const pt=(s:number,d:number,h:number)=>greenway.p(s,turf(s,v)+h,v+d*side)
      const r=u+.988
      greenway.batch.quad(pt(u,0,-.39),pt(r,0,-.39),pt(r,0,.14),pt(u,0,.14),
        tint('#949088'),[side*slope.dz,0,-side*slope.dx],20)
      greenway.batch.quad(pt(u,0,.14),pt(r,0,.14),pt(r,.23,.14),pt(u,.23,.14),tint('#c2bcb0'),[0,1,0],20)
      const [x,z]=slope.at(u+.48,v+side*.41)
      cluster(c.tile(x,z),[x,c.geo.meshHeight(x,z)+.47,z],.76,.52+.09*Math.sin(u),.57,
        tint(u%3?'#627941':'#506333'),u,81,1.23)
      // The same slab intervals define the foliage, edging and collision.
      const h=side>0?.91+.16*Math.cos(u*1.7):.71+.09*Math.sin(u*2)
      const bush=(offset:number,lift:number,w:number,r:number,d:number,color:string,seed:number)=>{
        const [a,b]=slope.at(u+.5,v+side*offset)
        cluster(c.tile(a,b),[a,c.geo.meshHeight(a,b)+lift,b],w,r,d,tint(color),u+seed,81,1.23)
      }
      bush(.94,.63,.85,.68,.71,side>0?'#485c29':'#627636',149)
      bush(.68,h-.06,.83,h,.76,u%2?'#52692d':'#475e2f',67)
      bush(.58,h*1.55,.71,.45,.57,side>0?u%2?'#58712f':'#526632':u%2?'#789731':'#708337',122)
      if(side>0&&start===61)bush(.69,2.24+.22*Math.cos(u),.94,.83,.76,u%2?'#354e26':'#465c2a',184)
    }
  }
  for(const u of lawn.tables){
    const ground=turf(u,0)
    for(const v of [-.77,.77]){
      greenway.box(u-.92,u+.92,ground+.355,ground+.448,v-.165,v+.165,'#72513b',20,true)
    }
    for(let n=0;n<4;n++){
      const edge=-.405+n*.205
      greenway.box(u-.92,u+.92,ground+.69,ground+.765,edge,edge+.196,'#6c503d',20,true)
    }
    for(const x of [u-.61,u+.61]){
      greenway.box(x-.063,x+.063,ground+.25,ground+.355,-.925,.925,'#463a34',20,true)
      for(const side of [-1,1]){
        const foot=.46*side,neck=.26*side
        tube(greenway.batch,greenway.p(x,turf(x,foot)-.044,foot),greenway.p(x,ground+.715,neck),
          .088,tint('#463a34'),.088,5)
      }
    }
  }
  for(const d of [lawn.start+.34,lawn.end-4.28]){
    for(let j=0;j<7;j++){
      const x=d+.56*j
      for(const side of [-1,1]){
        const v=side*(1.01+.1*Math.sin(j))
        cluster(greenway.batch,greenway.p(x,turf(x,v)+.16,v),.4,.27,.32,
          tint(j%2?'#929350':'#888644'),32+j+side,81,1.23)
      }
    }
  }
  // Fine grass along the sunlit ends, below the little lawn marker.
  for(const u of [45.1,65.55]){
    for(let i=0;i<36;i++){
      const x=u+.356*(i%6)+.09*Math.sin(i),v=-1.06+.43*Math.floor(i/6)+.08*Math.cos(i)
      const y=turf(x,v),h=.09+.13*(.5+.5*Math.sin(i*2.11))
      const color=tint(i%3?'#a29e4f':'#808339')
      for(const d of [-1,1]){
        const a=greenway.p(x-.027,y-.015,v+d*.06),b=greenway.p(x+.027,y-.015,v-d*.06)
        const tip=greenway.p(x+.06*d,y+h,v+.02)
        greenway.batch.tri(a,b,tip,color,[0,1,0],20)
        greenway.batch.tri(b,a,tip,color,[0,1,0],20)
      }
    }
  }
  const disk=(center:Vertex,r:number,color:string)=>{
    const rim=(a:number):Vertex=>[center[0]+r*Math.cos(a),center[1],center[2]-r*Math.sin(a)]
    for(let i=0;i<12;i++)
      greenway.batch.tri(center,rim(i*Math.PI/6),rim((i+1)*Math.PI/6),tint(color),[0,1,0],20)
  }
  upperJunction(greenway,turf)
  disk(greenway.p(7.35,turf(7.35,3.45),3.45),.31,'#674d3a')
  disk(greenway.p(7.35,turf(7.35,3.45)+.004,3.45),.264,'#795845')
  for(const [u,v,radius] of [...pathPosts,...upperPosts]){
    const base=turf(u,v)-.04
    const tip=(h:number)=>greenway.p(u,base+h,v)
    const sides=radius>.06?12:8
    tube(greenway.batch,tip(-.04),tip(.65),radius-.003,tint('#b8b6af'),radius-.003,sides)
    for(const [h,color] of [[.53,'#e1b74f'],[.58,'#ad4435'],[.635,'#505154']] as const)
      tube(greenway.batch,tip(h),tip(h+.039),radius,tint(color),radius,sides)
    disk(tip(.674),radius,'#505154')
  }
  // September M0 and M2. Shallow conical cap beside the last pine.
  // The round sign is legible only as a coloured disc.
  const [lu,lv]=gardenLamp,foot=turf(lu,lv)
  const lampPoint=(h:number)=>greenway.p(lu,foot+h,lv)
  tube(greenway.batch,lampPoint(-.49),lampPoint(.39),.094,tint('#777771'),.084,8)
  tube(greenway.batch,lampPoint(.37),lampPoint(3.32),.069,tint('#bfbdb7'),.046,8)
  tube(greenway.batch,lampPoint(3.29),lampPoint(3.67),.128,tint('#e7e2ce'),.25,10)
  for(const h of [3.29,3.49,3.66]){
    const r=h===3.66?.33:h===3.49?.21:.16
    tube(greenway.batch,lampPoint(h),lampPoint(h+.039),r,tint('#757674'),r,10)
  }
  tube(greenway.batch,lampPoint(3.69),lampPoint(3.81),.34,tint('#96938c'),.07,10)
  disk(lampPoint(3.81),.07,'#85827b')
  const badge=(d:number)=>greenway.p(lu+d,foot+1.92,lv)
  tube(greenway.batch,badge(.05),badge(.092),.24,tint('#c3bdbc'),.24,16)
  for(const side of [-1,1]){
    const rim=(a:number)=>greenway.p(lu+(side===1?.094:.048),foot+1.92+.218*Math.sin(a),lv+side*.218*Math.cos(a))
    const normal:Vertex=[side*slope.dx,0,side*slope.dz]
    for(let i=0;i<16;i++)greenway.batch.tri(badge(side===1?.094:.048),rim((i+1)*Math.PI/8),rim(i*Math.PI/8),
      tint(side===1?'#aa587d':'#aaa69d'),normal,20)
  }
  const cover=turf(74.63,-2.14)
  disk(greenway.p(74.63,cover-.018,-2.14),.078,'#443930')
  disk(greenway.p(74.63,cover-.014,-2.14),.064,'#775645')
  const tag=turf(66.97,.12)
  greenway.box(66.95,66.99,tag-.05,tag+.4,.1,.14,frame,20,true)
  greenway.box(66.94,67,tag+.33,tag+.47,.01,.23,'#d8d7cd',20,true)
  // B04 reverse. Side stalls and two short bays at the back of the service court.
  const yard=serviceBay
  pave(lane,69.9,83.68,-46.6,-6.1,'#5b5856',47)
  const stripe=(l:number,r:number,b:number,f:number)=>pave(yard,l,r,b,f,'#d5d0c5',20,.24)
  for(let j=0;j<=11;j++){
    const v=2.05+j*2.55
    stripe(8.67,13.55,v,v+.094)
  }
  stripe(8.67,8.77,2.05,30.2)
  for(const x of [.36,2.89,5.42])stripe(x,x+.095,1.68,6.58)
  stripe(.36,5.52,1.68,1.77)
  const [l,r,b,f]=courtGarden,green=kit(c,yard)
  // Follow the curve of the wall at the raised bed. Its inner portion
  // remains behind the stone and is already blocked by the Asan footprint.
  pave(yard,l,r,b,f,'#667341',20,.35)
  for(const v of [b,f])green.box(l,r,32.78,33.36,v-.07,v+.07,'#9b9892',20,true)
  green.box(r-.07,r+.07,32.78,33.36,b,f,'#9b9892',20,true)
  const pole=(y:number)=>green.p(r-.52,y,b+.44)
  tube(green.batch,pole(33.23),pole(35.62),.048,tint(frame),.048,6)
  green.box(r-.84,r-.2,34.38,35.55,b+.4,b+.49,'#274862',20,true)
  for(const y of [35.1,35.25])green.face(r-.75,r-.29,y,y+.043,b+.502,white)
  for(let i=0;i<9;i++){
    const x=.14+.55*Math.cos(i*2.4),v=b+.68+i*.54
    cluster(green.batch,green.p(x,33.35,v),.62,.32,.51,tint(i%2?'#65613b':'#555b31'),41+i)
  }
  // B08. The former 17 cm overlay hid all but 4 mm of the lowest
  // 17.6 cm riser. Join the yard back to the landing on three sides.
  const yardFace=kit(c,lab)
  function stairApron(left:number,right:number,end:number){
    const edges=[left-1,left,right,right+1]
    const point=(u:number,v:number)=>{
      const fall=Math.min(1,Math.max(0,left-u,u-right,(v-end)/1.6))
      return yardFace.p(u,c.geo.meshHeight(...lab.at(u,v))+.024+.146*fall,v)
    }
    pave(lab,edges[0],edges[3],end+1.6,12.3,'#999490',47)
    for(let i=0;i<3;i++){
      const l=edges[i],r=edges[i+1]
      for(const [a,b] of [[0,end],[end,end+1.6]]){
        yardFace.batch.quad(point(l,b),point(r,b),point(r,a),point(l,a),tint('#999490'),[0,1,0],47)
      }
    }
  }
  const leftFoot=labEntry.u-labEntry.w,rightFoot=labEntry.u+labEntry.w
  const {mouth,width}=labBank
  pave(lab,0,leftFoot-1,0,12.3,'#999490',47)
  stairApron(leftFoot,rightFoot,labEnd)
  pave(lab,rightFoot+1,mouth-1,0,12.3,'#999490',47)
  stairApron(mouth,mouth+width,labBank.front)
  pave(lab,mouth+width+1,56,0,12.3,'#999490',47)
  pave(lab,8,garage.back,garage.near,18.6,'#999490',47)
  pave(lab,garage.mouth,46,garage.near,18.6,'#999490',47)
  labGarage(c)
  labGarden(c)
  labFork(c,yardFace)
  // Two iron covers on the B08 turn towards Industry.
  for(const [u,v] of [[25.34,15.95],[26.81,14.28]]){
    const [x,z]=lab.at(u,v),batch=c.tile(x,z)
    const ring=(j:number,r:number):Vertex=>{
      const a=x+r*Math.cos(j*Math.PI/8),b=z+r*Math.sin(j*Math.PI/8)
      return [a,c.geo.meshHeight(a,b)+.204,b]
    }
    for(let j=0;j<16;j++){
      batch.quad(ring(j,.37),ring(j,.31),ring(j+1,.31),ring(j+1,.37),tint('#60483d'),[0,1,0],20)
      batch.tri(ring(0,0),ring(j+1,.31),ring(j,.31),tint(j%2?'#775f50':'#695549'),[0,1,0],20)
    }
  }
  for(const x of [29.74,40.72,44.15]){
    pave(lab,x-1.35,x+1.35,.6,5.15,'#759fb0',20,.21)
    accessMark(c,lab,x,3.94)
    for(const l of [x-1.35,x+1.26])pave(lab,l,l+.09,.6,5.15,white,5,.23)
    for(const d of [.6,5.06])pave(lab,x-1.35,x+1.35,d,d+.09,white,5,.23)
  }
  pave(tech,0,31.39,0,7.7,'#b69483')
  pave(tech,46.91,tech.length,0,7.7,'#b69483')
  // Keep the bottom riser visible instead of burying it in raised parking paint.
  pave(tech,31.39,46.91,7.5,7.7,'#996d63',47,.035)
  // A continuous carriageway between the parking bays and the picnic tables.
  // Use the same material on both sides of the underlying campus road.
  pave(tech,1,68,7.7,14,'#927977',47,.23)
  // The court flares around the planted bank and meets the ramp exit.
  pave(tech,68,75.92,7.7,14,'#908987',47,.23)
  pave(tech,62.46,71.3,14,29.8,'#918b88',47,.23)
  pave(tech,71.3,75.92,14,21.1,'#918b88',47,.23)
  for(const [a,b] of [[8.7,31.39],[46.91,75]])pave(tech,a,b,7.5,7.72,'#c5bfb3',20,.25)
  pave(tech,9.5,75,13.94,14.12,'#c6bfb3',20,.22)
  pave(science,0,asanEnd.stone,0,7.85,'#b19e92')
  pave(science,asanEnd.stone,asanEnd.end,-asanEnd.recess,7.85,'#b19e92')
  for(const u of [22,24.6,49,51.6,54.2]){
    pave(tech,u,u+2.52,2.55,7.28,'#497ca9',20,.203)
    accessMark(c,tech,u+1.26)
    for(const l of [u-.04,u+2.49])pave(tech,l,l+.08,2.48,7.35,white,5,.228)
    for(const v of [2.48,7.28])pave(tech,u,u+2.52,v,v+.075,white,5,.228)
    const bay=kit(c,tech)
    for(const l of [u+.22,u+1.64]){
      const y=c.geo.meshHeight(...tech.at(l,2.82))+.207
      bay.box(l,l+.68,y,y+.095,2.72,2.92,'#404347',20,true)
      for(const x of [l+.08,l+.48])bay.flat(x,x+.11,2.72,2.92,y+.10,'#dbc465')
    }
  }
  for(let x=3;x<=70;x+=2.6){
    if(x<9||x>22&&x<57)continue
    pave(tech,x,x+.09,2.4,7.4,white,5,.21)
    pave(tech,x,x+2.6,2.4,2.49,white,5,.21)
  }
  for(const [a,u,v,h] of planting){
    const [x,z]=a.at(u,v)
    const base:Vertex=[x,c.geo.meshHeight(x,z),z]
    if(a===lab&&u>34&&h<5)drawSpreadingPine(c.tile(x,z),base,h,Math.floor(u)%3,'multi')
    else if(a===north||a===east&&u!==14.6)drawSpreadingPine(c.tile(x,z),base,h,Math.floor(u)%2)
    else if(a===tech&&u>=23)drawSpreadingPine(c.tile(x,z),base,h,Math.floor(u)%2)
    else if(a===slope&&v>0&&u>=61){
      // M1: two wide, low, asymmetrical crowns with multiple stems.
      drawSpreadingPine(c.tile(x,z),base,h,Math.floor(u)%3,'multi')
    }
    else if(a===science&&u>78)plazaTree(c.tile(x,z),base,h,u)
    else {
      const batch=c.tile(x,z),fork=canopy(batch,base,h,Math.floor(u),a===slope&&v>0||a===science)
      // Long lateral branches over road 90 grow from the same trunk fork.
      if(a===lab&&u>34&&v>20){
        for(let i=0;i<3;i++){
          const d=v+(v<26?1:-1)*(2.98+.85*Math.sin(i+u))
          const [tx,tz]=a.at(u+(i-1)*1.9,d)
          const tip:Vertex=[tx,base[1]+h*(.59+.098*i),tz]
          tube(batch,fork,tip,.086,tint('#584837'),.03,5)
          cluster(batch,tip,2.29,1.57,2.54,tint(i%2?'#3e5e31':'#496936'),Math.floor(8*u)+i,81,1.2)
        }
      }
    }
  }
  for(const [a,count,v,start] of [[science,9,2.93,68],[science,19,3.9,78],[east,12,2.35,15]] as const){
    for(let j=0;j<count;j++){
      const [x,z]=a.at(start+j,v)
      const y=c.geo.meshHeight(x,z)
      // Keep the hedge below the lettering on the Asan stone.
      const plaque=a===science && start===68 && j>=4 && j<=7
      streetShrub(c.tile(x,z),x,y+(plaque?-.16:.19),z,j,plaque?.54:.89,plaque)
    }
  }
  const picnic=kit(c,tech)
  for(const [l,r] of industryBeds){
    // Granite coping turns back at each break. Keep each unit on grade.
    for(let u=l;u<r;u++){
      const y=c.geo.meshHeight(...tech.at(u+.5,16.54))
      picnic.box(u,u+.992,y-.54,y+.57,16.54,16.79,'#aaa397',21,true)
      picnic.flat(u,u+.992,16.5,16.83,y+.58,'#c5bcaa')
      if(u===l||u===r-1){
        const x=u===l?l:r-.24
        picnic.box(x,x+.24,y-.62,y+.57,16.8,19.4,'#b2aa9c',21,true)
      }
      const [x,z]=tech.at(u+.5,17.58+.23*Math.sin(u))
      const root=c.geo.meshHeight(x,z)
      cluster(picnic.batch,[x,root+.83,z],1.17,.89,1.18,tint(u%3?'#40592d':'#516736'),u+90)
      if(u%2===0)cluster(picnic.batch,[x,root+1.4,z],1.11,.78,1.05,tint('#486435'),u)
    }
  }
  // S0, looking back towards the parasols. The planted bank returns
  // along road 90, clear of the perpendicular link on road 452.
  for(let j=0;j<bankEnd-18.5;j++){
    const v=19+j,u=bankEdge(v)-(j<8?.91:1.54)
    const [x,z]=tech.at(u,v),y=c.geo.meshHeight(x,z)
    const edge=(t:number,d:number,h:number)=>{
      const a=bankEdge(t)-d
      return picnic.p(a,c.geo.meshHeight(...tech.at(a,t))+h,t)
    }
    const l=v-.5,r=v+.5
    const rise=Math.min(.84,.42+.035*j),next=Math.min(.84,rise+.035)
    picnic.batch.quad(edge(l,0,-.44),edge(r,0,-.44),edge(r,0,next),edge(l,0,rise),
      tint('#b8b1a4'),[tech.dx,0,tech.dz],21)
    picnic.batch.quad(edge(l,0,rise),edge(l,.26,rise),edge(r,.26,next),edge(r,0,next),
      tint('#c6beb0'),[0,1,0],20)
    picnic.batch.quad(edge(l,.26,rise-.02),edge(l,2.3,rise-.02),edge(r,2.3,next-.02),edge(r,.26,next-.02),
      tint('#675c44'),[0,1,0],20)
    if(j>=8){
      picnic.batch.quad(edge(l,-.006,.17),edge(l+.018,-.006,.17),edge(l+.018,-.006,rise),edge(l,-.006,rise),
        tint('#7c7363'),[tech.dx,0,tech.dz],20)
      picnic.batch.quad(edge(l,0,.245),edge(l,-1.12,.245),edge(r,-1.12,.245),edge(r,0,.245),
        tint('#89837e'),[0,1,0],47)
    }
    if(r===bankEnd)picnic.batch.quad(edge(r,0,-.38),edge(r,2.3,-.38),edge(r,2.3,next),edge(r,0,next),
      tint('#b8b1a4'),[-tech.dz,0,tech.dx],21)
    cluster(picnic.batch,[x,y+rise+.27,z],1.26,.9,1.2,tint(j%3?'#516037':'#5b6937'),216+j)
    // May S0 shows flowering tips below the pines at the bend.
    if(j<8)for(let n=0;n<3;n++){
      const [px,pz]=tech.at(u+.49+.13*Math.sin(n+j),v-.31+n*.32)
      cluster(picnic.batch,[px,y+1.13+.12*Math.cos(j*2+n),pz],.36,.21,.32,
        tint((j+n)%3?'#a05e64':'#c67b83'),263+j*3+n,81,1.23)
    }
    const [a,b]=tech.at(u-2,v+.32)
    cluster(picnic.batch,[a,c.geo.meshHeight(a,b)+1.08,b],1.94,1.41,1.62,tint('#40552f'),236+j)
  }
  for(const [u,v] of industryCones){
    const h=c.geo.meshHeight(...tech.at(u,v))+.23
    picnic.box(u-.17,u+.17,h-.018,h+.048,v-.17,v+.17,'#c4512f',20,true)
    const at=(y:number)=>picnic.p(u,h+y,v)
    const radius=(y:number)=>.14-.18*y
    for(const [a,d,color] of [[.048,.32,'#eb6224'],[.32,.44,white],[.44,.62,'#eb6224']] as const){
      tube(picnic.batch,at(a),at(d),radius(a),tint(color),radius(d),7)
    }
  }
  // Low planted return and freestanding stone portal beside the blue bays.
  picnic.box(27.9,29.15,35.73,36.55,1,4.88,'#bdbab3',21,true)
  picnic.box(27.86,29.19,36.5,36.62,.96,4.92,'#8c8881',20,true)
  for(let i=0;i<4;i++)cluster(picnic.batch,picnic.p(28.55,36.97,1.5+i*.92),.71,.68,.75,tint(i%2?'#395431':'#476238'),i+32,81,1.23)
  picnic.box(29.11,29.46,35.84,39.96,4.66,5,'#d3cfc8',21,true)
  picnic.box(29.11,29.46,39.5,39.96,.1,4.66,'#d3cfc8',21,true)
  const {left,right,back,front}=endBed
  const mid=(left+right)/2,level=c.geo.meshHeight(...tech.at(mid,front))
  picnic.box(left,right,level-.65,level+.69,back,front,'#c0bbb3',21,true)
  picnic.box(left-.04,right+.04,level+.67,level+.76,back-.04,front+.04,'#bbb8af',20,true)
  for(let j=0;j<5;j++){
    const v=back+.56+j*.84
    cluster(picnic.batch,picnic.p(mid,level+1.29,v),1.07,.85,1.01,tint(j%2?'#345133':'#415c36'),48+j,81,1.23)
    cluster(picnic.batch,picnic.p(mid+.12,level+1.95,v),.75,.53,.72,tint('#466438'),78+j,81,1.23)
  }
  // September B09. The notices are visible only as sheets behind glass.
  for(const u of entrancePots){
    const at=(h:number)=>picnic.p(u,36.29+h,1.01)
    tube(picnic.batch,at(0),at(.39),.164,tint('#dad7cc'),.235,9)
    cluster(picnic.batch,at(.58),.35,.34,.34,tint('#53672d'),Math.round(u*100))
  }
  picnic.box(33.25,33.92,36.29,37.68,.54,1,'#293536',20,true)
  picnic.face(33.32,33.85,36.93,37.6,1.014,'#687571')
  for(let j=0;j<3;j++){
    const u=31.8+j*.48
    picnic.face(u,u+.44,36.96,38.65,.47,j===1?'#b8b8aa':'#a3aeb1')
    picnic.face(u+.05,u+.39,38.34,38.54,.482,j===1?'#a29259':'#617c80')
  }
  industryFrontage(c,picnic)
  drawPicnicTerrace(c,picnic)
  const wall=west,k=kit(c,wall)
  k.box(0,wall.length,36,46.8,-.6,0,'#998f80',21,true)
  for(let u=0;u<wall.length;u+=2.5)pave(wall,u,u+.08,.35,5,white,5,.22)
}

// Along the Industry Hall frontage the timber surface follows the grade
// of the planting beds. The seats and tops stay level across each table.
function drawPicnicTerrace(c:ScienceContext,k:Kit){
  const {front,back,mid,lift}=terrace
  const ground=(u:number,v:number)=>c.geo.meshHeight(...tech.at(u,v))
  const point=(u:number,v:number,h=lift)=>k.p(u,ground(u,v)+h,v)
  // The round cast-iron cover in T4 sits just inside the white edge line.
  const lid=(r:number,j:number,h:number)=>point(37.7+r*Math.cos(j*Math.PI/10),13.1+r*Math.sin(j*Math.PI/10),h)
  for(let j=0;j<20;j++){
    k.batch.quad(lid(.35,j,.246),lid(.31,j,.246),lid(.31,j+1,.246),lid(.35,j+1,.246),
      tint('#50413e'),[0,1,0],20)
    k.batch.tri(lid(0,0,.246),lid(.31,j+1,.246),lid(.31,j,.246),tint('#786057'),[0,1,0],20)
    for(const r of [.17,.26]){
      const [x,y,z]=lid(r,j,.252)
      k.batch.quad([x-.013,y,z+.013],[x+.013,y,z+.013],[x+.013,y,z-.013],[x-.013,y,z-.013],
        tint('#473e39'),[0,1,0],20)
    }
  }
  const fascia=tint('#62493f')
  for(const [l,r] of [[16,18],[27,29],[43,45],[52,54]]){
    for(let u=l;u<r;u++){
      const ramp=(x:number,d:number)=>point(x,d,.23*Math.min(1,x-16,54-x,17.6-d))
      for(const [a,b] of [[14.12,16.6],[16.6,17.6]])
        k.batch.quad(ramp(u,b),ramp(u+1,b),ramp(u+1,a),ramp(u,a),tint('#917264'),[0,1,0],20)
    }
  }
  for(const [l,r] of terraces){
    for(let u=l;u<r;u++){
      k.batch.quad(point(u+1,front,0),point(u,front,0),point(u,front),point(u+1,front),
        fascia,[tech.dz,0,-tech.dx],20)
      for(let j=0;j<12;j++){
        const a=front+j*.2,b=a+.2
        k.batch.quad(point(u,b),point(u+1,b),point(u+1,a),point(u,a),
          tint(j%3?'#936f62':'#89685b'),[0,1,0],20)
      }
    }
    for(const u of [l,r]){
      const side=u===l?-1:1
      const a=u===l?front:back,b=u===l?back:front
      k.batch.quad(point(u,a,0),point(u,b,0),point(u,b),point(u,a),fascia,[tech.dx*side,0,tech.dz*side],20)
    }
  }
  for(const [u,covered] of picnicTables){
    const base=ground(u,mid)+lift
    for(const side of [-1,1]){
      const x=u+side*.68
      for(const d of [-.73,.73]){
        const foot=mid+d
        tube(k.batch,point(x,foot,lift-.035),k.p(x,base+.713,mid+d*.31),.058,tint('#62432d'),.054,4)
      }
      k.box(x-.056,x+.056,base+.302,base+.39,mid-.91,mid+.91,'#5f4530',20,true)
      k.box(x-.06,x+.06,base+.644,base+.717,mid-.41,mid+.41,'#654330',20,true)
    }
    for(const [d,n] of [[-.74,2],[0,5],[.74,2]]){
      const y=base+(d===0?.78:.45)
      for(let i=0;i<n;i++){
        const a=mid+d+(i-n/2)*.165
        k.box(u-.995,u+.995,y-.065,y,a,a+.156,i%2?'#836048':'#76523b',20,true)
      }
    }
    if(covered)parasol(k,u,mid,base)
  }
}

function parasol(k:Kit,u:number,mid:number,base:number){
  const center=(h:number)=>k.p(u,base+h,mid)
  tube(k.batch,center(-.015),center(2.55),.037,tint(frame),.032,7)
  const rim=(i:number,r:number,h:number)=>k.p(u+r*Math.cos(i*Math.PI/4),base+h,mid+r*Math.sin(i*Math.PI/4))
  for(let j=0;j<8;j++){
    const a=rim(j,1.79,2.1),b=rim(j+1,1.79,2.1)
    k.batch.tri(center(2.56),b,a,tint(j%2?'#ab4635':'#c55946'),[0,1,0],20)
    k.batch.tri(center(2.54),a,b,tint('#853931'),[0,-1,0],20)
    tube(k.batch,center(2.53),a,.014,tint('#553c34'),.011,4)
    tube(k.batch,center(2.04),rim(j,.78,2.33),.013,tint('#553c34'),.013,4)
  }
  tube(k.batch,center(2.55),center(2.62),.065,tint('#814c38'),.047,7)
}

// May B08. Retaining stone, planting and the service yard direction board.
function labGarden(c:ScienceContext){
  const k=kit(c,lab)
  const {left,right,mouth,width,front,run,rise}=labBank
  const ground=(u:number,v:number)=>c.geo.meshHeight(...lab.at(u,v))
  const y=ground(mouth+width/2,front)
  for(const [l,r] of [[left,mouth],[mouth+width,right]]){
    k.box(l,r,y-.62,y+.78,.14,front,'#c6c1b8',21,true)
    k.box(l-.025,r+.025,y+.78,y+.87,.12,front+.04,'#a79e90',20,true)
    k.flat(l+.12,r-.12,.33,front-.13,y+.878,'#645d47')
    for(let i=0;i<Math.floor((r-l)/.72);i++){
      const u=l+.46+i*.73
      for(const d of [1.29,2.51,3.98])
        cluster(k.batch,k.p(u,y+1.29,d),.79,.68+.16*Math.sin(i+d),.78,
          tint(i%3?'#566b36':'#617440'),Math.round(10*u+d))
    }
  }
  drawSpreadingPine(k.batch,k.p(49.51,y+.85,2.33),4.51,1)
  k.box(mouth,mouth+width,y-.27,y+.72,.14,front-1.49,'#afaaa1',21,true)
  for(let j=0;j<4;j++){
    const d=front-run*j,top=y+rise*(j+1)
    k.box(mouth,mouth+width,y-.27,top,j===3?front-1.49:d-run,d,'#a8a18f',20,true)
    k.face(mouth,mouth+width,top-rise,top,d+.003,'#796e62')
    k.flat(mouth,mouth+width,d-.038,d,top+.005,'#c4bfad')
  }
  for(const u of [52.64,54.18]){
    k.box(u-.066,u+.066,y+.86,y+4.34,4.16,4.29,'#42545a',20,true)
    k.box(u-.08,u+.08,y+4.19,y+4.35,4.13,5.27,'#42545a',20,true)
    k.flat(u-.061,u+.061,4.56,5.21,y+4.18,white,14,true)
  }
  for(const u of labStands){
    const base=ground(u,6.22)+.17
    const tip=(h:number)=>k.p(u,base+h,6.22)
    tube(k.batch,tip(-.02),tip(.1),.19,tint('#a23c37'),.146,8)
    tube(k.batch,tip(.1),tip(.74),.127,tint('#c7473d'),.06,8)
    k.box(u-.145,u+.145,base+.65,base+.92,6.17,6.27,'#b53931',20,true)
  }
  const {u,v}=labGuide,base=ground(u,v)+.17
  for(const d of [-.32,.32])for(const offset of [-.29,.29]){
    tube(k.batch,k.p(u+offset,base-.03,v+d),k.p(u+offset,base+1.04,v+.1),.026,tint(frame),.026,5)
  }
  k.box(u-.34,u+.34,base+.13,base+1.04,v+.16,v+.21,'#e8e5d6',20,true)
  for(const side of [-1,1])for(let j=0;j<10;j++){
    const x=u+side*.31
    k.face(x-.03,x+.03,base+.13+j*.091,base+.22+j*.091,v+.216,j%2?'#27292b':'#d6b331')
  }
  k.face(u-.28,u+.28,base+.88,base+1.04,v+.217,'#d8ba42')
  const blue=tint('#29578c')
  const icon=(a:number,h:number)=>k.p(u+a,base+h,v+.228)
  const ring=(j:number)=>icon(.168*Math.cos(j*Math.PI/9),.66+.168*Math.sin(j*Math.PI/9))
  for(let j=0;j<18;j++)tube(k.batch,ring(j),ring(j+1),.013,blue,.013,4)
  for(const [a,b,x,z] of [[.063,.56,.063,.7],[.063,.7,-.093,.7],[-.093,.7,-.032,.75],[-.093,.7,-.032,.65]])
    tube(k.batch,icon(a,b),icon(x,z),.017,blue,.017,5)
}

// A09, May. The three visible risers terminate at a short landing. Its
// hidden return is fenced off, without opening a route into the car park.
function upperJunction(k:Kit,turf:(u:number,v:number)=>number){
  const {left,right,start,end,toe,run,rise,base}=junction
  const high=base+3*rise
  const low=(u:number)=>turf(u,toe)-.032
  const height=(u:number,v:number)=>low(u)+(base-low(u))*(v-toe)/(start-toe)
  for(let i=0;i<5;i++){
    const a=left+(right-left)*i/5,b=left+(right-left)*(i+1)/5
    for(let j=0;j<5;j++){
      const v=toe+j*.4,w=v+.4
      const pt=(u:number,d:number)=>k.p(u,height(u,d),d)
      k.batch.quad(pt(a,w),pt(b,w),pt(b,v),pt(a,v),
        tint((i+2*j)%3===0?'#b7b0a6':'#c2bcb2'),[0,1,0],20)
    }
  }
  for(const u of [left,right]){
    const sign=u===left?-1:1
    for(let i=0;i<8;i++){
      const a=toe+i*.25
      k.box(u-.04+sign*.04,u+.04+sign*.04,35.3,height(u,a+.25)+.05,a,a+.25,'#a8a399',20,true)
    }
  }
  for(let i=0;i<3;i++){
    const v=start+i*run,y=base+(i+1)*rise
    k.box(left,right,34.8,y,v,i===2?end:v+run,'#c8c4bb',20,true)
    k.box(left,right,y-.046,y+.005,v-.02,v+.052,'#999790',20,true)
  }
  for(const [a,b,h,v] of [[left-.35,left,38.12,start],[right,right+.22,high+.85,start+run*3]]){
    k.box(a,b,34.64,h,v,end,limestone,21,true)
    k.box(a-.03,b+.03,h,h+.07,v-.03,end+.03,'#cbc7c0',20,true)
  }
  const metal=tint('#a5a59d')
  const rail=(a:Vertex,b:Vertex,r=.025)=>tube(k.batch,a,b,r,metal,r,7)
  for(const h of [.46,.91]){
    rail(k.p(left,high+h,end-.06),k.p(right,high+h,end-.06))
    rail(k.p(right,base+h,start-.36),k.p(right,high+h,start+3*run))
  }
  for(const u of [left+.04,3.31,right-.04])rail(k.p(u,high,end-.06),k.p(u,high+.91,end-.06))
  for(const v of [start-.36,start+3*run])rail(k.p(right,base-.18,v),k.p(right,(v<start?base:high)+.91,v))
  const {front,back,outer,lampU,lampV}=stairGarden
  // The low brick edging and soil follow the drop beside the flight.
  for(let j=0;j<12;j++){
    const a=front+(back-front)*j/12,b=front+(back-front)*(j+1)/12
    const h=turf(outer,a)+.11
    k.box(right,outer,h-.44,h,a,b,'#8b6b54',20,true)
    k.flat(right+.095,outer-.095,a+(j===0?.09:0),b-(j===11?.09:0),h+.004,'#726745')
    for(const side of [-1,1]){
      const x=5.08+.29*side+.06*Math.cos(j)
      if(Math.hypot(x-lampU,a+.19-lampV)<.28)continue
      cluster(k.batch,k.p(x,h+.07,a+.19),.28,.14+.085*Math.sin(3*j+side),.3,
        tint((side+j)%3?'#92974b':'#7a8236'),56+2*j+side,81,1.15)
    }
  }
  const lamp=(h:number)=>k.p(lampU,turf(outer,front)+.11+h,lampV)
  tube(k.batch,lamp(0),lamp(.37),.14,tint(frame),.096,9)
  tube(k.batch,lamp(.37),lamp(3.47),.083,metal,.057,9)
  tube(k.batch,lamp(3.47),lamp(3.96),.11,tint('#e8e2cb'),.24,10)
  for(let j=0;j<5;j++){
    const r=.13+j*.029,h=3.48+j*.11
    tube(k.batch,lamp(h),lamp(h+.034),r,metal,r,10)
  }
  tube(k.batch,lamp(3.96),lamp(4.09),.32,metal,.056,10)
  const y=height(left,6.42)+.42
  k.box(left,left+.79,y-.54,y,6,6.42,'#553f2e',20,true)
  for(let j=0;j<8;j++)k.box(left+.1*j,left+.1*j+.09,y-.48,y-.03,5.98,6.43,j%2?'#906447':'#825636',20,true)
  cluster(k.batch,k.p(left+.4,y+.19,6.2),.36,.39,.31,tint('#67762c'),17,81,1.22)
  for(const [u,v] of upperPosts){
    const x=u-.37,y=turf(x,v)-.036
    k.box(x-.23,x+.23,y,y+.094,v-.17,v+.17,'#383735',20,true)
    for(const d of [-.17,.17])tube(k.batch,k.p(x-.18,y+.077,v+d-.04),k.p(x-.18,y+.077,v+d+.04),.081,tint('#282827'),.081,9)
    const tip=(j:number)=>k.p(x+.06,y+.094+.08*j,v)
    for(let i=0;i<6;i++)tube(k.batch,tip(i),tip(i+1),.109-i*.014,tint(i%2?'#e1c34a':'#302c29'),.095-i*.014,8)
  }
  const hedge=mediHedge
  for(let i=0;i<8;i++){
    const u=hedge.start+i*(hedge.end-hedge.start)/8,d=(hedge.end-hedge.start)/8
    const h=turf(u,hedge.front)
    k.box(u,u+d,h-.16,h+.13,hedge.front,hedge.back,'#83796c',20,true)
    const crown=i<4?1.02:.68
    cluster(k.batch,k.p(u+d/2,h+.37,5.15),.52,.43,.37,tint('#354727'),143+i,81,1.16)
    cluster(k.batch,k.p(u+d/2,h+crown-.09,5.16),.58,.49+.09*Math.sin(2*i),.41,
      tint(i%2?'#40521f':'#50612b'),94+i,81,1.16)
  }
  parasol(k,17.8,-10.25,turf(17.8,-10.25)-.22)
}

// HanaSouth0, HanaCol0. The inside of the porch is level. The side path
// climbs to meet the existing upper guardrail along the campus approach.
function hanaLanding(c:ScienceContext){
  const k=kit(c,east)
  const {level,wall,back,edge,toe,first,rise,count,top}=hanaEntry
  const terrain=(x:number,z:number)=>c.geo.meshHeight(x,z)
  const ground=(u:number,v:number)=>terrain(...east.at(u,v))
  const metal=tint('#a5a6a0')
  const rail=(a:Vertex,b:Vertex,r=.026)=>tube(k.batch,a,b,r,metal,r,7)
  // Fill the full terrain cut, including the underside of the outer pier.
  k.box(0,first,level-.47,level,back,edge,'#b7b6b2',21,true)
  for(let j=0;j<12;j++){
    const a=back+(edge-back)*j/12,b=back+(edge-back)*(j+1)/12
    const low=(v:number)=>k.p(toe,ground(toe,v)+.115,v)
    k.batch.quad(low(b),k.p(0,level,b),k.p(0,level,a),low(a),tint('#b5b4b0'),[0,1,0],20)
  }
  for(let i=0;i<count;i++){
    const a=hanaTread(i),b=i===count-1?top:hanaTread(i+1)
    const h=level+(i+1)*rise
    k.box(a,b,level-.16,h,back,edge,'#bab9b4',21,true)
    k.box(a-.016,a+.046,h-.038,h+.003,i<2?back:0,edge,'#898c8b',20,true)
  }
  // Close the side of the cut against the rising street. The outside
  // handrail follows the ramp, the inside rail follows the flights.
  const rim=(u:number)=>Math.max(ground(u,edge)+.2,level+.07)
  for(let j=0;j<14;j++){
    const a=rim(j),b=rim(j+1)
    const low=level-.24,v=edge-.125
    k.batch.quad(k.p(j+1,low,v),k.p(j,low,v),k.p(j,a,v),k.p(j+1,b,v),
      tint('#9e9b93'),[east.dz,0,-east.dx],21)
    k.batch.quad(k.p(j,a,edge),k.p(j+1,b,edge),k.p(j+1,b,v),k.p(j,a,v),tint('#cbc8bd'),[0,1,0],20)
    if(j>0){
      rail(k.p(j,a,v+.06),k.p(j,a+.88,v+.06))
      for(const h of [.47,.88])rail(k.p(j,a+h,v+.06),k.p(j+1,b+h,v+.06))
    }
  }
  rail(k.p(14,rim(14),2.415),k.p(14,rim(14)+.88,2.415))
  for(const i of [0,6,12]){
    const u=i===12?top:hanaTread(i),y=level+i*rise
    rail(k.p(u,y,2.31),k.p(u,y+.9,2.31))
    if(i<12)rail(k.p(u,y+.9,2.31),k.p(i===6?top:hanaTread(6),y+.9+6*rise,2.31))
  }
  for(const v of [-3.45,-1.81,-.17]){
    const bottom=hanaLevel(-.34,v,(x,z)=>c.geo.meshHeight(x,z))
    rail(k.p(-.34,bottom,v),k.p(-.34,level+.88,v),.032)
  }
  rail(k.p(-.34,level+.88,-3.45),k.p(-.34,level+.88,-.17),.034)
  for(const [i,bike] of hanaCycles.entries()){
    const frame=kit(c,axis(...bike.at(-4.98),...bike.at(-4.98,-1)))
    const height=(t:number)=>{
      const [x,z]=bike.at(t-4.98),[a,b]=lane.local(x,z)
      return apronLevel(a,b,terrain)
    }
    parkedBike(frame,0,height,['#363e41','#30475e','#436447'][i])
  }
  k.flat(3.2,8.54,back+.45,back+1.17,level+.013,'#565956')
  for(let u=1.2;u<wall;u+=.92)k.flat(u,u+.018,back+.09,edge-.13,level+.006,'#97968e')
  for(let j=0;j<6;j++)k.flat(1,first,back+j*.95,back+j*.95+.016,level+.007,'#a3a098')
}

// The turn beside the B08 ramp is screened by dark, upright evergreens.
// Maintain the existing restricted footprint and the aisle on either side.
function garageIsland(k:Kit,h:number,left:number,back:number){
  const corner=.86
  const outline=[[left,back],[left,0]]
  for(let i=0;i<=6;i++){
    const angle=i*Math.PI/12
    outline.push([-corner+corner*Math.sin(angle),-corner+corner*Math.cos(angle)])
  }
  outline.push([0,back],[left,back])
  const centre=k.p(left/2,h+.41,back/2)
  for(let i=1;i<outline.length;i++){
    const [x,v]=outline[i-1],[a,b]=outline[i]
    const length=Math.hypot(a-x,b-v),count=Math.ceil(length/.7)
    const dx=(a-x)/length,dv=(b-v)/length
    const pt=(t:number,y:number,d=0)=>k.p(x+t*dx-d*dv,h+y,v+t*dv+d*dx)
    const normal:Vertex=[-lab.dz*dv+lab.dx*dx,0,lab.dx*dv+lab.dz*dx]
    k.batch.tri(centre,pt(0,.41),pt(length,.41),tint('#645640'),[0,1,0],20)
    for(let j=0;j<count;j++){
      const l=length*j/count,r=length*(j+1)/count
      k.batch.quad(pt(l,-.48),pt(r,-.48),pt(r,.46),pt(l,.46),tint(j%2?'#aaa49d':'#afa8a1'),normal,21)
      k.batch.quad(pt(l,.46),pt(r,.46),pt(r,.46,-.111),pt(l,.46,-.111),tint('#cbc6ba'),[0,1,0],20)
      if(j)k.batch.quad(pt(l,0,.004),pt(l+.014,0,.004),pt(l+.014,.46,.004),pt(l,.46,.004),tint('#81796c'),normal,20)
    }
  }
  for(const [x,v,height] of [[-.94,-1.1,7.6],[-1.88,-2.75,8.6],[-1.31,-4.41,6.9]]){
    const stem=(f:number)=>k.p(x+.16*f,h+.39+f*height,v-.11*f)
    tube(k.batch,stem(0),stem(.96),.133,tint('#534434'),.036,7)
    for(let j=0;j<10;j++){
      const f=.22+j*.076,angle=j*2.4+x
      const spread=1.07-.55*f
      const tip=k.p(x+.13+spread*Math.cos(angle),h+.44+f*height,v+spread*Math.sin(angle))
      tube(k.batch,stem(f-.07),tip,.042,tint('#594332'),.019,5)
      cluster(k.batch,tip,1.32-.48*f,1.54-.37*f,1.17-.33*f,
        tint(['#304634','#425632','#354829'][j%3]),Math.floor(height*87)+j,81,1.22)
    }
    cluster(k.batch,stem(.93),.69,1.28,.76,tint('#425734'),Math.round(height*75))
  }
  for(let i=0;i<8;i++){
    const x=left+.47+.45*Math.sin(i*2),v=-.48-i*.61
    cluster(k.batch,k.p(x,h+.87,v),.72,.46+.27*Math.cos(i),.7,tint(i%2?'#566a32':'#425a2f'),87+i)
  }
  for(const x of [-2.45,-1.34]){
    k.box(x-.021,x+.021,h+.38,h+.75,-.29,-.25,'#53544e',20,true)
    k.box(x-.081,x+.081,h+.75,h+.81,-.33,-.21,'#a8a18e',20,true)
  }
}

// Two long stone beds, distinct from the picnic terrace across the lane.
function industryFrontage(c:ScienceContext,k:Kit){
  const ground=(u:number,v:number)=>c.geo.meshHeight(...tech.at(u,v))
  for(const [start,end] of industryPlanters){
    for(let x=start;x<end;x+=1.06){
      const r=Math.min(end,x+1.05),u=(x+r)/2,y=ground(u,1.91)
      k.box(x,r,y-.12,y+.64,.41,1.91,'#b3ada4',21,true)
      k.box(x-.003,r+.003,y+.64,y+.695,1.76,1.94,'#cbc6b9',20,true)
      k.flat(x,r,.46,1.76,y+.645,'#615748')
      if(industryFrames.some(a=>Math.abs(a-u)<.57))continue
      for(let j=0;j<2;j++){
        const a=u+.43*(j-.5)
        cluster(k.batch,k.p(a,y+.89,1.24+.065*Math.sin(x)),.57,.39+.13*Math.cos(a*4),.58,
          tint(j?'#586637':'#384b2c'),Math.floor(100*a),81,1.19)
      }
      if(u>50&&u<54||Math.cos(u*2.32)<.3)continue
      const tip=k.p(u+.12,y+2.2,.93)
      tube(k.batch,k.p(u,y+.59,.96),tip,.044,tint('#5c5039'),.023,5)
      for(let j=0;j<3;j++)cluster(k.batch,k.p(u+.34*Math.cos(j*2),y+1.96+j*.28,1.04+.26*Math.sin(j*2)),
        .69,.54,.49,tint(j===1?'#425828':'#566a31'),Math.floor(u*6)+j,81,1.21)
    }
  }
  for(const x of industryFrames){
    const y=ground(x,1.91)
    k.box(x-.19,x+.19,y+.1,39.94,1.62,2.11,'#a8a49f',21,true)
    k.box(x-.19,x+.19,39.52,39.94,.13,1.62,'#a8a49f',21,true)
    if(x===49.04||x===56.58||x===26.95){
      k.box(x-.28,x+.28,y+1.31,y+1.7,2.11,2.16,'#527eaa',20,true)
      sign(k,'P',x-.076,y+1.51,2.17,.22,.22,white)
      k.face(x+.05,x+.21,y+1.38,y+1.4,2.17,white)
    }
  }
  // The small English line under the Hangul cannot be read reliably.
  const name=52.63,base=ground(name,1.92)
  for(const x of [name-.7,name+.7])k.box(x-.023,x+.023,base+.68,base+1.31,1.84,1.9,frame,20,true)
  k.box(name-1.08,name+1.08,base+1.05,base+1.62,1.81,1.96,'#d7d2c1',20,true)
  sign(k,'산학관',name,base+1.38,1.97,.227,.56,'#6b3830')
  for(const x of industryBikes){
    const local=kit(c,axis(...tech.at(x,.92),...tech.at(x+1,.92)))
    parkedBike(local,0,t=>ground(x,t+.92)+.17,'#779237')
  }
  // Low flowering return below the pines, seen from the lab in May.
  for(let j=0;j<6;j++){
    const x=55+j,y=ground(x+.5,15.72)
    k.box(x,x+.998,y-.15,y+.42,15.65,16.57,'#a79b87',21,true)
    k.flat(x,x+.998,15.77,16.56,y+.423,'#695839')
    for(let n=0;n<2;n++){
      const u=x+.29+.42*(n%2),v=16.11
      cluster(k.batch,k.p(u,y+.73,v),.61,.42+.16*Math.sin(j+n),.72,
        tint(n%2?'#626b31':'#4b5f2d'),188+4*j+n,81,1.17)
      if((j+n)%3)cluster(k.batch,k.p(u,y+1.056+.12*Math.sin(j+n),v-.09),.28,.16,.32,
        tint(n%2?'#994954':'#b05c69'),191+4*j+n,81,1.17)
    }
  }
  const lamp=(h:number)=>k.p(55.36,ground(55.36,16.16)+h,16.16)
  tube(k.batch,lamp(.32),lamp(.93),.12,tint('#5e605e'),.091,8)
  tube(k.batch,lamp(.93),lamp(3.61),.078,tint('#8f9088'),.057,8)
  tube(k.batch,lamp(3.61),lamp(4.08),.119,tint('#dad8c7'),.246,9)
  for(const h of [3.64,3.74,3.84,3.94]){
    const r=.14+.26*(h-3.64)
    tube(k.batch,lamp(h),lamp(h+.029),r,tint('#777972'),r,9)
  }
  tube(k.batch,lamp(4.08),lamp(4.17),.48,tint('#95958c'),.09,10)
  // Rounded end of the planting strip at the bend towards Basic Science.
  const y=ground(61,17.05),radius=bankEdge(18.5)-61
  k.box(61,61+radius,y-.32,y+.42,17.05,18.5,'#a79b87',21,true)
  k.flat(61,61+radius,17.05,18.5,y+.424,'#695839')
  for(let i=0;i<8;i++){
    const a=i*Math.PI/16,b=(i+1)*Math.PI/16
    const edge=(t:number,h:number)=>k.p(61+radius*Math.sin(t),y+h,17.05-1.4*Math.cos(t))
    const normal:Vertex=[tech.dx*Math.sin(a)+tech.dz*Math.cos(a),0,tech.dz*Math.sin(a)-tech.dx*Math.cos(a)]
    k.batch.quad(edge(a,-.32),edge(b,-.32),edge(b,.42),edge(a,.42),tint(i%2?'#a79b87':'#aea28e'),normal,21)
    k.batch.tri(k.p(61,y+.42,17.05),edge(b,.42),edge(a,.42),tint('#695839'),[0,1,0],20)
    const v=16.43+i*.265,u=61.44+.32*Math.sin(i)
    cluster(k.batch,k.p(u,y+.76,v),.72,.51,.65,tint(i%2?'#526631':'#455329'),229+i,81,1.15)
    if(i<5)cluster(k.batch,k.p(u+.29,y+1.11,v),.32,.21,.31,tint('#b05c69'),243+i,81,1.14)
  }
  const signKit=kit(c,axis(...tech.at(60.55,16.08),...tech.at(60.55,15.08)))
  const disc=(d:number)=>signKit.p(0,y+1.69,d)
  tube(k.batch,signKit.p(0,y+.31,0),disc(0),.036,tint('#898a85'),.036,8)
  tube(k.batch,disc(.034),disc(.076),.317,tint('#b63029'),.317,28)
  const cap=(d:number,r:number,color:string,side:number)=>{
    const rim=(i:number)=>signKit.p(r*Math.cos(i*Math.PI/14),y+1.69+r*Math.sin(i*Math.PI/14),d)
    for(let i=0;i<28;i++)k.batch.tri(disc(d),rim(i),rim(i+side),tint(color),[side*tech.dx,0,side*tech.dz],20)
  }
  cap(.034,.317,'#858780',-1)
  cap(.076,.317,'#b63029',1)
  cap(.081,.262,white,1)
  signKit.face(.046,.1,y+1.52,y+1.77,.086,'#282927')
  signKit.face(-.069,.1,y+1.715,y+1.77,.086,'#282927')
  k.batch.tri(signKit.p(-.17,y+1.74,.086),signKit.p(-.055,y+1.65,.086),signKit.p(-.055,y+1.83,.086),
    tint('#282927'),[tech.dx,0,tech.dz],20)
  tube(k.batch,signKit.p(-.202,y+1.892,.113),signKit.p(.202,y+1.488,.113),.031,tint('#be3128'),.031,8)
}

// May B08 and September from road 90. The upper side has clipped pines,
// the lower walk passes under a row of much taller deciduous crowns.
function labFork(c:ScienceContext,k:Kit){
  const ground=(u:number,v:number)=>c.geo.meshHeight(...lab.at(u,v))
  const pt=(u:number,v:number,h:number)=>k.p(u,ground(u,v)+h,v)
  const top:Vertex=[0,1,0]
  const strip=(u:number,x:number,b:number,f:number,l:number,r:number,h:number,color:string,kind=20)=>{
    k.batch.quad(pt(u,f,h),pt(x,r,h),pt(x,l,h),pt(u,b,h),tint(color),top,kind)
  }
  // The footway narrows to a curved brick bulb next to the iron cover.
  for(let i=1;i<forkBed.length;i++){
    const [a,b,f]=forkBed[i-1],[x,l,r]=forkBed[i]
    const count=Math.ceil((x-a)/.8)
    for(let j=0;j<count;j++){
      const u=a+(x-a)*j/count,w=a+(x-a)*(j+1)/count
      const left=b+(l-b)*j/count,right=b+(l-b)*(j+1)/count
      const near=f+(r-f)*j/count,far=f+(r-f)*(j+1)/count
      strip(u,w,left,near,right,far,.285,'#75694a')
      for(const [v,d,side] of [[left,right,-1],[near,far,1]]){
        const du=w-u,dv=d-v,len=Math.hypot(du,dv)
        const nx=-side*dv/len,nz=side*du/len
        const normal:Vertex=[lab.dx*nx-lab.dz*nz,0,lab.dz*nx+lab.dx*nz]
        const at=(s:number,height:number)=>pt(u+du*s,v+dv*s,height)
        const p=side>0?0:1,q=1-p
        k.batch.quad(at(p,.09),at(q,.09),at(q,.34),at(p,.34),tint((i+j)%2?'#b0aba1':'#b8b5aa'),normal,21)
        strip(u,w,v-.09,v+.09,d-.09,d+.09,.344,'#c4c1b6')
        const offset=side<0?-.42:3.96
        strip(u,w,v+offset-.052,v+offset+.052,d+offset-.052,d+offset+.052,.236,white,5)
        if(side>0)strip(u,w,v,v+3.58,d,d+3.58,.222,'#aa8771',60)
      }
      if(u<35.4||u>56.6)continue
      const seed=i*17+j,m=(u+w)/2
      const y=(left+right)/2+.68
      cluster(k.batch,pt(m,y,.68),.74,.46+.1*Math.cos(i+j),.64,tint(j%2?'#556633':'#496033'),seed,81,1.19)
      if(u<42)for(let n=0;n<3;n++){
        cluster(k.batch,pt(m+.21*(n-1),y-.34,.95+.09*Math.sin(seed+n)),.2,.116,.24,
          tint(n%2?'#bb7885':'#935669'),seed+n,81,1.18)
      }
      if(u>37&&u<55){
        const v=(near+far)/2-.87
        cluster(k.batch,pt(m,v,.62),.95,.53,.77,tint(j%2?'#47592c':'#586732'),seed+9,81,1.16)
        cluster(k.batch,pt(m,(y+v)/2,.89),1.25,.92,1.25,tint(i%2?'#395427':'#506231'),seed+11,81,1.14)
      }
    }
  }
  // Continue the paving downhill. Short sections follow the two crossfalls.
  for(let u=27;u<62;u++){
    for(let v=18;v<31;v+=2){
      if(u>=57&&v<24)continue
      strip(u,u+1,v,Math.min(v+2,31),v,Math.min(v+2,31),.192,u<35?'#999490':'#89837e',47)
    }
  }
  for(let u=46;u<57;u++)strip(u,u+1,12.3,18,12.3,18,.191,'#999490',47)
  // Fill the rounded end with low groundcover below the sign.
  for(let j=0;j<16;j++){
    const u=35.62+.39*(j%4),v=18.97+.32*Math.floor(j/4)
    cluster(k.batch,pt(u,v,.393),.43,.18+.1*Math.cos(j),.45,tint(j%2?'#667339':'#586332'),270+j,81,1.16)
  }
  for(let u=36;u<56;u++)strip(u,u+1,29.72,29.83,29.72,29.83,.244,'#e5dfcd',5)
  const cover=(i:number,r:number,h:number)=>pt(35.86+r*Math.cos(i*Math.PI/12),22.87+r*Math.sin(i*Math.PI/12),h)
  for(let i=0;i<24;i++){
    k.batch.tri(cover(0,0,.242),cover(i+1,.34,.242),cover(i,.34,.242),tint('#655a4b'),top,20)
    k.batch.quad(cover(i,.34,.244),cover(i+1,.34,.244),cover(i+1,.39,.244),cover(i,.39,.244),tint('#8a7867'),top,20)
  }
  for(let i=0;i<8;i++){
    const tile=(j:number,r:number,h:number)=>pt(36.1-r*Math.cos(j*.203),22.25+r*Math.sin(j*.203),h)
    const arc=(l:number,r:number,h:number,color:string)=>k.batch.quad(tile(l,1.16,h),tile(r,1.16,h),
      tile(r,.875,h),tile(l,.875,h),tint(color),top,20)
    arc(i,i+.97,.255,'#dca830')
    for(let n=0;n<3;n++)arc(i+.13+n*.29,i+.23+n*.29,.264,'#eebe4d')
  }
  // Unreadable sign, viewed from its galvanized back, and a box lantern.
  const pole=(y:number)=>pt(35.85,20.08,y)
  tube(k.batch,pole(.22),pole(2.71),.042,tint('#8e908c'),.035,8)
  const h=ground(35.85,20.08)
  k.box(35.81,35.84,h+2.11,h+2.73,19.83,20.33,'#b3b4ac',20,true)
  const base=ground(41.3,16.55)
  k.box(41.23,41.37,base+.23,base+3.64,16.48,16.62,'#45484a',20,true)
  k.box(41.21,41.39,base+3.54,base+3.67,15.74,16.64,'#414345',20,true)
  k.box(41.13,41.47,base+3.42,base+3.58,15.63,16.09,'#353a3b',20,true)
  k.box(41.16,41.44,base+3.39,base+3.43,15.67,16.05,'#ded9c8',20,true)
}
