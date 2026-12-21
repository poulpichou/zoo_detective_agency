import {describe,expect,it} from 'vitest';
import {authoredCases,resolveCase,EXPLORATION_ID} from './index';
import {resolveProceduralCase} from './procedural';
import {caseCode,parseCaseCode} from './caseCodes';
import {world} from '../world/content';
describe('optional legacy case provider',()=>{
 it('keeps authored definitions and exploration independent of procedural codes',()=>{
  const ids=authoredCases.map(c=>c.id);
  expect(ids).toEqual(expect.arrayContaining(['golden-pickle-01','trail-pickle-01','harmonica-club-01','stone-corn-01','golden-banana-01','magic-guitar-02','golden-hat-01','golden-fishy-01','golden-thor-01','golden-book-01','golden-egg-01']));
  expect(new Set(ids).size).toBe(ids.length);expect(ids).not.toContain(EXPLORATION_ID);
  for(const c of authoredCases){expect(resolveCase(c.id)).toBe(c);expect(parseCaseCode(c.id)).toBeNull();expect(resolveProceduralCase(world,c.id)).toBeNull()}
  expect(resolveCase(EXPLORATION_ID)?.id).toBe(EXPLORATION_ID);
 });
 it('continues to resolve stable legacy codes in all six versions',()=>{
  for(let version=1;version<=6;version++){const id=caseCode(42,version);expect(parseCaseCode(id)).toBe(42);expect(resolveCase(id)).toEqual(resolveProceduralCase(world,id));expect(resolveCase(id)?.id).toBe(id)}
  expect(resolveCase('unknown')).toBeNull();
 });
});
