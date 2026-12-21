import {expect,test} from 'vitest';
import {harmonicaCase} from './harmonica';
import {world} from '../world/content';
import {createEngine,type State,type Action} from '../engine/game';
import {validateCase} from './solver';
import {encyclopediaCities} from '../world/encyclopedia';
import {atlasCities} from '../world/atlas';
import {readSave,writeSave,type Snapshot} from '../engine/save';
const e=createEngine(world,harmonicaCase);
test('both difficulties solve the new chain from an empty bag with two item tasks, a gift, testimony and one confrontation',()=>{
 const result=validateCase(world,harmonicaCase);expect(result.issues).toEqual([]);expect(result.ok).toBe(true);
 for(const d of ['junior','expert'] as const){const plan=result.solutions[d]!;let s:State={...e.initial(d),bag:{},turn:1000};for(const a of plan.actions)s=e.reduce(s,a);expect(e.won(s)).toBe(true);expect(plan.actions.filter(a=>a.type==='help')).toHaveLength(2);expect(plan.actions.filter(a=>a.type==='confront')).toHaveLength(1);expect(s.bag.needle).toBe(1);expect(s.bag.scissors).toBe(1);expect(s.bag.harmonica).toBe(1);expect(s.bag['flying-harmonica']).toBe(1);expect(s.bag.pineapple||0).toBe(0);expect(s.dossier.some(e=>e.id==='talk:pirate-tavern_keeper:invite')).toBe(true)}
});
test('wrong combinations do not consume resources or unlock evidence; tools cannot be dropped or given',()=>{
 let s:State={...e.initial(),bag:{needle:1,scissors:1,thread:1,apple:1}};
 const act=(...actions:Action[])=>{for(const a of actions)s=e.reduce(s,a)};
 act({type:'travel',city:'main-street'},{type:'visit',place:'main-street-high-top-shoe-store'});
 const bag=s.bag;act({type:'drop',item:'needle'},{type:'gift',item:'needle'},{type:'talk',id:'repair'},{type:'help',id:'repair',items:['needle','scissors','apple']});expect(s.bag).toEqual(bag);expect(s.asked['finn-highstep']).not.toContain('repair');
 act({type:'help',id:'repair',items:['needle','scissors','thread']});expect(s.asked['finn-highstep']).toContain('repair');expect(s.bag.needle).toBe(1);expect(s.bag.scissors).toBe(1);expect(s.bag.thread).toBeUndefined();
});
test('renewable supplies cap at three and can be recollected after use; three snacks unlock a hint',()=>{
 let s:State={...e.initial(),bag:{}};
 const act=(...actions:Action[])=>{for(const a of actions)s=e.reduce(s,a)};
 act({type:'travel',city:'pirate-village'},{type:'visit',place:'pirate-village-tavern'},{type:'search',id:'pirate-village-tavern-counter'});
 for(let i=0;i<6;i++)act({type:'collect',id:'pirate-village-tavern-counter'});
 expect(s.bag.pineapple).toBe(3);
 for(let i=0;i<3;i++)act({type:'eat',item:'pineapple'});
 expect(s.lucidity).toBe(0);expect(s.insight?.fr).toContain('grand magasin');expect(s.bag.pineapple).toBeUndefined();
 act({type:'collect',id:'pirate-village-tavern-counter'});expect(s.bag.pineapple).toBe(1);
 let raw='';const store={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v}};
 const snap:Snapshot={state:s,started:true,lang:'fr',view:'place',panel:'backpack',destination:'pirate-village',searchedObject:null,showHint:false};expect(writeSave(store,snap)).toBe(true);expect(readSave(store).snapshot).toEqual(snap);
});
test('each atlas town has distinct bilingual public lore',()=>{expect(encyclopediaCities).toHaveLength(atlasCities.length);expect(new Set(encyclopediaCities.map(c=>c.lore.fr)).size).toBe(atlasCities.length);expect(encyclopediaCities.every(c=>c.lore.en.length>20)).toBe(true)});
