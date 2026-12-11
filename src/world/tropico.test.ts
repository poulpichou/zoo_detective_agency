import {test,expect} from 'vitest';
import {tropico} from './tropico';
import {world} from './content';
import {itemById} from './items';
import {generateCase,caseCode} from '../cases/generator';
import {resolveCase} from '../cases';
test('Tropico content and versioned cases',()=>{
 expect(tropico.places).toHaveLength(5);expect(tropico.residents).toHaveLength(6);
 for(const p of tropico.places)for(const o of tropico.props.filter(o=>o.place===p.id)){
  if(o.collect)expect(itemById[o.collect.itemId]).toBeDefined();
  for(const n of tropico.residents.filter(n=>p.residents.includes(n.id)))if(o.point.y>=37&&o.point.y<=92)expect(Math.abs(o.point.x-n.placement.x)).toBeGreaterThan(n.placement.width/2);
 }
 const legacy={...world,cities:world.cities.filter(c=>c.id!=='tropico')};
 for(let i=0;i<100;i++){expect(resolveCase(caseCode(i,2))).toEqual(generateCase(legacy,i,2));}
 expect(Array.from({length:100},(_,i)=>generateCase(world,i)!).some(c=>c.startCity==='tropico')).toBe(true);
});
