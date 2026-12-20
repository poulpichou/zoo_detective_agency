import {Component,lazy,Suspense,useCallback,useState,type ComponentProps,type ReactNode} from 'react';
import {WorldMap} from '../WorldMap';
import './atlas3d.css';
const ExperimentalAtlas=lazy(()=>import('./Atlas3D'));
const KEY='zda.experimental-atlas-3d';
export function experimentEnabled(){try{return sessionStorage.getItem(KEY)==='on'}catch{return false}}
export function rememberExperiment(enabled:boolean){try{sessionStorage.setItem(KEY,enabled?'on':'off')}catch{}}
class ExperimentBoundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFailure()}
 render(){return this.state.failed?null:this.props.children}
}
// Optional wrapper only. Removing this directory and restoring the Scene import restores the original atlas.
export function AtlasExperiment(props:ComponentProps<typeof WorldMap>){
 const [enabled,setEnabled]=useState(()=>props.exploring&&experimentEnabled()),[failed,setFailed]=useState(false);
 const active=props.exploring&&enabled,lang=props.lang,t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const fallback=useCallback(()=>{rememberExperiment(false);setEnabled(false);setFailed(true)},[]);
 const toggle=()=>{setFailed(false);rememberExperiment(!active);setEnabled(!active)};
 return <div className="atlas-experiment-shell">
  {active?<ExperimentBoundary onFailure={fallback}><Suspense fallback={<div className="atlas3d-loading" role="status">{t('Chargement du prototype 3D…','Loading 3D prototype…')}</div>}><ExperimentalAtlas city={props.city} lang={lang} exploring={props.exploring} interactive={props.interactive} onCity={props.onCity} onFailure={fallback}/></Suspense></ExperimentBoundary>:<WorldMap {...props}/>}
  {props.exploring&&props.interactive&&<button className="atlas3d-switch" onClick={toggle} aria-pressed={active}>{active?t('2D · Monde entier','2D · Entire world'):t('3D · Essai','3D · Test')}</button>}
  {failed&&props.interactive&&<div className="atlas3d-failure" role="status">{t('3D indisponible. Carte 2D restaurée.','3D unavailable. 2D map restored.')}</div>}
 </div>
}
