// Ara's symmetric morph controls keep eyelids, brows, lips and the skull fitted
// together. These are fictional cast members, not scans of individual students.
const faces=[
  {hair:'short04',hairTint:'#443632',brow:'012',skin:'#fff6ef',jaw:.22,chin:.13,eyes:-.05,spacing:.08,nose:.08,smile:.16,cheeks:.15,oval:.1},
  {hair:'rehmanpolanski_hair_bun_brown',hairTint:'#271e1b',brow:'008',skin:'#fffafa',jaw:-.16,chin:.03,eyes:.15,spacing:.05,nose:-.12,smile:.27,cheeks:-.05,oval:.34},
  {hair:'short01',hairTint:'#282327',brow:'012',skin:'#faeee8',jaw:-.12,chin:.22,eyes:.05,spacing:-.08,nose:-.04,smile:.05,cheeks:-.19,oval:.22},
  {hair:'toigo_blunt_bob_with_bangs',hairTint:'#573932',brow:'010',skin:'#fff8f4',jaw:.09,chin:-.23,eyes:.1,spacing:.02,nose:.04,smile:.33,cheeks:.23,oval:.13},
  {hair:'short02',hairTint:'#221d1b',brow:'001',skin:'#fff8f5',jaw:.27,chin:-.11,eyes:.09,spacing:.02,nose:.15,smile:.31,cheeks:.07,oval:.04},
  {hair:'ponytail01',hairTint:'#352826',brow:'004',skin:'#fdf1ec',jaw:-.03,chin:-.11,eyes:-.03,spacing:-.03,nose:-.11,smile:.12,cheeks:.07,oval:.25},
  {hair:'short01',hairTint:'#3e312b',brow:'009',skin:'#fffcf8',jaw:-.13,chin:.08,eyes:-.03,spacing:-.06,nose:-.09,smile:.09,cheeks:-.11,oval:.32},
  {hair:'toigo_curled_under_bob',hairTint:'#32272a',brow:'001',skin:'#fffbff',jaw:-.19,chin:.12,eyes:.19,spacing:.08,nose:-.15,smile:.2,cheeks:-.12,oval:.24},
]

export function studentFace(i:number) {
  const f=faces[i]
  return {
    faceShapes:true,hair:f.hair,hairTint:f.hairTint,eyebrows:'eyebrow'+f.brow,eyelashes:'none',
    makeup:i%2 ? .055+i*.011 : 0,lipstick:i===3?'coral':'nude',
    eyes:i%3===0?'darkbrown':'blackbrown',
    skinTint:f.skin,
    modifiers:{
      'head/head-oval':f.oval,'chin/chin-width':f.jaw,'chin/chin-height':f.chin,
      'eyes/eye-scale':f.eyes,'eyes/eye-trans':f.spacing,'eyes/eye-height2':.035,
      'eyebrows/eyebrows-angle':-.08+f.nose*.52,'eyebrows/eyebrows-trans:down|up':.05,
      'nose/nose-scale-horiz':f.nose,'nose/nose-scale-depth':-f.nose*.55,
      'mouth/mouth-angles':f.smile,'mouth/mouth-scale-horiz':f.smile*.42,
      'cheek/cheek-volume':f.cheeks,
    },
  }
}

// Bake soft alpha against the base colour instead of alpha-testing an overlay
// on a second mesh. The mouth shadow and lip colour use the same MakeHuman UVs.
export async function portrait(sharp:any,skin:Buffer,overlay:Buffer,size:number,tint:number[]) {
  const diffuse=await sharp(skin).resize(2048,2048).ensureAlpha().raw().toBuffer()
  for(let i=0;i<diffuse.length;i+=4){
    for(let c=0;c<3;c++)diffuse[i+c]=Math.round(diffuse[i+c]*tint[c]/255)
  }
  const combined=await sharp(diffuse,{raw:{width:2048,height:2048,channels:4}})
    .composite([{input:overlay}]).png().toBuffer()
  // The square covers the eyes, nose, lips and forehead. Its outer ring
  // is feathered into the body texture by the fragment shader.
  const face=await sharp(combined).extract({left:1472,top:800,width:512,height:512})
    .resize(size,size).sharpen({sigma:.75}).raw().toBuffer()
  // Separate fine skin relief from shading already present in the diffuse
  // photo. The face is opaque, so its alpha channel can carry signed height.
  const blur=await sharp(face,{raw:{width:size,height:size,channels:4}})
    .blur(1.35).raw().toBuffer()
  const byte=(v:number)=>Math.round(Math.max(0,Math.min(255,v)))
  for(let i=0;i<size*size;i++){
    // MakeHuman's face UV runs from forehead to chin along the U axis.
    const u=(i%size+.5)/size,v=Math.abs((Math.floor(i/size)+.5)/size-.5)
    const zone=(x:number,y:number,a:number,b:number)=>Math.exp(-(((u-x)/a)**2+((v-y)/b)**2))
    const cheek=zone(.606,.193,.085,.092)
    const lip=zone(.764,0,.048,.069)
    const blush=cheek*.062+lip*.093+zone(.619,0,.041,.053)*.055
    const detail=face[i*4+1]-blur[i*4+1]
    face[i*4]=byte(face[i*4]*(1+.43*blush))
    face[i*4+1]=byte(face[i*4+1]*(1-.64*blush))
    face[i*4+2]=byte(face[i*4+2]*(1-.22*blush))
    face[i*4+3]=byte(128+94*Math.tanh(detail/7))
  }
  return face
}

