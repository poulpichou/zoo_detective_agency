import {describe,expect,it} from 'vitest';
import {boundedView,easeTilt,FLAT_TILT,gravityAttitude,idleView,MAX_TILT,RELIEF_INTENSITIES,renderedTilt,projectTilt,relativeTilt,screenAttitude,tiltTransform,unprojectTilt} from './mapTilt';
describe('decorative map tilt',()=>{
 it('uses a relative rest angle and limits the combined viewing angle to five degrees',()=>{
  const rest=screenAttitude(20,15,0);
  expect(relativeTilt(rest,rest)).toEqual(FLAT_TILT);
  const tilt=relativeTilt(rest,screenAttitude(70,-30,0));
  expect(Math.hypot(tilt.x,tilt.y)).toBeCloseTo(MAX_TILT);
  expect(relativeTilt({x:179,y:0},{x:-179,y:0}).x).toBeCloseTo(.96);
 });
 it('rotates the sensor basis with both landscape orientations and portrait',()=>{
  expect(screenAttitude(10,0,0).x).toBeCloseTo(10);
  expect(screenAttitude(0,10,90).x).toBeCloseTo(10);
  expect(screenAttitude(0,-10,270).x).toBeCloseTo(10);
 });
 it('provides obvious bounded perspective even without motion sensors',()=>{
  expect(tiltTransform(boundedView(FLAT_TILT))).not.toBe('none');
  expect(idleView(0)).not.toEqual(idleView(4));
  for(let t=0;t<30;t+=.1)expect(Math.hypot(idleView(t).x,idleView(t).y)).toBeLessThanOrEqual(MAX_TILT+.0001);
  expect(gravityAttitude(0,0,9.8,90)).toEqual(FLAT_TILT);
  expect(gravityAttitude(-4,0,9,90).x).toBeGreaterThan(20);
 });
 it('smooths movement without overshooting and returns to the original neutral view',()=>{
  const target={x:4,y:3},first=easeTilt(FLAT_TILT,target,16);
  expect(first.x).toBeGreaterThan(0);expect(first.x).toBeLessThan(4);
  let tilt=first;for(let i=0;i<100;i++)tilt=easeTilt(tilt,target,16);
  expect(tilt).toEqual(target);
  for(let i=0;i<100;i++)tilt=easeTilt(tilt,FLAT_TILT,16);
  expect(tilt).toEqual(FLAT_TILT);
  expect(tiltTransform(tilt)).toBe('none');
 });
 it('makes the strong setting visibly more pronounced without increasing the five degree cap',()=>{
  const v={width:844,height:390},center={x:422,y:195},t={x:5,y:0};
  const soft=projectTilt(center,v,t,'soft'),strong=projectTilt(center,v,t,'strong');
  expect(strong.y-center.y).toBe(35);expect(soft.y-center.y).toBe(15);
  expect(tiltTransform(t,'strong',v)).toContain('perspective(320px)');
 });
 it('offers two experimental amplified modes with a calibrated bounded sensor input',()=>{
  const tilt={x:4,y:3},v={width:844,height:390},center={x:422,y:195};
  expect(Math.hypot(...Object.values(renderedTilt(tilt,'cinematic')))).toBeCloseTo(9);
  expect(Math.hypot(...Object.values(renderedTilt(tilt,'extreme')))).toBeCloseTo(14);
  expect(projectTilt(center,v,tilt,'cinematic').y).toBeGreaterThan(projectTilt(center,v,tilt,'strong').y);
  expect(projectTilt(center,v,tilt,'extreme').y).toBeGreaterThan(projectTilt(center,v,tilt,'cinematic').y);
  expect(tiltTransform(tilt,'extreme',v)).toContain('rotateX(11.2deg)');
 });
 it('places independent atmospheric layers in actual perspective depth without changing ground projection',()=>{
  const v={width:844,height:390},t={x:3,y:2};
  expect(tiltTransform(t,'strong',v,45)).toBe(tiltTransform(t,'strong',v)+' translateZ(45px)');
  expect(tiltTransform(FLAT_TILT,'strong',v,45)).toContain('translateZ(45px)');
 });
 it('projects the map center downward when the screen top rises and inverts touch coordinates',()=>{
  for(const intensity of RELIEF_INTENSITIES)for(const v of [{width:844,height:390},{width:390,height:844},{width:640,height:360},{width:3840,height:1080}]){
   const t={x:4,y:3},center={x:v.width/2,y:v.height/2};
   expect(projectTilt(center,v,t,intensity).y).toBeGreaterThan(center.y);
   for(const p of [center,{x:0,y:0},{x:v.width,y:v.height},{x:v.width*.2,y:v.height*.9}]){
    const result=unprojectTilt(projectTilt(p,v,t,intensity),v,t,intensity);
    expect(result.x).toBeCloseTo(p.x,8);expect(result.y).toBeCloseTo(p.y,8);
    expect(projectTilt(p,v,FLAT_TILT,intensity)).toEqual(p);
   }
  }
 });
});
