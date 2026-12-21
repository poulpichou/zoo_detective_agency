import {assetUrl} from './assetUrl';
import {pirateRegion} from '../world/pirateRegion';
import {bearstone} from '../world/bearstone';

import {world,type ObjectId,type Language,type PlaceId,type CityId,type NpcId} from '../world/content';

import {newCityIds} from '../world/newCities';
import {AtlasExperiment} from './atlas3d/AtlasExperiment';
import type {CSSProperties} from 'react';
import {cityExits} from '../world/neighbors';
import {shouldMirrorSprite} from './spriteFacing';
export type View='world'|'city'|'place';
export function Scene({view,city,place,lang,exploring,mapInteractive,map3D=true,onMapFailure,onCity,onPlace,onCharacter,onSearch,searched,onHQ}:{view:View;city:CityId|null;place:PlaceId|null;lang:Language;exploring:boolean;mapInteractive:boolean;map3D?:boolean;onMapFailure?:()=>void;onCity:(id:CityId)=>void;onPlace:(p:PlaceId)=>void;onCharacter:(id:NpcId)=>void;onSearch:(id:ObjectId)=>void;searched:ObjectId[];onHQ:()=>void}){
 const p=world.places.find(x=>x.id===place),town=world.cities.find(x=>x.id===city);
 return <section key={view==='city'?city:view==='place'?place:view} className={'scene '+view} aria-label={view}>
 {view==='world'?<AtlasExperiment enabled={map3D} onMapFailure={onMapFailure} city={city} lang={lang} exploring={exploring} interactive={mapInteractive} onCity={onCity} onHQ={onHQ}/>:view==='city'?null:(view==='place'&&p)?<div className={'location-art-frame'+(['panda-village','tropico','music-town',...newCityIds,...bearstone.cities.map(c=>c.id),...pirateRegion.cities.map(c=>c.id)].includes(p.city)?' panda-art':'')}><img className="painted-scene" src={assetUrl(p.background)} alt=""/>{world.residents.filter(n=>p.residents.includes(n.id)).map(n=><button key={n.id} className="sprite-character" style={{left:n.placement.x+'%',width:n.placement.width+'%',bottom:n.placement.bottom===undefined?undefined:n.placement.bottom+'%',height:n.placement.height===undefined?undefined:n.placement.height+'%'}} onClick={()=>onCharacter(n.id)} aria-label={n.name[lang]}><img className={shouldMirrorSprite(n)?'sprite-mirrored':undefined} src={assetUrl(n.sprite)} alt=""/></button>)}{world.props.filter(o=>o.place===place).map(o=><button key={o.id} className="hotspot object-hotspot" style={{left:o.point.x+"%",top:o.point.y+"%"}} onClick={()=>onSearch(o.id)} aria-label={o.name[lang]}><span className={searched.includes(o.id)?"dot checked":"dot"}/></button>)}</div>:null}
 {view==='city'&&town?.background&&<div className={'map-art-frame'+(['panda-village','tropico','music-town',...newCityIds,...bearstone.cities.map(c=>c.id),...pirateRegion.cities.map(c=>c.id)].includes(town.id)?' panda-art':'')}><img className="painted-scene" src={assetUrl(town.background)} alt={town.name[lang]}/>{world.places.filter(x=>x.city===town.id).map(x=><button key={x.id} className="hotspot" aria-label={x.name[lang]} style={{left:x.map.x+'%',top:x.map.y+'%'}} onClick={()=>onPlace(x.id)}><span className="dot"/></button>)}{cityExits(town.id,exploring).map(exit=>{const target=world.cities.find(c=>c.id===exit.destination&&c.background);return target&&<button key={exit.destination} className={'city-neighbor '+exit.direction} disabled={!mapInteractive} style={{'--exit-x':exit.point.x+'%',top:exit.point.y+'%'} as CSSProperties} aria-label={(lang==='fr'?'Aller à ':'Go to ')+target.name[lang]} title={(lang==='fr'?'Aller à ':'Go to ')+target.name[lang]} onClick={()=>onCity(exit.destination)}><span className="neighbor-triangle" aria-hidden="true"/></button>})}</div>}</section>;
}

