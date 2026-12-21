import {Component,lazy,Suspense,useCallback,useEffect,useState,type ComponentProps,type ReactNode} from 'react';
import {WorldMap} from '../WorldMap';
import './atlas3d.css';
const ExperimentalAtlas=lazy(()=>import('./Atlas3D'));
const KEY='zda.admin-atlas-3d';
export function experimentEnabled(){try{return sessionStorage.getItem(KEY)!=='off'}catch{return true}}
export function rememberExperiment(enabled:boolean){try{sessionStorage.setItem(KEY,enabled?'on':'off')}catch{}}
class ExperimentBoundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFailure()}
 render(){return this.state.failed?null:this.props.children}
}
// Optional wrapper only. Removing this directory and restoring the Scene import restores the original atlas.
export function AtlasExperiment({enabled=true,onMapFailure,...props}:ComponentProps<typeof WorldMap>&{enabled?:boolean;onMapFailure?:()=>void}){
 const [failed,setFailed]=useState(false),lang=props.lang,t=(fr:string,en:string)=>lang==='fr'?fr:en;
 useEffect(()=>{if(enabled)setFailed(false)},[enabled]);
 const fallback=useCallback(()=>{setFailed(true);onMapFailure?.()},[onMapFailure]);
 const active=enabled&&!failed;
 return <div className="atlas-experiment-shell">
  {active?<ExperimentBoundary onFailure={fallback}><Suspense fallback={<div className="atlas3d-loading" role="status">{t('Chargement de la carte 3D…','Loading 3D map…')}</div>}><ExperimentalAtlas city={props.city} lang={lang} exploring={props.exploring} interactive={props.interactive} onCity={props.onCity} onHQ={props.onHQ} onFailure={fallback}/></Suspense></ExperimentBoundary>:<WorldMap {...props}/>}
  {failed&&props.interactive&&<div className="atlas3d-failure" role="status">{t('3D indisponible. Carte 2D restaurée.','3D unavailable. 2D map restored.')}</div>}
 </div>
}
