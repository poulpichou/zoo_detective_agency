import {art} from './art';
import {places,type Language,type PlaceId} from '../world/content';
export type View='world'|'city'|'place';
export function Scene({view,place,lang,onCity,onPlace,onCharacter}:{view:View;place:PlaceId|null;lang:Language;onCity:()=>void;onPlace:(p:PlaceId)=>void;onCharacter:()=>void}){
 const p=places.find(x=>x.id===place);
 return <section className={'scene '+view} aria-label={view}>
 {view==='city'?null:(view==='place'&&place==='stand')?<img className="painted-scene" src={art.stand} alt=""/>:<svg className="scenery" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#75a8b7"/><stop offset="1" stopColor="#f4d9a6"/></linearGradient></defs><rect width="400" height="600" fill="url(#sky)"/><circle cx="318" cy="95" r="40" fill="#ffe9ac"/><path d="M0 260L93 90 180 240 270 70 400 245V600H0Z" fill="#7795a1"/><path d="M60 150L93 90 128 155 92 137Z M234 139L270 70 307 141 270 124Z" fill="#f5f4e6"/><path d="M0 280Q120 220 220 280T400 268V600H0Z" fill={view==='world'?'#81a67e':'#e4eee8'}/><ellipse cx="235" cy="380" rx="145" ry="85" fill="#9bc8d2" stroke="#e9f5ed" strokeWidth="8"/>{[24,63,350,380].map((x,i)=><path key={x} d={`M${x} ${250+i*12}l-24 72h48z`} fill="#3e7164"/>)}</svg>}
 {view==='world'&&<button className="map-pin" style={{left:'58%',top:'43%'}} onClick={onCity}>❄️ Snowflake <small>Frostlands</small></button>}
 {view==='city'&&<div className="map-art-frame"><img className="painted-scene" src={art.city} alt="Snowflake"/>{places.map(x=><button key={x.id} className="map-pin building" style={{left:(x.id==='arena'?50:x.id==='stand'?20:78)+'%',top:(x.id==='arena'?47:65)+'%'}} onClick={()=>onPlace(x.id)}>{x.name[lang]}</button>)}</div>}
 {view==='place'&&place==='stand'&&p?<><img className="detective-sprite" src={art.detective} alt=""/><button className="sprite-character" onClick={onCharacter} aria-label={p.npc[lang]}><img src={art.mammoth} alt=""/><small>{p.npc[lang]}</small></button></>:view==='place'&&p&&<><div className="place-prop">{p.icon}</div><button className="character" onClick={onCharacter} aria-label={p.npc[lang]}><span>{p.animal}</span><small>{p.npc[lang]}</small></button></>}
 {(view==='world'||(view==='place'&&place!=='stand'))&&<span className="art-label">{lang==='fr'?'Décor provisoire':'Placeholder art'}</span>}</section>;
}
