import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {mkdir,readFile,writeFile,rename,rm,mkdtemp,readdir} from 'node:fs/promises'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import sharp from 'sharp'

const root=fileURLToPath(new URL('../',import.meta.url))
const encoder=join(root,'node_modules/@gpu-tex-enc/basis/bin',process.platform+'-'+process.arch,
  process.platform==='win32'?'basisu.exe':'basisu')
const out=join(root,'public/gpu-textures')
const {signs}=JSON.parse(await readFile(join(root,'public/ku-shops/index.json')))
const inputs=['asphalt_02','brick_wall_001','concrete_floor_worn_001','leafy_grass','tree-canopies']
  .map(name=>[name,join(root,'public/materials/'+name+'.webp')])
inputs.push(['traffic-plates',join(root,'src/assets/traffic/plates.webp')])
for(const file of (await readdir(join(root,'public/pedestrians'))).sort()){
  if(/^ku-[a-z-]+\.webp$/.test(file))inputs.push([file.slice(0,-5),join(root,'public/pedestrians',file),false])
}
inputs.push([signs.file,join(root,'public/ku-shops',signs.file)])
const sha=b=>createHash('sha256').update(b).digest('hex')
const version=sha(Buffer.concat(await Promise.all([fileURLToPath(import.meta.url),join(root,'package-lock.json')].map(p=>readFile(p)))))
await mkdir(out,{recursive:true})
const formats=[['ASTC',10,0x93b0],['BC7',6,0x8e8c],['ETC2',1,0x9278]]
async function valid(item){
  return item && /^[a-f0-9]{64}\.bin$/.test(item.file) &&
    readFile(join(out,item.file)).then(b=>sha(b)+'.bin'===item.file && b.length===item.bytes,()=>false)
}
const staging=await mkdtemp(join(out,'.stage-'))
try {
  const cached=JSON.parse(await readFile(join(out,'index.json'),'utf8').catch(()=>'{}'))
  const manifest={}
  for(const [name,path,flip=true] of inputs){
    const input=await readFile(path)
    const key=version+sha(input)
    const old=cached[name]
    if(old?.key===key && (await Promise.all(formats.map(([kind])=>valid(old[kind])))).every(Boolean)){
      manifest[name]=old
      continue
    }
    const png=join(staging,'input.png'),dest=join(staging,'output.ktx2')
    // Match ImageBitmap flipY and normal WebGL uploads. Generate mipmaps
    // offline, so sampling never needs a full RGBA base level on the GPU.
    // Model UVs use flipY=false. Keep the artists' original orientation.
    const {width,height}=await sharp(input).flip(flip).png().toFile(png)
    execFileSync(encoder,['-ktx2','-uastc','-uastc_level','1','-mipmap','-ktx2_zstandard_level','6',
      '-file',png,'-output_file',dest],{cwd:staging,stdio:'pipe'})
    const asset=manifest[name]={key,width,height,flip}
    // Transcode on the build host. At runtime each device downloads only
    // its native block format, without a second WASM heap or pixel buffer.
    for(const [kind,code,format] of formats){
      execFileSync(encoder,['-unpack','output.ktx2','-ktx_only','-format_only',String(code)],{cwd:staging,stdio:'pipe'})
      const raw=await readFile(join(staging,'output_transcoded_'+kind+'_RGBA_0000.ktx'))
      if(raw.readUInt32LE(28)!==format || raw.readUInt32LE(36)!==width || raw.readUInt32LE(40)!==height)
        throw Error('Wrong native texture format '+kind)
      const data=gzipSync(raw,{level:6})
      const file=sha(data)+'.bin'
      asset[kind]={file,bytes:data.length,raw:raw.length}
      await writeFile(join(staging,file),data)
      await rename(join(staging,file),join(out,file))
    }
    console.log(name,width,height,formats.map(([kind])=>asset[kind].bytes))
  }
  await writeFile(join(staging,'index.json'),JSON.stringify(manifest))
  await rename(join(staging,'index.json'),join(out,'index.json'))
  const keep=new Set(Object.values(manifest).flatMap(o=>formats.map(([kind])=>o[kind].file)))
  for(const file of await readdir(out))if(/^[a-f0-9]{64}\.bin$/.test(file)&&!keep.has(file))await rm(join(out,file))
}finally{await rm(staging,{force:true,recursive:true})}
