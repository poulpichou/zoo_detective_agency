// Developer-only review: exact reducer replays + conservative dependency-graph diagnostics.
// No runtime player behavior, authoring decisions or semantic judgments are made here.
import type {World} from '../world/model';
import type {CaseDefinition,Difficulty,Evidence} from './model';
import {createEngine,type State} from '../engine/game';
import {itemSourceLocations} from '../engine/inventory';
import {dossierCatalog,dialogueId} from './dossier';
import {auditPacing,caseGraph} from './pacingAudit';
import {solveCase,validateCase,type SolveResult} from './solver';
type Node=ReturnType<typeof caseGraph>[number];
export type Finding={code:string;detail:string;mode?:Difficulty;entry?:string;checkpoint?:number;severity:'review'|'error'};
const modes=['junior','expert'] as const;
const distinct=<T>(xs:T[])=>[...new Set(xs)];
const evidence=(ids:Set<string>,nodes:Node[],ev:Evidence)=>nodes.some(n=>n.grants===ev&&ids.has(n.id));
export function graphReachable(c:CaseDefinition,nodes:Node[],omit:readonly string[]=[]){
 const known=new Set(c.opening?[c.opening.id]:[]),blocked=new Set(omit);
 if(c.opening&&blocked.has(c.opening.id))known.delete(c.opening.id);
 for(let changed=true;changed;){changed=false;for(const n of nodes)if(!blocked.has(n.id)&&!known.has(n.id)&&n.all.every(id=>known.has(id))&&(!n.any.length||n.any.some(id=>known.has(id)))&&(!n.needs||evidence(known,nodes,n.needs))){known.add(n.id);changed=true}}
 return known;
}
function graphWins(c:CaseDefinition,nodes:Node[],d:Difficulty,known:Set<string>){
 return (c.arrestClues||[]).every(id=>known.has(id))&&c.requirements[d].every(ev=>evidence(known,nodes,ev))&&c.arrestEvidence[d].some(ev=>evidence(known,nodes,ev));
}
function blockedBy(w:World,c:CaseDefinition,s:State,n:Node){
 const known=new Set(s.dossier.map(e=>e.id)),blocked=n.all.filter(id=>!known.has(id));
 if(n.any.length&&!n.any.some(id=>known.has(id)))blocked.push('one of: '+n.any.join(', '));
 if(n.needs&&!s[n.needs])blocked.push('evidence: '+n.needs);
 if(n.unsupported)blocked.push('trust gate (manual review)');
 for(const id of n.items||[])if(!s.bag[id]&&!itemSourceLocations(w,c,id,[...known],ev=>s[ev]).length)blocked.push('no currently open source for '+id);
 return blocked;
}
export function replayRoute(w:World,c:CaseDefinition,d:Difficulty,plan:SolveResult,nodes=caseGraph(w,c),seed=1){
 const engine=createEngine(w,c);
 let s:State={...engine.initial(d,seed),bag:{},trust:Object.fromEntries(w.residents.map(n=>[n.id,-3]))};
 const catalog=dossierCatalog(w,c),nodeMap=new Map(nodes.map(n=>[n.id,n])),findings:Finding[]=[];
 const itinerary:{from:string|null;to:string;cost:number;at:number}[]=[],visits:string[]=[],checkpoints:{at:number;turn:number;known:string[];nextHint:string|null;hintText:string;ready:string[];blockedHint:string[]}[]=[],acquired:string[]=[],kinds:Record<string,number>={},actions:Record<string,number>={};
 const signatures=new Set<string>(),review=(code:string,detail:string,entry?:string,checkpoint?:number)=>{const key=code+':'+detail;if(signatures.has(key))return;signatures.add(key);findings.push({severity:'review',code,detail,mode:d,entry,checkpoint})};
 const checkpoint=(at:number)=>{
  if(engine.won(s))return;
  const known=new Set(s.dossier.map(e=>e.id)),active=c.trailHints?.find(h=>!known.has(h.entry)&&!h.skipIf?.some(id=>known.has(id))),target=active&&nodeMap.get(active.entry),verify=d==='expert'&&s.photo&&!engine.usable(s,'photo');
  const ready=nodes.filter(n=>!known.has(n.id)&&!blockedBy(w,c,s,n).length).map(n=>n.id);
  const blockers=target&&!verify?blockedBy(w,c,s,target):[];
  const hintText=engine.hint(s).en;
  checkpoints.push({at,turn:s.turn,known:[...known],nextHint:verify?'verify:photo':active?.entry||null,hintText,ready,blockedHint:blockers});
  if(blockers.length)review('hint-target-blocked',active!.entry+' needs '+blockers.join('; '),active!.entry,at);
  const accusationReady=!s.arrested&&(c.arrestClues||[]).every(id=>known.has(id))&&c.requirements[d].every(ev=>engine.usable(s,ev))&&c.arrestEvidence[d].some(ev=>engine.usable(s,ev));
  const canVerify=Object.keys(c.analyses||{}).some(ev=>s[ev as Evidence]&&!s.verified.includes(ev as Evidence));
  if(c.trailHints&&!active&&!verify&&!accusationReady&&!s.arrested&&!canVerify)review('hint-no-actionable-target','No remaining configured hint before accusation is ready.',undefined,at);
  if(!ready.length&&!accusationReady&&!canVerify)review('no-open-discovery','No graph discovery with currently available prerequisites/resources; review this checkpoint.',undefined,at);
 };
 checkpoint(0);
 for(const [i,a] of plan.actions.entries()){
  const before=s,known=new Set(s.dossier.map(e=>e.id));s=engine.reduce(s,a);actions[a.type]=(actions[a.type]||0)+1;
  if(a.type==='travel'&&s.city&&s.city!==before.city)itinerary.push({from:before.city,to:s.city,cost:s.turn-before.turn,at:i+1});
  if(a.type==='visit'&&s.place&&s.place!==before.place)visits.push(s.place);
  const fresh=s.dossier.filter(e=>!known.has(e.id));
  for(const e of fresh){acquired.push(e.id);const n=nodeMap.get(e.id);if(n){let kind:string=n.kind;if(n.kind==='task'){const rule=Object.entries(c.dialogues).flatMap(([npc,rs])=>rs.map(r=>({npc,r}))).find(({npc,r})=>dialogueId(npc,r.id)===n.id)?.r;kind=rule?.gift?'gift':rule?.task?.produces?'assembly':'service/repair'}kinds[kind]=(kinds[kind]||0)+1}}
  if(fresh.length||s.verified.length!==before.verified.length||a.type==='accuse')checkpoint(i+1);
 }
 const cities=distinct([engine.initial(d,seed).city!,...itinerary.map(x=>x.to)]),repeatCities=itinerary.filter((x,i)=>x.to===engine.initial(d,seed).city||itinerary.slice(0,i).some(y=>y.to===x.to)).length;
 if(plan.status==='solved'&&!engine.won(s))findings.push({severity:'error',code:'route-replay-failed',detail:c.id,mode:d});
 return {status:plan.status,won:engine.won(s),turns:plan.status==='solved'?s.turn:null,travelTurns:itinerary.reduce((sum,x)=>sum+x.cost,0),travelLegs:itinerary.length,paidTravelLegs:itinerary.filter(x=>x.cost>0).length,freeTravelLegs:itinerary.filter(x=>x.cost===0).length,cities,repeatCities,visits:visits.length,uniquePlaces:distinct(visits).length,itinerary,actions,discoveryOrder:acquired,discoveryKinds:kinds,visuals:acquired.filter(id=>catalog.find(e=>e.id===id)?.artifact).length,checkpoints,findings};
}
export function auditQuality(w:World,c:CaseDefinition,seed=1){
 const validation=validateCase(w,c,seed),pacing=auditPacing(w,c),nodes=pacing.nodes,reachable=graphReachable(c,nodes),findings:Finding[]=[];
 const add=(code:string,detail:string,entry?:string,mode?:Difficulty)=>findings.push({severity:'review',code,detail,entry,mode});
 const essential=Object.fromEntries(modes.map(d=>[d,nodes.filter(n=>graphWins(c,nodes,d,reachable)&&!graphWins(c,nodes,d,graphReachable(c,nodes,[n.id]))).map(n=>n.id)])) as Record<Difficulty,string[]>;
 for(const n of nodes)if(!reachable.has(n.id))add('unreachable-discovery',n.id,n.id);
 const routes=Object.fromEntries(modes.map(d=>[d,validation.solutions[d]?replayRoute(w,c,d,validation.solutions[d]!,nodes,seed):null]));
 for(const d of modes){const r=routes[d];if(r){findings.push(...r.findings);if(c.opening&&Object.keys(r.discoveryKinds).length<3)add('limited-mission-variety','Fewer than three observed interaction categories; review whether diversity fits this story.',undefined,d);if(r.repeatCities>=3)add('repeated-city-visits','Tested solver revisits '+r.repeatCities+' cities; this is not a lower bound. Review clustering or alternate visit order.',undefined,d);if(r.turns&&r.travelTurns/r.turns>0.5)add('travel-heavy-route','Over half the tested route turns are travel; consider local clustering or optional travel.',undefined,d)}}
 const groups=[...(c.parallelLeads?[{kind:'parallel',entries:c.parallelLeads.leads.map(l=>l.entry)}]:[]),...(c.elimination?[{kind:'elimination',entries:c.elimination.candidates.flatMap(x=>x.alibiClue?[x.alibiClue]:[])}]:[])];
 const branches=groups.map(g=>{
  const rows=g.entries.map(entry=>{const others=g.entries.filter(x=>x!==entry),independent=graphReachable(c,nodes,others).has(entry);
   const necessary=nodes.filter(n=>n.id!==entry&&reachable.has(entry)&&!graphReachable(c,nodes,[n.id]).has(entry)).map(n=>n.id);
   const trials=Object.fromEntries(modes.map(d=>{if(!validation.solutions[d]||!independent)return [d,null];const plan=solveCase(w,c,d,seed,20000,{deferUntil:others.map(x=>({entry:x,until:entry}))});const r=replayRoute(w,c,d,plan,nodes,seed);const order=r.discoveryOrder.filter(id=>g.entries.includes(id));return [d,{status:r.status,won:r.won,order,firstVerified:r.won&&order[0]===entry&&g.entries.every(id=>order.includes(id)),turns:r.turns,travelLegs:r.travelLegs}]}));
   if(!independent)add('branch-not-independent',entry+' depends on another advertised branch.',entry);
   for(const d of modes)if(trials[d]&&!trials[d]!.firstVerified)add('branch-order-not-verified','Could not replay '+entry+' first; inspect solver limitations and actual prerequisites.',entry,d);
   return {entry,independent,necessary,minimumPrerequisites:necessary.length,trials};
  });
  const shared=rows.length?rows[0].necessary.filter(id=>rows.every(r=>r.necessary.includes(id))):[];
  const compared=rows.map(r=>({...r,exclusivePrerequisites:r.necessary.filter(id=>!shared.includes(id))}));
  const loads=compared.map(r=>r.exclusivePrerequisites.length);if(loads.length>1&&Math.max(...loads)-Math.min(...loads)>=3)add('branch-load-imbalance','Advertised '+g.kind+' branches differ by at least three non-shared necessary graph prerequisites; review intended effort.');
  return {...g,shared,rows:compared};
 });
 const catalog=new Map(dossierCatalog(w,c).map(e=>[e.id,e])),rules=new Map(Object.entries(c.dialogues).flatMap(([npc,rs])=>rs.map(r=>[dialogueId(npc,r.id),r] as const)));
 const contextualReview=nodes.map(n=>{const e=catalog.get(n.id),rule=rules.get(n.id);
  return {id:n.id,title:n.title,firstContact:pacing.early.includes(n.id),essential:modes.filter(d=>essential[d].includes(n.id)),requires:n.all,anyOf:n.any,requiresEvidence:n.needs,context:n.potential,earlyReview:n.review||null,question:rule?.question||null,answer:e?.text||null,source:e?.source||null,place:e?.place||null}});
 return {caseId:c.id,title:c.title,validation:{ok:validation.ok,issues:validation.issues},pacing:{earlyRatio:pacing.earlyRatio,early:pacing.early,minimum:pacing.routes,issues:pacing.issues},essential,routes,branches,contextualReview,findings,manualReview:['Narrative truth, natural first-contact questions and precise information context','Whether early knowledge spoils important discoveries','Clarity of bilingual hints and dialogue read aloud','Humour, emotional motivation, actual phone playtime and visual clue readability']};
}
export type QualityReport=ReturnType<typeof auditQuality>;
export function qualityMarkdown(r:QualityReport){
 const lines=['# '+r.title.en+' — '+r.caseId,'','Developer-only; contains spoilers. Counts describe a tested reducer route, not optimal travel or actual play time.','', '| Mode | Min. discoveries (graph) | Tested turns | Travel legs (paid/free) | Travel turns | Cities | Return visits | Interaction types |','|---|---:|---:|---:|---:|---:|---:|---:|'];
 for(const d of modes){const t=r.routes[d];lines.push('| '+d+' | '+(r.pacing.minimum[d].discoveries??'—')+' | '+(t?.turns??'—')+' | '+(t?t.travelLegs+' ('+t.paidTravelLegs+'/'+t.freeTravelLegs+')':'—')+' | '+(t?.travelTurns??'—')+' | '+(t?.cities.length??'—')+' | '+(t?.repeatCities??'—')+' | '+(t?Object.keys(t.discoveryKinds).length:'—')+' |')}
 lines.push('','Structural / solver: '+(r.validation.ok?'PASS':'FAIL'),'','## Findings');
 for(const i of [...r.validation.issues,...r.pacing.issues,...r.findings])lines.push('- '+i.code+': '+i.detail);
 if(!r.validation.issues.length&&!r.pacing.issues.length&&!r.findings.length)lines.push('- No automated findings; manual review still required.');
 for(const d of modes){const t=r.routes[d];if(!t)continue;lines.push('','## '+d+' tested itinerary',t.cities.join(' → '),'Travel order: '+t.itinerary.map(x=>x.to).join(' → '),'Interactions: '+Object.entries(t.discoveryKinds).map(([k,v])=>k+': '+v).join(', '));}
 for(const b of r.branches){lines.push('','## '+b.kind+' branch order');for(const row of b.rows)lines.push('- '+row.entry+' · '+row.exclusivePrerequisites.length+' non-shared necessary prerequisites · '+modes.map(d=>d+': '+(row.trials[d]?.firstVerified?'verified':row.trials[d]?.status||'not tested')).join('; '));}
 lines.push('','## Early discovery review');for(const row of r.contextualReview.filter(x=>x.firstContact))lines.push('- '+row.id+' — '+(row.earlyReview||'No explicit early-review reason (check context manually).')+(row.question?' Question: '+row.question.en:''));
 lines.push('','## Manual narrative review',...r.manualReview.map(x=>'- [ ] '+x),'');
 return lines.join('\n');
}
