import {expect,test} from 'vitest';
import {world} from './content';
import {cityExits,isLocalConnection,neighborLinks,travelCostFor} from './neighbors';
import {initial,reduce} from '../engine/game';
import {EXPLORATION_ID} from '../cases/index';
const cities=new Map(world.cities.map(c=>[c.id,c]));
test('local links are reciprocal, unique, valid playable destinations in one region',()=>{
 const pairs=new Set<string>();
 for(const link of neighborLinks){
  const {a,b}=link;expect(a.city).not.toBe(b.city);expect(cities.get(a.city)?.background).toBeTruthy();expect(cities.get(b.city)?.background).toBeTruthy();
  expect(cities.get(a.city)?.region).toBe(cities.get(b.city)?.region);
  const key=[a.city,b.city].sort().join('/');expect(pairs.has(key)).toBe(false);pairs.add(key);
  for(const [from,to] of [[a,b],[b,a]]){
   const exits=cityExits(from.city,true);expect(exits).toContainEqual({destination:to.city,point:from.point,direction:from.direction});
   expect(from.point.x).toBeGreaterThan(10);expect(from.point.x).toBeLessThan(90);expect(from.point.y).toBeGreaterThan(10);expect(from.point.y).toBeLessThan(90);
  }
 }
 expect(cityExits(null,false)).toEqual([]);expect(cityExits('snowflake',false)).toEqual([]);
});
test('each public link is free in both directions and clears place/npc on travel',()=>{
 for(const link of neighborLinks.filter(l=>!l.explorationOnly))for(const [from,to] of [[link.a,link.b],[link.b,link.a]]){
  let s=reduce(initial(),{type:'travel',city:from.city});const place=world.places.find(p=>p.city===from.city)!;
  s=reduce(s,{type:'visit',place:place.id});const before=s.turn;
  s=reduce(s,{type:'travel',city:to.city});expect(s.city).toBe(to.city);expect(s.turn).toBe(before);expect(s.place).toBeNull();expect(s.npc).toBeNull();
  expect(travelCostFor(from.city,to.city,cities.get(to.city)!.travelCost)).toBe(0);
 }
});
test('nearby but unlinked destinations and cross-region travel retain legacy costs',()=>{
 for(const [a,b] of [['iron-gate','toyforge'],['stoneworks','pilgrim-village'],['tropico','panda-village'],['zootown','snowflake'],['pirate-village','turtle-bay']]){
  expect(isLocalConnection(a,b)).toBe(false);const s=reduce(initial(),{type:'travel',city:a}),next=reduce(s,{type:'travel',city:b});
  expect(next.turn-s.turn).toBe(cities.get(b)!.travelCost);
 }
 const s=reduce(initial(),{type:'travel',city:'main-street'});expect(s.turn).toBe(cities.get('main-street')!.travelCost);
});
test('secret underwater exits are exploration-only, never joined to pirate destinations',()=>{
 for(const [a,b] of [['turtle-bay','secret-dock'],['secret-dock','spy-turtle-lab']]){
  expect(isLocalConnection(a,b)).toBe(false);expect(isLocalConnection(a,b,true)).toBe(true);expect(isLocalConnection(b,a,true)).toBe(true);
  const s=reduce(initial(),{type:'travel',city:a});expect(reduce(s,{type:'travel',city:b}).turn-s.turn).toBe(cities.get(b)!.travelCost);
  const free=reduce(initial(),{type:'reset',caseId:EXPLORATION_ID,difficulty:'junior'});const start=reduce(free,{type:'travel',city:a});expect(reduce(start,{type:'travel',city:b}).turn).toBe(0);
 }
 expect(cityExits('pirate-village',true).map(e=>e.destination)).toEqual(['pirate-ship']);expect(cityExits('pirate-ship',true).map(e=>e.destination)).toEqual(['pirate-village']);
});
