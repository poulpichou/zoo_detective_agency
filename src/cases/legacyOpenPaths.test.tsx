import {expect,test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {world} from '../world/content';
import {createEngine,type State,type Action} from '../engine/game';
import {collection} from '../engine/inventory';
import type {CaseDefinition} from './model';
import {trailCase} from './trail';
import {goldenBananaCase} from './goldenBanana';
import {stoneCornCase} from './stoneCorn';
import {harmonicaCase} from './harmonica';
import {goldenEggCase} from './goldenEgg';
import {goldenPickle} from './goldenPickle';
import {ClueArtifact} from '../ui/ClueArtifact';
import {dossierCatalog,potentialClue} from './dossier';
function play(c:CaseDefinition,d:'junior'|'expert'){
 const e=createEngine(world,c);let s:State={...e.initial(d),bag:{}};
 const act=(a:Action)=>{s=e.reduce(s,a)};
 const go=(place:string,npc?:string)=>{const p=world.places.find(p=>p.id===place)!;if(s.city!==p.city)act({type:'travel',city:p.city});act({type:'visit',place});if(npc)act({type:'selectNpc',npc})};
 const visitNpc=(npc:string)=>go(world.places.find(p=>p.residents.includes(npc))!.id,npc);
 const talk=(npc:string,id:string)=>{visitNpc(npc);act({type:'talk',id})};
 const inspect=(prop:string)=>{go(world.props.find(x=>x.id===prop)!.place);act({type:'search',id:prop})};
 const obtain=(item:string)=>{const p=world.props.find(x=>c.itemSources?.[x.id]===item)||world.props.find(x=>collection(world,c,x)?.itemId===item)!;inspect(p.id);act({type:'collect',id:p.id});expect(s.bag[item]).toBeGreaterThan(0)};
 const help=(npc:string,id:string,items:string[])=>{for(const item of items)obtain(item);visitNpc(npc);act({type:'help',id,items})};
 const confront=(npc:string,clue:string)=>{visitNpc(npc);act({type:'confront',clue})};
 const finish=(prop:string)=>{inspect(prop);visitNpc(c.culprit);if(d==='expert'&&c.analyses?.photo)act({type:'analyse',evidence:'photo',option:c.analyses.photo.correct});act({type:'accuse',suspect:c.culprit,justification:'confession'});expect(e.won(s)).toBe(true)};
 return {e,act,go,visitNpc,talk,inspect,obtain,help,confront,finish,s:()=>s,has:(id:string)=>s.dossier.some(x=>x.id===id)};
}
for(const d of ['junior','expert'] as const){
 test('Pickle trail: inventor and warehouse first, no forced visit to Maggie or Snowflake ('+d+')',()=>{
  const p=play(trailCase,d);p.inspect('tropico-workshop-plans');p.talk('monkey-bolt','alibi');p.confront('monkey-bolt','search:tropico-workshop-plans');expect(p.has('talk:monkey-bolt:admit')).toBe(true);
  p.inspect('tropico-warehouse-ledger');p.talk('banana-bob','alibi');p.confront('banana-bob','search:tropico-warehouse-ledger');
  expect(p.e.hint(p.s()).en).not.toMatch(/Snowflake|Maggie/);p.finish('tropico-workshop-banana-machine');expect(p.has('search:bench')).toBe(false);expect(p.has('talk:maggie-wings:admit')).toBe(false);
 });
 test('Banana: honest witness before photograph; register and booking optional ('+d+')',()=>{
  const p=play(goldenBananaCase,d);p.talk('sir-longlegs','sighting');expect(p.s().witness).toBe(true);expect(potentialClue(dossierCatalog(world,goldenBananaCase),p.s().dossier,'talk:sir-longlegs:sighting')).toBe(true);
  p.confront('maestro-peacock','talk:sir-longlegs:sighting');expect(p.s().feedback?.en).toContain('explain my side');p.talk('maestro-peacock','alibi');p.confront('maestro-peacock','talk:sir-longlegs:sighting');p.inspect('tropico-warehouse-ledger');p.finish('music-balconies');expect(p.has('search:music-registration')).toBe(false);expect(p.has('search:music-ticket-booth')).toBe(false);
 });
 test('Corn: cook first, without reading the anonymous note or finding architect ('+d+')',()=>{
  const p=play(stoneCornCase,d);expect(p.e.missingItems(p.s())).toEqual([]);p.talk('bearstone-sacred_cook','request');p.help('bearstone-sacred_cook','soup',['bread','mushroom']);expect(p.s().witness).toBe(true);
  expect(p.e.hint(p.s()).en).toMatch(/Grand Oracle/);p.talk('bearstone-grand_oracle','alibi');p.confront('bearstone-grand_oracle','talk:bearstone-sacred_cook:soup');p.finish('pilgrim-village-circle-of-five-statues');expect(p.has('search:acropolis-temple-of-the-sun-altar')).toBe(false);
 });
 test('Wrong Notes: Maggie first, secret club still needs musical pass and gift ('+d+')',()=>{
  const p=play(harmonicaCase,d);expect(p.e.missingItems(p.s())).toEqual([]);p.talk('pirate-tavern_keeper','invite');expect(p.s().witness).toBe(false);
  p.talk('maggie-wings','request');expect(p.e.missingItems(p.s())).toContain('harmonica');p.help('maggie-wings','craft',['harmonica','feather']);expect(p.s().bag['flying-harmonica']).toBe(1);
  p.talk('pirate-tavern_keeper','request');p.obtain('pineapple');p.talk('pirate-tavern_keeper','juice');p.talk('pirate-tavern_keeper','invite');p.talk('pirate-captain','alibi');p.confront('pirate-captain','talk:pirate-tavern_keeper:invite');p.finish('pirate-ship-captains-cabin-map');expect(p.has('talk:finn-highstep:repair')).toBe(false);
 });
}
test('six reusable document forms retain bilingual text and original pickle photo has a reconstructed subject',()=>{
 const forms=new Set<string>();for(const c of [trailCase,stoneCornCase,goldenBananaCase,goldenEggCase])for(const e of dossierCatalog(world,c)){const a=e.artifact;if(a?.type==='document'&&a.style){forms.add(a.style);for(const lang of ['fr','en'] as const){const html=renderToStaticMarkup(<ClueArtifact artifact={a} lang={lang}/>);expect(html).toContain('form-'+a.style);expect(html).toContain(a.title[lang]);}}}
 expect(forms.size).toBe(6);expect(goldenPickle.searches.bench.clueSpec?.artifact?.type).toBe('photo');
});
