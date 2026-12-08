import {art,sceneArt} from './art';
import {useEffect,useRef} from 'react';
import {choices,places,type Language} from '../world/content';
import {greeting,type State} from '../engine/game';
export function Dialogue({state,lang,onChoice,onClose}:{state:State;lang:Language;onChoice:(id:string)=>void;onClose:()=>void}){
 const scroll=useRef<HTMLDivElement>(null);const p=state.place;const history=p?state.messages[p]:[];
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[history]);
 if(!p)return null;const npc=places.find(x=>x.id===p)!;
 return <section className="dialogue panel"><header><strong>{<img className="chat-avatar" src={sceneArt[p].character} alt=""/>} {npc.npc[lang]}</strong><button onClick={onClose} aria-label="Close">×</button></header><div className="messages" ref={scroll} aria-live="polite"><div className="bubble npc">{greeting[lang]}</div>{history.map((m,i)=><div key={i} className={'bubble '+m.speaker}>{m.speaker==='detective'?<img className="chat-avatar" src={art.detective} alt=""/>:<img className="chat-avatar" src={sceneArt[p].character} alt=""/>}{m.text[lang]}</div>)}</div><div className="choices">{choices.filter(c=>!state.asked[p].includes(c.id)&&(c.id!=='gift'||state.inventory>0)&&(c.id!=='confront'||(p==='locker'&&state.photo))).map(c=><button key={c.id} onClick={()=>onChoice(c.id)}>{c.question[lang]}</button>)}</div></section>;
}
