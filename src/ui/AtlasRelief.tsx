import {assetUrl} from './assetUrl';
import {atlasImage} from '../world/atlas';
import {waterPatches} from './atlasDepth';
import {createDepthRenderer} from './atlasDepthRenderer';
import type {Size} from './mapCamera';
import type {Tilt} from './mapTilt';
import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
export function AtlasDepth({frame,tilt,active,paused,onReady}:{frame:Size;tilt:Tilt;active:boolean;paused:boolean;onReady:(ready:boolean)=>void}){
 const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof createDepthRenderer>>(null),latest=useRef({frame,tilt,paused}),phase=useRef(0);
 latest.current={frame,tilt,paused};
 const [ready,setReady]=useState(false);
 useEffect(()=>{onReady(active&&ready)},[active,ready,onReady]);
 const draw=()=>{const {frame,tilt}=latest.current;return renderer.current?.draw(frame,tilt,phase.current)??false};
 useEffect(()=>{
  if(!active)return;
  const el=canvas.current!;let cancelled=false;
  const lost=()=>{renderer.current?.dispose();renderer.current=null;setReady(false)};
  el.addEventListener('webglcontextlost',lost);
  const img=new Image();img.onload=()=>{
   if(cancelled)return;
   try{renderer.current=createDepthRenderer(el,img);setReady(draw())}catch{setReady(false)}
  };
  img.src=assetUrl(atlasImage);
  // Slow ambient cloud drift; sensor updates redraw immediately, independently of this timer.
  const timer=window.setInterval(()=>{if(!latest.current.paused&&!document.hidden&&renderer.current){phase.current=(phase.current+.035)%(Math.PI*2);draw()}},125);
  return()=>{cancelled=true;img.onload=null;clearInterval(timer);el.removeEventListener('webglcontextlost',lost);renderer.current?.dispose();renderer.current=null;setReady(false)};
 },[active]);
 useLayoutEffect(()=>{if(active&&renderer.current&&!draw())setReady(false)},[active,frame.width,frame.height,tilt.x,tilt.y]);
 if(!active)return null;
 return <div className={'atlas-depth'+(paused?' depth-paused':'')} aria-hidden="true">
  <canvas ref={canvas} className="depth-canvas" style={{visibility:ready?'visible':'hidden'}}/>
  {ready&&waterPatches.map((p,i)=><div key={p.id} className="depth-water" style={{left:p.x*frame.width,top:p.y*frame.height,width:p.width*frame.width,height:p.height*frame.height,'--water-delay':(-i*3.1)+'s'} as CSSProperties}/>)}
 </div>;
}
