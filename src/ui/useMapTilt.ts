import {useEffect,useRef,useState} from 'react';
import {easeTilt,FLAT_TILT,relativeTilt,screenAttitude,type Tilt} from './mapTilt';
const KEY='zda.map-tilt';
type OrientationAPI=typeof DeviceOrientationEvent&{requestPermission?:()=>Promise<'granted'|'denied'>};
let permissionGranted=false;
const preference=()=>{try{return localStorage.getItem(KEY)!=='off'}catch{return true}};
const screenAngle=()=>screen.orientation?.angle??(window as Window&{orientation?:number}).orientation??0;
export function useMapTilt(paused:()=>boolean){
 const api=typeof DeviceOrientationEvent==='undefined'?undefined:DeviceOrientationEvent as OrientationAPI;
 const supported=!!api&&window.isSecureContext&&navigator.maxTouchPoints>0;
 const [enabled,setEnabled]=useState(preference),[permitted,setPermitted]=useState(()=>!api?.requestPermission||permissionGranted);
 const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [tilt,setTilt]=useState<Tilt>(FLAT_TILT),pause=useRef(paused);
 pause.current=paused;
 const active=supported&&enabled&&permitted&&!reduced;
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setReduced(media.matches);media.addEventListener('change',change);return()=>media.removeEventListener('change',change)},[]);
 useEffect(()=>{
  if(!active){setTilt(FLAT_TILT);return}
  let rest:Tilt|null=null,target=FLAT_TILT,current=FLAT_TILT,angle=screenAngle(),raf=0,last=0;
  const stop=()=>{cancelAnimationFrame(raf);raf=0;last=0};
  const reset=()=>{stop();rest=null;target=current=FLAT_TILT;angle=screenAngle();setTilt(FLAT_TILT)};
  const animate=(now:number)=>{
   raf=0;if(document.hidden||pause.current()){last=0;return}
   const next=easeTilt(current,target,last?Math.min(50,now-last):16);last=now;
   if(next.x!==current.x||next.y!==current.y){current=next;setTilt(next)}
   if(next.x!==target.x||next.y!==target.y)raf=requestAnimationFrame(animate);else last=0;
  };
  const orientation=(e:DeviceOrientationEvent)=>{
   if(e.beta===null||e.gamma===null||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma)||document.hidden)return;
   if(angle!==screenAngle())reset();
   if(pause.current())return;
   const sample=screenAttitude(e.beta,e.gamma,angle);
   if(!rest)rest=sample;
   target=relativeTilt(rest,sample);
   if(!raf)raf=requestAnimationFrame(animate);
  };
  window.addEventListener('deviceorientation',orientation);
  screen.orientation?.addEventListener('change',reset);window.addEventListener('orientationchange',reset);
  document.addEventListener('visibilitychange',reset);
  return()=>{stop();window.removeEventListener('deviceorientation',orientation);screen.orientation?.removeEventListener('change',reset);window.removeEventListener('orientationchange',reset);document.removeEventListener('visibilitychange',reset)};
 },[active]);
 const toggle=async()=>{
  if(!supported||reduced)return;
  if(api.requestPermission&&!permitted){
   try{permissionGranted=await api.requestPermission()==='granted';setPermitted(permissionGranted);if(!permissionGranted)return}catch{return}
   setEnabled(true);try{localStorage.setItem(KEY,'on')}catch{};return;
  }
  setEnabled(!enabled);try{localStorage.setItem(KEY,enabled?'off':'on')}catch{}
 };
 return {tilt:active?tilt:FLAT_TILT,active,supported:supported&&!reduced,toggle};
}
