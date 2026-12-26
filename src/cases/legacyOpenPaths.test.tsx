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
 test('Pickle trail: early records persist but confession needs the shipment context ('+d+')',()=>{
  const p=play(trailCase,d);p.inspect('tropico-workshop-plans');p.talk('monkey-bolt','alibi');expect(p.s().photo).toBe(false);p.inspect('tropico-warehouse-ledger');p.inspect('music-wings');
  p.talk('banana-bob','alibi');p.confront('banana-bob','search:tropico-warehouse-ledger');expect(p.s().witness).toBe(false);
  p.inspect('bench');p.talk('maggie-wings','alibi');p.confront('maggie-wings','search:music-wings');p.talk('banana-bob','alibi');p.confront('banana-bob','search:tropico-warehouse-ledger');p.talk('monkey-bolt','alibi');p.inspect('tropico-workshop-plans');p.confront('monkey-bolt','search:tropico-workshop-plans');p.finish('tropico-workshop-banana-machine');
 });
 test('Banana: records can precede the picture, but the specific witness interview needs context ('+d+')',()=>{
  const p=play(goldenBananaCase,d);p.talk('sir-longlegs','sighting');expect(p.s().witness).toBe(false);p.inspect('music-registration');p.inspect('tropico-warehouse-scale');expect(potentialClue(dossierCatalog(world,goldenBananaCase),p.s().dossier,'search:music-registration')).toBe(true);
  p.inspect('tropico-warehouse-ledger');p.talk('sir-longlegs','sighting');expect(p.s().witness).toBe(true);p.talk('maestro-peacock','alibi');p.confront('maestro-peacock','talk:sir-longlegs:sighting');expect(p.has('talk:maestro-peacock:admit')).toBe(false);
  p.inspect('music-ticket-booth');p.talk('melody','rehearsal');p.inspect('music-music');p.confront('maestro-peacock','search:music-music');p.finish('music-balconies');
 });
 test('Corn: generic ledger early, cook needs the anonymous crate route ('+d+')',()=>{
  const p=play(stoneCornCase,d);p.inspect('stoneworks-architects-pavilion-plan');p.talk('bearstone-sacred_cook','request');p.help('bearstone-sacred_cook','soup',['bread','mushroom']);expect(p.s().witness).toBe(false);
  p.inspect('acropolis-temple-of-the-sun-altar');p.talk('bearstone-architect','read');p.talk('bearstone-crane_mechanic','load');p.talk('bearstone-sacred_cook','request');p.help('bearstone-sacred_cook','soup',['bread','mushroom']);expect(p.s().witness).toBe(true);
  p.talk('bearstone-grand_oracle','alibi');p.confront('bearstone-grand_oracle','talk:bearstone-sacred_cook:soup');p.finish('pilgrim-village-circle-of-five-statues');
 });
 test('Wrong Notes: club introduction requires Finn, craft, gift and corroboration ('+d+')',()=>{
  const p=play(harmonicaCase,d);p.talk('maggie-wings','request');p.help('maggie-wings','craft',['harmonica','feather']);expect(p.s().bag['flying-harmonica']).toBeUndefined();
  p.help('finn-highstep','repair',['thread','needle','scissors']);p.talk('maggie-wings','request');p.help('maggie-wings','craft',['harmonica','feather']);expect(p.s().bag['flying-harmonica']).toBe(1);
  p.talk('pirate-tavern_keeper','request');p.obtain('pineapple');p.talk('pirate-tavern_keeper','juice');p.talk('pirate-tavern_keeper','invite');p.talk('pirate-captain','alibi');p.confront('pirate-captain','talk:pirate-tavern_keeper:invite');expect(p.has('talk:pirate-captain:admit')).toBe(false);p.talk('pirate-lookout','gulls');p.confront('pirate-captain','talk:pirate-tavern_keeper:invite');p.finish('pirate-ship-captains-cabin-map');
 });
}
test('six reusable document forms retain bilingual text and original pickle photo has a reconstructed subject',()=>{
 const forms=new Set<string>();for(const c of [trailCase,stoneCornCase,goldenBananaCase,goldenEggCase])for(const e of dossierCatalog(world,c)){const a=e.artifact;if(a?.type==='document'&&a.style){forms.add(a.style);for(const lang of ['fr','en'] as const){const html=renderToStaticMarkup(<ClueArtifact artifact={a} lang={lang}/>);expect(html).toContain('form-'+a.style);expect(html).toContain(a.title[lang]);}}}
 expect(forms.size).toBe(6);expect(goldenPickle.searches.bench.clueSpec?.artifact?.type).toBe('photo');
});
