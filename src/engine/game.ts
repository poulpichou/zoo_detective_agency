import {adjustBag,quantity,startingBag,itemById,type Bag,type ItemId} from '../world/items';
import {world} from '../world/content';
import {copy,type World,type Copy,type CityId,type PlaceId,type ObjectId,type NpcId,type Sauce} from '../world/model';
import {activeCase} from '../cases/index';
import type {CaseDefinition,Difficulty,Evidence} from '../cases/model';
export type {Difficulty, Sauce};
export type Message={speaker:'npc'|'detective';text:Copy};
export type State={caseId:string;turn:number;arrived:boolean;city:CityId|null;place:PlaceId|null;npc:NpcId|null;seed:number;bag:Bag;dropped:Record<PlaceId,Bag>;collected:ObjectId[];messages:Record<NpcId,Message[]>;asked:Record<NpcId,string[]>;clues:Copy[];searched:ObjectId[];photo:boolean;treasure:boolean;witness:boolean;arrested:boolean;difficulty:Difficulty;feedback:Copy|null;log:{turn:number;text:Copy}[]};
export type Action={type:'travel';city?:CityId}|{type:'visit';place:PlaceId}|{type:'selectNpc';npc:NpcId}|{type:'talk';id:string}|{type:'search';id:ObjectId}|{type:'accuse';suspect:NpcId;justification:Evidence}|{type:'reset';difficulty:Difficulty;seed?:number}|{type:'dismiss'}|{type:'snack';sauce:Sauce}|{type:'collect';id:ObjectId}|{type:'eat';item:ItemId}|{type:'drop';item:ItemId}|{type:'recover';item:ItemId};
const record=(s:State,text:Copy,cost=1):State=>({...s,turn:s.turn+cost,feedback:text,log:[...s.log,{turn:s.turn+cost,text}]});
export function createEngine(w:World,c:CaseDefinition){
 const initial=(difficulty:Difficulty='junior',seed=1):State=>({caseId:c.id,turn:0,arrived:false,city:null,place:null,npc:null,seed,bag:startingBag(seed,c.initialItems),dropped:{},collected:[],messages:Object.fromEntries(w.residents.map(n=>[n.id,[]])),asked:Object.fromEntries(w.residents.map(n=>[n.id,[]])),clues:[],searched:[],photo:false,treasure:false,witness:false,arrested:false,difficulty,feedback:null,log:[]});
 const won=(s:State)=>s.arrested&&c.requirements[s.difficulty].every(e=>s[e]);
 const budget=(s:State)=>c.budgets[s.difficulty];
 const medal=(s:State)=>s.turn<=budget(s)?'gold':s.turn<=budget(s)*2?'silver':'bronze';
 const availableChoices=(s:State)=>s.npc?(c.dialogues[s.npc]||[]).filter(q=>!s.asked[s.npc!]?.includes(q.id)&&(!q.gift||quantity(s.bag,q.gift)>0)&&(!q.requires||s[q.requires])):[];
 const currentProp=(s:State,id:ObjectId)=>w.props.find(o=>o.id===id&&o.place===s.place);
 const hint=(s:State):Copy=>c.hints.find(h=>!s[h.needs])?.text||copy('Bravo !','Well done!');
 const append=(s:State,n:NpcId,question:Copy,answer:Copy)=>({...s.messages,[n]:[...(s.messages[n]||[]),{speaker:'detective' as const,text:question},{speaker:'npc' as const,text:answer}]});
 function reduce(s:State,a:Action):State{
  if(a.type==='reset')return initial(a.difficulty,a.seed);
  if(a.type==='dismiss')return {...s,feedback:null};
  if(won(s)||s.caseId!==c.id)return s;
  if(a.type==='travel'){
   const city=w.cities.find(x=>x.id===(a.city||c.startCity)&&x.background);
   if(!city||city.id===s.city)return s;
   return record({...s,arrived:true,city:city.id,place:null,npc:null},copy('Arrivée à '+city.name.fr+'.','Arrived in '+city.name.en+'.'),city.travelCost);
  }
  if(a.type==='visit'){
   const place=w.places.find(x=>x.id===a.place&&x.city===s.city);
   return place?record({...s,place:place.id,npc:place.residents[0]||null},copy('Lieu visité : '+place.name.fr,'Visited: '+place.name.en),0):s;
  }
  if(a.type==='selectNpc')return w.places.find(x=>x.id===s.place)?.residents.includes(a.npc)?{...s,npc:a.npc}:s;
  if(a.type==='eat'){
   const item=itemById[a.item];
   if(!item?.edible||!quantity(s.bag,a.item))return s;
   return record({...s,bag:adjustBag(s.bag,a.item,-1)},copy('Miam ! '+item.name.fr+' !','Yum! '+item.name.en+'!'),0);
  }
  if(!s.place)return s;
  if(a.type==='drop'||a.type==='recover'){
   const item=itemById[a.item],ground=s.dropped[s.place]||{};
   if(!item||item.permanent||!(a.type==='drop'?quantity(s.bag,a.item):quantity(ground,a.item)))return s;
   const delta=a.type==='drop'?-1:1;
   return record({...s,bag:adjustBag(s.bag,a.item,delta),dropped:{...s.dropped,[s.place]:adjustBag(ground,a.item,-delta)}},a.type==='drop'?copy('Objet déposé : '+item.name.fr,'Item dropped: '+item.name.en):copy('Objet récupéré : '+item.name.fr,'Item recovered: '+item.name.en),0);
  }
  if(a.type==='collect'){
   const prop=currentProp(s,a.id);
   if(!prop?.collect||!s.searched.includes(a.id)||s.collected.includes(a.id))return s;
   return record({...s,bag:adjustBag(s.bag,prop.collect.itemId,prop.collect.quantity),collected:[...s.collected,a.id]},prop.collect.result,0);
  }
  if(a.type==='search'){
   const prop=currentProp(s,a.id);
   if(!prop)return s;
   const rule=c.searches[a.id],result=rule?.result||prop.inspection;
   if(s.searched.includes(a.id))return {...s,feedback:result};
   return record({...s,...(rule?{[rule.grants]:true}:{}),searched:[...s.searched,a.id],clues:rule?[...s.clues,result]:s.clues},result,rule?1:0);
  }
  const npc=s.npc,wNpc=w.residents.find(x=>x.id===npc);
  if(!npc||!wNpc)return s;
  if(a.type==='snack'){
   if(wNpc.activity!=='hotdog')return s;
   const question=a.sauce==='mayo'?copy('Un hot dog mayo, s’il vous plaît !','A hot dog with mayo, please!'):copy('Un hot dog sauce tomate, s’il vous plaît !','A hot dog with tomato sauce, please!');
   const response=copy('Avec plaisir ! C’est offert !','With pleasure! It’s on the house.');
   return record({...s,bag:adjustBag(s.bag,'hotdog-'+a.sauce,1),messages:append(s,npc,question,response)},question,0);
  }
  if(a.type==='accuse'){
   if(a.suspect!==npc||!s[a.justification]||s.arrested)return s;
   if(npc!==c.culprit||!c.arrestEvidence[s.difficulty].includes(a.justification))return record(s,copy('Accusation refusée. Continue ton enquête !','Accusation rejected. Keep investigating!'));
   return record({...s,arrested:true},c.admission);
  }
  const q=availableChoices(s).find(x=>x.id===a.id);
  if(!q)return s;
  return record({...s,...(q.grants?{[q.grants]:true}:{}),bag:q.gift?adjustBag(s.bag,q.gift,-1):s.bag,messages:append(s,npc,q.question,q.answer),asked:{...s.asked,[npc]:[...s.asked[npc],q.id]},clues:q.clue?[...s.clues,q.answer]:s.clues},q.answer);
 }
 return {initial,reduce,won,budget,medal,hint,availableChoices};
}
export const {initial,reduce,won,budget,medal,hint,availableChoices}=createEngine(world,activeCase);
export const greeting=copy('Bonjour, détective !','Hello, detective!');
