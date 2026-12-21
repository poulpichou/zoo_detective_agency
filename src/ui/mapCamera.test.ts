import {expect,test} from 'vitest';
import {atlasCities} from '../world/atlas';
import {cameraPadding,clampCamera,defaultZoom,fitRouteCamera,initialCamera,interpolateCamera,mapFrame,MAP_WIDTH,MAP_HEIGHT,maximumZoom,panCamera,placeLabels,zoomCamera} from './mapCamera';
import {projectTilt,unprojectTilt,MAX_TILT,RELIEF_INTENSITIES} from './mapTilt';
const landscape={width:844,height:390},portrait={width:390,height:844};
test('camera initially fills the viewport in either orientation without stretching the image',()=>{
 for(const size of [landscape,portrait,{width:1024,height:768}]){
  const camera=initialCamera(size),f=mapFrame(camera,size);
  expect(f.width).toBeGreaterThanOrEqual(size.width-.001);expect(f.height).toBeGreaterThanOrEqual(size.height-.001);
  expect(f.width/f.height).toBeCloseTo(MAP_WIDTH/MAP_HEIGHT);expect(camera.zoom).toBe(defaultZoom(size));
 }
});
test('whole-world view is centered and uses only genuine painted ocean overscan',()=>{
 for(const size of [landscape,{width:640,height:360},{width:932,height:430},{width:1024,height:768},portrait]){
  const f=mapFrame({zoom:1,x:.5,y:.5},size),p=cameraPadding(size);
  expect(f.left).toBeLessThanOrEqual(-p.x+.001);expect(f.top).toBeLessThanOrEqual(-p.y+.001);
  expect(f.left+f.width).toBeGreaterThanOrEqual(size.width+p.x-.001);expect(f.top+f.height).toBeGreaterThanOrEqual(size.height+p.y-.001);
  expect(f.left+f.width/2).toBeCloseTo(size.width/2);expect(f.top+f.height/2).toBeCloseTo(size.height/2);
 }
});
test('every supported tilt at pan limits remains inside real artwork',()=>{
 for(const size of [landscape,{width:640,height:360},{width:932,height:400},{width:1024,height:768}])for(const zoom of [1,2,5])for(const x of [0,1])for(const y of [0,1]){
  for(const intensity of RELIEF_INTENSITIES){
   const f=mapFrame(clampCamera({zoom,x,y},size,intensity),size,intensity);
   // Keep every angle/corner sample, but avoid creating 90k individual assertion objects.
   let worst=0,worstAngle=0;
   for(let angle=0;angle<360;angle+=3){
    const t={x:MAX_TILT*Math.cos(angle*Math.PI/180),y:MAX_TILT*Math.sin(angle*Math.PI/180)};
    for(const p of [{x:0,y:0},{x:size.width,y:0},{x:0,y:size.height},{x:size.width,y:size.height}]){
     const q=unprojectTilt(p,size,t,intensity);
     const overflow=Math.max(f.left-q.x,q.x-f.left-f.width,f.top-q.y,q.y-f.top-f.height);
     if(!Number.isFinite(overflow)||overflow>worst){worst=Number.isFinite(overflow)?overflow:Infinity;worstAngle=angle}
    }
   }
   expect(worst,`${size.width}x${size.height}, zoom ${zoom}, pan ${x},${y}, ${intensity}, angle ${worstAngle}`).toBeLessThanOrEqual(.01);
  }
 }
});
test('route framing uses local detail and eased camera endpoints remain valid',()=>{
 const a=initialCamera(landscape,{x:.2,y:.5}),points=[{x:.2,y:.5},{x:.48,y:.52},{x:.78,y:.6}],t={x:2.5,y:0};
 const b=fitRouteCamera(a,landscape,points,t,'strong');expect(b.zoom).toBeLessThan(a.zoom);
 for(const p of points){const f=mapFrame(b,landscape),q=projectTilt({x:f.left+p.x*f.width,y:f.top+p.y*f.height},landscape,t);expect(q.x).toBeGreaterThan(0);expect(q.x).toBeLessThan(landscape.width);expect(q.y).toBeGreaterThan(0);expect(q.y).toBeLessThan(landscape.height)}
 expect(interpolateCamera(a,b,0,landscape)).toEqual(a);expect(interpolateCamera(a,b,1,landscape)).toEqual(b);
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

test('whole-world view shows every authored city in supported landscape aspect ratios at rest',()=>{
 for(const v of [{width:640,height:360},landscape,{width:932,height:400}])for(const t of [{x:0,y:0},{x:2.5,y:0}]){
  const f=mapFrame({zoom:1,x:.5,y:.5},v);
  for(const c of atlasCities){const q=projectTilt({x:f.left+c.x*f.width/100,y:f.top+c.y*f.height/100},v,t);expect(q.x,c.id).toBeGreaterThanOrEqual(0);expect(q.x,c.id).toBeLessThanOrEqual(v.width);expect(q.y,c.id).toBeGreaterThanOrEqual(0);expect(q.y,c.id).toBeLessThanOrEqual(v.height)}
 }
});

test('pinch stays anchored in each experimental perspective mode',()=>{
 for(const intensity of RELIEF_INTENSITIES){
  const src=unprojectTilt({x:300,y:150},landscape,{x:4,y:3},intensity),dst=unprojectTilt({x:360,y:200},landscape,{x:4,y:3},intensity),camera=initialCamera(landscape,{x:.5,y:.5},intensity);
  const before=mapFrame(camera,landscape,intensity),next=zoomCamera(camera,landscape,1.5,src,dst,intensity),after=mapFrame(next,landscape,intensity);
  expect((src.x-before.left)/before.width).toBeCloseTo((dst.x-after.left)/after.width);
  expect((src.y-before.top)/before.height).toBeCloseTo((dst.y-after.top)/after.height);
 }
});
