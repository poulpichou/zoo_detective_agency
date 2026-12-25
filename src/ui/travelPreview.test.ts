import {expect,test} from 'vitest';
import {atlasCities} from '../world/atlas';
import {atlasRoute} from '../world/atlasRoutes';
import {world} from '../world/content';
import {initial,reduce} from '../engine/game';
import {EXPLORATION_ID} from '../cases/index';
import {destinationPopup,previewCost,routePath,travelProgress,TRAVEL_DURATION_MS} from './travelPreview';
test('every atlas city pair has a connected reversible visual route with exact endpoints',()=>{
 for(const a of atlasCities)for(const b of atlasCities){
  const route=atlasRoute(a.id,b.id);
  if(a.id===b.id){expect(route).toEqual([]);continue}
  expect(route.length).toBeGreaterThanOrEqual(2);
  expect(route[0]).toEqual({x:a.x/100,y:a.y/100});expect(route.at(-1)).toEqual({x:b.x/100,y:b.y/100});
  expect(atlasRoute(b.id,a.id).reverse()).toEqual(route);
  expect(route.every(p=>p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1)).toBe(true);
 }
 expect(atlasRoute(null,'snowflake')).toEqual([]);expect(atlasRoute('unknown','snowflake')).toEqual([]);
});
test('route path uses screen size and preserves endpoints, bends and dash geometry',()=>{
 const points=[{x:.1,y:.2},{x:.3,y:.6},{x:.8,y:.9}];
 const path=routePath(points,{width:1000,height:500});expect(path.startsWith('M 100.0 100.0')).toBe(true);expect(path.includes(' Q ')).toBe(true);expect(path.endsWith('L 800.0 450.0')).toBe(true);
 expect(routePath([],{width:1000,height:500})).toBe('');
});
test('contextual popup prefers below, flips above at bottom and remains in viewport',()=>{
 const v={width:844,height:390},center=destinationPopup({x:420,y:100},v)!;
 expect(center.side).toBe('below');expect(center.top).toBe(116);expect(center.left+center.width/2).toBe(420);
 expect(destinationPopup({x:420,y:370},v)!.side).toBe('above');
 for(const viewport of [v,{width:390,height:844},{width:640,height:290}])for(const anchor of [{x:0,y:0},{x:viewport.width,y:viewport.height},{x:viewport.width,y:50},{x:1,y:viewport.height-1}]){
  const p=destinationPopup(anchor,viewport)!;expect(p.left).toBeGreaterThanOrEqual(0);expect(p.left+p.width).toBeLessThanOrEqual(viewport.width);expect(p.top).toBeGreaterThanOrEqual(48);expect(p.top+86).toBeLessThanOrEqual(viewport.height);expect(p.arrow).toBeGreaterThanOrEqual(12);expect(p.arrow).toBeLessThanOrEqual(p.width-12);
 }
 expect(destinationPopup({x:-1,y:50},v)).toBeNull();
});
test('preview cost matches actual legacy case and exploration turn deltas',()=>{
 const playable=world.cities.filter(c=>c.background);
 for(const exploring of [false,true]){
  const start=exploring?reduce(initial(),{type:'reset',difficulty:'junior',caseId:EXPLORATION_ID}):initial();
  for(const city of playable){
   const s=reduce(start,{type:'travel',city:city.id});
   expect(s.turn-start.turn).toBe(previewCost(start.city,city.id,city.travelCost,exploring));
   for(const target of playable){
    const next=reduce(s,{type:'travel',city:target.id});expect(next.turn-s.turn).toBe(previewCost(s.city,target.id,target.travelCost,exploring));
   }
  }
 }
});

test("travel marker follows a bounded 1.5 second timeline",()=>{expect(TRAVEL_DURATION_MS).toBe(1500);expect([-10,0,750,1500,3000].map(travelProgress)).toEqual([0,0,.5,1,1])});
