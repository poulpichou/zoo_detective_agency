import {expect,test} from 'vitest';
import {world} from '../world/content';
import {goldenThorCase} from './goldenThor';
import {goldenEggCase} from './goldenEgg';
import {harmonicaCase} from './harmonica';
import {auditQuality,graphReachable,qualityMarkdown,replayRoute} from './qualityAudit';
import {caseGraph} from './pacingAudit';
import {solveCase} from './solver';
test('quality report replays both modes, records actual cost and verifies both alibi orders',()=>{
 const r=auditQuality(world,goldenThorCase);
 expect(r.validation.ok).toBe(true);expect(r.pacing.minimum.junior.discoveries).toBe(10);
 for(const d of ['junior','expert'] as const){const route=r.routes[d]!;expect(route.won).toBe(true);expect(route.travelLegs).toBe(route.itinerary.length);expect(route.paidTravelLegs+route.freeTravelLegs).toBe(route.travelLegs);expect(route.paidTravelLegs).toBe(1);expect(route.travelTurns).toBe(route.itinerary.reduce((sum,l)=>sum+l.cost,0));expect(route.turns).toBeGreaterThanOrEqual(route.travelTurns);expect(route.cities[0]).toBe('zootown');expect(route.discoveryKinds['service/repair']).toBe(1);expect(route.checkpoints.length).toBeGreaterThan(1);expect(r.branches[0].rows.every(b=>b.trials[d]?.firstVerified)).toBe(true)}
 expect(qualityMarkdown(r)).toContain('Early discovery review');expect(r.manualReview.length).toBeGreaterThan(0);
});
test('genuine blocked hint appears as review finding rather than proof of an unsolvable case',()=>{
 const c=structuredClone(goldenThorCase),target='talk:ore-sorting-snake:foundry_alibi';
 const hint=c.trailHints!.find(h=>h.entry===target)!;c.trailHints=[hint,...c.trailHints!.filter(h=>h.entry!==target)];
 const result=auditQuality(world,c);expect(result.validation.ok).toBe(true);expect(result.findings.some(f=>f.code==='hint-target-blocked'&&f.entry===target&&f.severity==='review')).toBe(true);
});
test('declared parallel branches must be independent, and real alternate order is tested',()=>{
 const r=auditQuality(world,goldenEggCase);expect(r.branches[0].rows.every(b=>b.trials.junior?.firstVerified&&b.trials.expert?.firstVerified)).toBe(true);
 const c=structuredClone(goldenEggCase),[a,b]=c.parallelLeads!.leads.map(l=>l.entry);
 const [,npc,rule]=b.split(':');c.dialogues[npc].find(q=>q.id===rule)!.requiresClues!.push(a);
 const reachable=graphReachable(c,caseGraph(world,c),[a]);expect(reachable.has(b)).toBe(false);
 expect(auditQuality(world,c).findings.some(f=>f.code==='branch-not-independent'&&f.entry===b)).toBe(true);
});
test('crafted pass, gift and repair are distinct observed interaction categories',()=>{
 const c=harmonicaCase,r=replayRoute(world,c,'junior',solveCase(world,c,'junior'));
 expect(r.won).toBe(true);expect(r.discoveryKinds.assembly).toBe(1);expect(r.discoveryKinds['service/repair']).toBe(1);expect(r.discoveryKinds.gift).toBe(1);
});
