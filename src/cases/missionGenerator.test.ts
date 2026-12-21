import {expect,test} from 'vitest';
import {generateCase,caseCode,parseCaseCode} from './generator';
import {validateCase} from './solver';
import {createEngine} from '../engine/game';
import {world} from '../world/content';
import {validSnapshot} from '../engine/save';
test('V5 generates two genuine independent branches, both templates and all current treasures',()=>{
 const cases=Array.from({length:70},(_,seed)=>generateCase(world,seed,5)!);
 expect(new Set(cases.map(c=>c.treasure.name))).toEqual(new Set(['Golden Pickle','Golden Corn','Golden Flying Harmonica','Golden Banana','Golden Lama','Golden Fishy','Golden Spaceship']));
 expect(cases.some(c=>c.requirements.junior.includes('photo'))).toBe(true);expect(cases.some(c=>!c.requirements.junior.includes('photo'))).toBe(true);
 for(const [seed,c] of cases.entries()){
  expect(generateCase(world,seed,5)).toEqual(c);expect(parseCaseCode(c.id)).toBe(seed);expect(c.id).toBe(caseCode(seed,5));
  const valid=validateCase(world,c,seed);expect(valid.issues,c.id).toEqual([]);expect(valid.ok).toBe(true);
  for(const difficulty of ['junior','expert'] as const){const engine=createEngine(world,c);let s=engine.initial(difficulty,seed);for(const a of valid.solutions[difficulty]!.actions)s=engine.reduce(s,a);expect(engine.won(s),c.id).toBe(true);}
 }
});
test('parallel paths available in either order and premature confrontation cannot grant confession',()=>{
 for(const seed of [0,1,2,3]){
  const c=generateCase(world,seed,5)!,e=createEngine(world,c),proof=Object.keys(c.searches).find(id=>c.searches[id].grants!=='treasure')!,witness=Object.keys(c.dialogues).find(id=>id!==c.culprit)!,p=world.props.find(p=>p.id===proof)!,wp=world.places.find(p=>p.residents.includes(witness))!,cp=world.places.find(p=>p.residents.includes(c.culprit))!;
  for(const order of ['witness-first','proof-first']){
   let s=e.initial('junior',seed);s=e.reduce(s,{type:'travel',city:c.startCity});
   const collect=()=>{s=e.reduce(s,{type:'visit',place:p.place});s=e.reduce(s,{type:'search',id:proof})};
   const ask=()=>{s=e.reduce(s,{type:'visit',place:wp.id});s=e.reduce(s,{type:'selectNpc',npc:witness});s=e.reduce(s,{type:'talk',id:'witness'})};
   const first=order==='witness-first'?ask:collect,second=order==='witness-first'?collect:ask;
   first();expect(c.parallelLeads!.leads.filter(l=>s.dossier.some(d=>d.id===l.entry))).toHaveLength(1);
   s=e.reduce(s,{type:'visit',place:cp.id});s=e.reduce(s,{type:'selectNpc',npc:c.culprit});expect(e.availableChoices(s).some(q=>q.id==='alibi'||q.id==='admit')).toBe(false);
   expect(validSnapshot({state:s,started:true,view:'place',lang:'en',panel:'notebook',destination:s.city,searchedObject:null,showHint:false})).toBe(true);
   second();expect(c.parallelLeads!.leads.filter(l=>s.dossier.some(d=>d.id===l.entry))).toHaveLength(2);
   s=e.reduce(s,{type:'visit',place:cp.id});s=e.reduce(s,{type:'selectNpc',npc:c.culprit});expect(e.availableChoices(s).some(q=>q.id==='alibi')).toBe(true);
   s=e.reduce(s,{type:'talk',id:'alibi'});s=e.reduce(s,{type:'confront',clue:c.parallelLeads!.leads[0].entry});expect(s.dossier.some(d=>d.id.endsWith(':admit'))).toBe(true);
   const treasure=world.props.find(p=>c.searches[p.id]?.grants==='treasure')!;s=e.reduce(s,{type:'visit',place:treasure.place});s=e.reduce(s,{type:'search',id:treasure.id});s=e.reduce(s,{type:'visit',place:cp.id});s=e.reduce(s,{type:'selectNpc',npc:c.culprit});s=e.reduce(s,{type:'accuse',suspect:c.culprit,justification:'confession'});expect(e.won(s)).toBe(true);
  }
 }
});
test('V6 expands the treasure pool and only sometimes uses independent branches',()=>{
 const cases=Array.from({length:100},(_,seed)=>generateCase(world,seed,6)!);
 const parallel=cases.filter(c=>c.parallelLeads).length;
 expect(parallel).toBeGreaterThan(15);expect(parallel).toBeLessThan(55);
 expect(new Set(cases.map(c=>c.treasure.name)).size).toBe(12);
 expect(cases.filter(c=>Object.values(c.searches).some(r=>r.requiresClues?.some(id=>id.startsWith('talk:')&&id.endsWith(':witness')))).length).toBeGreaterThan(15);
 for(const [seed,c] of cases.entries()){
  expect(c.id).toBe(caseCode(seed,6));expect(parseCaseCode(c.id)).toBe(seed);expect(generateCase(world,seed,6)).toEqual(c);
  const proof=Object.keys(c.searches).find(id=>c.searches[id].grants!=='treasure')!,witness=Object.keys(c.dialogues).find(id=>id!==c.culprit)!;
  const proofFirst=c.dialogues[witness][0].requiresClues?.includes('search:'+proof),witnessFirst=c.searches[proof].requiresClues?.includes('talk:'+witness+':witness');
  expect(Number(Boolean(proofFirst))+Number(Boolean(witnessFirst))).toBe(c.parallelLeads?0:1);
  const valid=validateCase(world,c,seed);expect(valid.issues,c.id).toEqual([]);expect(valid.ok).toBe(true);
  for(const difficulty of ['junior','expert'] as const){const engine=createEngine(world,c);let s=engine.initial(difficulty,seed);for(const a of valid.solutions[difficulty]!.actions)s=engine.reduce(s,a);expect(engine.won(s),c.id).toBe(true);}
 }
});
