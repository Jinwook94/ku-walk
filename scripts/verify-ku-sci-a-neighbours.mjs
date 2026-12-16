// Optional Vite overlay for pre-merge walks. Only the committed zone modules
// are read. The working tree, shared geography and registration stay untouched.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'

export function neighbours(){
  const root=fileURLToPath(new URL('../',import.meta.url))
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim()
  const files=new Map()
  for(const zone of ['b','c','d']){
    const branch=process.env['KU_SCI_'+zone.toUpperCase()+'_REF']??'codex/ku-sci-'+zone
    const rev=git('rev-parse','--verify','--end-of-options',branch+'^{commit}')
    console.log('KU neighbour',zone,rev)
    const paths=git('ls-tree','-r','--name-only',rev,'--','src').split('\n')
    for(const path of paths){
      if(!new RegExp('^src/ku-sci-'+zone+'(-[a-z0-9-]+)?\\.ts$').test(path))continue
      files.set(join(root,path),git('show',rev+':./'+path))
    }
    if(!files.has(join(root,'src/ku-sci-'+zone+'.ts')))throw Error('Missing zone '+zone+' at '+rev)
  }
  return {name:'ku-science-neighbours',enforce:'pre',
    resolveId(id){
      if(!id.startsWith('./ku-sci-'))return
      const path=join(root,'src',id+'.ts')
      if(files.has(path))return path
    },
    load(id){return files.get(id)}
  }
}
