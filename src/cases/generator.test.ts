import {test,expect} from 'vitest';
import {generateCase,caseCode,parseCaseCode} from './generator';
import {world} from '../world/content';
import {createEngine,initial,reduce} from '../engine/game';
import {readSave,writeSave,type Snapshot} from '../engine/save';
test('versioned codes and deterministic, varied solutions',()=>{
 const variants=Array.from({length:100},(_,i)=>generateCase(world,i)!);
 expect(generateCase(world,19)).toEqual(generateCase(world,19));
 expect(parseCaseCode(caseCode(4294967295))).toBe(4294967295);expect(parseCaseCode('ZDA4-00000000')).toBeNull();
 expect(new Set(variants.map(c=>c.culprit)).size).toBe(15);expect(new Set(variants.map(c=>c.treasure.name)).size).toBe(5);
 expect(generateCase({...world,places:[]},1)).toBeNull();
});
test('100 seeds, both difficulties: valid solution and no time limit or item dependency',()=>{
 for(let seed=0;seed<100;seed++){
  const c=generateCase(world,seed)!,e=createEngine(world,c);
  for(const difficulty of ['junior','expert'] as const){
   let s=e.reduce(e.initial(difficulty,seed),{type:'travel',city:c.startCity});s={...s,turn:1000,bag:{}};
   for(const [id,rule] of Object.entries(c.searches)){
    const p=world.props.find(p=>p.id===id)!;s=e.reduce(s,{type:'visit',place:p.place});s=e.reduce(s,{type:'search',id});
    if(rule.grants==='photo')s=e.reduce(s,{type:'analyse',evidence:'photo',option:c.analyses!.photo!.correct});
   }
   const witness=Object.keys(c.dialogues).find(n=>c.dialogues[n].some(r=>r.grants==='witness'))!;
   s=e.reduce(s,{type:'visit',place:world.places.find(p=>p.residents.includes(witness))!.id});s=e.reduce(s,{type:'selectNpc',npc:witness});s=e.reduce(s,{type:'talk',id:'seen'});
   s=e.reduce(s,{type:'visit',place:world.places.find(p=>p.residents.includes(c.culprit))!.id});s=e.reduce(s,{type:'selectNpc',npc:c.culprit});s=e.reduce(s,{type:'accuse',suspect:c.culprit,justification:'photo'});
   expect(e.won(s),c.id+' '+difficulty).toBe(true);expect(e.medal(s)).toBe('bronze');
  }
 }
});
test('generated case save round trip and dynamic reducer',()=>{
 const id=caseCode(42),c=generateCase(world,42)!;
 let s=reduce(initial(),{type:'reset',difficulty:'expert',seed:42,caseId:id});expect(s.caseId).toBe(id);
 s=reduce(s,{type:'travel',city:c.startCity});
 const photo=Object.keys(c.searches).find(id=>c.searches[id].grants==='photo')!;
 s=reduce(s,{type:'visit',place:world.props.find(p=>p.id===photo)!.place});s=reduce(s,{type:'search',id:photo});expect(s.photo).toBe(true);
 const snapshot:Snapshot={state:s,started:true,view:'place',lang:'fr',panel:'search',destination:c.startCity,searchedObject:photo,showHint:false};
 let raw='';const store={getItem:()=>raw,setItem:(_k:string,v:string)=>{raw=v}};expect(writeSave(store,snapshot)).toBe(true);expect(readSave(store).snapshot).toEqual(snapshot);
});
