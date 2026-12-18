import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import type {Plugin} from 'vite'
import {messages} from '../src/i18n/locales/ko.json'

// Match the viewer-request function. A specific camera takes precedence over region.
function isNakseongdae(url:string) {
  const {pathname,searchParams}=new URL(url,'http://localhost')
  if(pathname!=='/' && pathname!=='/index.html')return false
  const view=searchParams.get('view') || ''
  return /^(naks|snu|sadang|gwanak|gamchan|inheon|namseoul|pastel|bike|sarosu)(-|$)/.test(view) ||
    (!view.startsWith('ku-') && searchParams.get('region')==='nakseongdae')
}

// Generate the second document before Vite processes the scripts, styles and picture URLs.
// The crawler and the browser see the same page, including on the very first paint.
function nakseongdaePage(html:string) {
  const url='https://ku-walk.com/?region=nakseongdae'
  const image='https://ku-walk.com/og-nakseongdae-walk-v1.jpg'
  const name=messages.naksStartupTitle
  const description=messages.naksStartupDescription
  const alt='밤하늘 아래 불을 밝힌 낙성대역 5번 출구'
  const summary='낙성대역 5번 출구에서 출발해 서울대입구역과 사당역 일대를 자유롭게 둘러보는 무료 3D 웹 게임입니다.'
  const meta:Record<string,string>={
    description:summary, 'og:site_name':name, 'og:title':name, 'og:description':description,
    'og:url':url, 'og:image':image, 'og:image:alt':alt+'와 낙성대 산책 제목',
    'twitter:title':name, 'twitter:description':description, 'twitter:image':image,
    'twitter:image:alt':alt+'와 낙성대 산책 제목',
  }
  return html
    .replace(/(<meta (?:name|property)="([^"]+)"[^>]* content=")[^"]*/g,
      (tag,start,key)=>Object.hasOwn(meta,key) ? start+meta[key] : tag)
    .replace(/<link rel="canonical" href="[^"]+"/, '<link rel="canonical" href="'+url+'"')
    .replace(/<title lang="ko">[^<]+/, '<title lang="ko">낙성대 산책 | 낙성대역 일대를 걷는 3D 게임')
    .replace(/(<script type="application\/ld\+json">)[\s\S]*?<\/script>/,(_,start)=>start+JSON.stringify({
      '@context':'https://schema.org','@type':'VideoGame',name,url,image,description:summary,
      gamePlatform:'Web browser',isAccessibleForFree:true,
    })+'</script>')
    .replaceAll('/loading/ku-gate-night','/loading/naks-exit5-night')
    .replace(/(<img src="[^"]*naks-exit5-night.webp" lang="ko" alt=")[^"]+/, '$1'+alt)
    .replace(/data-i18n="startupTitle">[^<]+/, 'data-i18n="naksStartupTitle">'+name)
    .replace(/data-i18n="startupDescription">[^<]+/, 'data-i18n="naksStartupDescription">'+description)
    .replace(/data-i18n="startupView">[^<]+/, 'data-geo-text="낙성대역 5번 출구">낙성대역 5번 출구')
    .replace(/(<div class="startup-copy">[\s\S]*?<noscript>\s*<p>)[^<]+/, '$1'+summary)
}

export function regionalEntry(root:string):Plugin {
  const entry=join(root,'nakseongdae.html')
  const source=join(root,'index.html')
  return {
    name:'regional-entry',
    resolveId(id){if(id===entry)return id},
    async load(id){
      if(id!==entry)return
      this.addWatchFile(source)
      return nakseongdaePage(await readFile(source,'utf8'))
    },
    transformIndexHtml:{
      order:'pre',
      handler(html,ctx){
        if(ctx.server && ctx.path==='/index.html' && isNakseongdae(ctx.originalUrl || '/'))return nakseongdaePage(html)
      },
    },
    configurePreviewServer(server){
      server.middlewares.use((req,_res,next)=>{
        if(req.url && isNakseongdae(req.url))req.url='/nakseongdae.html'
        next()
      })
    },
  }
}
