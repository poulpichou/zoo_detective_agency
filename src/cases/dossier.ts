import type {Copy,World} from '../world/model';
import type {CaseDefinition,Evidence} from './model';
export type ClueKind='geography'|'identity'|'time'|'location'|'proof'|'social';
export type ClueMark='accepted'|'uncertain'|'discarded';
export type Visual='trace'|'document'|'photo'|'confession'|'motive'|'object';
export type RegistryFilter={subject:string;city?:string;species?:string;group?:string};
export type ClueSpec={kind:ClueKind;title?:Copy;visual?:Visual;filter?:RegistryFilter;claim?:{key:string;value:string}};
export type Analysis={question:Copy;options:Copy[];correct:number;explanation:Copy};
export type DossierEntry={id:string;kind:ClueKind;text:Copy;city:string;place:string;source:string;turn:number|null;evidence?:Evidence;claim?:ClueSpec['claim'];title?:Copy;visual?:Visual;filter?:RegistryFilter;uses?:string[]};
export const dialogueId=(npc:string,rule:string)=>'talk:'+npc+':'+rule;
export const searchId=(prop:string)=>'search:'+prop;
export function dossierCatalog(w:World,c:CaseDefinition):DossierEntry[]{
 const out:DossierEntry[]=[];
 if(c.opening)out.push({id:c.opening.id,kind:'location',text:c.opening.text,title:c.opening.title,city:c.startCity,place:c.opening.place,source:'zda',turn:0});
 for(const p of w.props){const r=c.searches[p.id],place=w.places.find(x=>x.id===p.place);if(r&&place)out.push({id:searchId(p.id),kind:r.clueSpec?.kind||'proof',text:r.result,city:place.city,place:place.id,source:p.id,turn:null,evidence:r.grants,claim:r.clueSpec?.claim,title:r.clueSpec?.title,visual:r.clueSpec?.visual,filter:r.clueSpec?.filter,uses:r.requiresClues});}
 for(const n of w.residents){const p=w.places.find(x=>x.residents.includes(n.id));if(!p)continue;for(const r of c.dialogues[n.id]||[])if(r.clue||r.grants)out.push({id:dialogueId(n.id,r.id),kind:r.clueSpec?.kind||'social',text:r.answer,city:p.city,place:p.id,source:n.id,turn:null,evidence:r.grants,claim:r.clueSpec?.claim,title:r.clueSpec?.title,visual:r.clueSpec?.visual,filter:r.clueSpec?.filter,uses:[...(r.requiresClues||[]),...(r.confrontWith||[])]});}
 return out;
}
export function contradictions(entries:readonly DossierEntry[]):[string,string][]{
 const pairs:[string,string][]=[];
 for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){const a=entries[i].claim,b=entries[j].claim;if(a&&b&&a.key===b.key&&a.value!==b.value)pairs.push([entries[i].id,entries[j].id]);}
 return pairs;
}

// A lead is used only after a linked discovery has been collected, never by checking it manually.
export function usedClues(entries:readonly DossierEntry[]){const known=new Set(entries.map(e=>e.id));return new Set(entries.flatMap(e=>e.uses||[]).filter(id=>known.has(id)))}
