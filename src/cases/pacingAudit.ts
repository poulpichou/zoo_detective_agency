import type {World} from '../world/model';
import type {CaseDefinition,Difficulty,Evidence} from './model';
import {dossierCatalog,dialogueId,searchId} from './dossier';
import type {Issue} from './inspector';
type Node={id:string;title:string;kind:'search'|'talk'|'task'|'confront'|'deduction';all:string[];any:string[];needs?:Evidence;grants?:Evidence;potential:string[];review?:string;items?:string[];unsupported?:boolean};
export function caseGraph(w:World,c:CaseDefinition):Node[]{
 const catalog=dossierCatalog(w,c),title=(id:string)=>catalog.find(e=>e.id===id)?.title?.en||id;
 const nodes:Node[]=[];
 for(const [prop,r] of Object.entries(c.searches)){const id=searchId(prop);nodes.push({id,title:title(id),kind:'search',all:r.requiresClues||[],any:[],needs:r.requiresEvidence,grants:r.grants,potential:r.potentialUntil||[],review:r.earlyReview})}
 for(const [npc,rules] of Object.entries(c.dialogues))for(const r of rules){if(!r.clue&&!r.grants)continue;const id=dialogueId(npc,r.id);nodes.push({id,title:title(id),kind:r.task||r.gift?'task':r.confrontWith?'confront':'talk',all:r.requiresClues||[],any:r.confrontWith||[],needs:r.requires,grants:r.grants,potential:r.potentialUntil||[],review:r.earlyReview,items:[...(r.task?.items||[]),...(r.gift?[r.gift]:[]),...(r.requiresItem?[r.requiresItem]:[])],unsupported:r.minTrust!==undefined})}
 if(c.elimination){const m=c.elimination;nodes.push({id:m.conclusion.id,title:title(m.conclusion.id),kind:'deduction',all:[m.openingClue,...m.candidates.flatMap(x=>x.alibiClue?[x.alibiClue]:[])],any:[],potential:[]})}
 return nodes;
}
type Route={status:'found'|'unreachable'|'limit';discoveries:number|null;path:string[];visited:number};
// This is the shortest route in the discovery dependency graph, not a wall-clock estimate.
// Items, trust, travel and Expert verification add real work; the real reducer solver remains separate.
export function shortestDiscoveryRoute(c:CaseDefinition,nodes:Node[],d:Difficulty,maxStates=60000):Route{
 const initial=new Set(c.opening?[c.opening.id]:[]),queue:string[][]=[[]],seen=new Set(['']);
 const known=(path:string[])=>new Set([...initial,...path]);
 const hasEvidence=(ids:Set<string>,e:Evidence)=>nodes.some(n=>n.grants===e&&ids.has(n.id));
 const ready=(ids:Set<string>,n:Node)=>n.all.every(id=>ids.has(id))&&(!n.any.length||n.any.some(id=>ids.has(id)))&&(!n.needs||hasEvidence(ids,n.needs));
 const win=(ids:Set<string>)=>(c.arrestClues||[]).every(id=>ids.has(id))&&c.requirements[d].every(e=>hasEvidence(ids,e))&&c.arrestEvidence[d].some(e=>hasEvidence(ids,e));
 for(let cursor=0;cursor<queue.length;cursor++){
  const path=queue[cursor],ids=known(path);if(win(ids))return {status:'found',discoveries:path.length,path,visited:cursor+1};
  for(const n of nodes){if(ids.has(n.id)||!ready(ids,n))continue;const next=[...path,n.id],key=[...next].sort().join('|');if(seen.has(key))continue;if(seen.size>=maxStates)return {status:'limit',discoveries:null,path:[],visited:cursor+1};seen.add(key);queue.push(next)}
 }
 return {status:'unreachable',discoveries:null,path:[],visited:queue.length};
}
export function auditPacing(w:World,c:CaseDefinition){
 const nodes=caseGraph(w,c),start=new Set(c.opening?[c.opening.id]:[]),early=nodes.filter(n=>n.all.every(id=>start.has(id))&&!n.any.length&&!n.needs&&n.kind!=='task'&&!n.items?.length&&!n.unsupported),ratio=early.length/Math.max(1,nodes.length);
 const routes={junior:shortestDiscoveryRoute(c,nodes,'junior'),expert:shortestDiscoveryRoute(c,nodes,'expert')};
 const issues:Issue[]=[],warn=(code:string,detail:string)=>issues.push({severity:'warning',code,detail});
 for(const n of early)if(n.potential.length&&!n.review)warn('early-context-review',n.id+': justify context, specificity, timing and shortcut impact');
 for(const d of ['junior','expert'] as const){const r=routes[d],min=c.pacing?.minDiscoveries??8;if(r.status==='limit')warn('pacing-analysis-limit',d);else if(r.discoveries!==null&&r.discoveries<min)warn('short-route',d+': '+r.discoveries+' discoveries, target '+min+'; '+r.path.join(' → '))}
 if(ratio>(c.pacing?.maxEarlyRatio??0.5))warn('too-many-early-discoveries',Math.round(ratio*100)+'% initially collectable; review context and pacing');
 return {nodes,early:early.map(n=>n.id),earlyRatio:ratio,routes,issues};
}
export function caseMermaid(c:CaseDefinition,nodes:Node[]){
 const ids=new Map(nodes.map((n,i)=>[n.id,'n'+i])),label=(s:string)=>s.replace(/["<>\n]/g,' ');
 if(c.opening)ids.set(c.opening.id,'brief');
 const lines=['flowchart TD','  brief["Briefing"]','  finish["Accusation / victory (AND)"]'];
 const types=[...new Set([...c.requirements.junior,...c.arrestEvidence.junior,...nodes.flatMap(n=>n.needs?[n.needs]:[])])];
 for(const e of types){lines.push('  ev_'+e+'["Evidence: '+e+' (OR)"]');if(c.requirements.junior.includes(e))lines.push('  ev_'+e+' --> finish')}
 if(c.arrestEvidence.junior.length){lines.push('  arrest["Accusation evidence (OR)"]','  arrest --> finish');for(const e of c.arrestEvidence.junior)lines.push('  ev_'+e+' --> arrest')}
 for(const n of nodes){const key=ids.get(n.id)!;lines.push('  '+key+'["'+label(n.title)+(n.items?.length?' · '+label(n.items.join(', ')):'')+'"]');for(const dep of n.all)if(ids.has(dep))lines.push('  '+ids.get(dep)+' --> '+key);for(const dep of n.any)if(ids.has(dep))lines.push('  '+ids.get(dep)+' -->|OR| '+key);for(const dep of n.potential)if(ids.has(dep))lines.push('  '+ids.get(dep)+' -. context .-> '+key);if(!n.all.length&&!n.any.length&&!n.needs&&!n.items?.length)lines.push('  brief -. available .-> '+key);if(n.needs)lines.push('  ev_'+n.needs+' --> '+key);if(n.grants&&types.includes(n.grants))lines.push('  '+key+' --> ev_'+n.grants);if(c.arrestClues?.includes(n.id))lines.push('  '+key+' --> finish')}
 return lines.join('\n');
}
