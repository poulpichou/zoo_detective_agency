import {useEffect,useLayoutEffect,useMemo,useRef,useState,type CSSProperties,type PointerEvent as ReactPointerEvent} from 'react';
import {world,type CityId,type Language} from '../../world/content';
import {atlasCities} from '../../world/atlas';
import {isSecretCity} from '../../world/neighbors';
import {labelDetail,stableAtlasLabels,type LabelSlots} from './labelLayout';
import {destinationPopup,previewCost,travelProgress} from '../travelPreview';
import {warmScene} from '../sceneTransition';
import {useMapTilt} from '../useMapTilt';
import {cameraMatrix,clampCamera,DEFAULT_CAMERA,orbit3D,pan3D,project3D,zoomCamera,type Camera3D,type Viewport} from './math';
import {WORLD_IDS,worldLabels,worldRoute,pointOnRoute} from './model';
import {createAtlasRenderer,overviewLOD,type TextureState} from './renderer';
type Props={city:CityId|null;lang:Language;exploring:boolean;interactive:boolean;onCity:(id:CityId)=>void;onHQ:()=>void;onFailure:()=>void};
type Pointer={x:number;y:number};
const towns=atlasCities.filter(c=>!isSecretCity(c.id)).map(c=>({...c,city:world.cities.find(t=>t.id===c.id)}));
const playable=(town:typeof towns[number])=>!!(town.city?.background||town.city?.headquarters);
const distance=(a:Pointer,b:Pointer)=>Math.hypot(a.x-b.x,a.y-b.y);
export default function Atlas3D({city,lang,exploring,interactive,onCity,onHQ,onFailure}:Props){
 const [camera,setCamera]=useState<Camera3D>(DEFAULT_CAMERA),[size,setSize]=useState<Viewport>({width:0,height:0});
 const [selected,setSelected]=useState<string|null>(null),[travel,setTravel]=useState<string|null>(null),[progress,setProgress]=useState(0);
 const [textures,setTextures]=useState<TextureState>('loading'),[textureDetail,setTextureDetail]=useState('');
 const [orbit,setOrbit]=useState(false),[eco,setEco]=useState(false),[triangles,setTriangles]=useState(0);
 const [expert,setExpert]=useState(false),[diagnostics,setDiagnostics]=useState(false),[automatic,setAutomatic]=useState(true);
 const [showNames,setShowNames]=useState(()=>{try{return localStorage.getItem('zda.atlas3d.names')==='on'}catch{return false}});
 const toggleNames=()=>setShowNames(v=>{const next=!v;try{localStorage.setItem('zda.atlas3d.names',next?'on':'off')}catch{}return next});
 const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof createAtlasRenderer>|null>(null);
 const lod=useRef(true),labelMemory=useRef<{slots:LabelSlots;boxes:ReturnType<typeof stableAtlasLabels>['boxes'];detail:boolean}>({slots:{},boxes:{},detail:false});
 const resetLabels=()=>{labelMemory.current={slots:{},boxes:{},detail:labelMemory.current.detail}};
 const pointers=useRef(new Map<number,Pointer>()),travelLock=useRef(false),arrival=useRef(onCity);arrival.current=onCity;
 const motion=useMapTilt(()=>!interactive||!!selected||travelLock.current||pointers.current.size>0);
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const matrix=useMemo(()=>cameraMatrix(camera,size,motion.tilt),[camera,size,motion.tilt]);
 const route=useMemo(()=>selected?worldRoute(city,selected):[],[city,selected]);
 const current=towns.find(c=>c.id===selected),active=interactive&&!travel;
 const cost=current?.city?previewCost(city,current.city.id,current.city.travelCost,exploring):0;
 useLayoutEffect(()=>{
  const el=canvas.current!;const lost=(e:Event)=>{e.preventDefault();onFailure()};el.addEventListener('webglcontextlost',lost);
  try{renderer.current=createAtlasRenderer(el,(status,detail)=>{setTextures(status);setTextureDetail(detail??"")});setTriangles(renderer.current.triangles)}catch{onFailure();return ()=>el.removeEventListener('webglcontextlost',lost)}
  const resize=()=>{const width=el.clientWidth,height=el.clientHeight;if(width&&height)setSize({width,height})};
  resize();const observer=new ResizeObserver(resize);observer.observe(el);
  return ()=>{observer.disconnect();el.removeEventListener('webglcontextlost',lost);renderer.current?.dispose();renderer.current=null};
 },[onFailure]);
 useLayoutEffect(()=>{
  const el=canvas.current,draw=renderer.current;if(!el||!draw||!size.width||!size.height)return;
  const scale=Math.min(window.devicePixelRatio||1,eco?1:1.5,(eco?900:1400)/size.width,(eco?500:800)/size.height),w=Math.round(size.width*scale),h=Math.round(size.height*scale);
  if(el.width!==w||el.height!==h){el.width=w;el.height=h}
  try{lod.current=overviewLOD(camera.zoom,eco,lod.current);setTriangles(draw.draw(matrix,lod.current))}catch{onFailure()}
 },[matrix,size,onFailure,eco,camera.zoom]);
 useEffect(()=>{
  const el=canvas.current!;const wheel=(e:WheelEvent)=>{e.preventDefault();if(!active)return;resetLabels();setSelected(null);setCamera(c=>zoomCamera(c,c.zoom*Math.exp(-Math.max(-100,Math.min(100,e.deltaY))*.005),automatic))};
  el.addEventListener('wheel',wheel,{passive:false});return ()=>el.removeEventListener('wheel',wheel);
 },[active,automatic]);
 useEffect(()=>{if(current?.city?.background)void warmScene(current.city.background)},[current?.city?.background]);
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
   travelLock.current=false;setTravel(null);setSelected(null);arrival.current(travel as CityId);
  };
  document.addEventListener('visibilitychange',hidden);frame=requestAnimationFrame(tick);
  return ()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',hidden)};
 },[travel,interactive]);
 function down(e:ReactPointerEvent<HTMLCanvasElement>){
  if(!active||(e.pointerType==='mouse'&&e.button!==0))return;
  resetLabels();setSelected(null);pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});e.currentTarget.setPointerCapture(e.pointerId);
 }
 function move(e:ReactPointerEvent<HTMLCanvasElement>){
  const p=pointers.current.get(e.pointerId);if(!p||!active)return;
  const before=[...pointers.current.values()],next={x:e.clientX,y:e.clientY};pointers.current.set(e.pointerId,next);
  if(before.length===1)setCamera(c=>orbit?orbit3D(c,next.x-p.x,automatic?0:next.y-p.y):pan3D(c,next.x-p.x,next.y-p.y,size));
  else{const after=[...pointers.current.values()],a=distance(before[0],before[1]),b=distance(after[0],after[1]);const angle=(ps:Pointer[])=>Math.atan2(ps[1].y-ps[0].y,ps[1].x-ps[0].x)*180/Math.PI;const twist=((angle(after)-angle(before)+540)%360)-180;if(a>2)setCamera(c=>zoomCamera({...c,yaw:c.yaw+twist},c.zoom*b/a,automatic))}
 }
 function up(e:ReactPointerEvent<HTMLCanvasElement>){pointers.current.delete(e.pointerId)}
 const zoom=(factor:number)=>{resetLabels();setSelected(null);setCamera(c=>zoomCamera(c,c.zoom*factor,automatic))};
 const rotate=(degrees:number)=>{resetLabels();setSelected(null);setCamera(c=>clampCamera({...c,yaw:c.yaw+degrees}))};
 const confirm=()=>{
  if(!current?.city||!playable(current)||!active||travelLock.current)return;
  if(current.city.headquarters&&!current.city.background){setSelected(null);onHQ();return}
  if(!route.length||motion.reduced){setSelected(null);arrival.current(current.city.id);return}
  travelLock.current=true;pointers.current.clear();setProgress(0);setTravel(current.id);
 };
 const pin=current?project3D(worldLabels[current.id],matrix,size):null,popup=pin?.visible?destinationPopup(pin,size):null;
 const marker=travel?pointOnRoute(route,progress):null,m=marker?project3D([marker[0],marker[1]+.12,marker[2]],matrix,size):null;
 let line='',started=false;
 for(const p of route){const q=project3D(p,matrix,size);if(!q.inFront){started=false;continue}const x=Math.max(-size.width*2,Math.min(size.width*3,q.x)),y=Math.max(-size.height*2,Math.min(size.height*3,q.y));line+=(started?' L ':' M ')+x.toFixed(1)+' '+y.toFixed(1);started=true}

 const anchors=towns.map(town=>({...town,...project3D(worldLabels[town.id],matrix,size),priority:town.id===selected?3:town.id===city?2:playable(town)?1:0}));
 const detail=labelDetail(camera.zoom,labelMemory.current.detail),layout=stableAtlasLabels(anchors,size.width,size.height,labelMemory.current.slots,labelMemory.current.boxes,detail),labels=layout.boxes;
 useLayoutEffect(()=>{labelMemory.current={...layout,detail}});
 return <div className="atlas3d" aria-label={t('Carte 3D expérimentale','Experimental 3D map')}>
  <canvas ref={canvas} aria-label={t('Carte 3D du monde','3D world map')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}/>
  {diagnostics&&<div className="atlas3d-heading"><strong>{t('Monde 3D','3D world')}</strong><small>{WORLD_IDS.length} {t('villes','towns')} · {(triangles/1000).toFixed(1)}k △</small><small title={textureDetail}>{textures==='ready'?t('Textures OK','Textures OK'):textures==='loading'?t('Textures…','Textures…'):textures==='simplified'?t('Textures simplifiées','Simplified textures'):t('Textures indisponibles','Textures unavailable')} {textureDetail&&'· '+textureDetail.slice(0,48)}</small></div>}
  {!!route.length&&<svg className="atlas3d-route" width={size.width} height={size.height} aria-hidden="true"><path d={line} className="shadow"/><path d={line}/>{m?.visible&&<g transform={'translate('+m.x+' '+m.y+')'}><circle r="10" fill="#203b37" stroke="#ffe3a0" strokeWidth="2"/><circle r="3.5" fill="#fff5cf"/></g>}</svg>}
  {anchors.filter(p=>p.visible&&p.y>40&&p.y<size.height-20&&p.x>12&&p.x<size.width-12).map(p=><button key={p.id} className={'atlas3d-pin'+(city===p.id?' here':'')+(selected===p.id?' chosen':'')+(playable(p)?' live':'')} style={{left:p.x,top:p.y,zIndex:3+p.priority}} aria-label={p.name} aria-pressed={selected===p.id} disabled={!active} onClick={()=>{setExpert(false);setSelected(p.id)}}><span className="atlas3d-dot"/>{showNames&&labels[p.id]&&selected!==p.id&&<span className="atlas3d-label" style={{left:labels[p.id].x-p.x+13,top:labels[p.id].y-p.y+13,width:labels[p.id].w}}>{p.name}</span>}</button>)}
  <div className="atlas3d-view-menu">
   <button className="atlas3d-settings" disabled={!active} onClick={()=>setExpert(v=>!v)} aria-expanded={expert} aria-label={t('Paramètres de la vue','View settings')}>◈</button>
   {expert&&<div className="atlas3d-controls" aria-label={t('Contrôles avancés 3D','Advanced 3D controls')}>
    <button disabled={!active||camera.zoom>=5.99} onClick={()=>zoom(1.28)} aria-label={t('Zoom avant','Zoom in')}>+</button>
    <button disabled={!active||camera.zoom<=.81} onClick={()=>zoom(1/1.28)} aria-label={t('Zoom arrière','Zoom out')}>−</button>
    <button disabled={!active} onClick={()=>rotate(-15)} aria-label={t('Tourner à gauche','Rotate left')}>↶</button>
    <button disabled={!active} onClick={()=>rotate(15)} aria-label={t('Tourner à droite','Rotate right')}>↷</button>
    <button disabled={!active} onClick={()=>{resetLabels();setSelected(null);setCamera(DEFAULT_CAMERA);setAutomatic(true);setOrbit(false)}}>{t('Recentrer','Reset')}</button>
    <button disabled={!active} onClick={()=>setOrbit(v=>!v)} aria-pressed={orbit}>{orbit?t('Rotation','Orbit'):t('Déplacement','Pan')}</button>
    <button disabled={!active} onClick={()=>{if(!automatic)setCamera(c=>zoomCamera(c,c.zoom,true));setAutomatic(v=>!v)}} aria-pressed={automatic}>{t('Angle auto','Auto angle')}</button>
    <button disabled={!active} onClick={()=>setEco(v=>!v)} aria-pressed={eco} title={t('Réduit la résolution du rendu et les détails des arbres pour améliorer la fluidité','Reduces render resolution and tree detail for smoother performance')}>{eco?t('Fluide','Smooth'):t('Détaillé','Detailed')}</button>
    <button disabled={!active} onClick={toggleNames} aria-pressed={showNames}>{t('Noms','Names')} {showNames?'✓':'–'}</button>
    <button disabled={!active} onClick={()=>setDiagnostics(v=>!v)} aria-pressed={diagnostics}>{t('Infos GPU','GPU info')} {diagnostics?'✓':'–'}</button>
    {motion.active&&<button className="atlas3d-calibrate" disabled={!active} onClick={()=>void motion.authorize()}>{t('Recalibrer les capteurs','Recalibrate sensors')}</button>}
   </div>}
  </div>
  {diagnostics&&<div className="atlas3d-sensor">{motion.sensor==='orientation'||motion.sensor==='accelerometer'?t('Capteurs actifs','Sensors active'):motion.active?t('Animation de démo','Demo motion'):t('Mouvement désactivé','Motion off')}</div>}
  {interactive&&!travel&&current&&popup&&<section className={'atlas-info '+popup.side} style={{left:popup.left,top:popup.top,width:popup.width,'--anchor':popup.arrow+'px'} as CSSProperties}><header><strong>{current.name}</strong><button onClick={()=>setSelected(null)} aria-label={t('Fermer','Close')}>×</button></header><>{playable(current)?<button className="atlas-confirm" onClick={confirm}>{current.city?.headquarters&&!current.city?.background?"ZDA HQ":city===current.id?t('Entrer','Enter'):t('Voyager','Travel')} · {cost===0?t('Gratuit','Free'):cost+' '+t('tours','turns')}</button>:<p>{t("Ville en préparation.","City coming soon.")}</p>}</></section>}
  {travel&&<div className="atlas-travel-status" role="status">{t('En route vers','Travelling to')} {current?.name}…</div>}
 </div>
}
