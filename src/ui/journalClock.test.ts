import {expect,test} from 'vitest';
import {createEngine,type State} from '../engine/game';
import {magicGuitarCase} from '../cases/magicGuitar';
import {world,copy} from '../world/content';
import {travelJournal,journalDate,journalPages} from './TravelJournal';
test('fictional diary clock is reproducible, chronological and rolls over at night',()=>{
 const base=createEngine(world,magicGuitarCase).initial('junior',21);
 const state:State={...base,log:Array.from({length:40},(_,i)=>({turn:i,text:copy('Arrivée à Music Town.','Arrived in Music Town.'),journal:{kind:i%2?'travel':'clue',text:copy('Me voici à Music Town.','Here I am in Music Town.')}}))};
 const result=travelJournal(state);expect(result).toEqual(travelJournal(state));expect(journalDate(result[0].timestamp,'en')).toMatch(/^13 Dec, 7:/);expect(result.some(e=>new Date(e.timestamp).getUTCDate()>13)).toBe(true);
 for(let i=1;i<result.length;i++){const e=result[i],prev=result[i-1],d=new Date(e.timestamp);expect(e.timestamp).toBeGreaterThan(prev.timestamp);expect(d.getUTCHours()).toBeLessThan(21);if(d.getUTCDate()===new Date(prev.timestamp).getUTCDate()){const minutes=(e.timestamp-prev.timestamp)/60000;expect(minutes).toBeGreaterThanOrEqual(e.kind==='travel'?60:5);expect(minutes).toBeLessThanOrEqual(e.kind==='travel'?120:20)}else expect(d.getUTCHours()).toBe(7);}
 expect(journalPages(result,'en',300).flat()).toEqual(result);expect(new Set(result.map(e=>e.text.en)).size).toBeGreaterThanOrEqual(5);
});
