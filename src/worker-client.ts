import type {WorldBuildStage} from './world'

type WorldProgress=(stage:WorldBuildStage)=>void

export function runWorker<T extends object>(worker:Worker,input:unknown,signal:AbortSignal,progress?:WorldProgress,keepAlive=false) {
  return new Promise<T|undefined>((resolve,reject) => {
    const abort = () => {
      cleanup()
      reject(signal.reason)
    }
    const cleanup = () => {
      signal.removeEventListener('abort',abort)
      worker.onmessage=worker.onerror=worker.onmessageerror=null
      if(!keepAlive)worker.terminate()
    }
    if(signal.aborted)return abort()
    signal.addEventListener('abort',abort,{ once:true })
    worker.onerror = event => {
      cleanup()
      reject(new Error(event.message || 'World worker failed'))
    }
    worker.onmessage = ({data}:MessageEvent<T|{stage:WorldBuildStage}|{error:string}|{fallback:true}>) => {
      if('stage' in data) {
        progress?.(data.stage)
        return
      }
      cleanup()
      if ('fallback' in data) resolve(undefined)
      else if ('error' in data) reject(new Error(data.error))
      else resolve(data)
    }
    worker.onmessageerror = () => {
      cleanup()
      reject(new Error('Could not read the world worker response'))
    }
    try {
      worker.postMessage(input)
    } catch (error) {
      cleanup()
      reject(error)
    }
  })
}
