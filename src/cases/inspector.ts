import type {World} from '../world/model';
import type {CaseDefinition,Evidence} from './model';
import {dossierCatalog} from './dossier';
import {itemById} from '../world/items';
const evidence:Evidence[]=['photo','witness','treasure'];
export type Issue={severity:'error'|'warning';code:string;detail:string};
export function inspectCase(w:World,c:CaseDefinition):Issue[]{
 const issues:Issue[]=[],error=(code:string,detail:string)=>issues.push({severity:'error',code,detail}),warn=(code:string,detail:string)=>issues.push({severity:'warning',code,detail});
 const playable=w.cities.filter(x=>x.background),places=w.places.filter(p=>playable.some(city=>city.id===p.city)&&p.background),resident=(id:string)=>w.residents.some(n=>n.id===id)&&places.some(p=>p.residents.includes(id));
 const unique=(ids:string[],kind:string)=>{if(new Set(ids).size!==ids.length)error('duplicate-id',kind);};
 unique(w.cities.map(x=>x.id),'city');unique(w.places.map(x=>x.id),'place');unique(w.residents.map(x=>x.id),'resident');unique(w.props.map(x=>x.id),'prop');
 if(!playable.some(x=>x.id===c.startCity))error('start-city',c.startCity);
 if(!resident(c.culprit))error('culprit-unreachable',c.culprit);
 const catalog=dossierCatalog(w,c),sources=new Set<Evidence>(),entries=new Set(catalog.map(e=>e.id));
 for(const e of catalog){const a=e.artifact;if(a?.type==='photo'&&(!places.some(p=>p.id===a.place)||!resident(a.resident)))error('invalid-photo-artifact',e.id);if(a?.type==='document'&&(!a.lines.length||!a.title.fr||!a.title.en||a.lines.some(l=>!l.text.fr||!l.text.en)))error('invalid-document-artifact',e.id);}
 const dependencies=(ids:readonly string[]|undefined,source:string)=>{for(const id of ids||[])if(!entries.has(id))error('unknown-clue-dependency',source+':'+id)};
 if(c.opening&&!places.some(p=>p.id===c.opening!.place&&p.city===c.startCity))error('opening-location',c.opening.place);
 for(const [id,item] of Object.entries(c.itemSources||{}))if(!w.props.some(p=>p.id===id)||!itemById[item]||itemById[item].permanent)error('invalid-item-source',id);
 if(c.elimination){const m=c.elimination,innocent=m.candidates.filter(x=>x.alibiClue),remaining=m.candidates.filter(x=>!x.alibiClue);if(!c.opening||m.candidates.length<3||m.candidates.length>4||remaining.length!==1||remaining[0]?.resident!==c.culprit||m.candidates.some(x=>!resident(x.resident))||catalog.filter(e=>e.id===m.conclusion.id).length!==1||m.openingClue===m.conclusion.id)error('invalid-elimination',m.conclusion.id);unique(m.candidates.map(x=>x.resident),'elimination candidates');unique(innocent.map(x=>x.alibiClue!),'elimination alibis');dependencies([m.openingClue,...innocent.map(x=>x.alibiClue!)],'elimination');if(innocent.some(x=>!catalog.some(e=>e.id===x.alibiClue&&e.kind==='time'&&w.residents.some(n=>n.id===e.source)&&e.source!==x.resident&&e.source!==c.culprit)))error('invalid-alibi-witness',m.conclusion.id);}
 if(c.parallelLeads){const m=c.parallelLeads;dependencies([m.openingClue,...m.leads.map(l=>l.entry)],'parallel');unique(m.leads.map(l=>l.entry),'parallel leads');if(m.leads.length<2||m.leads.some(l=>l.entry===m.openingClue))error('invalid-parallel-leads',m.openingClue);}
 dependencies(c.arrestClues,'arrest');for(const h of c.trailHints||[])dependencies([h.entry,...(h.skipIf||[])],'hint');
 for(const [id,r] of Object.entries(c.searches)){
  dependencies(r.requiresClues,id);dependencies(r.potentialUntil,id);if(r.requiresEvidence&&!evidence.includes(r.requiresEvidence))error('unknown-dependency',id);
  if(!w.props.some(p=>p.id===id&&places.some(l=>l.id===p.place)))error('search-unreachable',id);
  if(r.grants){if(!evidence.includes(r.grants))error('unknown-evidence',id);else sources.add(r.grants);}else if(!r.clueSpec)error('missing-clue',id);
 }
 for(const [id,rules] of Object.entries(c.dialogues)){
  if(!resident(id))error('resident-unreachable',id);
  unique(rules.map(r=>r.id),'dialogue:'+id);
  for(const r of rules){
   dependencies(r.requiresClues,id+':'+r.id);dependencies(r.potentialUntil,id+':'+r.id);dependencies(r.confrontWith,id+':'+r.id);
   if(r.confrontWith&&!r.confrontWith.length)error('empty-confrontation',id+':'+r.id);
   if(r.id.startsWith('generic:'))error('reserved-dialogue-id',id+':'+r.id);
   if(r.grants){if(!evidence.includes(r.grants))error('unknown-evidence',id+':'+r.id);else sources.add(r.grants);}
   if(r.task&&(!r.clue||!r.task.items.length||new Set(r.task.items).size!==r.task.items.length||[...r.task.items,...(r.task.produces?[r.task.produces]:[])].some(id=>!itemById[id]||itemById[id].permanent)))error('invalid-task',id+':'+r.id);
   if(r.requiresItem&&!itemById[r.requiresItem])error('invalid-required-item',id+':'+r.id);
   if(r.requires&&!evidence.includes(r.requires))error('unknown-dependency',id+':'+r.id);
   if(r.gift&&(!Object.hasOwn(itemById,r.gift)||itemById[r.gift].permanent))error('invalid-gift',id+':'+r.id);
   if(r.cost!==undefined&&(!Number.isSafeInteger(r.cost)||r.cost<0))error('invalid-cost',id+':'+r.id);
   if(r.minTrust!==undefined&&(!Number.isFinite(r.minTrust)||r.minTrust>5))warn('trust-unreachable',id+':'+r.id);
  }
 }
 for(const [id,task] of Object.entries(c.analyses||{})){
  if(!evidence.includes(id as Evidence)||!task||task.options.length<2||!Number.isInteger(task.correct)||task.correct<0||task.correct>=task.options.length)error('invalid-analysis',id);
 }
 for(const d of ['junior','expert'] as const){
  for(const e of c.requirements[d])if(!sources.has(e))error('missing-objective-source',d+':'+e);
  if(!c.arrestEvidence[d].some(e=>sources.has(e)))error('missing-arrest-source',d);
  if(!Number.isSafeInteger(c.budgets[d])||c.budgets[d]<=0)error('invalid-budget',d);
 }
 for(const [id,n] of Object.entries(c.initialItems||{}))if(!Object.hasOwn(itemById,id)||itemById[id].permanent||!Number.isSafeInteger(n)||n<0)error('invalid-initial-item',id);
 return issues;
}
