import {expect,test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {magicGuitarCase as c} from './magicGuitar';
import {eliminationProgress} from './elimination';
import {validateCase} from './solver';
import {createEngine} from '../engine/game';
import {world} from '../world/content';
import {EliminationCard} from '../ui/EliminationCard';
import {VictoryDebrief} from '../ui/VictoryDebrief';
import {validSnapshot} from '../engine/save';
test('impossible solo obeys verified alibis, explicit deduction and confession in both modes',()=>{
 const engine=createEngine(world,c),validation=validateCase(world,c);
 expect(validation.issues).toEqual([]);expect(validation.ok).toBe(true);
 for(const difficulty of ['junior','expert'] as const){
  let s=engine.initial(difficulty);expect(eliminationProgress(c,s.dossier)).toBeNull();expect(engine.reduce(s,{type:'deduce',suspect:c.culprit})).toBe(s);
  for(const a of validation.solutions[difficulty]!.actions){
   if(a.type==='deduce'){const p=eliminationProgress(c,s.dossier)!;expect(p.rows.filter(r=>r.alibi)).toHaveLength(2);expect(p.remaining.map(r=>r.resident)).toEqual([c.culprit]);expect(engine.reduce(s,{type:'deduce',suspect:'maggie-wings'})).toBe(s);
    expect(renderToStaticMarkup(<EliminationCard state={s} lang="en" onAction={()=>{}}/>)).toContain('Only one possibility remains');
   }
   s=engine.reduce(s,a);
   if(a.type==='deduce'){expect(eliminationProgress(c,s.dossier)?.complete).toBe(true);expect(engine.reduce(s,a)).toBe(s);expect(validSnapshot({state:s,started:true,view:'place',lang:'en',panel:'notebook',destination:s.city,searchedObject:null,showHint:false})).toBe(true);}
  }
  expect(engine.won(s)).toBe(true);const html=renderToStaticMarkup(<VictoryDebrief state={s} lang="en" onNew={()=>{}} onExplore={()=>{}} onSpeak={()=>{}}/>);expect(html).toContain('victory-raccoon.webp');expect(html).toContain('magic-guitar.webp');expect(html).toContain('Maestro Peacock');
 }
});
test('the two witnesses can be interviewed in either order, and one alibi never resolves the mission',()=>{
 const e=createEngine(world,c);
 for(const order of [['melody','mr-cockadoodle'],['mr-cockadoodle','melody']]){
  let s=e.initial();s=e.reduce(s,{type:'travel',city:'music-town'});s=e.reduce(s,{type:'visit',place:'music-opera-entrance'});s=e.reduce(s,{type:'search',id:'music-ticket-booth'});
  expect(eliminationProgress(c,s.dossier)?.remaining).toHaveLength(3);
  for(const [i,npc] of order.entries()){
   s=e.reduce(s,{type:'visit',place:world.places.find(p=>p.residents.includes(npc))!.id});s=e.reduce(s,{type:'talk',id:'alibi-witness'});
   expect(eliminationProgress(c,s.dossier)?.remaining).toHaveLength(2-i);
   if(i===0)expect(e.reduce(s,{type:'deduce',suspect:c.culprit})).toBe(s);
  }
  s=e.reduce(s,{type:'deduce',suspect:c.culprit});expect(eliminationProgress(c,s.dossier)?.complete).toBe(true);
 }
});
