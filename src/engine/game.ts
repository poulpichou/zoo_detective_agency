import {eliminationProgress} from '../cases/elimination';
import {dossierCatalog,dialogueId,searchId,type DossierEntry,type ClueMark} from '../cases/dossier';
import {genericRules,giftReaction,initialTrust,clampTrust,questions} from '../dialogue/library';
import {alibiReply,rumourReply,objectionReply,directionReply,caseInterviewReply} from '../dialogue/replies';
import type {DialogueContext} from '../dialogue/contracts';
import {adjustBag,quantity,startingBag,itemById,type Bag,type ItemId} from '../world/items';
import {world} from '../world/content';
import {travelCostFor} from '../world/neighbors';
import {addInventory,canGift,collection,collectionAvailable,counted,itemSourceLocations} from './inventory';
import {copy,type World,type Copy,type CityId,type PlaceId,type ObjectId,type NpcId,type Sauce} from '../world/model';
import {parseCaseCode} from '../cases/caseCodes';
import {activeCase,resolveCase,EXPLORATION_ID} from '../cases/index';
import type {CaseDefinition,Difficulty,Evidence,SearchRule} from '../cases/model';
export type {Difficulty, Sauce};
export type Message={speaker:'npc'|'detective';text:Copy};
export type State={caseId:string;dossier:DossierEntry[];marks:Record<string,ClueMark>;verified:Evidence[];turn:number;arrived:boolean;city:CityId|null;place:PlaceId|null;npc:NpcId|null;seed:number;lucidity?:number;insight?:Copy|null;trust:Record<NpcId,number>;socialDone:Record<NpcId,string[]>;bag:Bag;dropped:Record<PlaceId,Bag>;collected:ObjectId[];messages:Record<NpcId,Message[]>;asked:Record<NpcId,string[]>;clues:Copy[];searched:ObjectId[];photo:boolean;treasure:boolean;witness:boolean;arrested:boolean;difficulty:Difficulty;feedback:Copy|null;log:{turn:number;text:Copy;journal?:{kind:'travel'|'interview'|'clue'|'milestone';text:Copy}}[]};
export type Action={type:'deduce';suspect:NpcId}|{type:'mark';id:string;mark:ClueMark}|{type:'analyse';evidence:Evidence;option:number}|{type:'travel';city?:CityId}|{type:'visit';place:PlaceId}|{type:'selectNpc';npc:NpcId}|{type:'talk';id:string}|{type:'whereItem';item:ItemId}|{type:'help';id:string;items:string[]}|{type:'confront';clue:string}|{type:'search';id:ObjectId}|{type:'accuse';suspect:NpcId;justification:Evidence|'confession'}|{type:'reset';difficulty:Difficulty;seed?:number;caseId?:string}|{type:'dismiss'}|{type:'snack';sauce:Sauce}|{type:'collect';id:ObjectId}|{type:'eat';item:ItemId}|{type:'drop';item:ItemId}|{type:'recover';item:ItemId}|{type:'gift';item:ItemId}|{type:'trade'}|{type:'service'};
export function searchUnlocked(s:State,rule:SearchRule|undefined){return !rule||(!rule.requiresEvidence||s[rule.requiresEvidence])&&(rule.requiresClues||[]).every(id=>s.dossier.some(e=>e.id===id));}
const arrivalNote=(city:World['cities'][number])=>{const extra=city.region==='Mango Jungle'?copy(' Il fait chaud ici !',' It’s warm here!'):city.region==='Coconut Islands'?copy(' Je sens l’air de la mer.',' I can smell the sea air.'):city.region==='Iron Hollow'?copy(' Les montagnes se dressent devant moi.',' The mountains rise before me.'):city.region==='Grand Central'?copy(' Il y a du mouvement partout.',' There is bustle everywhere.'):city.region==='Bearstone'?copy(' Les sculptures de pierre sont impressionnantes.',' The stone sculptures are impressive.'):copy('','');return copy('Me voici à '+city.name.fr+'.'+extra.fr,'Here I am in '+city.name.en+'.'+extra.en)};
const record=(s:State,text:Copy,cost=1,journal?:State['log'][number]['journal']):State=>({...s,turn:s.turn+(s.caseId===EXPLORATION_ID?0:cost),feedback:text,log:[...s.log,{turn:s.turn+(s.caseId===EXPLORATION_ID?0:cost),text,...(journal?{journal}:{})}]});
export function createEngine(w:World,c:CaseDefinition){
 const initial=(difficulty:Difficulty='junior',seed=1):State=>({caseId:c.id,dossier:c.opening?dossierCatalog(w,c).filter(e=>e.id===c.opening!.id):[],marks:{},verified:[],turn:0,arrived:true,city:'zootown',place:null,npc:null,seed,lucidity:0,insight:null,trust:Object.fromEntries(w.residents.map(n=>[n.id,initialTrust(n)])),socialDone:Object.fromEntries(w.residents.map(n=>[n.id,[]])),bag:startingBag(seed,{apple:3,banana:2,...c.initialItems}),dropped:{},collected:[],messages:Object.fromEntries(w.residents.map(n=>[n.id,[]])),asked:Object.fromEntries(w.residents.map(n=>[n.id,[]])),clues:[],searched:[],photo:false,treasure:false,witness:false,arrested:false,difficulty,feedback:null,log:[]});
 const catalog=dossierCatalog(w,c);
 const hasClues=(s:State,ids:readonly string[]=[])=>ids.every(id=>s.dossier.some(e=>e.id===id));
 const addEntry=(s:State,id:string,cost:number,used?:string[])=>{const entry=catalog.find(e=>e.id===id);return !entry||s.dossier.some(e=>e.id===id)?s.dossier:[...s.dossier,{...entry,...(used?{uses:used}:{}),city:s.city!,place:s.place!,turn:s.turn+cost}]};
 const usable=(s:State,e:Evidence)=>s[e]&&(s.difficulty==='junior'||!c.analyses?.[e]||s.verified.includes(e));
 const won=(s:State)=>c.id!==EXPLORATION_ID&&s.arrested&&c.requirements[s.difficulty].every(e=>usable(s,e));
 const budget=(s:State)=>c.budgets[s.difficulty];
 const medal=(s:State)=>s.turn<=budget(s)?'gold':s.turn<=budget(s)*2?'silver':'bronze';
 const dialogueRules=(id:NpcId)=>[...(c.dialogues[id]||[]),...(c.date&&!c.dialogues[id]?.some(q=>q.id==='alibi')?[{id:'case:alibi',question:copy('Que faisiez-vous le '+c.date.fr+' ?','What were you doing on '+c.date.en+'?'),answer:alibiReply(w.residents.find(n=>n.id===id)!,c.id),cost:0}]:[]),...(c.date?[{id:'case:treasure',question:copy('Avez-vous entendu parler du '+c.treasure.name+' ?','Have you heard about the '+c.treasure.name+'?'),answer:rumourReply(w.residents.find(n=>n.id===id)!,c.id),cost:0}]:[]),...w.residents.filter(n=>n.id===id).flatMap(genericRules)];
 const availableChoices=(s:State)=>{
  if(!s.npc)return [];
  const npc=s.npc,choices=dialogueRules(npc).filter(q=>!s.asked[npc]?.includes(q.id)&&(!q.gift||quantity(s.bag,q.gift)>0)&&(!q.requiresItem||quantity(s.bag,q.requiresItem)>0)&&(!q.requires||s[q.requires])&&hasClues(s,q.requiresClues)&&(q.minTrust===undefined||(s.trust[npc]??0)>=q.minTrust));
  const relevant=choices.some(q=>c.dialogues[npc]?.includes(q)&&!q.confrontWith&&!q.task&&!q.gift&&(q.clue||q.grants||q.id==='request')),previous=s.dossier.some(e=>e.source===npc);
  return choices.map(q=>q.id.startsWith('case:')&&(relevant||previous)?{...q,answer:caseInterviewReply(w.residents.find(n=>n.id===npc)!,q.id,relevant)}:q);
 };
 const missingItems=(s:State)=>[...new Set(Object.entries(c.dialogues).flatMap(([npc,rules])=>rules.filter(q=>!s.asked[npc]?.includes(q.id)&&hasClues(s,q.requiresClues)&&(!q.requires||s[q.requires])&&(s.npc===npc||s.asked[npc]?.includes('request')||q.requiresClues?.some(id=>id!==c.opening?.id))).flatMap(q=>[...(q.task?.items||[]),...(q.gift&&(q.clue||q.grants)?[q.gift]:[]),...(q.requiresItem?[q.requiresItem]:[])])))].filter(id=>!quantity(s.bag,id)&&itemSourceLocations(w,c,id,s.dossier.map(e=>e.id),e=>s[e]).length);
 const context=(s:State,language:'fr'|'en'):DialogueContext|null=>{
  const n=w.residents.find(n=>n.id===s.npc);if(!n)return null;
  return {language,npc:{id:n.id,name:n.name,personality:n.profile?.personality||'neutral'},city:s.city,place:s.place,history:s.messages[n.id]||[],briefing:c.briefing,knownClues:s.clues,inventory:s.bag,visibleChoices:availableChoices(s).map(q=>({id:q.id,question:q.question}))};
 };
 const currentProp=(s:State,id:ObjectId)=>w.props.find(o=>o.id===id&&o.place===s.place);
 const hint=(s:State):Copy=>!c.opening&&c.id!==EXPLORATION_ID&&s.city==='zootown'&&!s.dossier.length&&c.startCity!=='zootown'?copy('Voyage à '+w.cities.find(x=>x.id===c.startCity)!.name.fr+'.','Travel to '+w.cities.find(x=>x.id===c.startCity)!.name.en+'.'):s.difficulty==='expert'&&s.photo&&!usable(s,'photo')?copy('Examine la photo dans ton dossier, depuis un lieu.','Examine the photo in your case file while at a location.'):s.difficulty==='expert'&&s.witness&&!usable(s,'witness')?copy('Ouvre l’aveu ou le témoignage dans ton carnet et examine la preuve.','Open the confession or testimony in your notebook and examine the evidence.'):c.trailHints?.find(h=>!hasClues(s,[h.entry])&&!h.skipIf?.some(id=>hasClues(s,[id])))?.text||(c.trailHints&&!s.arrested?copy('Accuse le coupable avec une preuve ou un témoignage.','Accuse the culprit with evidence or testimony.'):c.hints.find(h=>!s[h.needs])?.text)||copy('Bravo !','Well done!');
 const append=(s:State,n:NpcId,question:Copy,answer:Copy)=>({...s.messages,[n]:[...(s.messages[n]||[]),{speaker:'detective' as const,text:question},{speaker:'npc' as const,text:answer}]});
 function apply(s:State,a:Action):State{
  if(a.type==='reset')return initial(a.difficulty,a.seed);
  if(a.type==='dismiss')return {...s,feedback:null};
  if(s.caseId!==c.id)return s;
  if(a.type==='mark')return s.dossier.some(e=>e.id===a.id)&&['accepted','uncertain','discarded'].includes(a.mark)?{...s,marks:{...s.marks,[a.id]:a.mark}}:s;
  if(won(s))return s;
  if(a.type==='deduce'){
   const progress=eliminationProgress(c,s.dossier);if(!progress||progress.complete||progress.remaining.length!==1||progress.remaining[0].resident!==a.suspect)return s;
   const entry=catalog.find(e=>e.id===progress.mission.conclusion.id)!;
   return record({...s,dossier:[...s.dossier,{...entry,city:s.place?s.city!:entry.city,place:s.place||entry.place,turn:s.turn}],clues:[...s.clues,entry.text]},entry.text,0,{kind:'clue',text:copy('J’ai recoupé les alibis. '+entry.text.fr,'I checked the alibis. '+entry.text.en)});
  }
  if(a.type==='analyse'){
   const task=c.analyses?.[a.evidence];if(!task||!s[a.evidence]||!s.place||s.verified.includes(a.evidence)||!Number.isInteger(a.option)||!task.options[a.option])return s;
   if(a.option!==task.correct)return record(s,copy('Pas tout à fait. Observe les détails et réessaie !','Not quite. Look at the details and try again!'),0);
   return record({...s,verified:[...s.verified,a.evidence]},task.explanation,0);
  }
  if(a.type==='travel'){
   const city=w.cities.find(x=>x.id===(a.city||c.startCity)&&x.background);
   if(!city||city.id===s.city)return s;
   return record({...s,arrived:true,city:city.id,place:null,npc:null},copy('Arrivée à '+city.name.fr+'.','Arrived in '+city.name.en+'.'),travelCostFor(s.city,city.id,city.travelCost,s.caseId===EXPLORATION_ID),{kind:'travel',text:arrivalNote(city)});
  }
  if(a.type==='visit'){
   const place=w.places.find(x=>x.id===a.place&&x.city===s.city);
   return place?record({...s,place:place.id,npc:place.residents[0]||null},copy('Lieu visité : '+place.name.fr,'Visited: '+place.name.en),0):s;
  }
  if(a.type==='selectNpc')return w.places.find(x=>x.id===s.place)?.residents.includes(a.npc)?{...s,npc:a.npc}:s;
  if(a.type==='eat'){
   const item=itemById[a.item];
   if(!item?.edible||!quantity(s.bag,a.item))return s;
   const progress=(s.lucidity||0)+1,insight=progress>=3&&c.id!==EXPLORATION_ID?hint(s):null;
   return record({...s,bag:adjustBag(s.bag,a.item,-1),lucidity:progress%3,insight:insight||s.insight||null},insight?copy('Idée lumineuse ! '+insight.fr,'Bright idea! '+insight.en):copy('Miam ! '+item.name.fr+' !','Yum! '+item.name.en+'!'),0);
  }
  if(!s.place)return s;
  if(a.type==='drop'||a.type==='recover'){
   const item=itemById[a.item],ground=s.dropped[s.place]||{};
   if(!item||item.permanent||c.safeInventory&&a.type==='drop'||!(a.type==='drop'?quantity(s.bag,a.item):quantity(ground,a.item)))return s;
   const delta=a.type==='drop'?-1:1;if(a.type==='recover'&&c.safeInventory&&quantity(s.bag,a.item)>=(counted(w,c,a.item)?3:1))return s;
   return record({...s,bag:a.type==='recover'?addInventory(w,c,s.bag,a.item,1):adjustBag(s.bag,a.item,delta),dropped:{...s.dropped,[s.place]:adjustBag(ground,a.item,-delta)}},a.type==='drop'?copy('Objet déposé : '+item.name.fr,'Item dropped: '+item.name.en):copy('Objet récupéré : '+item.name.fr,'Item recovered: '+item.name.en),0);
  }
  if(a.type==='collect'){
   const prop=currentProp(s,a.id);
   const supply=prop&&collection(w,c,prop);
   if(!prop||!supply||!s.searched.includes(a.id)||!collectionAvailable(w,c,prop,s.bag,s.collected))return s;
   return record({...s,bag:addInventory(w,c,s.bag,supply.itemId,supply.quantity),collected:s.collected.includes(a.id)?s.collected:[...s.collected,a.id]},supply.result,0);
  }
  if(a.type==='search'){
   const prop=currentProp(s,a.id);
   if(!prop)return s;
   const rule=c.searches[a.id],result=rule?.result||prop.inspection;
   if(!searchUnlocked(s,rule))return {...s,feedback:copy('Rien de nouveau pour le moment. Reviens avec un autre indice.','Nothing new yet. Come back with another clue.')};
   if(s.searched.includes(a.id))return {...s,feedback:result};
   return record({...s,...(rule?.grants?{[rule.grants]:true}:{}),searched:[...s.searched,a.id],dossier:addEntry(s,searchId(a.id),rule?1:0),clues:rule?[...s.clues,result]:s.clues},result,rule?1:0,rule?{kind:rule.grants==='treasure'?'milestone':'clue',text:copy('En fouillant '+prop.name.fr+' : '+result.fr,'Searching '+prop.name.en+': '+result.en)}:undefined);
  }
  const npc=s.npc,wNpc=w.residents.find(x=>x.id===npc);
  if(!npc||!wNpc)return s;
  const trust=(delta:number)=>({...s.trust,[npc]:clampTrust((s.trust[npc]||0)+delta)});
  if(a.type==='whereItem'){
   if(!missingItems(s).includes(a.item))return s;
   const item=itemById[a.item],locations=itemSourceLocations(w,c,a.item,s.dossier.map(e=>e.id),e=>s[e]).sort((a,b)=>Number(b.city.id===s.city)-Number(a.city.id===s.city));
   const question=copy('Savez-vous où trouver : '+item.name.fr+' ?','Do you know where I can find: '+item.name.en+'?');
   const intro=directionReply(wNpc,a.item,locations.some(l=>l.city.id===s.city));
   const answer=copy(intro.fr+' '+locations.map(x=>x.city.name.fr+' — '+x.place.name.fr+' ('+x.prop.name.fr+')').join(' ; ')+'.',intro.en+' '+locations.map(x=>x.city.name.en+' — '+x.place.name.en+' ('+x.prop.name.en+')').join('; ')+'.');
   return record({...s,messages:append(s,npc,question,answer)},answer,0);
  }
  if(a.type==='gift'){
   const item=itemById[a.item];if(!Object.hasOwn(itemById,a.item)||item.permanent||!quantity(s.bag,a.item)||!canGift(w,c,a.item))return s;
   const reaction=giftReaction(wNpc,a.item,(s.messages[npc]||[]).filter(m=>m.speaker==='detective'&&m.text.en.startsWith('Here is a gift:')).length),question=copy('Je vous offre : '+item.name.fr+'.','Here is a gift: '+item.name.en+'.');
   return record({...s,bag:adjustBag(s.bag,a.item,-1),trust:trust(reaction.delta),messages:append(s,npc,question,reaction.text)},reaction.text);
  }
  if(a.type==='trade'){
   const trade=wNpc.profile?.trade;
   if(!trade||s.socialDone[npc].includes('trade')||!quantity(s.bag,trade.give)||!canGift(w,c,trade.give))return s;
   const response=copy('Marché conclu ! Voici : '+itemById[trade.receive].name.fr+'.','Deal! Here is: '+itemById[trade.receive].name.en+'.');
   return record({...s,bag:addInventory(w,c,adjustBag(s.bag,trade.give,-1),trade.receive,1),socialDone:{...s.socialDone,[npc]:[...s.socialDone[npc],'trade']},trust:trust(1),messages:append(s,npc,questions.trade,response)},response);
  }
  if(a.type==='service'){
   const service=wNpc.profile?.service;
   if(!service||s.socialDone[npc].includes('service')||!quantity(s.bag,service.item))return s;
   return record({...s,socialDone:{...s.socialDone,[npc]:[...s.socialDone[npc],'service']},trust:trust(2),messages:append(s,npc,questions.service,service.thanks)},service.thanks);
  }
  if(a.type==='snack'){
   if(wNpc.activity!=='hotdog')return s;
   const question=a.sauce==='mayo'?copy('Un hot dog mayo, s’il vous plaît !','A hot dog with mayo, please!'):copy('Un hot dog sauce tomate, s’il vous plaît !','A hot dog with tomato sauce, please!');
   const response=copy('Avec plaisir ! C’est offert !','With pleasure! It’s on the house.');
   return record({...s,bag:addInventory(w,c,s.bag,'hotdog-'+a.sauce,1),messages:append(s,npc,question,response)},question,0);
  }
  if(a.type==='accuse'){
   if(c.id===EXPLORATION_ID)return s;
   if(a.suspect!==npc||s.arrested)return s;
   const confession=a.justification==='confession'&&s.dossier.some(e=>e.source===npc&&e.visual==='motive'&&c.arrestClues?.includes(e.id));
   const validEvidence=a.justification==='confession'?confession&&c.arrestEvidence[s.difficulty].some(e=>usable(s,e)):usable(s,a.justification);
   if(!validEvidence||c.opening&&!c.requirements[s.difficulty].every(e=>usable(s,e)))return s;
   if(npc!==c.culprit||!(a.justification==='confession'?confession:c.arrestEvidence[s.difficulty].includes(a.justification))||!hasClues(s,c.arrestClues))return record({...s,trust:trust(-1)},copy('Accusation refusée. Continue ton enquête !','Accusation rejected. Keep investigating!'));
   return record({...s,arrested:true},c.admission,1,{kind:'milestone',text:c.admission});
  }
  if(a.type!=='talk'&&a.type!=='confront'&&a.type!=='help')return s;
  const presented=a.type==='confront'?s.dossier.find(e=>e.id===a.clue):undefined;
  if(a.type==='confront'&&(!c.opening||!presented))return s;
  const q=availableChoices(s).find(x=>a.type==='talk'?x.id===a.id&&!x.confrontWith&&!x.task:a.type==='help'?x.id===a.id&&!!x.task:x.confrontWith?.includes(a.clue));
  const witness=presented&&w.residents.find(n=>n.id===presented.source);
  const challenge=presented?(witness?copy('J’ai un témoignage de '+witness.name.fr+' : « '+presented.text.fr+' » Qu’en dites-vous ?','I have a statement from '+witness.name.en+': “'+presented.text.en+'” What do you say?'):copy('Regardez cet indice : '+presented.text.fr+' Qu’en dites-vous ?','Look at this clue: '+presented.text.en+' What do you say?')):undefined;
  if(a.type==='confront'&&!q){
   const matching= c.dialogues[npc]?.find(r=>r.confrontWith?.includes(a.clue)&&!s.asked[npc]?.includes(r.id));
   const missing=matching?.requiresClues?.filter(id=>!hasClues(s,[id]))||[];
   const local=availableChoices(s).find(r=>missing.includes(dialogueId(npc,r.id))&&!r.task&&!r.confrontWith&&!r.gift);
   const response=local?copy('Avant de répondre à cet indice, laisse-moi expliquer ma version des faits. Demande-moi ce que j’ai fait.','Before I answer that clue, let me explain my side. Ask me what I did.'):matching?copy('Cet indice mérite une explication, mais il manque encore un élément pour tirer une conclusion.','That clue deserves an explanation, but one piece is still missing before we can draw a conclusion.'):objectionReply(wNpc,(s.messages[npc]||[]).filter(m=>m.speaker==='detective'&&(m.text.en.startsWith('I have a statement')||m.text.en.startsWith('Look at this clue'))).length);
   return record({...s,messages:append(s,npc,challenge!,response)},response,0);
  }
  if(!q)return s;
  if(a.type==='help'){
   const task=q.task!;if(!Array.isArray(a.items)||a.items.length!==task.items.length||new Set(a.items).size!==task.items.length||!task.items.every(id=>a.items.includes(id)&&quantity(s.bag,id)))return record(s,copy('Essaie une autre combinaison. Tes objets restent dans le sac.','Try another combination. Your items stay in the bag.'),0);
  }
  if(q.gift&&!canGift(w,c,q.gift))return s;
  let nextBag=q.gift?adjustBag(s.bag,q.gift,-1):s.bag;
  if(a.type==='help'&&q.task){for(const id of q.task.items)if(canGift(w,c,id)&&counted(w,c,id))nextBag=adjustBag(nextBag,id,-1);if(q.task.produces)nextBag=addInventory(w,c,nextBag,q.task.produces,1)}
  return record({...s,trust:trust(q.gift?giftReaction(wNpc,q.gift).delta:q.trustDelta||0),...(q.grants?{[q.grants]:true}:{}),bag:nextBag,messages:append(s,npc,challenge||q.question,q.answer),asked:{...s.asked,[npc]:[...s.asked[npc],q.id]},dossier:addEntry(s,dialogueId(npc,q.id),q.cost??1,a.type==='confront'?[...(q.requiresClues||[]),a.clue]:undefined),clues:q.clue?[...s.clues,q.answer]:s.clues},q.answer,q.cost??1,(q.clue||q.grants||q.id==='request')?{kind:q.clue||q.grants?'clue':'interview',text:copy('Discussion avec '+wNpc.name.fr+' : « '+q.answer.fr+' »','Spoke with '+wNpc.name.en+': “'+q.answer.en+'”')}:undefined);
 }
 function reduce(s:State,a:Action):State{
  const next=apply(s,a),p=c.autoDeduction&&next!==s?eliminationProgress(c,next.dossier):null;
  if(!p||p.complete||p.remaining.length!==1)return next;
  const result=apply(next,{type:'deduce',suspect:p.remaining[0].resident});
  // Clearly announce the automatic deduction in the conversation or search panel.
  const conclusion=p.mission.conclusion.text,npc=next.npc;
  if(npc&&['talk','confront','help'].includes(a.type))return {...result,feedback:next.feedback,messages:{...result.messages,[npc]:[...result.messages[npc],{speaker:'detective',text:conclusion}]}};
  if(a.type==='search'&&next.feedback)return {...result,feedback:copy(next.feedback.fr+' '+conclusion.fr,next.feedback.en+' '+conclusion.en)};
  return result;
 }
 return {initial,reduce,won,budget,medal,hint,availableChoices,dialogueRules,context,usable,missingItems};
}
const authoredEngine=createEngine(world,activeCase);
export const initial=authoredEngine.initial,dialogueRules=authoredEngine.dialogueRules;
export function engineFor(id:string){const c=resolveCase(id);return c?createEngine(world,c):null;}
const engine=(s:State)=>engineFor(s.caseId)||authoredEngine;
export const reduce=(s:State,a:Action):State=>{
 if(a.type==='reset'&&a.caseId){const e=engineFor(a.caseId);return e?e.initial(a.difficulty,parseCaseCode(a.caseId)??a.seed):s;}
 return engine(s).reduce(s,a);
};
export const won=(s:State)=>engine(s).won(s),budget=(s:State)=>engine(s).budget(s),medal=(s:State)=>engine(s).medal(s),hint=(s:State)=>engine(s).hint(s),availableChoices=(s:State)=>engine(s).availableChoices(s),context=(s:State,l:'fr'|'en')=>engine(s).context(s,l),usable=(s:State,e:Evidence)=>engine(s).usable(s,e);
export const greeting=questions.greeting;

export const missingItems=(s:State)=>engine(s).missingItems(s);
