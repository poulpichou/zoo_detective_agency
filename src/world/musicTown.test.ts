import {test,expect} from 'vitest';
import {musicTown} from './musicTown';
import {world} from './content';
import {itemById} from './items';
import {generateCase,caseCode} from '../cases/generator';
import {resolveCase} from '../cases';
test('Music Town content and legacy case compatibility',()=>{
 expect(musicTown.places).toHaveLength(7);expect(musicTown.residents).toHaveLength(6);
 for(const p of musicTown.places)for(const o of musicTown.props.filter(o=>o.place===p.id)){
  if(o.collect)expect(itemById[o.collect.itemId]).toBeDefined();
  for(const n of musicTown.residents.filter(n=>p.residents.includes(n.id)))if(o.point.y>=37&&o.point.y<=92)expect(Math.abs(o.point.x-n.placement.x)).toBeGreaterThan(n.placement.width/2);
 }
 for(const n of musicTown.residents)for(const id of [...n.profile!.likes,...n.profile!.dislikes])expect(itemById[id]).toBeDefined();
 const legacy={...world,cities:world.cities.filter(c=>c.id!=='music-town')};
 for(let i=0;i<100;i++)expect(resolveCase(caseCode(i,3))).toEqual(generateCase(legacy,i,3));
 expect(Array.from({length:100},(_,i)=>generateCase(world,i)!).some(c=>c.startCity==='music-town')).toBe(true);
});
