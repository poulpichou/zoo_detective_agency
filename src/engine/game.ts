import {answer,choices,copy,objects,places,type Copy,type PlaceId,type ObjectId} from '../world/content';
export type Message={speaker:'npc'|'detective';text:Copy};
export type Difficulty='junior'|'expert';
export type Sauce='mayo'|'tomato';
export type State={turn:number;arrived:boolean;place:PlaceId|null;inventory:number;hotdogs:Record<Sauce,number>;picklesCollected:boolean;messages:Record<PlaceId,Message[]>;asked:Record<PlaceId,string[]>;clues:Copy[];searched:ObjectId[];photo:boolean;treasure:boolean;witness:boolean;arrested:boolean;difficulty:Difficulty;feedback:Copy|null;log:{turn:number;text:Copy}[]};
export const initial=(difficulty:Difficulty='junior'):State=>({turn:0,arrived:false,place:null,inventory:2,hotdogs:{mayo:0,tomato:0},picklesCollected:false,messages:{arena:[],stand:[],locker:[]},asked:{arena:[],stand:[],locker:[]},clues:[],searched:[],photo:false,treasure:false,witness:false,arrested:false,difficulty,feedback:null,log:[]});
export const won=(s:State)=>s.arrested&&s.treasure&&(s.difficulty==='junior'||(s.photo&&s.witness));
export const budget=(s:State)=>s.difficulty==='junior'?25:35;
export const medal=(s:State)=>s.turn<=budget(s)?'gold':s.turn<=budget(s)*2?'silver':'bronze';
export type Action={type:'travel'}|{type:'visit';place:PlaceId}|{type:'talk';id:string}|{type:'search';id:ObjectId}|{type:'accuse';suspect:PlaceId;justification:'photo'|'witness'|'treasure'}|{type:'reset';difficulty:Difficulty}|{type:'dismiss'}|{type:'snack';sauce:Sauce}|{type:'collectPickles'}|{type:'eat';sauce:Sauce};
const record=(s:State,text:Copy,cost=1):State=>({...s,turn:s.turn+cost,feedback:text,log:[...s.log,{turn:s.turn+cost,text}]});
export function reduce(s:State,a:Action):State{
 if(a.type==='reset')return initial(a.difficulty);
 if(a.type==='dismiss')return {...s,feedback:null};
 if(won(s))return s;
 if(a.type==='travel')return s.arrived?s:record({...s,arrived:true},copy('Arrivée à Snowflake.','Arrived in Snowflake.'),2);
 if(a.type==='visit')return s.arrived?record({...s,place:a.place},copy('Lieu visité : '+places.find(p=>p.id===a.place)!.name.fr,'Visited: '+places.find(p=>p.id===a.place)!.name.en),0):s;
 if(a.type==='eat'){
  if(!s.hotdogs[a.sauce])return s;
  return record({...s,hotdogs:{...s.hotdogs,[a.sauce]:s.hotdogs[a.sauce]-1}},copy('Miam ! Ce hot dog était délicieux.','Yum! That hot dog was delicious.'),0);
 }
 const p=s.place;
 if(!p)return s;
 if(a.type==='snack'){
  if(p!=='stand')return s;
  const question=a.sauce==='mayo'?copy('Un hot dog mayo, s’il vous plaît !','A hot dog with mayo, please!'):copy('Un hot dog sauce tomate, s’il vous plaît !','A hot dog with tomato sauce, please!');
  const response=copy('Avec plaisir ! C’est offert par Morris.','With pleasure! It’s on the house.');
  return record({...s,hotdogs:{...s.hotdogs,[a.sauce]:s.hotdogs[a.sauce]+1},messages:{...s.messages,stand:[...s.messages.stand,{speaker:'detective',text:question},{speaker:'npc',text:response}]}},question,0);
 }
 if(a.type==='collectPickles'){
  if(p!=='stand'||!s.searched.includes('barrels')||s.picklesCollected)return s;
  return record({...s,inventory:s.inventory+3,picklesCollected:true},copy('Trois cornichons ajoutés au sac.','Three pickles added to the bag.'),0);
 }
 if(a.type==='search'){
  const obj=objects.find(x=>x.id===a.id&&x.place===p);
  if(!obj)return s;
  if(s.searched.includes(a.id))return {...s,feedback:obj.result};
  return record({...s,searched:[...s.searched,a.id],photo:s.photo||a.id==='bench',treasure:s.treasure||a.id==='bag',clues:a.id==='bench'||a.id==='bag'?[...s.clues,obj.result]:s.clues},obj.result,a.id==='bench'||a.id==='bag'?1:0);
 }
 if(a.type==='accuse'){
  const valid=a.justification==='photo'?s.photo:a.justification==='witness'?s.witness:s.treasure;
  if(a.suspect!==p||!valid||s.arrested)return s;
  if(a.suspect!=='locker'||(s.difficulty==='expert'&&a.justification!=='photo'))return record(s,copy('Accusation refusée. Continue ton enquête !','Accusation rejected. Keep investigating!'));
  return record({...s,arrested:true},copy('Pip reconnaît le vol. Bien joué !','Pip admits the theft. Well done!'));
 }
 const q=choices.find(c=>c.id===a.id);
 if(!q||s.asked[p].includes(a.id)||(a.id==='gift'&&s.inventory===0)||(a.id==='confront'&&(p!=='locker'||!s.photo)))return s;
 const response=answer(p,a.id);
 return record({...s,inventory:s.inventory-(a.id==='gift'?1:0),messages:{...s.messages,[p]:[...s.messages[p],{speaker:'detective',text:q.question},{speaker:'npc',text:response}]},asked:{...s.asked,[p]:[...s.asked[p],a.id]},clues:a.id==='gift'?s.clues:[...s.clues,response],witness:s.witness||(p==='stand'&&a.id==='seen')},response);
}
export const greeting=copy('Bonjour, détective !','Hello, detective!');
export const hint=(s:State):Copy=>!s.arrived?copy('Voyage à Snowflake.','Travel to Snowflake.'):!s.witness?copy('Demande à Morris ce qu’il a vu.','Ask Morris what he saw.'):!s.photo?copy('Fouille le banc près de la patinoire.','Search the bench by the rink.'):!s.treasure?copy('Fouille le sac dans le vestiaire.','Search the bag in the locker room.'):!s.arrested?copy('Accuse Pip dans le vestiaire en présentant la photo.','Accuse Pip in the locker room using the photograph.'):copy('Bravo !','Well done!');
