import {useEffect,useRef,useState} from 'react';
export type CacheStatus='development'|'insecure'|'preparing'|'ready'|'failed';
type InstallPrompt=Event&{prompt:()=>Promise<unknown>;userChoice:Promise<{outcome:'accepted'|'dismissed'}>};
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||(navigator as Navigator&{standalone?:boolean}).standalone===true;
export function useBeta(){
 const [status,setStatus]=useState<CacheStatus>(()=>!import.meta.env.PROD?'development':!window.isSecureContext||!('serviceWorker' in navigator)?'insecure':'preparing');
 const [installed,setInstalled]=useState(standalone),[prompt,setPrompt]=useState<InstallPrompt|null>(null),[update,setUpdate]=useState(false);
 const registration=useRef<ServiceWorkerRegistration|null>(null),updating=useRef(false);
 useEffect(()=>{
  const offer=(e:Event)=>{e.preventDefault();setPrompt(e as InstallPrompt)};
  const done=()=>{setInstalled(true);setPrompt(null)};
  window.addEventListener('beforeinstallprompt',offer);window.addEventListener('appinstalled',done);
  return ()=>{window.removeEventListener('beforeinstallprompt',offer);window.removeEventListener('appinstalled',done)};
 },[]);
 useEffect(()=>{
  if(!import.meta.env.PROD||!window.isSecureContext||!('serviceWorker' in navigator))return;
  let disposed=false;const cleanup:(()=>void)[]=[];
  const listen=(target:EventTarget,event:string,callback:EventListener)=>{target.addEventListener(event,callback);cleanup.push(()=>target.removeEventListener(event,callback))};
  const onController=()=>{if(updating.current){window.location.reload();return;}if(!disposed)setStatus('ready')};
  listen(navigator.serviceWorker,'controllerchange',onController);
  navigator.serviceWorker.register(new URL('sw.js',document.baseURI),{scope:'./'}).then(reg=>{
   if(disposed)return;registration.current=reg;
   const refresh=()=>{if(disposed)return;if(reg.active?.state==='activated')setStatus('ready');if(reg.waiting&&reg.active)setUpdate(true)};
   const watch=()=>{const worker=reg.installing;if(!worker)return;const state=()=>{refresh();if(worker.state==='redundant'&&!reg.active)setStatus('failed')};listen(worker,'statechange',state);state()};
   listen(reg,'updatefound',watch);watch();refresh();
   // On an already installed build, an offline update check is not an installation failure.
   if(reg.active)void reg.update().catch(()=>{});
  }).catch(()=>{if(!disposed)setStatus('failed')});
  return ()=>{disposed=true;for(const remove of cleanup)remove()};
 },[]);
 const install=async()=>{if(!prompt)return;const offer=prompt;setPrompt(null);try{await offer.prompt();const choice=await offer.userChoice;if(choice.outcome==='accepted')setInstalled(true)}catch{/* Browser menu remains available. */}};
 const applyUpdate=()=>{const waiting=registration.current?.waiting;if(waiting){updating.current=true;setUpdate(false);waiting.postMessage({type:'SKIP_WAITING'})}};
 return {status,installed,canInstall:!!prompt,update,install,applyUpdate};
}
export type BetaState=ReturnType<typeof useBeta>;
