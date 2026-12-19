import {expect,test} from 'vitest';
import {initial,reduce} from './game';
import {readSave,writeSave,SAVE_KEY,type Snapshot} from './save';
import {ordinaryItems,startingBag,kit,quantity,adjustBag} from '../world/items';
const store=()=>{const m=new Map<string,string>();return {getItem:(k:string)=>m.get(k)||null,setItem:(k:string,v:string)=>{m.set(k,v)}}};
test('100 ordinary items, repeatable ten starting objects, permanent kit separate',()=>{
 expect(ordinaryItems).toHaveLength(100);expect(new Set(ordinaryItems.map(i=>i.id)).size).toBe(100);
 const bag=startingBag(123,{pickle:2});expect(Object.values(bag).reduce((a,b)=>a+b,0)).toBe(10);
 expect(bag).toEqual(startingBag(123,{pickle:2}));expect(bag).not.toEqual(startingBag(124,{pickle:2}));
 expect(kit.every(i=>!bag[i.id])).toBe(true);expect(adjustBag(bag,'zda-badge',1)).toBe(bag);
 expect(adjustBag(bag,'__proto__',1)).toBe(bag);
});
test('inventory, dropped objects, conversation, language and open view round trip',()=>{
 let s=reduce(initial('expert',993),{type:'travel'});
 s=reduce(s,{type:'visit',place:'stand'});
 s=reduce(s,{type:'talk',id:'seen'});
 s=reduce(s,{type:'snack',sauce:'mayo'});
 s=reduce(s,{type:'drop',item:'pickle'});
 expect(quantity(s.bag,'pickle')).toBe(1);
 expect(s.dropped.stand.pickle).toBe(1);
 const snapshot:Snapshot={state:s,started:true,view:'place',lang:'en',panel:'talk',destination:'snowflake',searchedObject:null,showHint:false};
 const storage=store();expect(writeSave(storage,snapshot)).toBe(true);
 const restored=readSave(storage);expect(restored.error).toBe(false);expect(restored.snapshot).toEqual(snapshot);
 s=restored.snapshot!.state;
 s=reduce(s,{type:'visit',place:'arena'});
 expect(reduce(s,{type:'recover',item:'pickle'})).toBe(s);
 s=reduce(s,{type:'visit',place:'stand'});
 s=reduce(s,{type:'recover',item:'pickle'});
 expect(quantity(s.bag,'pickle')).toBe(2);expect(s.dropped.stand.pickle).toBeUndefined();
 expect(s.messages.morris).toHaveLength(4);expect(s.witness).toBe(true);
});
test('missing, corrupt, incompatible and unavailable storage handled safely',()=>{
 const storage=store();expect(readSave(storage)).toEqual({snapshot:null,error:false});
 for(const bad of ['oops','{"version":99}', '{"version":1,"snapshot":{"state":{}}}']){
  storage.setItem(SAVE_KEY,bad);expect(readSave(storage)).toEqual({snapshot:null,error:true});expect(storage.getItem(SAVE_KEY)).toBe(bad);
 }
 const failing={getItem:()=>{throw Error('blocked')},setItem:()=>{throw Error('blocked')}};
 expect(readSave(failing).error).toBe(true);
 expect(writeSave(failing,{} as Snapshot)).toBe(false);
});

test('P2.2 v1 save migrates without losing bag, evidence or history',()=>{
 let s=reduce(initial(),{type:'travel'});s=reduce(s,{type:'visit',place:'stand'});s=reduce(s,{type:'talk',id:'gift'});
 const {trust,socialDone,dossier,marks,verified,...legacy}=s;
 const storage=store();storage.setItem(SAVE_KEY,JSON.stringify({version:1,snapshot:{state:legacy,started:true,view:'place',lang:'fr',panel:'talk',destination:'snowflake',searchedObject:null,showHint:false}}));
 const restored=readSave(storage);expect(restored.error).toBe(false);expect(restored.snapshot?.state.bag).toEqual(s.bag);expect(restored.snapshot?.state.messages).toEqual(s.messages);expect(restored.snapshot?.state.trust.morris).toBe(3);
 expect(writeSave(storage,restored.snapshot!)).toBe(true);expect(JSON.parse(storage.getItem(SAVE_KEY)!).version).toBe(3);
});

test('v2 evidence and testimony migrate to protected dossier without fabricated turn numbers',()=>{
 let s=reduce(initial('expert'),{type:'travel'});s=reduce(s,{type:'visit',place:'arena'});s=reduce(s,{type:'search',id:'bench'});
 s=reduce(s,{type:'visit',place:'stand'});s=reduce(s,{type:'talk',id:'seen'});
 const {dossier,marks,verified,...legacy}=s;
 const storage=store();storage.setItem(SAVE_KEY,JSON.stringify({version:2,snapshot:{state:legacy,started:true,view:'place',lang:'fr',panel:'talk',destination:'snowflake',searchedObject:null,showHint:false}}));
 const restored=readSave(storage);expect(restored.error).toBe(false);expect(restored.snapshot?.state.dossier.map(e=>e.id)).toEqual(['search:bench','talk:morris:seen']);expect(restored.snapshot?.state.dossier.every(e=>e.turn===null)).toBe(true);
});
test('separate personal panels and legacy detective panel preserve the same save state',()=>{
 const state=initial(),storage=store();
 for(const panel of ['backpack','notebook','detective'] as const){
  const snapshot:Snapshot={state,started:true,view:'world',lang:'fr',panel,destination:'snowflake',searchedObject:null,showHint:false};
  expect(writeSave(storage,snapshot)).toBe(true);expect(readSave(storage)).toEqual({snapshot,error:false});
 }
});
