import catalog from './catalog.json'

export type Stance='찬성'|'반대'
type Content = Record<string, {byline: string; body?: string}>

// Public builds link to the original posts. Local copies are optional.
const copies=import.meta.glob<Content>('./content.local.json',{eager:true,import:'default'})
const files=import.meta.glob<string>('./pages/*',{eager:true,import:'default',query:'?url'})
const paths=Object.keys(files).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))

export const posts=catalog.map(({id,board,date,posted,title,stance})=>{
  const text=copies['./content.local.json']?.[id]
  const pages=paths.filter(path=>path.startsWith(`./pages/${id}-`)).map(path=>files[path])
  if(stance!==null && stance!=='찬성' && stance!=='반대')throw new Error('Unknown daejabo stance '+id)
  return {
    id,date,posted,title,stance:stance as Stance|null,pages,
    url:`https://www.koreapas.com/go.php?id=${board}&no=${id}`,
    byline:text?.byline??'고파스',
    body:text?.body??(pages.length?'':'원문 링크에서 대자보를 읽을 수 있습니다.'),
  }
})
