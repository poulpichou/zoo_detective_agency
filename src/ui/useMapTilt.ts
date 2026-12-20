import {useEffect,useRef,useState} from 'react';
import {boundedView,easeTilt,FLAT_TILT,gravityAttitude,idleView,relativeTilt,REST_VIEW,screenAttitude,type Tilt} from './mapTilt';
const KEY='zda.map-tilt';
type PermissionAPI={requestPermission?:()=>Promise<'granted'|'denied'>};
export type SensorState='checking'|'permission'|'orientation'|'accelerometer'|'unavailable'|'off'|'reduced';
const pref=()=>{try{return localStorage.getItem(KEY)!=='off'}catch{return true}};
const screenAngle=()=>screen.orientation?.angle??(window as Window&{orientation?:number}).orientation??0;
export function useMapTilt(paused:()=>boolean){
 const orientationAPI=typeof DeviceOrientationEvent==='undefined'?undefined:DeviceOrientationEvent as PermissionAPI;
 const motionAPI=typeof DeviceMotionEvent==='undefined'?undefined:DeviceMotionEvent as PermissionAPI;
 const canAsk=!!(orientationAPI?.requestPermission||motionAPI?.requestPermission);
 const supported=window.isSecureContext&&!!(orientationAPI||motionAPI);
 const [enabled,setEnabled]=useState(pref),[reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const active=enabled&&!reduced;
 const [tilt,setTilt]=useState<Tilt>(active?REST_VIEW:FLAT_TILT),[sensor,setSensor]=useState<SensorState>('checking');
 const pause=useRef(paused),resetRef=useRef(()=>{});pause.current=paused;
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setReduced(media.matches);media.addEventListener('change',change);return()=>media.removeEventListener('change',change)},[]);
 useEffect(()=>{
  if(!active){setTilt(FLAT_TILT);return}
  let source:'orientation'|'accelerometer'|null=null,rest:Tilt|null=null,target=REST_VIEW,current=REST_VIEW,angle=screenAngle(),raf=0,last=0,elapsed=0,started=performance.now(),reported:SensorState='checking';
  const report=(s:SensorState)=>{if(s!==reported){reported=s;setSensor(s)}};
  const reset=()=>{source=null;rest=null;target=REST_VIEW;angle=screenAngle();started=performance.now();reported='checking';setSensor('checking')};
  resetRef.current=reset;setTilt(REST_VIEW);setSensor('checking');
  const sample=(next:Tilt,kind:'orientation'|'accelerometer')=>{
   if(document.hidden||pause.current())return;
   if(angle!==screenAngle())reset();
   if(source==='orientation'&&kind==='accelerometer')return;
   if(source!==kind){source=kind;rest=null;report(kind)}
   if(!rest)rest=next;
   target=boundedView(relativeTilt(rest,next));
  };
  const orientation=(e:DeviceOrientationEvent)=>{
   if(e.beta===null||e.gamma===null||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
   sample(screenAttitude(e.beta,e.gamma,screenAngle()),'orientation');
  };
  const motion=(e:DeviceMotionEvent)=>{
   const a=e.accelerationIncludingGravity;if(!a||a.x===null||a.y===null||a.z===null)return;
   const magnitude=Math.hypot(a.x,a.y,a.z);if(!Number.isFinite(magnitude)||magnitude<5||magnitude>15)return;
   sample(gravityAttitude(a.x,a.y,a.z,screenAngle()),'accelerometer');
  };
  const animate=(now:number)=>{
   raf=requestAnimationFrame(animate);
   if(document.hidden||pause.current()){last=0;return}
   if(last&&now-last<25)return;
   const dt=last?Math.min(70,now-last):32;last=now;elapsed+=dt/1000;
   if(!source){if(now-started>2500)report(supported&&canAsk?'permission':'unavailable');target=idleView(elapsed)}
   const next=easeTilt(current,target,dt);if(Math.hypot(next.x-current.x,next.y-current.y)>.008){current=next;setTilt(next)}
  };
  const visibility=()=>{if(!document.hidden)reset()};
  if(supported){window.addEventListener('deviceorientation',orientation);window.addEventListener('devicemotion',motion)}
  screen.orientation?.addEventListener('change',reset);window.addEventListener('orientationchange',reset);document.addEventListener('visibilitychange',visibility);
  raf=requestAnimationFrame(animate);
  return()=>{cancelAnimationFrame(raf);resetRef.current=()=>{};window.removeEventListener('deviceorientation',orientation);window.removeEventListener('devicemotion',motion);screen.orientation?.removeEventListener('change',reset);window.removeEventListener('orientationchange',reset);document.removeEventListener('visibilitychange',visibility)};
 },[active,supported,canAsk]);
 const authorize=async()=>{
  // Invoke requests directly in the tap gesture. Some browsers expose the API but still
  // send sensor events without a request, so we always listen independently of permission.
  try{const requests:Promise<unknown>[]=[];if(orientationAPI?.requestPermission)requests.push(orientationAPI.requestPermission());if(motionAPI?.requestPermission)requests.push(motionAPI.requestPermission());await Promise.allSettled(requests)}catch{/* Diagnostic falls back to ambient motion. */}
  resetRef.current();
 };
 const toggle=()=>{if(reduced)return;setEnabled(!enabled);try{localStorage.setItem(KEY,enabled?'off':'on')}catch{}};
 return {tilt:active?tilt:FLAT_TILT,active,enabled,reduced,sensor:reduced?'reduced' as const:!enabled?'off' as const:sensor,canAsk,authorize,toggle};
}
