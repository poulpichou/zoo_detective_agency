import {useEffect,useLayoutEffect,useMemo,useRef,useState,type CSSProperties,type PointerEvent as ReactPointerEvent} from 'react';
import {world,type CityId,type Language} from '../../world/content';
import {destinationPopup,previewCost,travelProgress} from '../travelPreview';
import {warmScene} from '../sceneTransition';
import {useMapTilt} from '../useMapTilt';
import {cameraMatrix,clampCamera,DEFAULT_CAMERA,pan3D,project3D,type Camera3D,type Viewport} from './math';
import {PILOT_IDS,pilotLabels,pilotRoute,pointOnRoute,type PilotId} from './model';
import {createAtlasRenderer} from './renderer';
type Props={city:CityId|null;lang:Language;exploring:boolean;interactive:boolean;onCity:(id:CityId)=>void;onFailure:()=>void};
type Pointer={x:number;y:number};
const towns=PILOT_IDS.flatMap(id=>{const city=world.cities.find(c=>c.id===id&&c.background);return city?[{id,city}]:[]});
const distance=(a:Pointer,b:Pointer)=>Math.hypot(a.x-b.x,a.y-b.y);
export default function Atlas3D({city,lang,exploring,interactive,onCity,onFailure}:Props){
 const [camera,setCamera]=useState<Camera3D>(DEFAULT_CAMERA),[size,setSize]=useState<Viewport>({width:0,height:0});
 const [selected,setSelected]=useState<PilotId|null>(null),[travel,setTravel]=useState<PilotId|null>(null),[progress,setProgress]=useState(0);
 const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof createAtlasRenderer>|null>(null);
 const pointers=useRef(new Map<number,Pointer>()),travelLock=useRef(false),arrival=useRef(onCity);arrival.current=onCity;
 const motion=useMapTilt(()=>!interactive||!!selected||travelLock.current||pointers.current.size>0);
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const matrix=useMemo(()=>cameraMatrix(camera,size,motion.tilt),[camera,size,motion.tilt]);
 const route=useMemo(()=>selected?pilotRoute(city,selected):[],[city,selected]);
 const current=towns.find(c=>c.id===selected),active=interactive&&!travel;
 const cost=current?previewCost(city,current.id,current.city.travelCost,exploring):0;
 useLayoutEffect(()=>{
  const el=canvas.current!;const lost=(e:Event)=>{e.preventDefault();onFailure()};el.addEventListener('webglcontextlost',lost);
  try{renderer.current=createAtlasRenderer(el)}catch{onFailure();return ()=>el.removeEventListener('webglcontextlost',lost)}
  const resize=()=>{const width=el.clientWidth,height=el.clientHeight;if(width&&height)setSize({width,height})};
  resize();const observer=new ResizeObserver(resize);observer.observe(el);
  return ()=>{observer.disconnect();el.removeEventListener('webglcontextlost',lost);renderer.current?.dispose();renderer.current=null};
 },[onFailure]);
 useLayoutEffect(()=>{
  const el=canvas.current,draw=renderer.current;if(!el||!draw||!size.width||!size.height)return;
  const scale=Math.min(window.devicePixelRatio||1,1.5,1400/size.width,800/size.height),w=Math.round(size.width*scale),h=Math.round(size.height*scale);
  if(el.width!==w||el.height!==h){el.width=w;el.height=h}
  try{draw.draw(matrix)}catch{onFailure()}
 },[matrix,size,onFailure]);
 useEffect(()=>{
  const el=canvas.current!;const wheel=(e:WheelEvent)=>{e.preventDefault();if(!active)return;setSelected(null);setCamera(c=>clampCamera({...c,zoom:c.zoom*Math.exp(-Math.max(-100,Math.min(100,e.deltaY))*.005)}))};
  el.addEventListener('wheel',wheel,{passive:false});return ()=>el.removeEventListener('wheel',wheel);
 },[active]);
 useEffect(()=>{if(current?.city.background)void warmScene(current.city.background)},[current?.city.background]);
 useLayoutEffect(()=>{
  if(!interactive){travelLock.current=false;setTravel(null);setSelected(null);pointers.current.clear();return}
  if(!travel)return;
  let frame=0,start:number|undefined;
  const cancel=()=>{travelLock.current=false;setTravel(null);setSelected(null)};
  const hidden=()=>{if(document.hidden)cancel()};
  const tick=(now:number)=>{
   if(!travelLock.current)return;if(document.hidden){cancel();return}
   start??=now;const p=travelProgress(now-start);setProgress(p);
   if(p<1){frame=requestAnimationFrame(tick);return}
   travelLock.current=false;setTravel(null);setSelected(null);arrival.current(travel);
  };
  document.addEventListener('visibilitychange',hidden);frame=requestAnimationFrame(tick);
  return ()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',hidden)};
 },[travel,interactive]);
 function down(e:ReactPointerEvent<HTMLCanvasElement>){
  if(!active||(e.pointerType==='mouse'&&e.button!==0))return;
  setSelected(null);pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});e.currentTarget.setPointerCapture(e.pointerId);
 }
 function move(e:ReactPointerEvent<HTMLCanvasElement>){
  const p=pointers.current.get(e.pointerId);if(!p||!active)return;
  const before=[...pointers.current.values()],next={x:e.clientX,y:e.clientY};pointers.current.set(e.pointerId,next);
  if(before.length===1)setCamera(c=>pan3D(c,next.x-p.x,next.y-p.y,size));
  else{const after=[...pointers.current.values()],a=distance(before[0],before[1]),b=distance(after[0],after[1]);if(a>2)setCamera(c=>clampCamera({...c,zoom:c.zoom*b/a}))}
 }
 function up(e:ReactPointerEvent<HTMLCanvasElement>){pointers.current.delete(e.pointerId)}
 const zoom=(factor:number)=>{setSelected(null);setCamera(c=>clampCamera({...c,zoom:c.zoom*factor}))};
 const rotate=(degrees:number)=>{setSelected(null);setCamera(c=>clampCamera({...c,yaw:c.yaw+degrees}))};
 const confirm=()=>{
  if(!current||!active||travelLock.current)return;
  if(!route.length||motion.reduced){setSelected(null);arrival.current(current.id);return}
  travelLock.current=true;pointers.current.clear();setCamera(DEFAULT_CAMERA);setProgress(0);setTravel(current.id);
 };
 const pin=current?project3D(pilotLabels[current.id],matrix,size):null,popup=pin?.visible?destinationPopup(pin,size):null;
 const marker=travel?pointOnRoute(route,progress):null,m=marker?project3D([marker[0],marker[1]+.12,marker[2]],matrix,size):null;
 const line=route.map(p=>{const q=project3D(p,matrix,size);return q.x.toFixed(1)+','+q.y.toFixed(1)}).join(' ');
 const outside=!PILOT_IDS.includes(city as PilotId);
 return <div className="atlas3d" aria-label={t('Carte 3D expérimentale','Experimental 3D map')}>
  <canvas ref={canvas} aria-label={t('Relief 3D de la vallée','3D valley terrain')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}/>
  <div className="atlas3d-heading"><strong>Iron Hollow · The Valley</strong><small>{t('Prototype 3D · 4 villes','3D prototype · 4 towns')}</small>{outside&&<small>{t('Tu es hors de la zone test.','You are outside the test region.')}</small>}</div>
  {!!route.length&&<svg className="atlas3d-route" width={size.width} height={size.height} aria-hidden="true"><polyline points={line} className="shadow"/><polyline points={line}/>{m?.visible&&<g transform={'translate('+m.x+' '+m.y+')'}><circle r="10" fill="#203b37" stroke="#ffe3a0" strokeWidth="2"/><circle r="3.5" fill="#fff5cf"/></g>}</svg>}
  {towns.map(({id,city:town})=>{const p=project3D(pilotLabels[id],matrix,size);return p.visible&&p.y>38&&p.y<size.height-27&&p.x>30&&p.x<size.width-46&&<button key={id} className={'atlas3d-pin'+(city===id?' here':'')+(selected===id?' chosen':'')} style={{left:p.x,top:p.y}} aria-pressed={selected===id} disabled={!active} onClick={()=>setSelected(id)}><span className="atlas3d-dot"/>{town.name[lang]}</button>})}
  <div className="atlas3d-controls" aria-label={t('Contrôles 3D','3D controls')}>
   <button disabled={!active||camera.zoom>=2.79} onClick={()=>zoom(1.28)} aria-label={t('Zoom avant','Zoom in')}>+</button>
   <button disabled={!active||camera.zoom<=.86} onClick={()=>zoom(1/1.28)} aria-label={t('Zoom arrière','Zoom out')}>−</button>
   <button disabled={!active||camera.yaw<=-40} onClick={()=>rotate(-15)} aria-label={t('Tourner à gauche','Rotate left')}>↶</button>
   <button disabled={!active||camera.yaw>=40} onClick={()=>rotate(15)} aria-label={t('Tourner à droite','Rotate right')}>↷</button>
   <button disabled={!active} onClick={()=>{setSelected(null);setCamera(DEFAULT_CAMERA)}} aria-label={t('Recentrer','Reset view')}>⌂</button>
   {motion.active&&<button disabled={!active} onClick={()=>void motion.authorize()} aria-label={t('Recalibrer les capteurs','Recalibrate sensors')} title={motion.sensor}>◈</button>}
  </div>
  <div className="atlas3d-sensor">{motion.sensor==='orientation'||motion.sensor==='accelerometer'?t('Capteurs actifs','Sensors active'):motion.active?t('Animation de démo','Demo motion'):t('Mouvement désactivé','Motion off')}</div>
  {interactive&&!travel&&current&&popup&&<section className={'atlas-info '+popup.side} style={{left:popup.left,top:popup.top,width:popup.width,'--anchor':popup.arrow+'px'} as CSSProperties}><header><strong>{current.city.name[lang]}</strong><button onClick={()=>setSelected(null)} aria-label={t('Fermer','Close')}>×</button></header><button className="atlas-confirm" onClick={confirm}>{city===current.id?t('Entrer','Enter'):t('Voyager','Travel')} · {cost===0?t('Gratuit','Free'):cost+' '+t('tours','turns')}</button></section>}
  {travel&&<div className="atlas-travel-status" role="status">{t('En route vers','Travelling to')} {current?.city.name[lang]}…</div>}
 </div>
}
