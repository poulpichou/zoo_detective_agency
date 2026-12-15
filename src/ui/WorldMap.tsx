import {useState} from 'react';
import {atlasCities,atlasImage} from '../world/atlas';
import {world,type Language,type CityId} from '../world/content';
export function WorldMap({city,lang,onCity,onHQ}:{city:CityId|null;lang:Language;onCity:(id:CityId)=>void;onHQ:()=>void}){
 const [selected,setSelected]=useState<string|null>(null),[list,setList]=useState(false);
 const fr=lang==='fr',current=atlasCities.find(c=>c.id===selected),live=world.cities.find(c=>c.id===selected);
 function pick(id:string){setSelected(id);setList(false)}
 return <div className="world-map">
  <div className="world-map-backdrop" style={{backgroundImage:`url(${atlasImage})`}}/>
  <div className="world-map-safe"><div className="world-map-frame">
   <img src={atlasImage} alt={fr?'Carte illustrée du monde de ZDA':'Illustrated ZDA world map'} draggable={false}/>
   {atlasCities.map(c=><button key={c.id} className={'atlas-pin'+(world.cities.some(x=>x.id===c.id)?' atlas-live':'')+(city===c.id?' atlas-current':'')+(selected===c.id?' atlas-selected':'')} style={{left:c.x+'%',top:c.y+'%'}} aria-label={c.name} title={c.name} aria-pressed={selected===c.id} onClick={()=>pick(c.id)}><span/></button>)}
  </div></div>
  <button className="atlas-list-toggle" aria-expanded={list} onClick={()=>{setList(!list);setSelected(null)}}>{fr?'Villes':'Cities'} ☰</button>
  {list&&<div className="atlas-list" aria-label={fr?'Liste des villes':'City list'}>{atlasCities.map(c=><button key={c.id} onClick={()=>pick(c.id)}>{c.name}<small>{c.region} · {world.cities.some(x=>x.id===c.id&&x.background)?(fr?'Visitable':'Explorable'):(fr?'En préparation':'Coming soon')}</small></button>)}</div>}
  {current&&<section className="atlas-info" aria-live="polite"><header><strong>{current.name}</strong><button aria-label={fr?'Fermer':'Close'} onClick={()=>setSelected(null)}>×</button></header><small>{current.region}</small>
   {live?<button onClick={()=>{setSelected(null);live.headquarters&&!live.background?onHQ():onCity(live.id)}}>{live.headquarters&&!live.background?'ZDA HQ':fr?'Explorer':'Explore'}</button>:<p>{fr?'Ville en préparation.':'City coming soon.'}</p>}
  </section>}
 </div>
}
