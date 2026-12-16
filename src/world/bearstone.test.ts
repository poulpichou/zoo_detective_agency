import {describe,it,expect} from 'vitest';
import {bearstone} from './bearstone';
import {world} from './content';
import {atlasCities} from './atlas';
import {itemById} from './items';
import {initial,reduce} from '../engine/game';
import {readSave,type Snapshot} from '../engine/save';
import {generateCase} from '../cases/generator';
describe('Bearstone exploration',()=>{
 it('registers 4 cities, 18 places and 12 residents uniquely',()=>{
  expect(bearstone.cities).toHaveLength(4);expect(bearstone.places).toHaveLength(18);expect(bearstone.residents).toHaveLength(12);
  for(const records of [world.cities,world.places,world.residents,world.props])expect(new Set(records.map(r=>r.id)).size).toBe(records.length);
  for(const n of bearstone.residents){expect(n.profile?.likes.every(id=>itemById[id])).toBe(true);expect(bearstone.places.filter(p=>p.residents.includes(n.id))).toHaveLength(1)}
 });
 it('travels, visits, inspects and converses throughout Bearstone',()=>{
  let s=initial();
  for(const city of bearstone.cities){expect(atlasCities.some(a=>a.id===city.id)).toBe(true);s=reduce(s,{type:'travel',city:city.id});expect(s.city).toBe(city.id);
   for(const p of bearstone.places.filter(p=>p.city===city.id)){s=reduce(s,{type:'visit',place:p.id});expect(s.place).toBe(p.id);
    for(const o of bearstone.props.filter(o=>o.place===p.id)){s=reduce(s,{type:'search',id:o.id});expect(s.feedback).toEqual(o.inspection)}
    for(const id of p.residents){s=reduce(s,{type:'selectNpc',npc:id});s=reduce(s,{type:'talk',id:'generic:job'});expect(s.messages[id].length).toBeGreaterThan(0)}
   }
  }
 });
 it('migrates an existing save without resetting prior residents',()=>{
  const state=reduce(initial(),{type:'travel',city:'snowflake'}),expected=structuredClone(state);
  for(const n of bearstone.residents){delete state.trust[n.id];delete state.socialDone[n.id];delete state.messages[n.id];delete state.asked[n.id]}
  const snapshot:Snapshot={state,started:true,view:'city',lang:'fr',panel:null,destination:'snowflake',searchedObject:null,showHint:false};
  const restored=readSave({getItem:()=>JSON.stringify({version:3,snapshot}),setItem:()=>{}});
  expect(restored.error).toBe(false);expect(restored.snapshot?.state).toEqual(expected);
 });
 it('preserves legacy case generation',()=>{for(let version=1;version<=4;version++)for(let seed=0;seed<100;seed++)expect(generateCase(world,seed,version)).toEqual(generateCase({...world,cities:world.cities.filter(c=>!bearstone.cities.some(b=>b.id===c.id))},seed,version))});
});
