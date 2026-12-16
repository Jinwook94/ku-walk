import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {buildSync} from 'esbuild'

export function worldVersion(root) {
  const result=buildSync({
    absWorkingDir:root,entryPoints:['src/mesh-worker.ts'],format:'esm',
    bundle:true,write:false,treeShaking:true,packages:'external',minifyWhitespace:true,
    loader:{'.png':'dataurl','.webp':'dataurl','.glsl':'text'},
  })
  const hash=createHash('sha256').update(result.outputFiles[0].contents)
  for(const path of ['package-lock.json','public/world/korea-university.json','scripts/ku-world-geometry.mjs',
    'scripts/bake-ku-world.mjs','scripts/ku-horizon.mjs','scripts/ku-world-lod.mjs','scripts/ku-world-version.mjs',
    'src/world-demand.ts','src/ku-entry-cameras.ts','src/ku-law-rear-gate-layout.ts','src/ku-campus-layout.ts','src/ku-anam-exit2-layout.ts','src/lighting-presets.ts']){
    hash.update(path).update('\0').update(readFileSync(join(root,path))).update('\0')
  }
  return hash.digest('hex').slice(0,20)
}
