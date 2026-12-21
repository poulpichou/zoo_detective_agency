import {expect,test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {createEngine,initial,reduce,type State,type Action} from '../engine/game';
import {harmonicaCase} from '../cases/harmonica';
import {validateCase} from '../cases/solver';
import {world} from '../world/content';
import {investigationGuidance} from './investigationGuidance';
import {Dialogue} from './Dialogue';
import {CaseFile} from './CaseFile';
import {TravelJournal,travelJournal,journalPages} from './TravelJournal';
import {readSave,writeSave,type Snapshot} from '../engine/save';
import {alibiReply,rumourReply,objectionReply} from '../dialogue/replies';
const e=createEngine(world,harmonicaCase);
const html=(s:State)=>renderToStaticMarkup(<Dialogue state={s} lang="en" onAction={()=>{}} onClose={()=>{}} onAccuse={()=>{}} onSearch={()=>{}} onHelp={()=>{}} speechAvailable={false} onSpeak={()=>{}} onStopSpeech={()=>{}}/>);
test('Junior suggests the natural opening question, never an early accusation; Expert does not highlight',()=>{
 let s=e.initial();s=e.reduce(s,{type:'travel',city:'main-street'});s=e.reduce(s,{type:'visit',place:'main-street-high-top-shoe-store'});
 expect(investigationGuidance(s).suggested.has('request')).toBe(true);
 expect(html(s)).toContain('class=" guided-choice"');expect(html(s)).toContain('Did you see the thief?');expect(html(s)).not.toContain('Accuse this character');
 expect(html(s)).toContain('Thank you, goodbye!');expect(html({...s,difficulty:'expert'})).not.toContain('guided-choice');
 s=e.reduce(s,{type:'talk',id:'request'});expect(investigationGuidance(s).suggested.has('repair')).toBe(true);
});
test('Wrong Notes has a visible confession → search → accuse → victory sequence',()=>{
 for(const difficulty of ['junior','expert'] as const){
  let s:State={...e.initial(difficulty),bag:{}};
  const plan=validateCase(world,harmonicaCase).solutions[difficulty]!;
  for(const a of plan.actions){
   if(a.type==='accuse'){
    expect(investigationGuidance(s).canAccuse).toBe(true);expect(investigationGuidance(s).confession).toBeTruthy();expect(html(s)).toContain('Accuse this character');
    s=e.reduce(s,{...a,justification:'confession'});expect(e.won(s)).toBe(true);continue;
   }
   s=e.reduce(s,a);
   if(a.type==='confront'){expect(investigationGuidance(s).canAccuse).toBe(false);expect(investigationGuidance(s).treasureProp?.id).toBe('pirate-ship-captains-cabin-map');expect(html(s)).toContain('Search:');expect(e.reduce(s,{type:'accuse',suspect:'pirate-captain',justification:'confession'})).toBe(s)}
  }
  expect(e.won(s)).toBe(true);
 }
});
test('background interviews and failed objections are varied, bilingual and deterministic',()=>{
 expect(new Set(world.residents.map(n=>alibiReply(n).en)).size).toBeGreaterThanOrEqual(9);
 expect(new Set(world.residents.map(n=>rumourReply(n).en)).size).toBeGreaterThanOrEqual(7);
 const npc=world.residents[0];expect(new Set(Array.from({length:7},(_,i)=>objectionReply(npc,i).en)).size).toBe(7);
 expect(alibiReply(npc)).toEqual(alibiReply(npc));
});
test('travel diary keeps important entries in chronological pages, and can save independently',()=>{
 let s=reduce(initial(),{type:'reset',difficulty:'junior',caseId:harmonicaCase.id});
 const actions:Action[]=[{type:'travel',city:'main-street'},{type:'visit',place:'main-street-high-top-shoe-store'},{type:'talk',id:'request'},{type:'talk',id:'generic:day'},{type:'travel',city:'tropico'}];
 for(const a of actions)s=reduce(s,a);
 const log=travelJournal(s);expect(log.map(l=>l.kind)).toEqual(['travel','interview','travel']);
 expect(log.at(-1)?.text.en).toContain('warm here');expect(journalPages(log,'en',100).flat()).toEqual(log);
 expect(renderToStaticMarkup(<TravelJournal state={s} lang="en"/>).match(/class="journal-page"/g)).toHaveLength(2);
 const notebook=renderToStaticMarkup(<CaseFile state={s} lang="en" onAction={()=>{}} onRegister={()=>{}} atLocation={false}/>);
 expect(notebook).not.toContain('notebook-toolbar');expect(notebook).toContain('Squeaky shoes');
 let raw='';const storage={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v}};
 const snap:Snapshot={state:s,started:true,lang:'en',view:'city',panel:'journal',destination:'tropico',searchedObject:null,showHint:false};
 expect(writeSave(storage,snap)).toBe(true);expect(readSave(storage).snapshot).toEqual(snap);
});
