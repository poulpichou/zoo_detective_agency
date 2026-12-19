import {useEffect,useRef,useState} from 'react';
import {world,type Language} from '../world/content';
import {itemById,quantity} from '../world/items';
import {availableChoices,greeting,type State,type Action} from '../engine/game';
import {speechLine} from '../dialogue/contracts';
type Menu='main'|'chat'|'gift'|'food'|'social';
export function Dialogue({state,lang,onAction,onClose,onAccuse}:{state:State;lang:Language;onAction:(action:Action)=>void;onClose:()=>void;onAccuse?:()=>void}){
 const scroll=useRef<HTMLDivElement>(null),p=state.npc,history=p?state.messages[p]:[];
 const [menu,setMenu]=useState<Menu>('main'),[visible,setVisible]=useState(history.length);
 useEffect(()=>{if(history.length<=visible)return;const timer=setTimeout(()=>setVisible(history.length),300);return ()=>clearTimeout(timer)},[history.length,visible]);
 const pending=visible<history.length;
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[history,visible]);
 if(!p)return null;
 const npc=world.residents.find(n=>n.id===p)!;
 const t=(fr:string,en:string)=>lang==='fr'?fr:en,choices=availableChoices(state),trade=npc.profile?.trade,service=npc.profile?.service,done=state.socialDone[p]||[];
 const act=(a:Action)=>{onAction(a);setMenu('main')};
 const questionButtons=(generic:boolean)=>choices.filter(c=>c.id.startsWith('generic:')===generic&&!c.gift).map(c=><button key={c.id} disabled={pending} onClick={()=>act({type:'talk',id:c.id})}>{c.question[lang]}</button>);
 return <section className="dialogue panel"><header><strong><img className="chat-avatar" src={npc.sprite} alt=""/> {npc.name[lang]}</strong><button onClick={onClose} aria-label={t('Fermer','Close')}>×</button></header>
 <div className="messages" ref={scroll} aria-live="polite"><div className="bubble npc">{greeting[lang]}</div>{history.slice(0,pending?history.length-1:history.length).map((m,i)=>{const line=speechLine(m,p+':'+i,lang,p);return <div key={line.id} className={'bubble '+m.speaker}>{m.speaker==='npc'&&<img className="chat-avatar" src={npc.sprite} alt=""/>}{line.text}</div>})}</div>
 <div className="choices">{menu==='main'?<>{questionButtons(false)}{choices.some(c=>c.id.startsWith('generic:'))&&<button disabled={pending} onClick={()=>setMenu('chat')}>{t('Faire connaissance','Get to know them')}</button>}{Object.keys(state.bag).length>0&&<button disabled={pending} onClick={()=>setMenu('gift')}>🎁 {t('Offrir un objet','Give an item')}</button>}{(trade&&!done.includes('trade')||service&&!done.includes('service'))&&<button disabled={pending} onClick={()=>setMenu('social')}>{t('Échanger ou aider','Trade or help')}</button>}{npc.activity==='hotdog'&&<button disabled={pending} onClick={()=>setMenu('food')}>🌭 {t('Commander un hot dog','Order a hot dog')}</button>}{onAccuse&&!state.arrested&&<button className="accuse-choice" disabled={pending} onClick={onAccuse}>{t('Accuser ce personnage','Accuse this character')}</button>}</>:<>
 {menu==='chat'&&questionButtons(true)}
 {menu==='gift'&&Object.entries(state.bag).map(([id,n])=><button key={id} disabled={pending} onClick={()=>act({type:'gift',item:id})}>{itemById[id].icon} {itemById[id].name[lang]} × {n}</button>)}
 {menu==='social'&&<>{trade&&!done.includes('trade')&&<button disabled={pending||!quantity(state.bag,trade.give)} onClick={()=>act({type:'trade'})}>{itemById[trade.give].name[lang]} ↔ {itemById[trade.receive].name[lang]}</button>}{service&&!done.includes('service')&&<button disabled={pending||!quantity(state.bag,service.item)} onClick={()=>act({type:'service'})}>{service.request[lang]}</button>}</>}
 {menu==='food'&&<><button disabled={pending} onClick={()=>act({type:'snack',sauce:'mayo'})}>🌭 Mayonnaise</button><button disabled={pending} onClick={()=>act({type:'snack',sauce:'tomato'})}>🌭 {t('Sauce tomate','Tomato sauce')}</button></>}
 <button onClick={()=>setMenu('main')}>‹ {t('Retour','Back')}</button></>}</div></section>;
}
