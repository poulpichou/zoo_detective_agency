import {eliminationProgress} from './elimination';
import type {World} from '../world/model';
import type {CaseDefinition,Difficulty,Evidence} from './model';
import {createEngine,searchUnlocked,type State,type Action} from '../engine/game';
import {collectionAvailable,itemSourceLocations} from '../engine/inventory';
import {auditPacing} from './pacingAudit';
import {inspectCase,type Issue} from './inspector';
export type SolveResult={status:'solved'|'unsolvable'|'limit';visited:number;actions:Action[];turns:number|null};
const evidence:Evidence[]=['photo','witness','treasure'];
// Resource-independent search: only monotonic evidence actions, never gifts or trust gates.
// A previously executed action remains safe because its evidence cannot be removed.
export type SolveOptions={deferUntil?:{entry:string;until:string}[]};
export function solveCase(w:World,c:CaseDefinition,difficulty:Difficulty,seed=1,maxStates=20000,options:SolveOptions={}):SolveResult{
 // Travel is direct and free of prerequisites in the current reducer. Only places with
 // case evidence, case dialogue or the culprit can advance the monotonic search.
 const relevantPlaces=w.places.filter(p=>p.residents.some(id=>id===c.culprit||Object.hasOwn(c.dialogues,id))||w.props.some(o=>o.place===p.id&&Object.hasOwn(c.searches,o.id)));
 if(c.opening)return solveTrail(w,c,difficulty,seed,maxStates,options);
 const relevantCities=new Set([c.startCity,...relevantPlaces.map(p=>p.city)]);
 const e=createEngine(w,c),initial=e.initial(difficulty,seed);
 const start:State={...initial,bag:{},trust:Object.fromEntries(w.residents.map(n=>[n.id,-3]))};
 const key=(s:State)=>JSON.stringify([s.city,s.place,s.npc,s.photo,s.witness,s.treasure,s.arrested,[...s.verified].sort(),[...s.searched].sort(),Object.entries(s.asked).filter(([,ids])=>ids.length).map(([id,ids])=>[id,[...ids].sort()])]);
 type Node={state:State;parent:number;action:Action|null};
 const queue:Node[]=[{state:start,parent:-1,action:null}],seen=new Set([key(start)]);
 const result=(status:SolveResult['status'],visited:number,actions:Action[]=[],turns:number|null=null):SolveResult=>({status,visited,actions,turns});
 for(let cursor=0;cursor<queue.length;cursor++){
  const s=queue[cursor].state;
  if(e.won(s)){const actions:Action[]=[];for(let i=cursor;queue[i].parent!==-1;i=queue[i].parent)actions.push(queue[i].action!);return result('solved',cursor+1,actions.reverse(),s.turn);}
  if(cursor>=maxStates)return result('limit',cursor);
  const actions:Action[]=[];
  for(const city of w.cities)if(city.background&&relevantCities.has(city.id)&&city.id!==s.city)actions.push({type:'travel',city:city.id});
  for(const p of relevantPlaces)if(p.city===s.city&&p.id!==s.place&&p.background)actions.push({type:'visit',place:p.id});
  if(s.place){
   const p=w.places.find(p=>p.id===s.place);
   for(const npc of p?.residents||[])if(npc!==s.npc)actions.push({type:'selectNpc',npc});
   for(const prop of w.props)if(prop.place===s.place&&c.searches[prop.id]&&!s.searched.includes(prop.id))actions.push({type:'search',id:prop.id});
   for(const q of e.availableChoices(s))if(q.grants&&!q.gift&&q.minTrust===undefined)actions.push({type:'talk',id:q.id});
   for(const ev of evidence){const task=c.analyses?.[ev];if(task&&s[ev]&&!s.verified.includes(ev))actions.push({type:'analyse',evidence:ev,option:task.correct});}
   if(s.npc===c.culprit&&!s.arrested)for(const ev of c.arrestEvidence[difficulty])if(e.usable(s,ev))actions.push({type:'accuse',suspect:s.npc,justification:ev});
  }
  for(const action of actions){const next=e.reduce(s,action),k=key(next);if(seen.has(k))continue;if(seen.size>=maxStates)return result('limit',cursor+1);seen.add(k);queue.push({state:{...next,log:[],messages:initial.messages,clues:[],dossier:[],feedback:null},parent:cursor,action});}
 }
 return result('unsolvable',queue.length);
}
export type Validation={ok:boolean;issues:Issue[];solutions:Partial<Record<Difficulty,SolveResult>>};
export function validateCase(w:World,c:CaseDefinition,seed=1,maxStates=20000):Validation{
 const issues=inspectCase(w,c),solutions:Validation['solutions']={};
 if(!issues.some(i=>i.severity==='error'))for(const d of ['junior','expert'] as const){
  const r=solveCase(w,c,d,seed,maxStates);solutions[d]=r;
  if(c.opening&&r.turns!==null&&r.turns>c.budgets[d])issues.push({severity:'error',code:'trail-budget',detail:d});
  if(r.status!=='solved')issues.push({severity:'error',code:r.status==='limit'?'solver-limit':'no-recovery-path',detail:d});
 }
 if(c.pacing&&!issues.some(i=>i.severity==='error'))for(const issue of auditPacing(w,c).issues)issues.push({...issue,severity:'error'});
 return {ok:!issues.some(i=>i.severity==='error'),issues,solutions};
}

