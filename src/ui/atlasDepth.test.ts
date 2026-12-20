import {describe,expect,it} from 'vitest';
import {depthOffset,depthPatches,waterPatches,makeDepthTexture,sampleDepth} from './atlasDepth';
import {FLAT_TILT} from './mapTilt';
describe('atlas relief layers',()=>{
 it('uses valid unique normalized zones anchored inside the original panoramic image',()=>{
  const patches=[...depthPatches,...waterPatches];expect(new Set(patches.map(p=>p.id)).size).toBe(patches.length);
  for(const p of patches){expect(p.x).toBeGreaterThanOrEqual(0);expect(p.y).toBeGreaterThanOrEqual(0);expect(p.x+p.width).toBeLessThanOrEqual(1);expect(p.y+p.height).toBeLessThanOrEqual(1)}
 });
 it('has no relief displacement at rest, regardless of zoom',()=>{
  for(const p of depthPatches)expect(Math.hypot(depthOffset(p.depth,FLAT_TILT,{width:1872,height:1053}).x,depthOffset(p.depth,FLAT_TILT,{width:1872,height:1053}).y)).toBe(0);
 });
 it('blends depth continuously, encodes signed relief, and keeps open water neutral',()=>{
  const near=sampleDepth(.71,.6),far=sampleDepth(.18,.1),water=sampleDepth(.5,.96);
  expect(near.depth).toBeGreaterThan(.6);expect(far.depth).toBeLessThan(0);expect(water.depth).toBe(0);
  const map=makeDepthTexture();expect(map.bytes.length).toBe(256*144*4);
  expect(Math.abs(sampleDepth(.7,.6).depth-sampleDepth(.701,.6).depth)).toBeLessThan(.03);
 });
 it('shifts distant and foreground art in opposite directions with bounded displacement at any zoom',()=>{
  const t={x:4,y:3};
  for(const width of [600,1400,5000]){
   const frame={width,height:width*9/16},far=depthOffset(-1.25,t,frame),near=depthOffset(1.2,t,frame),middle=depthOffset(.4,t,frame);
   expect(far.y).toBeLessThan(0);expect(near.y).toBeGreaterThan(middle.y);expect(Math.hypot(near.x,near.y)).toBeLessThan(17);
   const soft=depthOffset(1.2,t,frame,'soft');expect(Math.hypot(near.x,near.y)).toBeGreaterThanOrEqual(2*Math.hypot(soft.x,soft.y));
  }
 });
});
