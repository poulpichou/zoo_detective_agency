import {answer,choices,copy,type Copy,type PlaceId} from '../world/content';
export type Message={speaker:'npc'|'detective';text:Copy};
export type State={turn:number;arrived:boolean;place:PlaceId|null;inventory:number;messages:Record<PlaceId,Message[]>;asked:Record<PlaceId,string[]>;clues:Copy[]};
export const initial=():State=>({turn:0,arrived:false,place:null,inventory:2,messages:{arena:[],stand:[],locker:[]},asked:{arena:[],stand:[],locker:[]},clues:[]});
export type Action={type:'travel'}|{type:'visit';place:PlaceId}|{type:'talk';id:string};
export function reduce(s:State,a:Action):State{
 if(a.type==='travel')return s.arrived?s:{...s,arrived:true,turn:s.turn+2};
 if(a.type==='visit')return s.arrived?{...s,place:a.place}:s;
 const p=s.place,q=choices.find(c=>c.id===a.id);
 if(!p||!q||s.asked[p].includes(a.id)||(a.id==='gift'&&s.inventory===0))return s;
 const response=answer(p,a.id);
 return {...s,turn:s.turn+1,inventory:s.inventory-(a.id==='gift'?1:0),messages:{...s.messages,[p]:[...s.messages[p],{speaker:'detective',text:q.question},{speaker:'npc',text:response}]},asked:{...s.asked,[p]:[...s.asked[p],a.id]},clues:a.id==='gift'?s.clues:[...s.clues,response]};
}
export const greeting=copy('Bonjour, détective !','Hello, detective!');
