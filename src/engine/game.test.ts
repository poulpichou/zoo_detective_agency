import {expect,test} from 'vitest';
import {initial,reduce} from './game';
test('travel costs once, local visit is free, dialogue persists and gift consumes one',()=>{let s=reduce(initial(),{type:'travel'});expect(s.turn).toBe(2);s=reduce(s,{type:'travel'});s=reduce(s,{type:'visit',place:'stand'});expect(s.turn).toBe(2);s=reduce(s,{type:'talk',id:'gift'});expect(s.bag.pickle).toBe(1);expect(s.turn).toBe(3);expect(s.messages.morris).toHaveLength(2);expect(reduce(s,{type:'talk',id:'gift'})).toBe(s);s=reduce(s,{type:'visit',place:'locker'});expect(s.messages.morris).toHaveLength(2)});

import {won,medal,hint,type Difficulty} from './game';
for(const difficulty of ['junior','expert'] as Difficulty[]){
 test(difficulty+' can recover after false accusation and finish with unlimited turns',()=>{
  let s=reduce(initial(difficulty),{type:'travel'});
  s=reduce(s,{type:'visit',place:'arena'});
  s=reduce(s,{type:'search',id:'bench'});
  const turn=s.turn;
  s=reduce(s,{type:'search',id:'bench'});expect(s.turn).toBe(turn);
  s=reduce(s,{type:'search',id:'bag'});expect(s.treasure).toBe(false);
  for(let i=0;i<100;i++)s=reduce(s,{type:'accuse',suspect:'timus',justification:'photo'});
  expect(s.arrested).toBe(false);expect(medal(s)).toBe('bronze');
  s=reduce(s,{type:'visit',place:'locker'});
  s=reduce(s,{type:'accuse',suspect:'pip',justification:'photo'});
  expect(s.arrested).toBe(true);expect(won(s)).toBe(false);
  s=reduce(s,{type:'search',id:'bag'});
  expect(won(s)).toBe(difficulty==='junior');
  if(difficulty==='expert'){
   s=reduce(s,{type:'visit',place:'stand'});
   s=reduce(s,{type:'talk',id:'seen'});
   expect(won(s)).toBe(true);
  }
  expect(medal(s)).toBe('bronze');
 });
}
test('hint is pure and gold/silver boundaries',()=>{
 const s=initial();expect(hint(s).en).toContain('Snowflake');expect(s.turn).toBe(0);
 expect(medal({...s,turn:25})).toBe('gold');expect(medal({...s,turn:50})).toBe('silver');expect(medal({...s,turn:51})).toBe('bronze');
});

test('optional food activities are free, collect once, and never provide evidence',()=>{
 let s=reduce(initial(),{type:'travel'});
 s=reduce(s,{type:'visit',place:'arena'});
 expect(reduce(s,{type:'snack',sauce:'mayo'})).toBe(s);
 s=reduce(s,{type:'visit',place:'stand'});
 const turn=s.turn;
 expect(reduce(s,{type:'collect',id:'barrels'})).toBe(s);
 s=reduce(s,{type:'search',id:'barrels'});
 s=reduce(s,{type:'collect',id:'barrels'});
 expect(s.bag.pickle).toBe(5);
 expect(reduce(s,{type:'collect',id:'barrels'})).toBe(s);
 s=reduce(s,{type:'snack',sauce:'mayo'});
 s=reduce(s,{type:'snack',sauce:'tomato'});
 expect(s.bag['hotdog-mayo']).toBe(1);expect(s.bag['hotdog-tomato']).toBe(1);
 s=reduce(s,{type:'eat',item:'hotdog-mayo'});
 expect(s.bag['hotdog-mayo']).toBeUndefined();expect(s.bag['hotdog-tomato']).toBe(1);
 expect(s.turn).toBe(turn);expect(s.clues).toHaveLength(0);expect(s.photo||s.witness||s.treasure).toBe(false);
});

import {createEngine} from './game';
import {goldenPickle} from '../cases/goldenPickle';
import {world} from '../world/content';
test('same world supports a different authored solution without engine edits',()=>{
 const variant={...goldenPickle,id:'alternate-test',culprit:'timus',admission:{fr:'Aveu',en:'Admission'},searches:{puck:{result:{fr:'Photo',en:'Photo'},grants:'photo' as const},scarf:{result:{fr:'Trésor',en:'Treasure'},grants:'treasure' as const}}};
 const e=createEngine(world,variant);
 let s=e.reduce(e.initial(),{type:'travel'});
 s=e.reduce(s,{type:'visit',place:'arena'});
 s=e.reduce(s,{type:'search',id:'bench'});expect(s.photo).toBe(false);
 s=e.reduce(s,{type:'search',id:'puck'});expect(s.photo).toBe(true);
 s=e.reduce(s,{type:'accuse',suspect:'timus',justification:'photo'});expect(s.arrested).toBe(true);
 s=e.reduce(s,{type:'visit',place:'locker'});
 s=e.reduce(s,{type:'search',id:'scarf'});expect(e.won(s)).toBe(true);
});
test('generic city and resident membership validate local actions',()=>{
 const w={...world,cities:[...world.cities,{id:'other',name:{fr:'Autre',en:'Other'},region:'Test',map:{x:50,y:50},background:'test',travelCost:3}],places:[...world.places,{id:'test-place',city:'other',name:{fr:'Test',en:'Test'},map:{x:50,y:50},background:'test',residents:['morris','timus']}]};
 const e=createEngine(w,goldenPickle);
 let s=e.reduce(e.initial(),{type:'travel',city:'other'});
 expect(s.turn).toBe(3);
 expect(e.reduce(s,{type:'visit',place:'arena'})).toBe(s);
 s=e.reduce(s,{type:'visit',place:'test-place'});
 expect(s.npc).toBe('morris');
 expect(e.reduce(s,{type:'selectNpc',npc:'pip'})).toBe(s);
 s=e.reduce(s,{type:'selectNpc',npc:'timus'});
 s=e.reduce(s,{type:'talk',id:'seen'});
 expect(s.messages.timus).toHaveLength(2);expect(s.messages.morris).toHaveLength(0);
});
