// Offline cast builder. Run with tsx after preparing the pinned Ara 3D Gen checkout.
import { registerCampusBag } from './ku-student-bags.mts'
import { bakeStudentOcclusion } from './ku-student-occlusion.mts'
import { relaxBrows, studentFace,portrait,groom,faceVariants } from './ku-student-faces.mts'
import { encodeHair } from './ku-student-hair.mts'
import { registerVarsity, varsityPrint, finishVarsity, separateSleeves } from './ku-varsity.mts'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join,resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const [sourceDirectory,outputDirectory,group='walkers']=process.argv.slice(2)
if (!sourceDirectory || !outputDirectory || !['walkers','display','students'].includes(group)) {
  throw new Error('Usage: tsx build_pedestrian_assets.mts <ara checkout> <output> [walkers|display|students]')
}
const upstream=resolve(sourceDirectory),output=resolve(outputDirectory)
const fromUpstream=createRequire(join(upstream,'package.json'))
const importUpstream=(path:string)=>import(pathToFileURL(join(upstream,path)).href)
const sharp=fromUpstream('sharp')
const {DataUtils,Matrix4,Quaternion,Vector3}=await import(pathToFileURL(fromUpstream.resolve('three')).href)
const {MeshoptSimplifier}=await import(pathToFileURL(fromUpstream.resolve('meshoptimizer')).href)
const {buildHuman}=await importUpstream('src/core/human.ts')
const {DEFAULT_PARAMS}=await importUpstream('src/core/params.ts')
const {Animator}=await importUpstream('src/core/anim/evaluate.ts')
const {clipById}=await importUpstream('src/core/anim/clips/index.ts')
const {localTransform,quatOf}=await importUpstream('src/core/rig/rig.ts')
const {nodeLibrary}=await importUpstream('scripts/node-assets.ts')

mkdirSync(output,{recursive:true})
const hands={faceShapes:false,speechShapes:false,faceBones:false,teeth:'none',tongue:false} as const
const base={...DEFAULT_PARAMS,...hands,detail:'low',rig:'lite',makeup:0,asian:.96,african:.02,caucasian:.02,
  weapon:'none',accessories:[],carry:'none',hairColor:'#241e1c',restPose:'A',eyelashes:'none'}
const walkers=[
  {...base,name:'commuter',age:.45,gender:.94,height:.57,weight:.54,hair:'short02',
    outfit:'none',top:'uniform_camp_shirt',jacket:'suit_jacket',bottom:'suit_trousers',shoes:'oxfords',
    garmentStyles:{uniform_camp_shirt:{pattern:'solid',color:'#d9e2eb'},suit_jacket:{pattern:'suiting',color:'#263348'},suit_trousers:{pattern:'suiting',color:'#263348'},oxfords:{pattern:'nappa',color:'#272525'}}},
  {...base,name:'visitor',age:.45,gender:.06,height:.56,weight:.43,hair:'bob01',
    outfit:'none',top:'silk_blouse',jacket:'overcoat',bottom:'suit_trousers',shoes:'sneakers',
    garmentStyles:{silk_blouse:{pattern:'solid',color:'#f0eadb'},overcoat:{pattern:'workwear',color:'#a49375'},suit_trousers:{pattern:'suiting',color:'#363d47'},sneakers:{pattern:'solid',color:'#ece8e1'}}},
  {...base,name:'walker',age:.39,gender:.87,height:.66,weight:.46,hair:'short04',
    outfit:'none',top:'fatigue_shirt',bottom:'cargo_pants',shoes:'sneakers',
    garmentStyles:{fatigue_shirt:{pattern:'workwear',color:'#5f6a47'},cargo_pants:{pattern:'workwear',color:'#2d3133'},sneakers:{pattern:'solid',color:'#d3cdbd'}}},
  {...base,name:'shopper',age:.62,gender:.08,height:.53,weight:.56,hair:'short02',
    outfit:'none',top:'tropical_short_shirt',jacket:'suit_jacket',bottom:'suit_trousers',shoes:'sneakers',
    garmentStyles:{tropical_short_shirt:{pattern:'solid',color:'#e0cec7'},suit_jacket:{pattern:'rib',color:'#795052'},suit_trousers:{pattern:'solid',color:'#333139'},sneakers:{pattern:'solid',color:'#756c67'}}},
]
const displayBase={...base,detail:'high',rig:'game',faceBones:true,teeth:'teeth_base',
  eyes:'darkbrown',eyelashes:'eyelashes02',expression:'neutral'}