export function groom(data:Buffer,material:string,width:number,tint:number[]){
  for(let i=0;i<data.length;i+=4){
    const alpha=data[i+3]/255
    if(material==='Eyebrows'){
      // Approximate the skin behind individual brow hairs on an opaque pass.
      const weight=Math.min(1,Math.pow(alpha,.69)*.94)
      for(let c=0;c<3;c++)data[i+c]=Math.round([194,141,111][c]*Math.sqrt(tint[c]/255)*(1-weight)+[39,29,25][c]*weight)
      data[i+3]=alpha>.095?255:0
    }
    if(material==='Eyes'){
      const x=(i/4%width+.5)/width,y=(Math.floor(i/4/width)+.5)/width
      const iris=x>y ? .708 : .292
      // Preserve the original pupil and limbal ring. Lift radial fibres
      // between the two. Catchlights are computed on the moving cornea.
      const r=Math.hypot(x-iris,y-(1-iris))
      const fibers=Math.exp(-(((r-.075)/.031)**2))
      for(let c=0;c<3;c++){
        const value=data[i+c]
        data[i+c]=Math.min(255,Math.round(value+fibers*(value*.44+[12,7,4][c])))
      }
    }
  }
}

// Refit the original mesh and its proxies in MakeHuman space. Store the change
// to both the surface and its lighting normals before applying the walk rig.
const features=[
  {'chin/chin-width':.53,'chin/chin-height':-.36,'chin/chin-prominent':.19,
    'cheek/cheek-volume':.52,'cheek/cheek-bones':.22,'head/head-scale-horiz':.23,
    'mouth/mouth-scale-horiz':.23,'nose/nose-scale-horiz':.24},
  {'eyes/eye-scale':.28,'eyes/eye-trans':.19,'eyes/eye-height2':.17,
    'eyebrows/eyebrows-angle':-.43,'eyebrows/eyebrows-trans:down|up':.25,
    'nose/nose-scale-depth':.35,'nose/nose-scale-vert':.21,
    'mouth/mouth-upperlip-volume':.39,'mouth/mouth-lowerlip-volume':.35,
    'mouth/mouth-scale-horiz':-.2,'mouth/mouth-angles':.3},
]

export async function faceVariants(build:any,library:any,params:any,mesh:any,height:number){
  const offsets=new Map<number,number[]>()
  for(const [axis,changes] of features.entries()){
    const modifiers={...params.modifiers}
    for(const [id,amount] of Object.entries(changes))modifiers[id]=(modifiers[id]??0)+amount
    const {mesh:variant}=await build(library,{...params,modifiers})
    for(const [g,group] of mesh.groups.entries()){
      const name=mesh.materials[group.material].name
      if(!['Skin','Eyes','Eyebrows','Hair','Teeth','Mouth'].includes(name))continue
      const other=variant.groups[g]
      if(variant.materials[other.material].name!==name)throw Error('Missing face layer '+name)
      // Clothing masks can change the number of hidden skin vertices. Match
      // by the original UVs and disambiguate mirrored islands by proximity.
      const key=(m:any,i:number)=>m.uvs[2*i]+','+m.uvs[2*i+1]
      const links=new Map<string,number[]>()
      for(const w of new Set<number>(other.indices)){
        if(variant.positions[w*3+1]<height-.32)continue
        const id=key(variant,w)
        if(!links.has(id))links.set(id,[])
        links.get(id)!.push(w)
      }
      for(const v of new Set<number>(group.indices)){
        if(mesh.positions[v*3+1]<height-.29)continue
        const choices=links.get(key(mesh,v))
        if(!choices)continue
        const distance=(i:number)=>Math.hypot(...[0,1,2].map(k=>variant.positions[3*i+k]-mesh.positions[3*v+k]))
        const w=choices.reduce((a,b)=>distance(a)<distance(b)?a:b)
        const values=offsets.get(v)??Array(6).fill(0x8080)
        for(let k=0;k<3;k++){
          const d=Math.round((variant.positions[w*3+k]-mesh.positions[v*3+k])*8000)
          const n=Math.round((variant.normals[w*3+k]-mesh.normals[v*3+k])*96)
          if(Math.abs(d)>127)throw Error('Large shift '+name+' '+d)
          values[axis*3+k]=(d+128)*256+128+Math.min(127,Math.max(-127,n))
        }
        offsets.set(v,values)
      }
    }
  }
  return offsets
}

// Relax the inner ends of the brow cards in the packed bind pose. The outer
// tail stays attached to the temple and the existing facial offsets still
// apply when each instance adopts its own eye spacing.
export function relaxBrows(positions:Int16Array,tiles:Uint8Array,browTile:number,gender:number){
  const unit=2.1/32767
  for(let i=0;i<tiles.length;i++){
    if(tiles[i]!==browTile)continue
    const x=Math.abs(positions[i*3])*unit
    const weight=Math.max(0,Math.min(1,(.036-x)/.026))
    positions[i*3+1]+=Math.round((.0062-.002*gender)*weight/unit)
    positions[i*3+2]+=Math.round(.00063*weight/unit)
  }
}
