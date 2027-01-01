import type {Copy,World} from '../world/model';
import type {CaseDefinition,Evidence} from './model';
export type ClueKind='geography'|'identity'|'time'|'location'|'proof'|'social';
export type ClueMark='accepted'|'uncertain'|'discarded';
export type Visual='trace'|'document'|'photo'|'confession'|'motive'|'object';
export type RegistryFilter={subject:string;city?:string;species?:string;group?:string;trait?:'long-beak'};
export type ClueArtifact=
 |{type:'document';style?:'receipt'|'tag'|'letter'|'ticket'|'ledger'|'blueprint';title:Copy;lines:{label?:Copy;text:Copy}[];stamp?:Copy;illustration?:string}
 |{type:'photo';place:string;resident:string;silhouette?:boolean;date:Copy;caption:Copy;object?:'pickle';treasure?:{name:string;image:string}}
 |{type:'trace';material:'feather'|'stone';caption:Copy};
export type ClueSpec={kind:ClueKind;noteOnly?:boolean;title?:Copy;visual?:Visual;artifact?:ClueArtifact;filter?:RegistryFilter;claim?:{key:string;value:string}};
export type Analysis={question:Copy;options:Copy[];correct:number;explanation:Copy};
export type DossierEntry={id:string;kind:ClueKind;text:Copy;city:string;place:string;source:string;turn:number|null;evidence?:Evidence;claim?:ClueSpec['claim'];title?:Copy;visual?:Visual;artifact?:ClueArtifact;filter?:RegistryFilter;uses?:string[];potentialUntil?:string[];noteOnly?:boolean};
export const dialogueId=(npc:string,rule:string)=>'talk:'+npc+':'+rule;
export const searchId=(prop:string)=>'search:'+prop;
export function dossierCatalog(w:World,c:CaseDefinition):DossierEntry[]{
 const out:DossierEntry[]=[];
 if(c.opening)out.push({id:c.opening.id,kind:'location',text:c.opening.text,title:c.opening.title,city:c.startCity,place:c.opening.place,source:'zda',turn:0});
 for(const p of w.props){const r=c.searches[p.id],place=w.places.find(x=>x.id===p.place);if(r&&place)out.push({id:searchId(p.id),kind:r.clueSpec?.kind||'proof',text:r.result,city:place.city,place:place.id,source:p.id,turn:null,evidence:r.grants,claim:r.clueSpec?.claim,title:r.clueSpec?.title,visual:r.clueSpec?.visual,artifact:r.clueSpec?.artifact,filter:r.clueSpec?.filter,uses:r.potentialUntil||r.requiresClues,potentialUntil:r.potentialUntil,noteOnly:r.clueSpec?.noteOnly});}
 for(const n of w.residents){const p=w.places.find(x=>x.residents.includes(n.id));if(!p)continue;for(const r of c.dialogues[n.id]||[])if(r.clue||r.grants)out.push({id:dialogueId(n.id,r.id),kind:r.clueSpec?.kind||'social',text:r.answer,city:p.city,place:p.id,source:n.id,turn:null,evidence:r.grants,claim:r.clueSpec?.claim,title:r.clueSpec?.title,visual:r.clueSpec?.visual,artifact:r.clueSpec?.artifact,filter:r.clueSpec?.filter,uses:[...(r.potentialUntil||r.requiresClues||[]),...(r.confrontWith||[])],potentialUntil:r.potentialUntil,noteOnly:r.clueSpec?.noteOnly});}
 if(c.elimination&&c.opening){const m=c.elimination;out.push({id:m.conclusion.id,kind:'identity',title:m.conclusion.title,text:m.conclusion.text,city:c.startCity,place:c.opening.place,source:'zda',turn:null,uses:[m.openingClue,...m.candidates.flatMap(x=>x.alibiClue?[x.alibiClue]:[])]});}
 return out;
}
export function contradictions(entries:readonly DossierEntry[]):[string,string][]{
 const pairs:[string,string][]=[];
 for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){const a=entries[i].claim,b=entries[j].claim;if(a&&b&&a.key===b.key&&a.value!==b.value)pairs.push([entries[i].id,entries[j].id]);}
 return pairs;
}

// A lead is used only after a linked discovery has been collected, never by checking it manually.
export function usedClues(entries:readonly DossierEntry[]){const known=new Set(entries.map(e=>e.id));return new Set(entries.flatMap(e=>e.uses||[]).filter(id=>known.has(id)))}

export function clueArtifact(w:World,c:CaseDefinition,entry:DossierEntry|undefined){return entry?dossierCatalog(w,c).find(e=>e.id===entry.id)?.artifact:undefined}

// Recomputed from the current definition, so old saves need no migration.
export function potentialClue(catalog:readonly DossierEntry[],entries:readonly DossierEntry[],id:string){const waits=catalog.find(e=>e.id===id)?.potentialUntil;return !usedClues(entries).has(id)&&!!(catalog.find(e=>e.id===id)?.noteOnly||waits?.some(dep=>!entries.some(e=>e.id===dep)));}

// Presentation only: the same immutable facts power confrontations, saves and mission progression.
export const collectedInformation=(c:CaseDefinition,entries:readonly DossierEntry[])=>entries.filter(e=>e.id!==c.opening?.id&&e.id!==c.elimination?.conclusion.id&&e.evidence!=='treasure');
export function notebookEntries(w:World,c:CaseDefinition,entries:readonly DossierEntry[]){
 const catalogue=dossierCatalog(w,c),missionIds=c.trailHints?new Set(c.trailHints.map(h=>h.entry)):null;
 return entries.filter(e=>!potentialClue(catalogue,entries,e.id)&&(e.id===c.opening?.id||e.id===c.elimination?.conclusion.id||!missionIds||missionIds.has(e.id)));
}
export const informationSymbol=(e:DossierEntry)=>({trace:'🪶',document:'📜',photo:'📷',confession:'💬',motive:'💭',object:'🏆'}[e.visual as Visual]||({geography:'🧭',identity:'👤',time:'🕰️',location:'📍',proof:'🔎',social:'💬'}[e.kind]));