const display=[
  {...displayBase,name:'display-navy',age:.55,gender:.94,height:.60,weight:.53,hair:'short01',eyelashes:'eyelashes01',
    outfit:'set_suit_tie',shoes:'oxfords',
    garmentStyles:{set_suit_tie:{pattern:'suiting',color:'#283346',color2:'#354156'},
      suit_shirt_tie:{pattern:'solid',color:'#edece5',color2:'#67414a'},oxfords:{pattern:'nappa',color:'#26252a'}}},
  {...displayBase,name:'display-gray',age:.52,gender:.05,height:.51,weight:.48,hair:'long01',hairTint:'#2b2320',eyebrows:'eyebrow010',
    outfit:'none',top:'silk_blouse',jacket:'suit_jacket',bottom:'suit_trousers',shoes:'loafers',
    garmentStyles:{silk_blouse:{pattern:'solid',color:'#f4eade'},suit_jacket:{pattern:'suiting',color:'#827d75'},
      suit_trousers:{pattern:'suiting',color:'#414147'},loafers:{pattern:'nappa',color:'#302827'}}},
]
const campus=group==='students'
if(campus){
  await registerVarsity(importUpstream)
  await registerCampusBag(importUpstream)
  // The relaxed tee collar exposes skin slightly beyond Ara's original cut.
  // Keep a narrow ring of the neck under the ribbing for every walk pose.
  const {garmentById}=await importUpstream('src/core/garments/index.ts')
  const tee=garmentById.get('oversized_tee')
  garmentById.set(tee.id,{...tee,build(g:any,style:any){
    const parts=tee.build(g,style)
    // Give the raised thigh clearance under the loose hem. Taper the change
    // into the original waist so the upper body's fitted weights stay intact.
    const {hipY,torsoZ}=g.body.L
    const {mesh,skinAt}=parts[0]
    for(let i=0;i<mesh.positions.length;i+=3){
      const p=mesh.positions,t=Math.min(1,Math.max(0,(hipY+1.8-p[i+1])/3.0))
      p[i+1]+=1.45*t
      p[i]*=1+.08*t
      p[i+2]+=(p[i+2]-torsoZ)*.28*t
      skinAt[i+1]+=1.45*t
    }
    for(const {hides} of parts)if(hides){
      for(let f=0;f<hides.length;f++){
        if(!hides[f])continue
        for(let j=0;j<4;j++){
          const v=g.body.info[g.faceVerts[4*f+j]]
          if(v.tt>.885 && v.ax<g.body.L.shoulderX*.59)hides[f]=0
        }
      }
    }
    return parts
  }})
}
// Leave the dyeable surfaces neutral so each instance can wear its own colours.
// Varsity artwork, collar trim and buttons are excluded from the palette.
const students=[
  ['tee','oversized_tee','baggy_jeans'],['blouse','silk_blouse','suit_trousers'],
  ['shirt','school_shirt','cargo_pants'],['denim','oversized_tee','baggy_jeans'],
  ['crimson-m','ku_varsity','suit_trousers'],['crimson-f','ku_varsity','baggy_jeans'],
  ['black-m','ku_varsity','baggy_jeans'],['black-f','ku_varsity','suit_trousers'],
].map(([name,top,bottom],i)=>({
  ...displayBase,name:'ku-'+name,age:.395+i*.009,gender:i%2?.05:.95,height:.51+i*.012,weight:.41+i%3*.048,
  ...studentFace(i),outfit:'none',top,bottom,shoes:'sneakers',carry:top==='ku_varsity'?'none':'backpack',
  garmentStyles:{[top]:{pattern:top==='oversized_tee'?'jersey':'solid',color:'#ffffff'},
    [bottom]:{pattern:bottom==='baggy_jeans'?'denim':'solid',color:'#ffffff'},
    backpack:{pattern:'workwear',color:'#ffffff',color2:'#aaaaaa'},
    sneakers:{pattern:'solid',color:'#ffffff'}},
}))

