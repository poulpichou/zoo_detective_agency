import {expect,test} from 'vitest';
import {trailCase} from './trail';
import {world} from '../world/content';
import {createEngine,reduce,initial,type Action} from '../engine/game';
import {validateCase} from './solver';
import {usedClues} from './dossier';
import {registryRows} from '../ui/registry';
import {readSave,writeSave,type Snapshot} from '../engine/save';
const e=createEngine(world,trailCase);
test('both difficulties have a complete resource-independent route, including three real confrontations',()=>{
 const v=validateCase(world,trailCase);expect(v.ok,v.issues.map(i=>i.code).join(',')).toBe(true);
 for(const d of ['junior','expert'] as const){
  const plan=v.solutions[d]!;expect(plan.turns).toBeLessThanOrEqual(trailCase.budgets[d]);expect(plan.actions.filter(a=>a.type==='confront')).toHaveLength(3);
  let s={...e.initial(d),turn:1000,bag:{}};
  for(const a of plan.actions)s=e.reduce(s,a);
  expect(e.won(s)).toBe(true);expect(e.medal(s)).toBe('bronze');expect(usedClues(s.dossier).has('briefing:trail')).toBe(true);
  expect(s.dossier.filter(x=>x.visual==='confession')).toHaveLength(2);expect(s.dossier.some(x=>x.visual==='motive')).toBe(true);
 }
});
test('a real early photo supports a confession, but arrest still needs the witness; irrelevant evidence fails',()=>{
 let s=e.initial();const act=(...actions:Action[])=>{for(const a of actions)s=e.reduce(s,a)};
 act({type:'travel',city:'tropico'},{type:'visit',place:'tropico-workshop'},{type:'search',id:'tropico-workshop-banana-machine'});
 expect(s.treasure).toBe(false);expect(s.searched).not.toContain('tropico-workshop-banana-machine');
 act({type:'search',id:'tropico-workshop-plans'},{type:'talk',id:'alibi'},{type:'confront',clue:'search:tropico-workshop-plans'});
 expect(s.photo).toBe(true);expect(s.dossier.some(x=>x.id==='talk:monkey-bolt:admit')).toBe(true);expect(s.witness).toBe(false);
 act({type:'accuse',suspect:'monkey-bolt',justification:'photo'});expect(s.arrested).toBe(false);
 act({type:'travel',city:'snowflake'},{type:'visit',place:'arena'},{type:'search',id:'bench'},{type:'travel',city:'music-town'},{type:'visit',place:'music-workshop'},{type:'talk',id:'alibi'},{type:'search',id:'music-wings'});
 act({type:'talk',id:'admit'});expect(s.dossier.some(x=>x.id==='talk:maggie-wings:admit')).toBe(false);
 act({type:'confront',clue:'search:bench'});expect(s.dossier.some(x=>x.id==='talk:maggie-wings:admit')).toBe(false);
 act({type:'confront',clue:'search:music-wings'});expect(s.dossier.find(x=>x.id==='talk:maggie-wings:admit')?.uses).toContain('search:music-wings');
 const n=s.dossier.length;act({type:'confront',clue:'search:music-wings'});expect(s.dossier.length).toBe(n);
});
test('register only uses public collected filters and never marks guilt',()=>{
 const s=e.initial();expect(registryRows(world,'fr').length).toBe(world.residents.length);
 const filter=trailCase.searches.bench.clueSpec!.filter!;
 const rows=registryRows(world,'fr','',filter);expect(rows.map(r=>r.npc.id)).toEqual(['maggie-wings']);
 expect(registryRows(world,'fr','pie',filter)).toEqual(rows);expect(registryRows(world,'fr','inexistant',filter)).toHaveLength(0);
 expect(s.dossier.every(x=>!x.filter)).toBe(true);
});
test('new case persists initial briefing, clue relationships, and interview history in v3 saves',()=>{
 let s=reduce(initial(),{type:'reset',difficulty:'junior',caseId:trailCase.id});
 for(const a of [{type:'travel',city:'snowflake'},{type:'visit',place:'arena'},{type:'search',id:'bench'}] as Action[])s=reduce(s,a);
 const snap:Snapshot={state:s,started:true,lang:'fr',view:'place',panel:'notebook',destination:'snowflake',searchedObject:null,showHint:false};
 let raw='';const store={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v}};
 expect(writeSave(store,snap)).toBe(true);expect(readSave(store).snapshot).toEqual(snap);
});
test('a named witness can confront the inventor before finding the photograph; victory still needs the proof',()=>{
 let s=e.initial();const act=(...actions:Action[])=>{for(const a of actions)s=e.reduce(s,a)};
 act({type:'travel',city:'snowflake'},{type:'visit',place:'arena'},{type:'search',id:'bench'},{type:'travel',city:'music-town'},{type:'visit',place:'music-workshop'},{type:'talk',id:'alibi'},{type:'search',id:'music-wings'},{type:'confront',clue:'search:music-wings'});
 act({type:'travel',city:'tropico'},{type:'visit',place:'tropico-warehouse'},{type:'talk',id:'alibi'},{type:'search',id:'tropico-warehouse-ledger'},{type:'confront',clue:'search:tropico-warehouse-ledger'},{type:'visit',place:'tropico-workshop'},{type:'talk',id:'alibi'},{type:'confront',clue:'talk:banana-bob:admit'});
 expect(s.messages['monkey-bolt'].at(-2)?.text.fr).toContain('témoignage de Banana Bob');expect(s.dossier.find(x=>x.id==='talk:monkey-bolt:admit')?.uses).toContain('talk:banana-bob:admit');expect(s.photo).toBe(false);
 act({type:'search',id:'tropico-workshop-banana-machine'},{type:'accuse',suspect:'monkey-bolt',justification:'photo'});expect(e.won(s)).toBe(false);
 act({type:'search',id:'tropico-workshop-plans'},{type:'accuse',suspect:'monkey-bolt',justification:'photo'});expect(e.won(s)).toBe(true);
});
test('public registry criteria refine a clue without changing its scope',()=>{
 const criterion=trailCase.searches.bench.clueSpec!.filter!;
 expect(registryRows(world,'fr','',criterion,{city:'music-town',species:'magpie'}).map(r=>r.npc.id)).toEqual(['maggie-wings']);
 expect(registryRows(world,'fr','',criterion,{city:'snowflake'})).toHaveLength(0);
});
test('registry can intersect a broad animal family and a town without identifying guilt',()=>{
 const birds=registryRows(world,'fr','',undefined,{group:'bird',city:'music-town'});
 expect(birds.length).toBeGreaterThan(1);expect(birds.map(r=>r.npc.id)).toContain('maggie-wings');
 expect(registryRows(world,'fr','',undefined,{group:'bird',species:'magpie',city:'music-town'}).map(r=>r.npc.id)).toEqual(['maggie-wings']);
});
