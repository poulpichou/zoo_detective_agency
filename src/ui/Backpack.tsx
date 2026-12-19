import {assetUrl} from './assetUrl';
import {useState} from 'react';
import {itemById,kit,type Bag} from '../world/items';
import {activeCase as authoredCase,resolveCase,EXPLORATION_ID} from '../cases/index';
import {parseCaseCode} from '../cases/generator';
import {hint,type Action,type State} from '../engine/game';
import type {Language} from '../world/model';
import {art} from './art';
import {pageItems} from './personalPages';
import {PageControls} from './PageControls';
export function Backpack({state,lang,onAction,atLocation,showHint,onHint}:{state:State;lang:Language;onAction:(a:Action)=>void;atLocation:boolean;showHint:boolean;onHint:()=>void}){
 const t=(a:string,b:string)=>lang==='fr'?a:b,exploring=state.caseId===EXPLORATION_ID,c=resolveCase(state.caseId)||authoredCase;
 const [ground,setGround]=useState(false),[requested,setRequested]=useState(0),[selected,setSelected]=useState<string|null>(null);
 const dropped:Bag=atLocation&&state.place?state.dropped[state.place]||{}:{},onGround=ground&&atLocation;
 const entries=Object.entries(onGround?dropped:state.bag),page=pageItems(entries,requested,10),item=selected&&entries.some(([id])=>id===selected)?itemById[selected]:null;
 const change=(value:boolean)=>{setGround(value);setRequested(0);setSelected(null)};
 return <div className="backpack-layout"><aside className="agent-pocket"><div className="agent-heading"><img src={assetUrl(art.detective)} alt={t('Détective panda roux','Red panda detective')}/><div><strong>{t('Enquêteur ZDA','ZDA detective')}</strong><div className="kit-row">{kit.map(k=><span key={k.id} title={k.name[lang]} aria-label={k.name[lang]}>{k.icon}</span>)}</div></div></div>{!exploring&&<div className="case-pocket"><strong>{t('Affaire','Case')}: {c.treasure.name}</strong>{c.treasure.image&&<img className="case-treasure" src={assetUrl(c.treasure.image)} alt=""/>}<p>{c.briefing[lang]}</p>{parseCaseCode(state.caseId)!==null&&<small>{t('Code','Code')}: {state.caseId}</small>}<button className="hint-button" onClick={onHint} aria-expanded={showHint}>💡 {t('Un indice ?','Need a hint?')}</button>{showHint&&<p className="hint-text">{hint(state)[lang]}</p>}</div>}</aside>
 <section className="inventory-pocket"><div className="pocket-heading"><div className="pocket-tabs"><button aria-pressed={!onGround} onClick={()=>change(false)}>{t('Objets','Items')} · {Object.values(state.bag).reduce((a,b)=>a+b,0)}</button>{atLocation&&<button aria-pressed={onGround} onClick={()=>change(true)}>{t('Au sol','On the ground')} · {Object.values(dropped).reduce((a,b)=>a+b,0)}</button>}</div><PageControls page={page.page} pages={page.pages} lang={lang} onChange={p=>{setRequested(p);setSelected(null)}}/></div>
 {entries.length?<div className="inventory-grid">{page.items.map(([id,n])=>{const i=itemById[id];return <button key={id} className="inventory-tile" aria-pressed={selected===id} aria-label={i.name[lang]+' × '+n} onClick={()=>setSelected(id===selected?null:id)}><span className="item-symbol">{i.icon}</span><span className="item-quantity">×{n}</span><span className="item-name">{i.name[lang]}</span></button>})}</div>:<p className="pocket-empty">{onGround?t('Aucun objet déposé ici.','No items left here.'):t('Ton sac est vide.','Your bag is empty.')}</p>}
 <div className="item-actions" aria-live="polite">{item?<><strong>{item.icon} {item.name[lang]}</strong>{onGround?<button onClick={()=>onAction({type:'recover',item:item.id})} aria-label={t('Reprendre ','Recover ')+item.name[lang]}>{t('Reprendre','Recover')}</button>:<>{item.edible&&<button onClick={()=>onAction({type:'eat',item:item.id})} aria-label={t('Manger ','Eat ')+item.name[lang]}>{t('Manger','Eat')}</button>}{atLocation&&<button onClick={()=>onAction({type:'drop',item:item.id})} aria-label={t('Déposer ','Drop ')+item.name[lang]}>{t('Déposer','Drop')}</button>}</>}</>:<span>{t('Choisis un objet.','Choose an item.')}</span>}</div></section></div>;
}