function apparelLayer(name:string) {
  if(/^(Oversized tee|Tee rib|Silk blouse|Fitted uniform (?!buttons)|Uniform (chest|pocket))/.test(name))return 1
  if(/^(Baggy jeans|Jeans legs|Cargo pants|Suit trousers)/.test(name))return 2
  if(name==='Sneaker leather')return 3
  if(name==='Backpack' || name==='Backpack straps' || name==='Backpack piping')return 4
  if(name.startsWith('Backpack'))return 5
  return 0
}
const frames=32
const standing=group==='display'
const detailedCast=standing||campus
const columns=8,rows=4,cell=detailedCast?256:128,pad=detailedCast?6:3
const library=await nodeLibrary()
await MeshoptSimplifier.ready
const idle=clipById.get('idle')!
const clip=standing ? {
  ...idle,id:'display_idle',name:'Stand with hands folded',duration:4.8,
  sample(t:number) {
    const phase=t/4.8*2*Math.PI
    const {bones,root}=idle.sample(t/4.8*idle.duration)
    bones.Head=[.75*Math.sin(phase),2*Math.sin(phase),.55*Math.cos(phase)]
    const fingerAngles=[8,18,12]
    for(const side of ['Left','Right']) {
      for(const finger of ['Index','Middle','Ring','Pinky']) {
        for(const [i,angle] of fingerAngles.entries()) {
          bones[`${side}Hand${finger}${i+1}`]=[angle,0,0]
        }
      }
    }
    // The nearer hand lies across the other, with the thumbs relaxed against the fingers.
    return {bones,root,gaze:[0,0],thumbs:{Left:.64,Right:.55},ik:{
      Left:{pos:[.107,-.429,.198],pole:[.8,-1,-.26],dir:[-.93,-.35,.04],palm:[0,.43,-1]},
      Right:{pos:[-.104,-.400,.235],pole:[-.8,-1,-.26],dir:[.93,-.36,-.14],palm:[0,-.24,-1]},
    }}
  },
} : clipById.get('walk')!
const scale=new Vector3(1,1,1)
const rgb=(hex:string)=>[Number.parseInt(hex.slice(1,3),16),Number.parseInt(hex.slice(3,5),16),Number.parseInt(hex.slice(5,7),16)]
const toBuffer=(data:ArrayBufferView)=>Buffer.from(data.buffer,data.byteOffset,data.byteLength)

