import {describe,it,expect} from 'vitest';
import {atlasCities,plannedTravelCost} from './atlas';
import {atlasArtwork,atlasPositions,atlasRoads,atlasWaypoints} from './atlasLayout';
describe('world atlas',()=>{
 it('has 35 unique cities across 10 regions and safe coordinates',()=>{
  expect(atlasCities).toHaveLength(35);expect(new Set(atlasCities.map(c=>c.id)).size).toBe(35);expect(new Set(atlasCities.map(c=>c.region)).size).toBe(10);
  for(const c of atlasCities){expect(c.x).toBeGreaterThan(5);expect(c.x).toBeLessThan(95);expect(c.y).toBeGreaterThan(5);expect(c.y).toBeLessThan(95);}
 });
 it('isolates artwork dimensions, anchors and route network in one replaceable manifest',()=>{
  expect(atlasArtwork.width/atlasArtwork.height).toBeCloseTo(2.1,1);expect(atlasArtwork.image).toContain('world-v2');
  expect(Object.keys(atlasPositions).sort()).toEqual(atlasCities.map(c=>c.id).sort());
  const nodes={...atlasPositions,...atlasWaypoints};for(const [id,[x,y]] of Object.entries(nodes)){expect(x,id).toBeGreaterThan(10);expect(x,id).toBeLessThan(90);expect(y,id).toBeGreaterThan(10);expect(y,id).toBeLessThan(90)}
  for(const [a,b] of atlasRoads){expect(nodes[a]).toBeDefined();expect(nodes[b]).toBeDefined()}
 });
 it('keeps active IDs and adds family destinations',()=>{
  expect(atlasCities.find(c=>c.id==='zootown')?.name).toBe('District');
  expect(atlasCities.find(c=>c.id==='snowflake')).toBeDefined();
  for(const id of ['dino-valley','sneaker-city','music-town','main-street','squirrel-park','iron-gate','iron-mine','toyforge'])expect(atlasCities.some(c=>c.id===id)).toBe(true);
  for(const id of ['baobab-town','sun-plains','date-palm','sandstone','koala-creek','carrot-town','outnet-ville','zootown-main-avenue'])expect(atlasCities.some(c=>c.id===id)).toBe(false);
 });
 it('has symmetric connected proposed journeys for all pairs',()=>{for(const a of atlasCities)for(const b of atlasCities){const cost=plannedTravelCost(a.id,b.id);expect(cost).not.toBeNull();expect(cost).toBe(plannedTravelCost(b.id,a.id));expect(cost).toBeGreaterThanOrEqual(a.id===b.id?0:1);expect(cost).toBeLessThanOrEqual(3);}});
});
