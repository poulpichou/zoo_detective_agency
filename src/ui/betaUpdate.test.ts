import {describe,expect,it} from 'vitest';
import {autoCheckAtLaunch,readAutoUpdate,UPDATE_ACTIVATE_MS,UPDATE_CHECK_MS} from './betaUpdate';
describe('beta launch update policy',()=>{
 const base={enabled:true,installed:true,controlled:true,production:true,secure:true};
 it('auto-checks only a previously installed controlled production app',()=>{
  expect(autoCheckAtLaunch(base)).toBe(true);
  for(const key of ['enabled','installed','controlled','production','secure'] as const)expect(autoCheckAtLaunch({...base,[key]:false})).toBe(false);
 });
 it('defaults to beta updates on, respects opt-out and tolerates unavailable storage',()=>{
  expect(readAutoUpdate({getItem:()=>null})).toBe(true);
  expect(readAutoUpdate({getItem:()=>'off'})).toBe(false);
  expect(readAutoUpdate({getItem:()=>'on'})).toBe(true);
  expect(readAutoUpdate({getItem:()=>{throw Error('unavailable')}})).toBe(true);
 });
 it('sets bounded checks and activation windows for offline use',()=>{
  expect(UPDATE_CHECK_MS).toBeGreaterThan(0);expect(UPDATE_CHECK_MS).toBeLessThanOrEqual(15000);
  expect(UPDATE_ACTIVATE_MS).toBeLessThanOrEqual(15000);
 });
});


import {canDownloadLatest} from './betaUpdate';
it('download latest only when the reachable server version differs and updater is ready',()=>{
 expect(canDownloadLatest('P3.52','P3.52',true,false)).toBe(false);
 expect(canDownloadLatest('P3.52',null,true,false)).toBe(false);
 expect(canDownloadLatest('P3.52','P3.53',false,false)).toBe(false);
 expect(canDownloadLatest('P3.52','P3.53',true,true)).toBe(false);
 expect(canDownloadLatest('P3.52','P3.53',true,false)).toBe(true);
});

import {prepareForceDownload,precacheName,workerURL,forceWorkerURL,waitForForcedWorker} from './betaUpdate';
import {vi} from 'vitest';
import {assetUrl} from './assetUrl';
describe('full offline refresh',()=>{
 const scope='https://example.test/zoo_detective_agency/';
 const okFetch:typeof fetch=async input=>String(input).includes('build-info')?new Response(JSON.stringify({version:'P3.56'})):new Response('workbox.precacheAndRoute([])',{headers:{'content-type':'application/javascript'}});
 it('only removes the exact application precache after checking the live worker and version',async()=>{
  const name=precacheName(scope),del=vi.fn(async()=>true),storage={keys:async()=>[name,precacheName('https://example.test/'),name+'other','unrelated'],delete:del};
  expect((await prepareForceDownload(scope,'123',okFetch,storage)).href).toBe(scope+'sw.js?zda-force=123');expect(del.mock.calls).toEqual([[name]]);
 });
 it('does not delete any cache if the server cannot provide valid resources',async()=>{
  const del=vi.fn(async()=>true),storage={keys:async()=>[precacheName(scope)],delete:del};
  await expect(prepareForceDownload(scope,'123',async()=>new Response('offline',{status:503}),storage)).rejects.toThrow();expect(del).not.toHaveBeenCalled();
  await expect(prepareForceDownload(scope,'123',async()=>new Response('<html>'),storage)).rejects.toThrow();expect(del).not.toHaveBeenCalled();
 });
 it('preserves a refreshed worker URL across ordinary launches of the same app',()=>{
  const force=forceWorkerURL(scope,'123');expect(workerURL(scope,force.href).href).toBe(force.href);
  expect(workerURL(scope,'https://another.test/sw.js?zda-force=123').href).toBe(scope+'sw.js');
  expect(workerURL(scope).href).toBe(scope+'sw.js');
 });
 it('waits for the requested worker, not a previously activated one',async()=>{
  const url=forceWorkerURL(scope,'456'),worker=Object.assign(new EventTarget(),{scriptURL:url.href,state:'installing',postMessage:vi.fn()});
  const reg=Object.assign(new EventTarget(),{active:null as typeof worker|null,installing:worker as typeof worker|null,waiting:null as typeof worker|null});
  const task=waitForForcedWorker(reg as unknown as ServiceWorkerRegistration,url,1000);
  worker.state='installed';reg.installing=null;reg.waiting=worker;worker.dispatchEvent(new Event('statechange'));expect(worker.postMessage).toHaveBeenCalledWith({type:'SKIP_WAITING'});
  reg.waiting=null;reg.active=worker;worker.state='activated';worker.dispatchEvent(new Event('statechange'));await expect(task).resolves.toBeUndefined();
 });
 it('resolves runtime asset and icon paths under GitHub Pages',()=>{
  for(const base of ['./','/zoo_detective_agency/','/'])for(const path of ['/assets/items/foo.webp','/icons/raccoon-192.png'])expect(assetUrl(path,base)).toBe(base.replace(/\/$/,'')+path);
  expect(assetUrl('https://example.test/image.png','./')).toBe('https://example.test/image.png');
 });
});
