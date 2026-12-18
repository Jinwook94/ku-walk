import {regionalEntry} from './scripts/regional-entry'
import {campusCarvings} from './scripts/campus-carvings'
import {pedestrianPacks} from './scripts/pedestrian-packs'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

import { worldVersion } from './scripts/ku-world-version.mjs'
import { shopVersion } from './scripts/ku-shop-version.mjs'
import { readFile } from 'node:fs/promises'

const root=fileURLToPath(new URL('.',import.meta.url))
export default defineConfig(async ({command})=>({
  define:{
    'import.meta.env.KU_GPU_TEXTURES':await readFile(root+'public/gpu-textures/index.json','utf8').catch(()=>'{}'),
    'import.meta.env.KU_WORLD_VERSION' :JSON.stringify(command==='serve'?'development':worldVersion(root)),
    'import.meta.env.KU_SHOP_VERSION':JSON.stringify(command==='serve'?'development':shopVersion(root)),
  },
  plugins:[regionalEntry(root),command==='build' && campusCarvings(),command==='build' && await pedestrianPacks(root),...([['ku-shops',shopVersion],['ku-world',worldVersion]] as const).map(([dir,versionOf])=>({
    name:dir+'-dev-cache',
    configureServer(server:import('vite').ViteDevServer) {
      // Hot edits must invalidate ordinal IDs even before a full rebake.
      let version:string|undefined
      server.watcher.on('all',(_,file)=>{
        if(file.startsWith(root+'src/') || file.endsWith('/world/korea-university.json') ||
           file.startsWith(root+'scripts/') || file.endsWith('/package-lock.json'))version=undefined
      })
      server.middlewares.use('/'+dir+'/index.json',async (_req,res)=>{
        res.setHeader('Content-Type','application/json')
        res.setHeader('Cache-Control','no-store')
        try {
          const data=JSON.parse(await readFile(root+'public/'+dir+'/index.json','utf8'))
          version??=versionOf(root)
          if(data.version===version){
            res.end(JSON.stringify({...data,version:'development'}))
            return
          }
        } catch { /* Fresh checkouts use the original procedural artwork. */ }
        res.end('{}')
      })
    },
  }))],
  build: {
    rollupOptions: {
      input: {
        game:fileURLToPath(new URL('./index.html',import.meta.url)),
        nakseongdae:root+'nakseongdae.html',
        sources:fileURLToPath(new URL('./data-sources.html',import.meta.url)),
      },
      output: {
        manualChunks(id) {
          if (id.includes('/three/build/three.core.js')) return 'three-core'
          if (id.includes('/three/build/three.module.js')) return 'three-webgl'
        },
      },
    },
  },
}))
