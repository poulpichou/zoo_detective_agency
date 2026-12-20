import type {Point,Size} from './mapCamera';
export type Tilt=Point;
export const FLAT_TILT:Tilt={x:0,y:0},MAX_TILT=5;
export const RELIEF_PROFILES={
 soft:{angleScale:1,perspective:600,perspectiveRatio:.32,translation:3,depth:.45},
 strong:{angleScale:1,perspective:320,perspectiveRatio:.32,translation:7,depth:1},
 cinematic:{angleScale:1.8,perspective:380,perspectiveRatio:.45,translation:5,depth:1.45},
 extreme:{angleScale:2.8,perspective:470,perspectiveRatio:.55,translation:4,depth:1.9}
} as const;
export type ReliefIntensity=keyof typeof RELIEF_PROFILES;
export const RELIEF_INTENSITIES=Object.keys(RELIEF_PROFILES) as ReliefIntensity[];
export function renderedTilt(t:Tilt,intensity:ReliefIntensity):Tilt{const scale=RELIEF_PROFILES[intensity].angleScale;return {x:t.x*scale,y:t.y*scale}}
const INTENSITY_KEY='zda.map-relief-intensity';
export function loadReliefIntensity():ReliefIntensity{try{const value=localStorage.getItem(INTENSITY_KEY) as ReliefIntensity;return RELIEF_INTENSITIES.includes(value)?value:'strong'}catch{return 'strong'}}
export function saveReliefIntensity(intensity:ReliefIntensity){try{localStorage.setItem(INTENSITY_KEY,intensity)}catch{}}
const perspective=(intensity:ReliefIntensity,viewport?:Size)=>Math.max(RELIEF_PROFILES[intensity].perspective,(viewport?.width??0)*RELIEF_PROFILES[intensity].perspectiveRatio);
const rad=Math.PI/180,deg=180/Math.PI;
const clampAngle=(a:number)=>((a+180)%360+360)%360-180;
// DeviceOrientation supplies a sensor-fused attitude. Express the upward vector in screen axes,
// avoiding the gamma discontinuity when the device is held in landscape.
export function screenAttitude(beta:number,gamma:number,angle:number):Tilt{
 const b=beta*rad,g=gamma*rad;
 return gravityAttitude(-Math.cos(b)*Math.sin(g),Math.sin(b),Math.cos(b)*Math.cos(g),angle);
}
// The accelerometer's proper acceleration vector points upward for a stationary device.
export function gravityAttitude(x:number,y:number,z:number,angle:number):Tilt{
 const a=angle*rad,right=x*Math.cos(a)+y*Math.sin(a),up=y*Math.cos(a)-x*Math.sin(a);
 return {x:Math.atan2(up,z)*deg,y:Math.atan2(right,Math.hypot(up,z))*deg};
}
export const REST_VIEW:Tilt={x:2.5,y:0};
export function boundedView(relative:Tilt):Tilt{
 const x=REST_VIEW.x+relative.x,y=relative.y,f=Math.min(1,MAX_TILT/(Math.hypot(x,y)||1));return {x:x*f,y:y*f};
}
export function idleView(seconds:number):Tilt{return boundedView({x:1.3*Math.sin(seconds*.65),y:2.6*Math.sin(seconds*.48)})}
export function relativeTilt(rest:Tilt,now:Tilt):Tilt{
 const x=clampAngle(now.x-rest.x)*.48,y=clampAngle(now.y-rest.y)*.48,scale=Math.min(1,MAX_TILT/(Math.hypot(x,y)||1));
 return {x:x*scale,y:y*scale};
}
export function easeTilt(current:Tilt,target:Tilt,ms:number):Tilt{
 const f=1-Math.exp(-Math.max(0,ms)/155),next={x:current.x+(target.x-current.x)*f,y:current.y+(target.y-current.y)*f};
 return Math.hypot(next.x-target.x,next.y-target.y)<.015?target:next;
}
const translation=(t:Tilt,intensity:ReliefIntensity)=>{const gain=RELIEF_PROFILES[intensity].translation;return {x:t.y*gain,y:t.x*gain}};
export function tiltTransform(t:Tilt,intensity:ReliefIntensity='strong',viewport?:Size,depth=0):string{
 if(!t.x&&!t.y&&!depth)return 'none';
 t=renderedTilt(t,intensity);const d=translation(t,intensity);
 return `perspective(${perspective(intensity,viewport)}px) translate3d(${d.x}px,${d.y}px,0) rotateX(${t.x}deg) rotateY(${t.y}deg)${depth?` translateZ(${depth}px)`:""}`;
}
// Exact projection for the CSS transform around the viewport center. The popup stays flat.
function coefficients(t:Tilt,intensity:ReliefIntensity){
 t=renderedTilt(t,intensity);const cx=Math.cos(t.x*rad),sx=Math.sin(t.x*rad),cy=Math.cos(t.y*rad),sy=Math.sin(t.y*rad);
 return {a:cy,b:0,c:sx*sy,d:cx,e:-cx*sy,f:sx,...translation(t,intensity)};
}
export function projectTilt(p:Point,v:Size,t:Tilt,intensity:ReliefIntensity='strong'):Point{
 const m=coefficients(t,intensity),distance=perspective(intensity,v),x=p.x-v.width/2,y=p.y-v.height/2,w=1-(m.e*x+m.f*y)/distance;
 return {x:v.width/2+(m.a*x+m.b*y+m.x)/w,y:v.height/2+(m.c*x+m.d*y+m.y)/w};
}
// Invert the exact planar homography, including the user-selected strength.
export function unprojectTilt(p:Point,v:Size,t:Tilt,intensity:ReliefIntensity='strong'):Point{
 const m=coefficients(t,intensity),distance=perspective(intensity,v),x=p.x-v.width/2,y=p.y-v.height/2;
 const a=m.a+x*m.e/distance,b=m.b+x*m.f/distance,c=m.c+y*m.e/distance,d=m.d+y*m.f/distance,det=a*d-b*c;
 return {x:v.width/2+((x-m.x)*d-b*(y-m.y))/det,y:v.height/2+(a*(y-m.y)-c*(x-m.x))/det};
}
