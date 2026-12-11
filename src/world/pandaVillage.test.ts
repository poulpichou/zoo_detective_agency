import {test,expect} from 'vitest';
import {world} from './content';
import {pandaVillage} from './pandaVillage';
import {itemById} from './items';
import {generateCase,caseCode} from '../cases/generator';
import {resolveCase} from '../cases';
import {createEngine} from '../engine/game';
import {readSave,type Snapshot} from '../engine/save';
test('Panda Village references are valid and touch targets avoid permanent NPC bounds',()=>{
 expect(pandaVillage.places).toHaveLength(4);expect(pandaVillage.residents).toHaveLength(6);
 for(const p of pandaVillage.places){
  expect(p.map.x).toBeGreaterThanOrEqual(10);expect(p.map.x).toBeLessThanOrEqual(90);
  for(const o of pandaVillage.props.filter(o=>o.place===p.id)){
   expect(o.point.x).toBeGreaterThanOrEqual(10);expect(o.point.x).toBeLessThanOrEqual(90);
   expect(o.point.y).toBeGreaterThanOrEqual(5);expect(o.point.y).toBeLessThanOrEqual(95);
   if(o.collect)expect(itemById[o.collect.itemId]).toBeDefined();
   for(const n of pandaVillage.residents.filter(n=>p.residents.includes(n.id)))if(o.point.y>=37&&o.point.y<=92)expect(Math.abs(o.point.x-n.placement.x)).toBeGreaterThan(n.placement.width/2);
  }
 }
 for(const n of pandaVillage.residents)for(const id of [...n.profile!.likes,...n.profile!.dislikes])expect(itemById[id]).toBeDefined();
});
test('old case codes preserve the Snowflake solution and new cases reach Panda Village',()=>{
 for(let i=0;i<100;i++){const legacy=generateCase(world,i,1)!;expect(legacy.startCity).toBe('snowflake');expect(resolveCase(caseCode(i,1))).toEqual(legacy);}
 expect(Array.from({length:100},(_,i)=>generateCase(world,i)!).some(c=>c.startCity==='panda-village')).toBe(true);
});
test('old save initializes new residents without losing progress',()=>{
 const c=generateCase(world,12,1)!,e=createEngine(world,c);
 const state=e.reduce(e.initial('junior',12),{type:'travel',city:'snowflake'});
 for(const n of pandaVillage.residents){delete state.trust[n.id];delete state.socialDone[n.id];delete state.asked[n.id];delete state.messages[n.id];}
 const snapshot:Snapshot={state,started:true,view:'city',lang:'fr',panel:null,destination:'snowflake',searchedObject:null,showHint:false};
 const restored=readSave({getItem:()=>JSON.stringify({version:3,snapshot}),setItem:()=>{}});
 expect(restored.error).toBe(false);expect(restored.snapshot?.state.turn).toBe(state.turn);expect(restored.snapshot?.state.asked['chef-maki']).toEqual([]);
});
