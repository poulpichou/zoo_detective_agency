import {describe,it,expect} from 'vitest';
import {newCities,newCityIds} from './newCities';
import {world} from './content';
import {atlasCities} from './atlas';
import {itemById} from './items';
import {initial,reduce} from '../engine/game';
import {readSave,writeSave,type Snapshot} from '../engine/save';
import {generateCase} from '../cases/generator';
describe('Zootown and Iron Hollow exploration',()=>{
 it('registers every approved scene, asset, resident and interactive object exactly once',()=>{
  expect(newCities.cities).toHaveLength(6);expect(newCities.places).toHaveLength(36);expect(newCities.residents).toHaveLength(32);
  for(const records of [world.cities,world.places,world.residents,world.props])expect(new Set(records.map(r=>r.id)).size).toBe(records.length);
  for(const city of newCities.cities){expect(atlasCities.some(a=>a.id===city.id)).toBe(true);expect(world.places.filter(p=>p.city===city.id).length).toBeGreaterThan(0);expect(city.background).toMatch(/^\/assets\/cities\/.+\.webp$/)}
  for(const p of newCities.places){expect(p.background).toMatch(/^\/assets\/locations\/.+\.webp$/);expect(p.map.x).toBeGreaterThan(5);expect(p.map.x).toBeLessThan(95);expect(p.residents.every(id=>world.residents.some(n=>n.id===id))).toBe(true);expect(newCities.props.filter(o=>o.place===p.id).length).toBeGreaterThanOrEqual(3)}
  for(const n of newCities.residents){expect(n.sprite).toMatch(/^\/assets\/characters\/residents\/.+\.webp$/);expect(n.profile?.likes.every(id=>itemById[id])).toBe(true);expect(newCities.places.filter(p=>p.residents.includes(n.id))).toHaveLength(1)}
  for(const o of newCities.props){if(o.collect)expect(itemById[o.collect.itemId]).toBeDefined();expect(o.point.x).toBeGreaterThan(5);expect(o.point.x).toBeLessThan(97)}
 });
 it('can travel, visit, inspect, collect and converse in all new cities',()=>{
  let s=initial();
  for(const city of newCities.cities){
   s=reduce(s,{type:'travel',city:city.id});expect(s.city).toBe(city.id);
   for(const p of world.places.filter(p=>p.city===city.id)){
    s=reduce(s,{type:'visit',place:p.id});expect(s.place).toBe(p.id);
    for(const o of world.props.filter(o=>o.place===p.id)){s=reduce(s,{type:'search',id:o.id});expect(s.searched).toContain(o.id);expect(s.feedback).toEqual(o.inspection);if(o.collect){s=reduce(s,{type:'collect',id:o.id});expect(s.collected).toContain(o.id)}}
    for(const id of p.residents){s=reduce(s,{type:'selectNpc',npc:id});s=reduce(s,{type:'talk',id:'generic:job'});expect(s.messages[id].length).toBeGreaterThan(0)}
   }
  }
  const snapshot:Snapshot={state:s,started:true,view:'place',lang:'en',panel:null,destination:s.city!,searchedObject:null,showHint:false};
  let raw='';const storage={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v}};expect(writeSave(storage,snapshot)).toBe(true);expect(readSave(storage).snapshot).toEqual(snapshot);
 });
 it('migrates an existing version-3 save without changing old resident state',()=>{
  let s=reduce(initial(),{type:'travel',city:'snowflake'});s=reduce(s,{type:'visit',place:'stand'});s=reduce(s,{type:'talk',id:'seen'});
  const full=structuredClone(s);
  for(const n of newCities.residents){delete s.trust[n.id];delete s.socialDone[n.id];delete s.messages[n.id];delete s.asked[n.id]}
  const snapshot:Snapshot={state:s,started:true,view:'place',lang:'fr',panel:'talk',destination:'snowflake',searchedObject:null,showHint:false};
  const restored=readSave({getItem:()=>JSON.stringify({version:3,snapshot}),setItem:()=>{}});expect(restored.error).toBe(false);expect(restored.snapshot?.state).toEqual(full);
 });
 it('keeps legacy generated codes deterministic and excludes exploration-only cities',()=>{
  for(let version=1;version<=4;version++)for(let seed=0;seed<100;seed++){
   const c=generateCase(world,seed,version)!;expect(newCityIds).not.toContain(c.startCity);
   expect(c).toEqual(generateCase({...world,cities:world.cities.filter(city=>!newCityIds.includes(city.id))},seed,version));
  }
 });
});
