import {expect,test} from 'vitest';
import {initial,reduce} from './game';
test('travel costs once, local visit is free, dialogue persists and gift consumes one',()=>{let s=reduce(initial(),{type:'travel'});expect(s.turn).toBe(2);s=reduce(s,{type:'travel'});s=reduce(s,{type:'visit',place:'stand'});expect(s.turn).toBe(2);s=reduce(s,{type:'talk',id:'gift'});expect(s.inventory).toBe(1);expect(s.turn).toBe(3);expect(s.messages.stand).toHaveLength(2);expect(reduce(s,{type:'talk',id:'gift'})).toBe(s);s=reduce(s,{type:'visit',place:'locker'});expect(s.messages.stand).toHaveLength(2)});

import {won,medal,hint,type Difficulty} from './game';
for(const difficulty of ['junior','expert'] as Difficulty[]){
 test(difficulty+' can recover after false accusation and finish with unlimited turns',()=>{
  let s=reduce(initial(difficulty),{type:'travel'});
  s=reduce(s,{type:'visit',place:'arena'});
  s=reduce(s,{type:'search',id:'bench'});
  const turn=s.turn;
  s=reduce(s,{type:'search',id:'bench'});expect(s.turn).toBe(turn);
  s=reduce(s,{type:'search',id:'bag'});expect(s.treasure).toBe(false);
  for(let i=0;i<100;i++)s=reduce(s,{type:'accuse',suspect:'arena',justification:'photo'});
  expect(s.arrested).toBe(false);expect(medal(s)).toBe('bronze');
  s=reduce(s,{type:'visit',place:'locker'});
  s=reduce(s,{type:'accuse',suspect:'locker',justification:'photo'});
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
 expect(reduce(s,{type:'collectPickles'})).toBe(s);
 s=reduce(s,{type:'search',id:'barrels'});
 s=reduce(s,{type:'collectPickles'});
 expect(s.inventory).toBe(5);
 expect(reduce(s,{type:'collectPickles'})).toBe(s);
 s=reduce(s,{type:'snack',sauce:'mayo'});
 s=reduce(s,{type:'snack',sauce:'tomato'});
 expect(s.hotdogs).toEqual({mayo:1,tomato:1});
 s=reduce(s,{type:'eat',sauce:'mayo'});
 expect(s.hotdogs).toEqual({mayo:0,tomato:1});
 expect(s.turn).toBe(turn);expect(s.clues).toHaveLength(0);expect(s.photo||s.witness||s.treasure).toBe(false);
});
