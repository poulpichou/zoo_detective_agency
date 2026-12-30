import {describe,it,expect} from 'vitest';
import {sandWorld} from './sandWorld';
import {world} from './content';
import {atlasCities} from './atlas';
import {cityExits} from './neighbors';
import {itemById} from './items';
import {initial,reduce} from '../engine/game';
import {EXPLORATION_ID} from '../cases/index';
import {readSave,type Snapshot} from '../engine/save';
import {generateCase} from '../cases/generator';
describe('Sand World',()=>{
 it('registers approved assets once, preserving stable atlas identities',()=>{
  expect(sandWorld.cities).toHaveLength(7);expect(sandWorld.places).toHaveLength(36);expect(sandWorld.residents).toHaveLength(24);expect(sandWorld.props).toHaveLength(72);
  for(const records of [world.cities,world.places,world.residents,world.props])expect(new Set(records.map(r=>r.id)).size).toBe(records.length);
  for(const c of sandWorld.cities){expect(atlasCities.some(a=>a.id===c.id)).toBe(true);expect(c.background).toMatch(/^\/assets\/cities\/.+\.webp$/)}
  expect(world.cities.find(c=>c.id==='oasis-town')?.name.en).toBe('Belle Dune');expect(world.cities.find(c=>c.id==='dino-valley')?.name.en).toBe('Museum');
  expect(world.cities.some(c=>['belle-dune','museum'].includes(c.id))).toBe(false);
  for(const p of sandWorld.places){expect(p.background).toMatch(/^\/assets\/locations\/.+\.webp$/);expect(p.map.x).toBeGreaterThan(10);expect(p.map.x).toBeLessThan(90);expect(p.map.y).toBeGreaterThan(10);expect(p.map.y).toBeLessThan(90);expect(sandWorld.props.filter(o=>o.place===p.id)).toHaveLength(2)}
  for(const n of sandWorld.residents){expect(n.sprite).toMatch(/^\/assets\/characters\/sand-world\/.+\.webp$/);expect(n.profile?.likes.every(id=>itemById[id])).toBe(true);expect(sandWorld.places.filter(p=>p.residents.includes(n.id))).toHaveLength(1);expect(n.placement.x-n.placement.width/2).toBeGreaterThan(5);expect(n.placement.x+n.placement.width/2).toBeLessThan(95);expect((n.placement.bottom??0)+(n.placement.height??0)).toBeLessThan(95)}
  expect(sandWorld.places.find(p=>p.id==='grand-chapiteau-ringmasters-office')?.residents).toEqual(['sand-ringmaster-rabbit']);
 });
 it('visits every scene, inspects every object and talks to every resident in exploration',()=>{
  let s=reduce(initial(),{type:'reset',caseId:EXPLORATION_ID,difficulty:'junior'});
  for(const city of sandWorld.cities){s=reduce(s,{type:'travel',city:city.id});expect(s.city).toBe(city.id);
   for(const p of sandWorld.places.filter(p=>p.city===city.id)){s=reduce(s,{type:'visit',place:p.id});expect(s.place).toBe(p.id);
    for(const o of sandWorld.props.filter(o=>o.place===p.id)){s=reduce(s,{type:'search',id:o.id});expect(s.feedback).toEqual(o.inspection)}
    for(const id of p.residents){s=reduce(s,{type:'selectNpc',npc:id});s=reduce(s,{type:'talk',id:'generic:job'});expect(s.messages[id].length).toBeGreaterThan(0)}
   }
  }
  expect(atlasCities.some(a=>a.id==='quiet-rock')).toBe(true);expect(world.cities.some(c=>c.id==='quiet-rock')).toBe(false);expect(cityExits('quiet-rock',true)).toEqual([]);expect(reduce(s,{type:'travel',city:'quiet-rock'})).toEqual(s);
 });
 it('migrates old saves without changing prior state',()=>{
  const s=reduce(initial(),{type:'travel',city:'snowflake'}),expected=structuredClone(s);
  for(const n of sandWorld.residents){delete s.trust[n.id];delete s.socialDone[n.id];delete s.messages[n.id];delete s.asked[n.id]}
  const snapshot:Snapshot={state:s,started:true,view:'city',lang:'fr',panel:null,destination:'snowflake',searchedObject:null,showHint:false};
  const restored=readSave({getItem:()=>JSON.stringify({version:3,snapshot}),setItem:()=>{}});
  expect(restored.error).toBe(false);expect(restored.snapshot?.state).toEqual(expected);
 });
 it('leaves seeded legacy case versions 1–6 unchanged',()=>{
  const legacy={cities:world.cities.filter(c=>!sandWorld.cities.includes(c)),places:world.places.filter(p=>!sandWorld.places.includes(p)),residents:world.residents.filter(n=>!sandWorld.residents.includes(n)),props:world.props.filter(p=>!sandWorld.props.includes(p))};
  for(let version=1;version<=6;version++)for(let seed=0;seed<30;seed++)expect(generateCase(world,seed,version)).toEqual(generateCase(legacy,seed,version));
 });
});
