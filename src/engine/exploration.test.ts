import {expect,test} from 'vitest';
import {EXPLORATION_ID} from '../cases/index';
import {availableChoices,initial,reduce,won} from './game';
import {readSave,writeSave,SAVE_KEY,EXPLORATION_SAVE_KEY,type Snapshot} from './save';
import {world} from '../world/content';
const start=()=>reduce(initial(),{type:'reset',difficulty:'junior',seed:123,caseId:EXPLORATION_ID});
test('exploration can reach every playable city and place without accumulating turns or case evidence',()=>{
 let s=start();
 for(const city of world.cities.filter(c=>c.background)){
  s=reduce(s,{type:'travel',city:city.id});expect(s.city).toBe(city.id);
  for(const place of world.places.filter(p=>p.city===city.id)){
   s=reduce(s,{type:'visit',place:place.id});expect(s.place).toBe(place.id);
   for(const prop of world.props.filter(p=>p.place===place.id))s=reduce(s,{type:'search',id:prop.id});
  }
 }
 expect(s.turn).toBe(0);expect(s.dossier).toEqual([]);expect(s.clues).toEqual([]);
 expect([s.photo,s.treasure,s.witness,s.arrested,won(s)]).toEqual([false,false,false,false,false]);
});
test('exploration keeps generic dialogue, gifts, snacks, inventory and inspections but not case rules',()=>{
 let s=reduce(start(),{type:'travel',city:'snowflake'});
 s=reduce(s,{type:'visit',place:'stand'});
 expect(availableChoices(s).length).toBeGreaterThan(0);expect(availableChoices(s).every(c=>c.id.startsWith('generic:'))).toBe(true);
 s=reduce(s,{type:'talk',id:availableChoices(s)[0].id});expect(s.messages.morris.length).toBe(2);
 s=reduce(s,{type:'search',id:'barrels'});s=reduce(s,{type:'collect',id:'barrels'});expect(s.bag.pickle).toBeGreaterThanOrEqual(3);
 s=reduce(s,{type:'gift',item:'pickle'});s=reduce(s,{type:'snack',sauce:'mayo'});expect(s.bag['hotdog-mayo']).toBeGreaterThanOrEqual(1);
 expect(reduce(s,{type:'accuse',suspect:'morris',justification:'photo'})).toBe(s);
 expect(s.turn).toBe(0);expect(s.log.length).toBeGreaterThan(0);
});
test('exploration and case saves are isolated and resume exactly',()=>{
 const map=new Map<string,string>(),storage={getItem:(k:string)=>map.get(k)||null,setItem:(k:string,v:string)=>{map.set(k,v)}};
 const snapshot=(state:Snapshot['state']):Snapshot=>({state,started:true,view:'world',lang:'fr',panel:null,destination:'snowflake',searchedObject:null,showHint:false});
 const investigation=snapshot(reduce(initial(),{type:'travel'})),exploration=snapshot(reduce(start(),{type:'travel',city:'pirate-village'}));
 expect(writeSave(storage,investigation)).toBe(true);const before=map.get(SAVE_KEY);
 expect(writeSave(storage,exploration,'explore')).toBe(true);expect(map.get(SAVE_KEY)).toBe(before);
 expect(readSave(storage).snapshot).toEqual(investigation);expect(readSave(storage,'explore').snapshot).toEqual(exploration);
 expect(writeSave(storage,exploration)).toBe(false);expect(writeSave(storage,investigation,'explore')).toBe(false);
 map.set(EXPLORATION_SAVE_KEY,before!);expect(readSave(storage,'explore').error).toBe(true);
});
