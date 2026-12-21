import {useEffect,useRef,useState} from 'react';
import {appWindow} from './landscape';
import {AUTO_UPDATE_KEY,UPDATE_ACTIVATE_MS,UPDATE_CHECK_MS,autoCheckAtLaunch,readAutoUpdate,prepareForceDownload,waitForForcedWorker,workerURL,type CheckResult,type UpdatePhase} from './betaUpdate';
export type CacheStatus='development'|'insecure'|'preparing'|'ready'|'failed';
type InstallPrompt=Event&{prompt:()=>Promise<unknown>;userChoice:Promise<{outcome:'accepted'|'dismissed'}>};
const supported=()=>import.meta.env.PROD&&window.isSecureContext&&'serviceWorker' in navigator;
const preference=()=>{try{return readAutoUpdate(localStorage)}catch{return true}};
export function useBeta(){
 const [status,setStatus]=useState<CacheStatus>(()=>!import.meta.env.PROD?'development':!supported()?'insecure':'preparing');
 const [installed,setInstalled]=useState(appWindow),[prompt,setPrompt]=useState<InstallPrompt|null>(null),[update,setUpdate]=useState(false),[autoUpdate,setAutoUpdate]=useState(preference);
 const [launchCheck]=useState(()=>autoCheckAtLaunch({enabled:autoUpdate,installed:appWindow(),controlled:!!navigator.serviceWorker?.controller,production:import.meta.env.PROD,secure:window.isSecureContext}));
 const [phase,setPhase]=useState<UpdatePhase|null>(launchCheck?'checking':null),[checkResult,setCheckResult]=useState<CheckResult>(null);
 const forcing=useRef(false);
 const registration=useRef<ServiceWorkerRegistration|null>(null),gate=useRef(launchCheck),updating=useRef(false),timer=useRef<number|undefined>(undefined),checkRef=useRef<()=>void>(()=>{}),activateRef=useRef<()=>void>(()=>{});
 useEffect(()=>{
  const offer=(e:Event)=>{e.preventDefault();setPrompt(e as InstallPrompt)};
  const done=()=>{setInstalled(true);setPrompt(null)};
  window.addEventListener('beforeinstallprompt',offer);window.addEventListener('appinstalled',done);
  return()=>{window.removeEventListener('beforeinstallprompt',offer);window.removeEventListener('appinstalled',done)};
 },[]);
 useEffect(()=>{
  if(!supported())return;
  let disposed=false,lastCheck=0,checking=false;const cleanup:(()=>void)[]=[];
  const listen=(target:EventTarget,event:string,callback:EventListener)=>{target.addEventListener(event,callback);cleanup.push(()=>target.removeEventListener(event,callback))};
  const clear=()=>{window.clearTimeout(timer.current);timer.current=undefined};
  const finish=(result:CheckResult)=>{if(forcing.current)return;clear();gate.current=false;updating.current=false;if(!disposed){setPhase(null);setCheckResult(result)}};
  const limit=()=>{clear();timer.current=window.setTimeout(()=>finish('deferred'),UPDATE_CHECK_MS)};
  if(gate.current)limit();
  const activate=()=>{
   const waiting=registration.current?.waiting;if(!waiting||disposed||updating.current||forcing.current)return;
   clear();gate.current=true;updating.current=true;setPhase('applying');setUpdate(false);
   // A stuck worker must not block the cached game indefinitely.
   timer.current=window.setTimeout(()=>finish('deferred'),UPDATE_ACTIVATE_MS);
   waiting.postMessage({type:'SKIP_WAITING'});
  };
  activateRef.current=activate;
  const onController=()=>{if(forcing.current)return;if(updating.current){clear();updating.current=false;window.location.reload();return}if(!disposed)setStatus('ready')};
  listen(navigator.serviceWorker,'controllerchange',onController);
  const scope=new URL('./',document.baseURI).href;
  navigator.serviceWorker.getRegistration(scope).then(existing=>navigator.serviceWorker.register(workerURL(scope,existing?.active?.scriptURL),{scope,updateViaCache:'none'})).then(reg=>{
   if(disposed)return;registration.current=reg;
   const seen=new WeakSet<ServiceWorker>();
   const refresh=()=>{
    if(disposed||forcing.current)return;
    if(reg.active?.state==='activated')setStatus('ready');
    if(reg.waiting&&reg.active){setUpdate(true);if(gate.current)activate()}
    else if(!updating.current)setUpdate(false);
   };
   const watch=()=>{
    const worker=reg.installing;if(!worker||seen.has(worker)||forcing.current)return;seen.add(worker);
    if(gate.current&&reg.active)setPhase('downloading');
    const state=()=>{
     if(forcing.current)return;refresh();
     if(worker.state==='redundant'){if(!reg.active)setStatus('failed');if(gate.current&&!updating.current)finish('unavailable')}
    };
    listen(worker,'statechange',state);state();
   };
   const check=async()=>{
    if(disposed||checking||updating.current||forcing.current)return;
    checking=true;lastCheck=Date.now();
    try{
     refresh();if(updating.current)return;
     await reg.update();if(disposed)return;watch();refresh();
     if(gate.current&&!reg.installing&&!reg.waiting&&!updating.current)finish('current');
    }catch{if(gate.current&&!updating.current)finish('unavailable')}
    finally{checking=false}
   };
   checkRef.current=()=>{
    if(!reg.active||updating.current||forcing.current)return;
    gate.current=true;setPhase(reg.installing?'downloading':'checking');setCheckResult(null);limit();void check();
   };
   listen(reg,'updatefound',watch);watch();refresh();
   // Existing installation checks on launch. Resume only prefetches, never reloads mid-play.
   if(reg.active)void check();
   else if(gate.current)finish(null);
   const resume=()=>{if(!document.hidden&&Date.now()-lastCheck>15000)void check()};
   listen(document,'visibilitychange',resume);listen(window,'online',resume);
  }).catch(()=>{if(!disposed){setStatus(navigator.serviceWorker.controller?'ready':'failed');if(gate.current)finish('unavailable')}});
  return()=>{disposed=true;clear();checkRef.current=()=>{};activateRef.current=()=>{};for(const remove of cleanup)remove()};
 },[]);
 const forceDownload=async()=>{
  if(!supported()||forcing.current||phase||status==='preparing'||registration.current?.installing)return;
  forcing.current=true;window.clearTimeout(timer.current);gate.current=false;setPhase('downloading');setCheckResult(null);setUpdate(false);
  const scope=new URL('./',document.baseURI).href;let reset=false;
  try{
   const url=await prepareForceDownload(scope,String(Date.now()),fetch,caches);reset=true;setStatus('preparing');
   const reg=await navigator.serviceWorker.register(url,{scope,updateViaCache:'none'});
   registration.current=reg;await waitForForcedWorker(reg,url);setPhase('applying');window.location.reload();
  }catch{
   forcing.current=false;setPhase(null);setCheckResult('unavailable');if(reset)setStatus('failed');
  }
 };
 const install=async()=>{if(!prompt)return;const offer=prompt;setPrompt(null);try{await offer.prompt();const choice=await offer.userChoice;if(choice.outcome==='accepted')setInstalled(true)}catch{/* Browser menu remains available. */}};
 const changeAutoUpdate=(enabled:boolean)=>{setAutoUpdate(enabled);try{localStorage.setItem(AUTO_UPDATE_KEY,enabled?'on':'off')}catch{}};
 return {status,installed,canInstall:!!prompt,update,install,applyUpdate:()=>activateRef.current(),phase,checkResult,autoUpdate,changeAutoUpdate,checkUpdate:()=>checkRef.current(),forceDownload,canForceDownload:supported()&&!phase&&status!=='preparing'&&!registration.current?.installing};
}
export type BetaState=ReturnType<typeof useBeta>;