for (const params of campus ? students : standing ? display : walkers) {
  if(campus && process.argv[5]==='varsity' && params.top!=='ku_varsity')continue
  if(campus && process.argv[5]==='casual' && params.top==='ku_varsity')continue
  if(campus && process.argv[5]==='tees' && params.top!=='oversized_tee')continue
  const {mesh,rig,height}=await buildHuman(library,params)
  if (!rig || !mesh.joints || !mesh.weights) throw new Error('Model has no skin')
  const verts=mesh.positions.length/3,joints=rig.bones.length
  const variants=campus ? await faceVariants(buildHuman,library,params,mesh,height) : undefined
  const blink=campus ? new Float32Array(mesh.positions.length) : undefined
  if(blink){
    const {names,deltas}=mesh.morphs!
    const amount=params.modifiers['mouth/mouth-angles']
    for(const [i,name] of names.entries()){
      const closure=name==='eyeBlinkLeft'||name==='eyeBlinkRight'
      if(!closure && name!=='mouthSmile')continue
      for(let k=0;k<blink.length;k++){
        if(closure)blink[k]+=deltas[i][k]
        else mesh.positions[k]+=amount*deltas[i][k]
      }
    }
  }
  if (mesh.materials.length>columns*rows || joints>255) throw new Error('Out of limits')
  const positions=new Int16Array(mesh.positions.map(x=>Math.round(x*32767/2.1)))
  const normals=new Int8Array(mesh.normals.map(x=>Math.round(x*127)))
  const tiles=new Uint8Array(verts)
  const weights=Uint8Array.from(mesh.weights,x=>Math.round(x*255))
  const uv=Float32Array.from(mesh.uvs,(x,i)=>i%2===1 ? 1-x : x)
  const surface=detailedCast ? new Float32Array(verts*5) : null
  if(surface) for(let i=0;i<verts;i++){
    surface.set(mesh.normals.subarray(i*3,i*3+3),i*5)
    surface.set(uv.subarray(i*2,i*2+2),i*5+3)
  }
  const indices:number[]=[],farIndices:number[]=[]
  let jacketTile:number|undefined
  const faceTile=campus ? mesh.materials.findIndex(m=>m.name==='Skin details') : -1
  if(campus && (faceTile<0 || mesh.materials[0].name!=='Skin'))throw new Error('Missing student skin layers')
  const hairIndex=mesh.materials.findIndex(m=>campus && m.name==='Hair')
  const hairPanel=params.top==='ku_varsity'?16:22
  // Move two single tiles into the unused bottom row to free a 2x2 square.
  const slots=mesh.materials.map((_,i)=>{
    if(!campus)return i
    if(i===hairIndex)return hairPanel
    if(hairPanel===22 && (i===22||i===23))return i+6
    if([0,1,8,9].includes(i-hairPanel))throw Error('Occupied hair panel '+i)
    return i
  })
  function layout<T>(values:T[],empty:T){
    const out=Array<T>(Math.max(...slots)+1).fill(empty)
    values.forEach((v,i)=>out[slots[i]]=v)
    return out
  }
  const maps:{input:Buffer;left:number;top:number}[]=[]
  for(const group of mesh.groups) {
    const m=mesh.materials[group.material]
    // The underlying trousers already model the pressed ridge.
    if(standing && m.name==='Suit trousers creases') continue
    const tint=rgb(m.color)
    const jacket=m.name==='KU varsity'
    // The last two rows, columns 2..7, form a single continuous 1536x512 panel.
    if(jacket){
      if(mesh.materials.length>18)throw new Error('Varsity panel overlaps material tiles')
      jacketTile=group.material
    }
    const hair=group.material===hairIndex
    const width=cell*(jacket?6:hair?2:1)-2*pad,height=cell*(jacket||hair?2:1)-2*pad
    const face=group.material===faceTile
    const data=face
      ? await portrait(sharp,await library.texture(mesh.materials[0].map),await library.texture(m.map),width,rgb(mesh.materials[0].color))
      : jacket
      ? await sharp(varsityPrint(params.name.includes('black')),{density:216}).resize(width,height,{fit:'fill'}).ensureAlpha().raw().toBuffer()
      : m.map
      ? await sharp(await library.texture(m.map)).resize(width,height,{fit:'fill'}).ensureAlpha().raw().toBuffer()
      : Buffer.alloc(width*height*4,255)
    if(hair)encodeHair(data,width)
    else for(let i=0;i<data.length;i+=4){
      for(let c=0;c<3;c++) data[i+c]=Math.round(data[i+c]*tint[c]/255)
      if (!face && m.alpha==='opaque') data[i+3]=255
    }
    if(campus && ['Eyebrows','Eyes'].includes(m.name))groom(data,m.name,width,rgb(mesh.materials[0].color))
    if(jacket){
      const fit=(params.name.includes('black')?2:0)+(params.name.endsWith('-f')?1:0)
      finishVarsity(data,width,height,fit)
    }
    const tile=await sharp(data,{raw:{width,height,channels:4}})
      .extend({top:pad,bottom:pad,left:pad,right:pad,extendWith:'copy'}).png().toBuffer()
    const slot=jacket ? 18 : slots[group.material]
    maps.push({input:tile,left:slot%columns*cell,top:Math.floor(slot/columns)*cell})
    if(face)continue
    const source=group.indices
    if (source.length===0) continue
    for(const i of source) tiles[i]=group.material
    const target=(ratio:number)=>Math.min(source.length,Math.max(3,Math.round(source.length*ratio/3)*3))
    // Preserve the eyelids, iris, lashes and mouth even in a close-up at walking height.
    let detailed:Uint32Array
    if(campus && m.name.startsWith('Backpack'))detailed=source
    else if(campus && m.name==='Hair'){
      [detailed]=MeshoptSimplifier.simplify(source,mesh.positions,3,target(.7),.00065,['ErrorAbsolute','LockBorder'])
    }else if(jacket || campus && m.name==='Tee rib') detailed=source
    else if(surface && /^(Eyes|Eyebrows|Eyelashes|Mouth)$/.test(m.name)) detailed=source
    else if(surface && m.name==='Skin') {
      [detailed]=MeshoptSimplifier.simplifyWithAttributes(source,mesh.positions,3,surface,5,
        [.18,.18,.18,.65,.65],null,target(.32),.0007,['ErrorAbsolute','LockBorder'])
    } else if(surface && (m.name==='Suit jacket' || m.name==='Teeth')) {
      [detailed]=MeshoptSimplifier.simplify(source,mesh.positions,3,target(.22),.0015,
        ['ErrorAbsolute','LockBorder'])
    } else {
      [detailed]=MeshoptSimplifier.simplify(source,mesh.positions,3,
        target(detailedCast ? .48 : .18),detailedCast ? .004 : .022,['Permissive','Prune'])
    }
    const [reduced]=MeshoptSimplifier.simplifySloppy(detailed,mesh.positions,3,null,
      Math.min(target(.034),detailed.length),.082)
    for(const i of detailed) indices.push(i)
    for(const i of reduced) farIndices.push(i)
  }
  await sharp({create:{width:columns*cell,height:rows*cell,channels:4,background:{r:0,g:0,b:0,alpha:0}}})
    .composite(maps).webp({quality:detailedCast?94:87,alphaQuality:detailedCast?100:92}).toFile(join(output,params.name+'.webp'))

  const inverse=rig.bones.map(b=>new Matrix4().compose(new Vector3(...b.head),new Quaternion(...quatOf(b.rot)),scale).invert())
  const local=rig.bones.map((_,i)=>new Vector3(...localTransform(rig.bones,i).t))
  const animator=new Animator(rig)
  const world=rig.bones.map(()=>new Matrix4())
  const matrix=new Matrix4(),rotation=new Quaternion(),translation=new Vector3()
  // Duplicate the start of each loop to keep linear GPU sampling inside it.
  // The interval between loops also serves as a walk-to-rest crossfade.
  const restFrames=16
  const totalFrames=campus ? frames+1+restFrames+1 : frames
  const boneData=new Uint16Array(joints*totalFrames*12)
  let attention
  if(campus){
    const neck=rig.bones.findIndex(b=>b.name==='Neck')
    for(const [i,name] of ['Neck','Head','HeadTop_End','Jaw','LeftEye','RightEye'].entries()){
      if(rig.bones[neck+i]?.name!==name)throw Error('Missing '+name+' joint')
    }
    const legs=['Right','Left'].map(side=>{
      const start=rig.bones.findIndex(b=>b.name===side+'UpLeg')
      const points=['UpLeg','Leg','Foot'].map((name,i)=>{
        if(rig.bones[start+i]?.name!==side+name)throw Error('Invalid leg chain '+side)
        return rig.bones[start+i].head
      })
      return {start,points}
    })
    attention={legs,neck,head:rig.bones[neck+1].head,eye:rig.bones[neck+4].head,
      eyeTile:mesh.materials.findIndex(m=>m.name==='Eyes'),restFrames,restCycle:idle.duration}
  }
  let minY=Infinity,maxY=-Infinity
  const footPoint=new Vector3()
  for(let f=0;f<totalFrames;f++) {
    const pose=f>frames
      ? animator.frame(idle,((f-frames-1)%restFrames)/restFrames*idle.duration)
      : animator.frame(clip,(f%frames)/frames*clip.duration)
    const skins=rig.bones.map((b,i)=>{
      rotation.set(...pose.rot[i])
      const t=pose.rootPos.get(i)
      translation.copy(local[i])
      if(t) translation.set(...t)
      world[i].compose(translation,rotation,scale)
      if(b.parent>=0)world[i].premultiply(world[b.parent])
      return matrix.copy(world[i]).multiply(inverse[i]).clone()
    })
    let floor=Infinity
    for(let v=0;v<verts;v++){
      if(mesh.positions[v*3+1]>.33) continue
      let y=0
      for(let k=0;k<4;k++){
        const at=v*4+k,w=mesh.weights[at]
        if(w===0)continue
        footPoint.fromArray(mesh.positions,v*3).applyMatrix4(skins[mesh.joints[at]])
        y+=footPoint.y*w
      }
      floor=Math.min(floor,y)
    }
    minY=Math.min(minY,floor)
    maxY=Math.max(maxY,floor)
    for(let i=0;i<joints;i++){
      const t=skins[i].elements
      t[13]-=Math.max(-.10,Math.min(.10,floor))
      for(let row=0;row<3;row++) for(let col=0;col<4;col++){
        boneData[(f*joints+i)*12+row*4+col]=DataUtils.toHalfFloat(t[col*4+row])
      }
    }
  }
  const used=Array.from(new Set([...indices,...farIndices])).sort((a,b)=>a-b)
  if(used.length>65535) throw new Error(`${params.name} exceeds the 16-bit index limit: ${used.length} vertices`)
  const map=new Uint16Array(verts)
  for(let i=0;i<used.length;i++)map[used[i]]=i
  const compact=<T extends Int16Array|Int8Array|Float32Array|Uint8Array|Uint16Array>(data:T,stride:number):T=>{
    const result=data.slice(0,used.length*stride) as T
    for(let i=0;i<used.length;i++) {
      const v=used[i]*stride
      for(let c=0;c<stride;c++)result[i*stride+c]=data[v+c]
    }
    return result
  }
  if(jacketTile!==undefined && params.name.includes('black'))separateSleeves(positions,uv,tiles,jacketTile)
  if(campus)relaxBrows(positions,tiles,mesh.materials.findIndex(m=>m.name==='Eyebrows'),params.gender)
  const arrays=[compact(positions,3),compact(normals,3),compact(uv,2),Uint8Array.from(compact(tiles,1),i=>slots[i]),
    compact(Uint8Array.from(mesh.joints),4),compact(weights,4),Uint16Array.from(indices,i=>map[i]),
    Uint16Array.from(farIndices,i=>map[i]),boneData]
  // Sparse lid offsets in 10-micrometre units. Only the affected skin vertices
  // are stored. The face pose remains independent of the repeating walk clip.
  const lids:number[]=[]
  if(blink){
    for(const [i,v] of used.entries()){
      if(tiles[v]!==0)continue
      const x=Math.round(blink[v*3]*1e5),y=Math.round(blink[v*3+1]*1e5),z=Math.round(blink[v*3+2]*1e5)
      if(x||y||z)lids.push(i,x,y,z)
    }
    if(!lids.length)throw new Error(params.name+' has no eyelid motion')
    arrays.push(Uint16Array.from(lids),bakeStudentOcclusion(fromUpstream,mesh.positions,mesh.normals,indices,used,tiles,mesh.materials))
  }
  const traits:number[]=[]
  if(variants){
    for(const [i,v] of used.entries()){
      const values=variants.get(v)
      if(values?.some(value=>value!==0x8080))traits.push(i,...values)
    }
    if(!traits.length)throw Error('Missing facial targets')
    arrays.push(Uint16Array.from(traits))
  }
  const roughness=detailedCast ? mesh.materials.map(m=>
    m.name==='Eyes' ? m.roughness??.12 : Math.max(.55,m.roughness??.75),
  ) : undefined
  const meta={version:1,attention,traitCount:traits.length/7||undefined,
    hairTile:campus?hairPanel:undefined,hairTint:mesh.materials[hairIndex]?.color,
    apparel:campus?layout(mesh.materials.map(m=>apparelLayer(m.name)),0):undefined,verts:used.length,joints,frames,height,cycle:clip.duration,
    near:indices.length,far:farIndices.length,roughness:roughness && layout(roughness,.75),jacketTile,faceTile:campus?faceTile:undefined,blinkCount:lids.length/4 || undefined,visibility:campus||undefined}
  const head=Buffer.from(JSON.stringify(meta),'utf8')
  const start=Buffer.alloc(4)
  start.writeUInt32LE(head.length)
  const pad4=(n:number)=>Buffer.alloc((4-n%4)%4)
  writeFileSync(join(output,params.name+'.bin'),Buffer.concat([start,head,pad4(head.length),
    ...arrays.flatMap(a=>[toBuffer(a),pad4(a.byteLength)])]))
  console.log(params.name,meta,'floor',minY,maxY,'maps',mesh.materials.map(x=>x.name))
}
