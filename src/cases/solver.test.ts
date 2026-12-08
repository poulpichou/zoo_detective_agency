import {test,expect} from 'vitest';
import {world} from '../world/content';
import {goldenPickle} from './goldenPickle';
import {generateCase} from './generator';
import {validateCase,solveCase} from './solver';
import {createEngine} from '../engine/game';
test('solver finds real reducer paths for original and 100 generated cases',()=>{
 for(const c of [goldenPickle,...Array.from({length:100},(_,i)=>generateCase(world,i)!)]) {
  const v=validateCase(world,c);expect(v.ok,c.id).toBe(true);
  for(const difficulty of ['junior','expert'] as const){
   const result=v.solutions[difficulty]!,e=createEngine(world,c);
   let s={...e.initial(difficulty),bag:{},turn:1000,trust:Object.fromEntries(world.residents.map(n=>[n.id,-3]))};
   for(const action of result.actions)s=e.reduce(s,action);
   expect(e.won(s),c.id).toBe(true);expect(e.medal(s)).toBe('bronze');
  }
 }
});
test('missing evidence, unreachable suspect, impossible analysis detected',()=>{
 const c={...goldenPickle,searches:{bag:goldenPickle.searches.bag},culprit:'missing'};
 const v=validateCase(world,c);expect(v.ok).toBe(false);expect(v.issues.map(i=>i.code)).toContain('missing-objective-source');expect(v.issues.map(i=>i.code)).toContain('culprit-unreachable');
 expect(validateCase(world,{...goldenPickle,analyses:{photo:{...goldenPickle.analyses!.photo!,correct:99}}}).issues.map(i=>i.code)).toContain('invalid-analysis');
});
test('rejects cyclic dependency and indispensable gift or trust gate',()=>{
 const photo=goldenPickle.searches.bench;
 const cycle={...goldenPickle,searches:{bag:goldenPickle.searches.bag},dialogues:{...goldenPickle.dialogues,morris:[{...goldenPickle.dialogues.morris[0],requires:'photo' as const}],timus:[{id:'photo',question:photo.result,answer:photo.result,grants:'photo' as const,requires:'witness' as const}]}};
 expect(validateCase(world,cycle).issues.map(i=>i.code)).toContain('no-recovery-path');
 const locked={...goldenPickle,dialogues:{...goldenPickle.dialogues,morris:[{...goldenPickle.dialogues.morris[0],minTrust:3}]}};
 expect(validateCase(world,locked).ok).toBe(false);
 const gift={...goldenPickle,dialogues:{...goldenPickle.dialogues,morris:[{...goldenPickle.dialogues.morris[0],gift:'pickle'}]}};
 expect(validateCase(world,gift).ok).toBe(false);
});
test('bounded search never accepts an unknown result',()=>{
 expect(solveCase(world,goldenPickle,'expert',1,1).status).toBe('limit');expect(validateCase(world,goldenPickle,1,1).ok).toBe(false);
});
