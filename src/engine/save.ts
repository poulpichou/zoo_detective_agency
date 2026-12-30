import {sandWorld} from '../world/sandWorld';
import {pirateRegion} from '../world/pirateRegion';
import {bearstone} from '../world/bearstone';
import {newCities} from '../world/newCities';
import {dossierCatalog,dialogueId,searchId} from '../cases/dossier';
import {engineFor,type State} from './game';
import {initialTrust,clampTrust,giftReaction} from '../dialogue/library';
import {world} from '../world/content';
import {parseCaseCode} from '../cases/caseCodes';
import {activeCase,resolveCase,EXPLORATION_ID} from '../cases/index';
import {itemById} from '../world/items';
import type {Language,Copy} from '../world/model';
export const SAVE_KEY='zda.save',EXPLORATION_SAVE_KEY='zda.exploration',SESSION_KEY='zda.session';
export type Session='case'|'explore';
const keyFor=(session:Session)=>session==='explore'?EXPLORATION_SAVE_KEY:SAVE_KEY;
export type SavedView='world'|'city'|'place';
export type SavedPanel='start'|'travel'|'talk'|'detective'|'backpack'|'notebook'|'journal'|'registry'|'briefing'|'search'|'accuse'|'settings'|'hq'|null;
export type Snapshot={state:State;started:boolean;view:SavedView;lang:Language;panel:SavedPanel;destination:string;searchedObject:string|null;showHint:boolean};
type StorageLike=Pick<Storage,'getItem'|'setItem'>;
const obj=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const count=(x:unknown):x is number=>Number.isSafeInteger(x)&&Number(x)>=0;
const text=(x:unknown):x is Copy=>obj(x)&&typeof x.fr==='string'&&typeof x.en==='string';
const strings=(x:unknown,ids:string[]):boolean=>Array.isArray(x)&&x.every(v=>typeof v==='string'&&ids.includes(v));
const bag=(x:unknown):boolean=>obj(x)&&Object.entries(x).every(([id,n])=>Object.hasOwn(itemById,id)&&!itemById[id].permanent&&count(n)&&n>0);
const cities=world.cities.map(x=>x.id),places=world.places.map(x=>x.id),npcs=world.residents.map(x=>x.id),props=world.props.map(x=>x.id);
export function validSnapshot(x:unknown):x is Snapshot{
 if(!obj(x)||!obj(x.state))return false;
 const s=x.state;
 const definition=typeof s.caseId==='string'?resolveCase(s.caseId):null;
 if(!definition||definition.id!==s.caseId)return false;
 const generatedSeed=parseCaseCode(definition.id);if(generatedSeed!==null&&s.seed!==generatedSeed)return false;
 const rules=engineFor(definition.id)!;
 const catalog=dossierCatalog(world,definition);
 if(!Array.isArray(s.dossier)||!s.dossier.every(e=>obj(e)&&catalog.some(c=>c.id===e.id)&&text(e.text)&&cities.includes(String(e.city))&&places.includes(String(e.place))&&(e.turn===null||count(e.turn))&&(e.uses===undefined||strings(e.uses,catalog.map(c=>c.id))))||!obj(s.marks)||!Object.entries(s.marks).every(([id,m])=>catalog.some(c=>c.id===id)&&['accepted','uncertain','discarded'].includes(String(m)))||!strings(s.verified,['photo','treasure','witness']))return false;
 if(s.lucidity!==undefined&&(!count(s.lucidity)||s.lucidity>2)||s.insight!==undefined&&s.insight!==null&&!text(s.insight))return false;
 if(!count(s.turn)||!count(s.seed)||!['junior','expert'].includes(String(s.difficulty))||!bag(s.bag)||!obj(s.dropped)||!Object.entries(s.dropped).every(([id,b])=>places.includes(id)&&bag(b)))return false;
 if(!['arrived','photo','treasure','witness','arrested'].every(k=>typeof s[k]==='boolean')||!strings(s.searched,props)||!strings(s.collected,props)||!(s.feedback===null||text(s.feedback))||!Array.isArray(s.clues)||!s.clues.every(text)||!Array.isArray(s.log)||!s.log.every(l=>obj(l)&&count(l.turn)&&text(l.text)&&(l.journal===undefined||(obj(l.journal)&&['travel','interview','clue','milestone'].includes(String(l.journal.kind))&&text(l.journal.text)))))return false;
 if(!obj(s.messages)||!obj(s.asked)||!obj(s.trust)||!obj(s.socialDone))return false;
 const trust=s.trust,social=s.socialDone;
 if(!npcs.every(id=>Number.isInteger(trust[id])&&Number(trust[id])>=-3&&Number(trust[id])<=5&&strings(social[id],['trade','service'])))return false;
 const messages=s.messages,asked=s.asked;
 if(!npcs.every(id=>Array.isArray(messages[id])&&(messages[id] as unknown[]).every(m=>obj(m)&&['npc','detective'].includes(String(m.speaker))&&text(m.text))&&strings(asked[id],rules.dialogueRules(id).map(d=>d.id))))return false;
 if(!(s.city===null||cities.includes(String(s.city)))||!(s.place===null||world.places.some(p=>p.id===s.place&&p.city===s.city))||!(s.npc===null||world.places.some(p=>p.id===s.place&&p.residents.includes(String(s.npc))))||s.arrived!==(s.city!==null))return false;
 return typeof x.started==='boolean'&&['world','city','place'].includes(String(x.view))&&(x.view!=='city'||s.city!==null)&&(x.view!=='place'||s.place!==null)&&['fr','en'].includes(String(x.lang))&&(x.panel===null||['start','travel','talk','detective','backpack','notebook','journal','registry','briefing','search','accuse','settings','hq'].includes(String(x.panel)))&&(!(x.panel==='talk'||x.panel==='accuse')||(x.view==='place'&&s.npc!==null))&&(x.panel!=='search'||(x.view==='place'&&world.props.some(p=>p.id===x.searchedObject&&p.place===s.place)))&&cities.includes(String(x.destination))&&(x.searchedObject===null||props.includes(String(x.searchedObject)))&&typeof x.showHint==='boolean';
}
export function readSave(storage:StorageLike,session:Session='case'):{snapshot:Snapshot|null;error:boolean}{
 try{
  const raw=storage.getItem(keyFor(session));if(!raw)return {snapshot:null,error:false};
  const data:unknown=JSON.parse(raw);
  if(!obj(data)||(data.version!==1&&data.version!==2&&data.version!==3)||!obj(data.snapshot)||!obj(data.snapshot.state))return {snapshot:null,error:true};
  const snapshot=data.snapshot;
  if(data.version===1){
   const s=snapshot.state as Record<string,unknown>,asked=obj(s.asked)?s.asked:{};
   s.trust=Object.fromEntries(world.residents.map(n=>[n.id,clampTrust(initialTrust(n)+(Array.isArray(asked[n.id])&&(asked[n.id] as unknown[]).includes('gift')?giftReaction(n,'pickle').delta:0))]));
   s.socialDone=Object.fromEntries(world.residents.map(n=>[n.id,[]]));
  }
  if(data.version!==3){
   const s=snapshot.state as Record<string,unknown>,asked=obj(s.asked)?s.asked:{},searched=Array.isArray(s.searched)?s.searched:[];
   const ids=new Set([...searched.map(id=>searchId(String(id))),...Object.entries(asked).flatMap(([npc,rules])=>Array.isArray(rules)?rules.map(id=>dialogueId(npc,String(id))):[])]);
   s.dossier=dossierCatalog(world,activeCase).filter(e=>ids.has(e.id));s.marks={};s.verified=s.photo&&s.arrested?['photo']:[];
  }
  // Add only missing state for newly introduced residents; existing state remains unchanged.
  const state=snapshot.state as Record<string,unknown>;
  for(const n of world.residents.filter(n=>['chef-maki','peanut','grandpa-bamboo','momo','bella-basket','wukong','mango-mike','professor-juicy','coco','monkey-bolt','banana-bob','tiki','mr-cockadoodle','maggie-wings','sir-longlegs','maestro-peacock','melody','mr-ting',...newCities.residents.map(n=>n.id),...bearstone.residents.map(n=>n.id),...pirateRegion.residents.map(n=>n.id),...sandWorld.residents.map(n=>n.id)].includes(n.id))){
   for(const key of ['trust','socialDone','messages','asked']){const record=state[key];if(obj(record)&&!Object.hasOwn(record,n.id))record[n.id]=key==='trust'?initialTrust(n):[];}
  }
  if(!validSnapshot(snapshot)||(snapshot.state.caseId===EXPLORATION_ID)!==(session==='explore'))return {snapshot:null,error:true};
  return {snapshot,error:false};
 }catch{return {snapshot:null,error:true}}
}
export function writeSave(storage:StorageLike,snapshot:Snapshot,session:Session='case'):boolean{
 try{if((snapshot.state.caseId===EXPLORATION_ID)!==(session==='explore'))return false;storage.setItem(keyFor(session),JSON.stringify({version:3,snapshot}));return true}catch{return false}
}
export function loadLocal(session:Session='case'){try{return readSave(localStorage,session)}catch{return {snapshot:null,error:true}}}
export function saveLocal(snapshot:Snapshot,session:Session='case'){try{return writeSave(localStorage,snapshot,session)}catch{return false}}
export function loadSession():Session{try{return localStorage.getItem(SESSION_KEY)==='explore'?'explore':'case'}catch{return 'case'}}
export function saveSession(session:Session){try{localStorage.setItem(SESSION_KEY,session)}catch{/* Storage may be unavailable. */}}
