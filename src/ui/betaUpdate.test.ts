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