// Trail actions only add discoveries. The proof path never relies on a consumable or trust score.
function solveTrail(w:World,c:CaseDefinition,difficulty:Difficulty,seed:number,maxStates:number,options:SolveOptions):SolveResult{
 const e=createEngine(w,c);let s:State={...e.initial(difficulty,seed),bag:{},trust:Object.fromEntries(w.residents.map(n=>[n.id,-3]))};
 const actions:Action[]=[];const done=(id:string)=>s.dossier.some(x=>x.id===id),has=(ids:string[]=[])=>ids.every(done);
 const allowed=(id:string)=>!(options.deferUntil||[]).some(rule=>rule.entry===id&&!done(rule.until));
 const act=(a:Action)=>{const n=e.reduce(s,a);if(n===s)return false;s=n;actions.push(a);return true};
 const go=(place:string,npc?:string)=>{const p=w.places.find(x=>x.id===place)!;if(s.city!==p.city)act({type:'travel',city:p.city});if(s.place!==place)act({type:'visit',place});if(npc&&s.npc!==npc)act({type:'selectNpc',npc})};
 const obtain=(id:string)=>{if(s.bag[id])return true;const eligible=itemSourceLocations(w,c,id,s.dossier.map(e=>e.id),ev=>s[ev]).filter(({prop})=>allowed('search:'+prop.id)&&collectionAvailable(w,c,prop,s.bag,s.collected));const source=eligible.find(({prop})=>c.itemSources?.[prop.id]===id)||eligible[0];if(!source)return false;go(source.place.id);act({type:'search',id:source.prop.id});act({type:'collect',id:source.prop.id});return !!s.bag[id]};
 for(let pass=0;pass<maxStates;pass++){
  const previous=s.dossier.length+s.verified.length;
  for(const [id,r] of Object.entries(c.searches))if(!s.searched.includes(id)&&allowed('search:'+id)&&searchUnlocked(s,r)){go(w.props.find(x=>x.id===id)!.place);act({type:'search',id})}
  for(const [npc,rules] of Object.entries(c.dialogues))for(const q of rules){
   if(!allowed('talk:'+npc+':'+q.id)||s.asked[npc].includes(q.id)||(!q.clue&&!q.grants)||q.minTrust!==undefined||!has(q.requiresClues)||q.requires&&!s[q.requires])continue;
   const clue=q.confrontWith?.find(done);if(q.confrontWith&&!clue)continue;
   if(q.requiresItem&&!s.bag[q.requiresItem])continue;
   if(q.gift&&(!c.safeInventory||![...Object.values(c.dialogues).flat(),...Object.values(c.searches)].some(r=>r.requiresClues?.includes('talk:'+npc+':'+q.id))&&!q.grants||!obtain(q.gift)))continue;
   if(q.task&&!q.task.items.every(obtain))continue;
   go(w.places.find(p=>p.residents.includes(npc))!.id,npc);act(q.task?{type:'help',id:q.id,items:q.task.items}:clue?{type:'confront',clue}:{type:'talk',id:q.id})
  }
  const deduction=eliminationProgress(c,s.dossier);if(deduction&&!deduction.complete&&deduction.remaining.length===1)act({type:'deduce',suspect:deduction.remaining[0].resident});
  for(const ev of evidence){const task=c.analyses?.[ev];if(task&&s[ev]&&!s.verified.includes(ev)&&s.place)act({type:'analyse',evidence:ev,option:task.correct})}
  if(!s.arrested&&c.requirements[difficulty].every(ev=>e.usable(s,ev))&&has(c.arrestClues)&&c.arrestEvidence[difficulty].some(ev=>e.usable(s,ev))){go(w.places.find(p=>p.residents.includes(c.culprit))!.id,c.culprit);act({type:'accuse',suspect:c.culprit,justification:c.arrestEvidence[difficulty].find(ev=>e.usable(s,ev))!})}
  if(e.won(s))return {status:'solved',visited:pass+1,actions,turns:s.turn};
  if(s.dossier.length+s.verified.length===previous)return {status:'unsolvable',visited:pass+1,actions:[],turns:null};
 }
 return {status:'limit',visited:maxStates,actions:[],turns:null};
}
