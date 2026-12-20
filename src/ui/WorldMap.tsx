import {assetUrl} from './assetUrl';
import {AtlasDepth} from './AtlasRelief';
import {useMapTilt} from './useMapTilt';
import {projectTilt,tiltTransform,unprojectTilt,loadReliefIntensity,saveReliefIntensity,type ReliefIntensity} from './mapTilt';
import {useLayoutEffect,useMemo,useRef,useState,type CSSProperties,type PointerEvent as ReactPointerEvent} from 'react';
import {atlasCities,atlasImage} from '../world/atlas';
import {atlasRoute} from '../world/atlasRoutes';
import {destinationPopup,previewCost,routePath} from './travelPreview';
import {world,type Language,type CityId} from '../world/content';
import {clampCamera,distance,initialCamera,mapFrame,maximumZoom,midpoint,panCamera,placeLabels,zoomCamera,type Camera,type Point,type Size} from './mapCamera';
const liveIds=new Set(world.cities.filter(c=>c.background||c.headquarters).map(c=>c.id));
const cityPoint=(id:CityId|null):Point=>{const c=atlasCities.find(c=>c.id===id);return c?{x:c.x/100,y:c.y/100}:{x:.5,y:.5}};
export function WorldMap({city,lang,exploring,interactive,onCity,onHQ}:{city:CityId|null;lang:Language;exploring:boolean;interactive:boolean;onCity:(id:CityId)=>void;onHQ:()=>void}){
 const [selected,setSelected]=useState<string|null>(null),[viewport,setViewport]=useState<Size|null>(null),[camera,setCamera]=useState<Camera|null>(null),[motionPanel,setMotionPanel]=useState(false),[depthReady,setDepthReady]=useState(false),[intensity,setIntensity]=useState(loadReliefIntensity);
 const surface=useRef<HTMLDivElement>(null),pointers=useRef(new Map<number,Point>()),start=useRef<Point|null>(null),suppressClick=useRef(false);
 const motion=useMapTilt(()=>!interactive||!!selected||pointers.current.size>0),tilt=motion.tilt,tiltRef=useRef(tilt);tiltRef.current=tilt;
 const fr=lang==='fr',t=(a:string,b:string)=>fr?a:b,current=interactive?atlasCities.find(c=>c.id===selected):undefined,live=world.cities.find(c=>c.id===current?.id);
 useLayoutEffect(()=>{
  const el=surface.current!;const resize=()=>{const v={width:el.clientWidth,height:el.clientHeight};if(!v.width||!v.height)return;setViewport(v);setCamera(c=>c?clampCamera(c,v):initialCamera(v,cityPoint(city)))};
  resize();const observer=new ResizeObserver(resize);observer.observe(el);return ()=>observer.disconnect();
 },[city]);
 useLayoutEffect(()=>{
  const el=surface.current!;const wheel=(e:WheelEvent)=>{if(!viewport)return;e.preventDefault();const r=el.getBoundingClientRect(),anchor=unprojectTilt({x:e.clientX-r.left,y:e.clientY-r.top},viewport,tiltRef.current,intensity);const factor=Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?viewport.height:1)))*.004);setCamera(c=>c?zoomCamera(c,viewport,factor,anchor):c)};
  el.addEventListener('wheel',wheel,{passive:false});return ()=>el.removeEventListener('wheel',wheel);
 },[viewport,intensity]);
 const point=(e:ReactPointerEvent<HTMLDivElement>)=>{const r=e.currentTarget.getBoundingClientRect();const p={x:e.clientX-r.left,y:e.clientY-r.top};return viewport?unprojectTilt(p,viewport,tilt,intensity):p};
 function down(e:ReactPointerEvent<HTMLDivElement>){
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(!pointers.current.size){suppressClick.current=false;start.current=point(e)}
  pointers.current.set(e.pointerId,point(e));if(pointers.current.size>1)suppressClick.current=true;
  ((e.target as Element).closest('button')||e.currentTarget).setPointerCapture(e.pointerId);
 }
 function move(e:ReactPointerEvent<HTMLDivElement>){
  if(!viewport||!pointers.current.has(e.pointerId))return;
  const previous=[...pointers.current.values()],p=point(e);pointers.current.set(e.pointerId,p);const next=[...pointers.current.values()];
  if(previous.length===1){
   if(!suppressClick.current&&start.current&&distance(start.current,p)<6)return;
   const old=suppressClick.current?previous[0]:start.current||previous[0];suppressClick.current=true;
   setCamera(c=>c?panCamera(c,viewport,{x:p.x-old.x,y:p.y-old.y}):c);
  }else{
   suppressClick.current=true;
   const before=distance(previous[0],previous[1]),after=distance(next[0],next[1]);
   if(before>1)setCamera(c=>c?zoomCamera(c,viewport,after/before,midpoint(previous[0],previous[1]),midpoint(next[0],next[1])):c);
  }
 }
 function end(e:ReactPointerEvent<HTMLDivElement>){pointers.current.delete(e.pointerId);if(!pointers.current.size)start.current=null}
 function up(e:ReactPointerEvent<HTMLDivElement>){
  // A touch tap may not emit a compatibility click after a drag/pinch. Resolve it directly on release.
  if(e.pointerType==='touch'&&pointers.current.size===1&&pointers.current.has(e.pointerId)&&!suppressClick.current){setMotionPanel(false);setSelected((e.target as Element).closest('button[data-city]')?.getAttribute('data-city')||null)}
  end(e);
 }
 const frame=viewport&&camera?mapFrame(camera,viewport):null;
 const sensorLabel={checking:t('Recherche des capteurs…','Looking for sensors…'),permission:t('Autorisation des capteurs requise','Sensor permission needed'),orientation:t('Capteurs actifs · orientation','Sensors active · orientation'),accelerometer:t('Capteurs actifs · accéléromètre','Sensors active · accelerometer'),unavailable:t('Capteurs non détectés','No sensors detected'),off:t('Effet désactivé','Effect disabled'),reduced:t('Animations réduites (système)','Reduced motion (system)')}[motion.sensor];
 const routePoints=useMemo(()=>atlasRoute(city,selected),[city,selected]);
 const route=frame&&live?.background&&current?routePath(routePoints,frame):'';
 const popup=frame&&viewport&&current?destinationPopup(projectTilt({x:frame.left+current.x/100*frame.width,y:frame.top+current.y/100*frame.height},viewport,tilt,intensity),viewport):null;
 const cost=live?previewCost(city,live.id,live.travelCost,exploring):0;
 const labels=useMemo(()=>viewport&&camera?placeLabels(atlasCities.map(c=>({...c,x:c.x/100,y:c.y/100,priority:c.id===selected?3:c.id===city?2:liveIds.has(c.id)?1:0})),camera,viewport):{},[viewport,camera,selected,city]);
 const zoom=(factor:number)=>{if(viewport)setCamera(c=>c?zoomCamera(c,viewport,factor,{x:viewport.width/2,y:viewport.height/2}):c)};
 return <div className="world-map">
  <div ref={surface} className="world-map-surface" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={end} onLostPointerCapture={end} onClickCapture={e=>{if(suppressClick.current&&e.detail!==0){e.preventDefault();e.stopPropagation();suppressClick.current=false}}} onClick={e=>{if(!(e.target as Element).closest('button'))setSelected(null)}}>
   <div className="world-map-plane" style={{transform:tiltTransform(tilt,intensity,viewport??undefined)}}>{frame&&<div className="world-map-frame" style={frame}>
    <img src={assetUrl(atlasImage)} alt={t('Carte illustrée du monde de ZDA','Illustrated ZDA world map')} draggable={false}/>
    <AtlasDepth frame={frame} tilt={tilt} active={motion.active} paused={!interactive||!!selected} onReady={setDepthReady} intensity={intensity}/>
    {route&&<svg className="atlas-route" viewBox={'0 0 '+frame.width+' '+frame.height} aria-hidden="true"><path d={route} className="route-shadow"/><path d={route} className="route-line"/></svg>}
    {atlasCities.map(c=><button key={c.id} data-city={c.id} className={'atlas-pin'+(liveIds.has(c.id)?' atlas-live':'')+(city===c.id?' atlas-current':'')+(selected===c.id?' atlas-selected':'')} style={{left:c.x+'%',top:c.y+'%'}} aria-label={c.name} aria-pressed={current?.id===c.id} onFocus={e=>{if(viewport&&camera&&frame&&e.currentTarget.matches(':focus-visible')){const {x,y}=projectTilt({x:frame.left+c.x/100*frame.width,y:frame.top+c.y/100*frame.height},viewport,tilt,intensity);if(x<18||x>viewport.width-18||y<45||y>viewport.height-18)setCamera(clampCamera({...camera,...cityPoint(c.id)},viewport))}}} onClick={()=>{setMotionPanel(false);setSelected(c.id)}}><span className="atlas-dot"/>{labels[c.id]&&!(popup&&c.id===current?.id)&&<span className={'atlas-label '+labels[c.id].side} style={{width:labels[c.id].width}}>{c.name}</span>}</button>)}
   </div>}</div>
  </div>
  <div className="atlas-controls" aria-label={t('Contrôles de la carte','Map controls')}>
   <button onClick={()=>zoom(1.35)} disabled={!camera||!viewport||camera.zoom>=maximumZoom(viewport)-.001} aria-label={t('Agrandir la carte','Zoom in')} title={t('Agrandir','Zoom in')}>+</button>
   <button onClick={()=>zoom(1/1.35)} disabled={!camera||camera.zoom<=1.001} aria-label={t('Réduire la carte','Zoom out')} title={t('Réduire','Zoom out')}>−</button>
   <button onClick={()=>{if(viewport){setCamera({zoom:1,x:.5,y:.5})}}} aria-label={t('Voir le monde entier','Show entire world')} title={t('Monde entier','Entire world')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg></button>
   <button onClick={()=>{if(viewport){setCamera(initialCamera(viewport,cityPoint(city)))}}} aria-label={t('Recentrer la carte','Center map')} title={t('Recentrer','Center')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></svg></button>
   <button className={'atlas-motion-button'+(motion.active?' motion-on':'')} onClick={()=>{setSelected(null);setMotionPanel(!motionPanel)}} aria-expanded={motionPanel} aria-label={t('Relief 3D','3D relief')} title={sensorLabel}>3D<span className={'sensor-dot '+(['orientation','accelerometer'].includes(motion.sensor)?'sensor-live':motion.active?'sensor-demo':'')} aria-hidden="true"/></button>
  </div>
  {motionPanel&&interactive&&<section className="atlas-motion-panel" aria-label={t('Réglages du relief','Relief settings')}><header><strong>{t('Carte 2.5D','2.5D map')}</strong><button onClick={()=>setMotionPanel(false)} aria-label={t('Fermer','Close')}>×</button></header><label><input type="checkbox" checked={motion.enabled} disabled={motion.reduced} onChange={motion.toggle}/> {t('Relief et mouvement','Relief and motion')}</label><label className="relief-intensity">{t('Intensité','Intensity')}<select value={intensity} disabled={!motion.active} onChange={e=>{const value=e.target.value as ReliefIntensity;setIntensity(value);saveReliefIntensity(value)}}><option value="soft">{t('Douce','Soft')}</option><option value="strong">{t('Prononcée','Strong')}</option></select></label><p role="status">{sensorLabel}</p>{motion.active&&<><small>{depthReady?t('Relief WebGL actif','WebGL relief active'):t('Perspective simple','Simple perspective')} · {tilt.x.toFixed(1)}° / {tilt.y.toFixed(1)}°</small>{!['orientation','accelerometer'].includes(motion.sensor)&&<small>{t('Animation automatique en attendant un capteur.','Automatic animation while waiting for sensors.')}</small>}<button onClick={()=>void motion.authorize()}>{motion.canAsk?t('Autoriser / recalibrer','Allow / recalibrate'):t('Recalibrer les capteurs','Recalibrate sensors')}</button>{(motion.sensor==='unavailable'||motion.sensor==='permission')&&<small>{t('Vérifie l’autorisation Capteurs de mouvement dans Chrome.','Check Motion sensors permission in Chrome.')}</small>}</>}</section>}
  {current&&popup&&<section className={'atlas-info '+popup.side} style={{left:popup.left,top:popup.top,width:popup.width,'--anchor':popup.arrow+'px'} as CSSProperties} aria-live="polite"><header><strong>{current.name}</strong><button aria-label={t('Fermer','Close')} onClick={()=>setSelected(null)}>×</button></header>
   {live&&(live.background||live.headquarters)?<button className="atlas-confirm" onClick={()=>{setSelected(null);live.headquarters&&!live.background?onHQ():onCity(live.id)}}>{live.headquarters&&!live.background?'ZDA HQ':(city===live.id?t('Entrer','Enter'):t('Voyager','Travel'))+' · '+(cost===0?t('Gratuit','Free'):cost+' '+(cost===1?t('tour','turn'):t('tours','turns')))}</button>:<p>{t('Ville en préparation.','City coming soon.')}</p>}
  </section>}
 </div>
}
