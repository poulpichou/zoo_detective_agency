import {describe,test,expect} from 'vitest';
import {world} from '../world/content';
import {authoredCases,resolveCase} from './index';
import {goldenHatCase} from './goldenHat';
import {goldenFishyCase} from './goldenFishy';
import {goldenThorCase} from './goldenThor';
import {goldenBookCase} from './goldenBook';
import {goldenEggCase} from './goldenEgg';
import {missionTreasuresV6,authoredTreasures} from './treasures';
import {validateCase} from './solver';
import {createEngine,type Action,type State} from '../engine/game';
import {dossierCatalog} from './dossier';
import {collection} from '../engine/inventory';
import type {CaseDefinition,Difficulty} from './model';
const cases=[goldenHatCase,goldenFishyCase,goldenThorCase,goldenBookCase,goldenEggCase];
const difficulties=['junior','expert'] as const;
function play(c:CaseDefinition,difficulty:Difficulty){
 const e=createEngine(world,c);let s:State={...e.initial(difficulty,42),bag:{},trust:Object.fromEntries(world.residents.map(n=>[n.id,-3]))};
 const act=(a:Action)=>{s=e.reduce(s,a);return s};
 const has=(id:string)=>s.dossier.some(x=>x.id===id);
 const go=(place:string,npc?:string)=>{const p=world.places.find(x=>x.id===place)!;if(s.city!==p.city)act({type:'travel',city:p.city});act({type:'visit',place});if(npc)act({type:'selectNpc',npc})};
 const obtain=(item:string)=>{if(s.bag[item])return;const p=world.props.find(x=>c.itemSources?.[x.id]===item)||world.props.find(x=>collection(world,c,x)?.itemId===item)!;go(p.place);act({type:'search',id:p.id});act({type:'collect',id:p.id});expect(s.bag[item]).toBeGreaterThan(0)};
 const complete=(id:string)=>{
  if(has(id))return;
  if(id===c.elimination?.conclusion.id){complete(c.elimination.openingClue);for(const x of c.elimination.candidates)if(x.alibiClue)complete(x.alibiClue);act({type:'deduce',suspect:c.culprit})}
  else if(id.startsWith('search:')){
   const prop=id.slice(7),r=c.searches[prop];for(const d of r.requiresClues||[])complete(d);go(world.props.find(p=>p.id===prop)!.place);act({type:'search',id:prop});
  }else{
   const [,npc,key]=id.split(':'),r=c.dialogues[npc].find(x=>x.id===key)!;for(const d of r.requiresClues||[])complete(d);
   if(r.gift)obtain(r.gift);for(const item of r.task?.items||[])obtain(item);
   go(world.places.find(p=>p.residents.includes(npc))!.id,npc);
   if(r.task){const before=JSON.stringify(s.bag);act({type:'help',id:key,items:[]});expect(JSON.stringify(s.bag)).toBe(before);expect(has(id)).toBe(false);act({type:'help',id:key,items:r.task.items})}
   else if(r.confrontWith){const irrelevant=c.opening!.id;act({type:'confront',clue:irrelevant});expect(has(id)).toBe(false);act({type:'confront',clue:r.confrontWith[0]})}
   else act({type:'talk',id:key});
  }
  expect(has(id),id).toBe(true);
 };
 return {act,complete,go,has,state:()=>s,reload:()=>{s=JSON.parse(JSON.stringify(s)) as State},e};
}
describe('five authored family investigations',()=>{
 test('stable legacy treasure codes and new catalogue',()=>{expect(missionTreasuresV6).toHaveLength(12);expect(authoredTreasures).toHaveLength(16);expect(authoredTreasures[12]?.name).toBe('Golden Hat');expect(authoredTreasures.slice(13).map(t=>t.name)).toEqual(['Emerald Wind-up Turtle','Ivory Dinosaur','Precious Reindeer Herd']);expect(authoredTreasures.slice(13).every(t=>t.description.fr&&t.description.en&&t.image.endsWith('.webp'))).toBe(true);expect(authoredCases).toHaveLength(11)});
 for(const c of cases)test(c.id+' validates and solves in both modes from an empty bag',()=>{
  const result=validateCase(world,c,42);expect(result.issues).toEqual([]);expect(result.ok).toBe(true);expect(resolveCase(c.id)).toBe(c);
  const catalogue=dossierCatalog(world,c);expect(catalogue.length).toBeGreaterThanOrEqual(12);expect(catalogue.every(x=>x.title?.fr&&x.title.en&&x.text.fr&&x.text.en)).toBe(true);
  for(const d of difficulties)expect(result.solutions[d]?.status).toBe('solved');
 });
 for(const c of cases)for(const d of difficulties)test(c.id+' '+d+' protects recovery and supports confession ending',()=>{
  const p=play(c,d),[cache]=Object.entries(c.searches).find(([,r])=>r.grants==='treasure')!;
  p.go(world.props.find(x=>x.id===cache)!.place);p.act({type:'search',id:cache});expect(p.state().treasure).toBe(false);
  p.go(world.places.find(x=>x.residents.includes(c.culprit))!.id,c.culprit);p.act({type:'accuse',suspect:c.culprit,justification:'confession'});expect(p.state().arrested).toBe(false);
  if(c.elimination){p.complete(c.elimination.openingClue);p.act({type:'deduce',suspect:c.culprit});expect(p.has(c.elimination.conclusion.id)).toBe(false);}
  p.complete('search:'+cache);p.reload();expect(p.state().treasure).toBe(true);
  p.go(world.places.find(x=>x.residents.includes(c.culprit))!.id,c.culprit);
  if(c.analyses?.photo&&d==='expert'){p.act({type:'accuse',suspect:c.culprit,justification:'confession'});expect(p.state().arrested).toBe(false);p.act({type:'analyse',evidence:'photo',option:1});expect(p.state().verified).not.toContain('photo');p.act({type:'analyse',evidence:'photo',option:c.analyses.photo.correct})}
  p.act({type:'accuse',suspect:c.culprit,justification:'confession'});expect(p.e.won(p.state())).toBe(true);
 });
 for(const c of [goldenHatCase,goldenEggCase])for(const reverse of [false,true])test(c.id+' parallel branch order '+reverse,()=>{
  const p=play(c,'expert'),m=c.parallelLeads!,leads=m.leads.map(l=>l.entry);if(reverse)leads.reverse();
  p.complete(leads[0]);expect(p.has(leads[1])).toBe(false);p.reload();p.complete(leads[1]);expect(leads.every(p.has)).toBe(true);
  const [cache]=Object.entries(c.searches).find(([,r])=>r.grants==='treasure')!;p.complete('search:'+cache);
  p.go(world.places.find(x=>x.residents.includes(c.culprit))!.id,c.culprit);if(c.analyses?.photo)p.act({type:'analyse',evidence:'photo',option:c.analyses.photo.correct});
  p.act({type:'accuse',suspect:c.culprit,justification:'confession'});expect(p.e.won(p.state())).toBe(true);
 });
});
