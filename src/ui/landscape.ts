import {useEffect,useState} from 'react';
type LockableOrientation=ScreenOrientation&{lock?:(mode:'landscape')=>Promise<void>};
export const appWindow=()=>window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches&&!document.fullscreenElement||(navigator as Navigator&{standalone?:boolean}).standalone===true;
export function requestLandscape(){
 try{const orientation=screen.orientation as LockableOrientation|undefined;return orientation?.lock?.('landscape')?.catch(()=>{})}catch{return Promise.resolve()}
}
export async function immersiveLandscape(){
 try{if(!window.matchMedia('(display-mode: fullscreen)').matches&&!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()}catch{/* The portrait guard still applies when fullscreen is denied. */}
 await requestLandscape();
}
export function useLandscape(){
 const [portrait,setPortrait]=useState(()=>window.matchMedia('(orientation: portrait)').matches);
 useEffect(()=>{
  const media=window.matchMedia('(orientation: portrait)'),change=()=>{setPortrait(media.matches);if(media.matches&&appWindow())void requestLandscape()};
  media.addEventListener('change',change);if(appWindow())void requestLandscape();
  // Browsers require an actual user gesture for fullscreen. Installed PWAs already request landscape.
  const enter=()=>{if(appWindow())void requestLandscape();else void immersiveLandscape()};
  document.addEventListener('pointerup',enter,{once:true});
  return()=>{media.removeEventListener('change',change);document.removeEventListener('pointerup',enter)};
 },[]);
 return portrait;
}

