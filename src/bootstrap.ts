import './style.css'
import { trackPage } from './features/analytics/page'
import { bindGameViewport } from './game-viewport'
import {bootLocalization} from './i18n/dom'
import {t} from './i18n'
import {startup} from './startup'
import {initialSeoulLighting} from './seoul-lighting'
import {prepareTextureWorker,releaseTextureWorker} from './gpu-texture-client'
import {preloadDefaultWorld} from './world-client'

trackPage('game')
bindGameViewport(document.body)
const startingAtCampus=preloadDefaultWorld(new URLSearchParams(location.search),initialSeoulLighting(new Date()))
// Start the tiny worker script before large map responses occupy the
// connection. A blocked worker still falls back to the original images.
if(startingAtCampus && globalThis.Worker){
  try{prepareTextureWorker()}catch{ /* The normal texture loader retries. */ }
}
void bootLocalization().then(()=>{
  startup.advance(8,()=>t('startupEngine'))
  const engine=import('./main')
  // Start fetching the known initial map in the same turn. The region
  // loader owns errors and the module registry deduplicates both imports.
  if(startingAtCampus){
    void import('./ku-campus').catch(()=>{})
    void import('./pedestrians').catch(()=>{})
  }
  // A browser without a compatible texture format may never use the worker.
  return engine.finally(releaseTextureWorker)
}).catch(error=>{
  console.error('KU Walk could not start',error)
  document.documentElement.removeAttribute('data-i18n-pending')
  startup.fail(()=>t('startupError'),()=>window.location.reload())
})
