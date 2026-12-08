import {sceneArt} from './art';
import {useEffect,useRef,useState} from 'react';
import {choices,places,type Language} from '../world/content';
import {greeting,type State,type Sauce} from '../engine/game';
export function Dialogue({state,lang,onChoice,onClose,onAccuse,onSnack}:{state:State;lang:Language;onChoice:(id:string)=>void;onClose:()=>void;onAccuse:()=>void;onSnack:(sauce:Sauce)=>void}){
 const scroll=useRef<HTMLDivElement>(null);const p=state.place;const history=p?state.messages[p]:[];
 const [ordering,setOrdering]=useState(false);
 const [visible,setVisible]=useState(history.length);
 useEffect(()=>{if(history.length<=visible)return;const timer=setTimeout(()=>setVisible(history.length),300);return ()=>clearTimeout(timer)},[history.length,visible]);
 const pending=visible<history.length;
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[history,visible]);
 if(!p)return null;const npc=places.find(x=>x.id===p)!;
 return <section className="dialogue panel"><header><strong>{<img className="chat-avatar" src={sceneArt[p].character} alt=""/>} {npc.npc[lang]}</strong><button onClick={onClose} aria-label={lang==='fr'?'Fermer':'Close'}>×</button></header><div className="messages" ref={scroll} aria-live="polite"><div className="bubble npc">{greeting[lang]}</div>{history.slice(0,pending?history.length-1:history.length).map((m,i)=><div key={i} className={'bubble '+m.speaker}>{m.speaker==='detective'?null:<img className="chat-avatar" src={sceneArt[p].character} alt=""/>}{m.text[lang]}</div>)}</div><div className="choices">{ordering?<><button disabled={pending} onClick={()=>{onSnack('mayo');setOrdering(false)}}>🌭 {lang==='fr'?'Mayonnaise':'Mayonnaise'}</button><button disabled={pending} onClick={()=>{onSnack('tomato');setOrdering(false)}}>🌭 {lang==='fr'?'Sauce tomate':'Tomato sauce'}</button><button onClick={()=>setOrdering(false)}>{lang==='fr'?'Retour':'Back'}</button></>:<>{choices.filter(c=>!state.asked[p].includes(c.id)&&(c.id!=='gift'||state.inventory>0)&&(c.id!=='confront'||(p==='locker'&&state.photo))).map(c=><button key={c.id} disabled={pending} onClick={()=>onChoice(c.id)}>{c.question[lang]}</button>)}{p==='stand'&&<button disabled={pending} onClick={()=>setOrdering(true)}>🌭 {lang==='fr'?'Commander un hot dog':'Order a hot dog'}</button>}{!state.arrested&&<button className="accuse-choice" disabled={pending} onClick={onAccuse}>{lang==='fr'?'Accuser ce personnage':'Accuse this character'}</button>}</>}</div></section>;
}
