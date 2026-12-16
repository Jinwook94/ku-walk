import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {buildSync} from 'esbuild'

export function shopVersion(root) {
  // Hash the baker's executable dependency graph. A layout module can also
  // export unrelated camera presets that change while artwork is being baked.
  const result=buildSync({
    absWorkingDir:root,entryPoints:['scripts/ku-shop-baker.ts'],format:'esm',
    bundle:true,write:false,treeShaking:true,packages:'external',minifyWhitespace:true,
    loader:{'.png':'dataurl','.webp':'dataurl','.glsl':'text'},
  })
  const hash=createHash('sha256').update(result.outputFiles[0].contents)
  for(const path of ['package-lock.json','public/world/korea-university.json',
    'scripts/bake-ku-shops.mjs','scripts/ku-shop-version.mjs']){
    hash.update(path).update('\0').update(readFileSync(join(root,path))).update('\0')
  }
  return hash.digest('hex').slice(0,20)
}
