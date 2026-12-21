export const AUTO_UPDATE_KEY='zda.beta-auto-update',UPDATE_CHECK_MS=12000,UPDATE_ACTIVATE_MS=15000;
export type UpdatePhase='checking'|'downloading'|'applying';
export type CheckResult='current'|'unavailable'|'deferred'|null;
export function readAutoUpdate(storage:Pick<Storage,'getItem'>):boolean{try{return storage.getItem(AUTO_UPDATE_KEY)!=='off'}catch{return true}}
export function autoCheckAtLaunch({enabled,installed,controlled,production,secure}:{enabled:boolean;installed:boolean;controlled:boolean;production:boolean;secure:boolean}):boolean{return enabled&&installed&&controlled&&production&&secure}


export const canDownloadLatest=(installed:string,server:string|null,ready:boolean,busy:boolean)=>ready&&!busy&&!!server&&server!==installed;

// Force a full Workbox reinstall, not a browser-wide site data reset.
export const forceWorkerURL=(scope:string,token:string)=>new URL('sw.js?zda-force='+encodeURIComponent(token),scope);
export const precacheName=(scope:string)=>'workbox-precache-v2-'+scope;
export function workerURL(scope:string,previous?:string):URL{
 const standard=new URL('sw.js',scope);
 if(previous){const url=new URL(previous);if(url.origin===standard.origin&&url.pathname===standard.pathname&&url.searchParams.has('zda-force'))return url}
 return standard;
}
export async function prepareForceDownload(scope:string,token:string,request:typeof fetch,storage:Pick<CacheStorage,'keys'|'delete'>):Promise<URL>{
 const url=forceWorkerURL(scope,token),info=new URL('build-info.json',scope);info.searchParams.set('zda-force',token);
 const signal=AbortSignal.timeout(15000),options={cache:'no-store' as const,signal};
 const [build,worker]=await Promise.all([request(info,options),request(url,options)]);
 if(!build.ok||!worker.ok||!/javascript|ecmascript/i.test(worker.headers.get('content-type')||''))throw Error('Server unavailable');
 const meta=await build.json();if(typeof meta?.version!=='string'||!meta.version.trim())throw Error('Invalid release');
 if(!(await worker.text()).includes('precacheAndRoute'))throw Error('Invalid service worker');
 // Only the exact cache owned by this application scope; never touch saves or other apps.
 const name=precacheName(scope);if((await storage.keys()).includes(name)&&!await storage.delete(name))throw Error('Cannot reset offline cache');
 return url;
}
export function waitForForcedWorker(reg:ServiceWorkerRegistration,url:URL,timeoutMs=8*60*1000):Promise<void>{
 return new Promise((resolve,reject)=>{
  const watched=new Set<ServiceWorker>();let done=false;
  const finish=(error?:Error)=>{if(done)return;done=true;clearTimeout(timer);reg.removeEventListener('updatefound',inspect);for(const worker of watched)worker.removeEventListener('statechange',inspect);error?reject(error):resolve()};
  function inspect(){
   const matches=(worker:ServiceWorker|null)=>worker?.scriptURL===url.href;
   for(const worker of [reg.installing,reg.waiting,reg.active])if(worker&&matches(worker)&&!watched.has(worker)){watched.add(worker);worker.addEventListener('statechange',inspect)}
   if(matches(reg.active)&&reg.active?.state==='activated'){finish();return}
   if(matches(reg.waiting))reg.waiting?.postMessage({type:'SKIP_WAITING'});
   if([...watched].some(worker=>worker.state==='redundant'))finish(Error('Offline installation failed'));
  }
  const timer=setTimeout(()=>finish(Error('Offline installation timed out')),timeoutMs);
  reg.addEventListener('updatefound',inspect);inspect();
 });
}
