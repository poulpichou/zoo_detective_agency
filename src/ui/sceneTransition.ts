import {flushSync} from 'react-dom';
import {assetUrl} from './assetUrl';
const images=new Map<string,Promise<void>>();
const MAX_WARM=5;
// Decode selected destinations while the old view is still visible. Bound the cache and waiting time.
export function warmScene(path:string|undefined):Promise<void>{
 if(!path)return Promise.resolve();
 const url=assetUrl(path),cached=images.get(url);if(cached)return cached;
 const img=new Image();img.src=url;
 const ready=img.decode().catch(()=>undefined);images.set(url,ready);
 if(images.size>MAX_WARM)images.delete(images.keys().next().value!);
 return ready;
}
export async function sceneTransition(update:()=>void,path?:string){
 let done=false;
 const commit=()=>{if(done)return;done=true;flushSync(update)};
 const ready=warmScene(path);
 if(typeof document.startViewTransition!=='function'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){commit();return}
 try{
  const transition=document.startViewTransition(async()=>{await Promise.race([ready,new Promise<void>(resolve=>setTimeout(resolve,200))]);commit()});
  await transition.finished;
 }catch{commit()}
}
