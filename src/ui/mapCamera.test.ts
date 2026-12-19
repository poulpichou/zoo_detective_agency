import {expect,test} from 'vitest';
import {atlasCities} from '../world/atlas';
import {clampCamera,defaultZoom,initialCamera,mapFrame,maximumZoom,panCamera,placeLabels,zoomCamera} from './mapCamera';
const landscape={width:844,height:390},portrait={width:390,height:844};
test('camera initially fills the viewport in either orientation without stretching the image',()=>{
 for(const size of [landscape,portrait,{width:1024,height:768}]){
  const camera=initialCamera(size),f=mapFrame(camera,size);
  expect(f.width).toBeGreaterThanOrEqual(size.width-.001);expect(f.height).toBeGreaterThanOrEqual(size.height-.001);
  expect(f.width/f.height).toBeCloseTo(1872/1053);expect(camera.zoom).toBe(defaultZoom(size));
 }
});
test('whole-world view contains the original map and centers it',()=>{
 for(const size of [landscape,portrait]){
  const f=mapFrame({zoom:1,x:.5,y:.5},size);
  expect(f.left).toBeGreaterThanOrEqual(-.001);expect(f.top).toBeGreaterThanOrEqual(-.001);
  expect(f.left+f.width).toBeLessThanOrEqual(size.width+.001);expect(f.top+f.height).toBeLessThanOrEqual(size.height+.001);
 }
});
test('pan clamps at both edges without exposing blank space inside a larger map',()=>{
 for(const size of [landscape,portrait]){
  const camera=initialCamera(size);
  for(const delta of [{x:10000,y:10000},{x:-10000,y:-10000}]){
   const c=panCamera(camera,size,delta),f=mapFrame(c,size);expect(f.left).toBeLessThanOrEqual(.001);expect(f.top).toBeLessThanOrEqual(.001);
   expect(f.left+f.width).toBeGreaterThanOrEqual(size.width-.001);expect(f.top+f.height).toBeGreaterThanOrEqual(size.height-.001);
  }
 }
});
test('pinch preserves the world point beneath the moving midpoint and clamps zoom',()=>{
 const src={x:300,y:150},dst={x:360,y:200},camera=initialCamera(landscape);
 const before=mapFrame(camera,landscape),next=zoomCamera(camera,landscape,1.5,src,dst),after=mapFrame(next,landscape);
 expect((src.x-before.left)/before.width).toBeCloseTo((dst.x-after.left)/after.width);
 expect((src.y-before.top)/before.height).toBeCloseTo((dst.y-after.top)/after.height);
 expect(zoomCamera(camera,landscape,100,src).zoom).toBe(maximumZoom(landscape));
 expect(zoomCamera(camera,landscape,.001,src).zoom).toBe(1);
});
test('recenter and resize preserve valid camera bounds for every atlas city',()=>{
 for(const city of atlasCities){
  const c=initialCamera(landscape,{x:city.x/100,y:city.y/100}),f=mapFrame(c,landscape);
  expect(f.left+city.x/100*f.width).toBeGreaterThanOrEqual(0);expect(f.left+city.x/100*f.width).toBeLessThanOrEqual(landscape.width);
  expect(f.top+city.y/100*f.height).toBeGreaterThanOrEqual(0);expect(f.top+city.y/100*f.height).toBeLessThanOrEqual(landscape.height);
  expect(clampCamera(c,portrait).zoom).toBeGreaterThanOrEqual(1);
 }
});
test('labels avoid nearby marker collisions and prioritize selected cities',()=>{
 const v={width:800,height:450},camera={zoom:1,x:.5,y:.5},cities=[{id:'a',name:'Long name A',x:.5,y:.5,priority:3},{id:'b',name:'Long name B',x:.515,y:.5,priority:0}];
 const labels=placeLabels(cities,camera,v);
 expect(labels.a).toBeDefined();expect(labels.a.side).toBe('below');expect(labels.b?.side).not.toBe('below');
 const real=placeLabels(atlasCities.map(c=>({...c,x:c.x/100,y:c.y/100,priority:1})),camera,v);
 expect(Object.keys(real).length).toBeGreaterThan(10);
});
