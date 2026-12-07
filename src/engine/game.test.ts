import {expect,test} from 'vitest';
import {initial,reduce} from './game';
test('travel costs once, local visit is free, dialogue persists and gift consumes one',()=>{let s=reduce(initial(),{type:'travel'});expect(s.turn).toBe(2);s=reduce(s,{type:'travel'});s=reduce(s,{type:'visit',place:'stand'});expect(s.turn).toBe(2);s=reduce(s,{type:'talk',id:'gift'});expect(s.inventory).toBe(1);expect(s.turn).toBe(3);expect(s.messages.stand).toHaveLength(2);expect(reduce(s,{type:'talk',id:'gift'})).toBe(s);s=reduce(s,{type:'visit',place:'locker'});expect(s.messages.stand).toHaveLength(2)});
