import {describe,expect,it} from 'vitest';
import {authoredCases,resolveCase,EXPLORATION_ID} from './index';
import {resolveProceduralCase} from './procedural';
import {caseCode,parseCaseCode} from './caseCodes';
import {world} from '../world/content';
describe('optional legacy case provider',()=>{
 it('keeps authored definitions and exploration independent of procedural codes',()=>{
  expect(authoredCases.length).toBe(6);
  for(const c of authoredCases){expect(resolveCase(c.id)).toBe(c);expect(parseCaseCode(c.id)).toBeNull();expect(resolveProceduralCase(world,c.id)).toBeNull()}
  expect(resolveCase(EXPLORATION_ID)?.id).toBe(EXPLORATION_ID);
 });
 it('continues to resolve stable legacy codes in all six versions',()=>{
  for(let version=1;version<=6;version++){const id=caseCode(42,version);expect(parseCaseCode(id)).toBe(42);expect(resolveCase(id)).toEqual(resolveProceduralCase(world,id));expect(resolveCase(id)?.id).toBe(id)}
  expect(resolveCase('unknown')).toBeNull();
 });
});
