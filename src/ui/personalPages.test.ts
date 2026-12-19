import {expect,test} from 'vitest';
import {initial,reduce} from '../engine/game';
import {pageItems,recentLog} from './personalPages';
test('inventory pagination keeps every item accessible and clamps after removal',()=>{
 const items=Array.from({length:23},(_,i)=>i);
 expect([0,1,2].flatMap(p=>pageItems(items,p,10).items)).toEqual(items);
 expect(pageItems(items,99,10)).toEqual({page:2,pages:3,items:[20,21,22]});
 expect(pageItems(items.slice(0,10),2,10)).toEqual({page:0,pages:1,items:items.slice(0,10)});
 expect(pageItems([],9,10)).toEqual({page:0,pages:1,items:[]});
});
test('log preserves all entries newest first and highlights discovered clues only',()=>{
 let s=reduce(initial(),{type:'travel'});s=reduce(s,{type:'visit',place:'arena'});s=reduce(s,{type:'search',id:'bench'});
 const log=recentLog(s);
 expect(log.map(l=>l.text)).toEqual(s.log.map(l=>l.text).reverse());
 expect(log[0].important).toBe(true);expect(log.slice(1).every(l=>!l.important)).toBe(true);
 expect(s.log.every(l=>!('important' in l))).toBe(true);
});
