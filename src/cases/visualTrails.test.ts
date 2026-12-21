import {expect,test} from 'vitest';
import {stoneCornCase} from './stoneCorn';
import {goldenBananaCase} from './goldenBanana';
import {trailCase} from './trail';
import {world} from '../world/content';
import {createEngine,type State} from '../engine/game';
import {validateCase} from './solver';
import {clueArtifact,dossierCatalog,searchId} from './dossier';
import {registryRows} from '../ui/registry';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ClueArtifact} from '../ui/ClueArtifact';
for(const c of [stoneCornCase,goldenBananaCase])test(c.id+' solves both modes from empty inventory and low trust',()=>{
 const result=validateCase(world,c);expect(result.issues).toEqual([]);expect(result.ok).toBe(true);
 for(const d of ['junior','expert'] as const){
  const e=createEngine(world,c),plan=result.solutions[d]!;let s:State={...e.initial(d),bag:{},turn:1000,trust:Object.fromEntries(world.residents.map(n=>[n.id,-3]))};
  for(const a of plan.actions)s=e.reduce(s,a);
  expect(e.won(s)).toBe(true);expect(plan.actions.filter(a=>a.type==='confront')).toHaveLength(1);expect(plan.actions.filter(a=>a.type==='help')).toHaveLength(c===stoneCornCase?1:0);expect(s.treasure).toBe(true);
  if(c===goldenBananaCase&&d==='expert')expect(s.verified).toContain('photo');
  expect(s.dossier.filter(x=>clueArtifact(world,c,x)?.type==='document').length).toBeGreaterThanOrEqual(2);
 }
});
test('silhouette clue filters public candidates without naming the photographed witness',()=>{
 const entry=dossierCatalog(world,goldenBananaCase).find(x=>x.id===searchId('tropico-warehouse-ledger'))!;
 const results=registryRows(world,'en','',entry.filter);
 expect(results.some(x=>x.npc.id==='sir-longlegs')).toBe(true);expect(results.some(x=>x.npc.id==='maestro-peacock')).toBe(false);expect(results.length).toBeGreaterThan(1);
 const artifact=clueArtifact(world,goldenBananaCase,entry)!;
 const html=renderToStaticMarkup(createElement(ClueArtifact,{artifact,lang:'en'}));
 expect(html).toContain('photo-subject silhouette');expect(html).toContain('Witness silhouette');expect(html).not.toContain('Sir Longlegs');
 expect(clueArtifact(world,goldenBananaCase,undefined)).toBeUndefined();
});
test('old trail gains visual clues without changing previously saved entries',()=>{
 const e=dossierCatalog(world,trailCase).find(x=>x.id===searchId('music-wings'))!;
 const old={...e,artifact:undefined};
 const artifact=clueArtifact(world,trailCase,old)!;
 expect(artifact.type).toBe('document');expect(renderToStaticMarkup(createElement(ClueArtifact,{artifact,lang:'fr'}))).toContain('Maggie Wings');
 expect(validateCase(world,trailCase).ok).toBe(true);
});
