import {expect,test} from 'vitest';
import {world} from '../world/content';
import {goldenThorCase} from './goldenThor';
import {auditPacing,caseMermaid} from './pacingAudit';
import {collectedInformation,dossierCatalog,notebookEntries,searchId} from './dossier';
test('Transformer has a ten-discovery minimum in both modes, with reviewed optional early finds',()=>{
 const a=auditPacing(world,goldenThorCase);expect(a.issues).toEqual([]);expect(a.routes.junior.discoveries).toBe(10);expect(a.routes.expert.discoveries).toBe(10);expect(a.earlyRatio).toBeLessThanOrEqual(.35);
 expect(caseMermaid(goldenThorCase,a.nodes)).toContain('Accusation / victory (AND)');
});
test('opening specific alibis prematurely flags a shortcut and missing context review',()=>{
 const c=structuredClone(goldenThorCase);
 for(const npc of ['ore-sorting-snake','crystal-gecko'])for(const r of c.dialogues[npc]){r.potentialUntil=r.requiresClues;r.requiresClues=[]}
 const a=auditPacing(world,c);expect(a.issues.some(i=>i.code==='short-route')).toBe(true);expect(a.issues.some(i=>i.code==='early-context-review')).toBe(true);
});
test('early optional facts are retained independently of notebook missions',()=>{
 const c=goldenThorCase,cat=dossierCatalog(world,c),id=searchId('toyforge-assembly-workshop-prototype'),e=cat.find(x=>x.id===id)!;
 const entries=[cat[0],e];expect(collectedInformation(c,entries).map(x=>x.id)).toEqual([id]);expect(notebookEntries(world,c,entries).map(x=>x.id)).toEqual([cat[0].id]);
});
