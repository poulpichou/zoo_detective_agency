import {assetUrl} from './assetUrl';
import {useEffect,useRef,useState} from 'react';
import {world,type Language} from '../world/content';
import {resolveCase} from '../cases/index';
import {canGift} from '../engine/inventory';
import {itemById,quantity} from '../world/items';
import {availableChoices,reduce,type State,type Action} from '../engine/game';
import {investigationGuidance} from './investigationGuidance';
import {goodbye,farewellReply,greetingReply} from '../dialogue/replies';
import {speechLine,type SpeechLine} from '../dialogue/contracts';
type Menu='main'|'chat'|'gift'|'food'|'social'|'confront';
export function Dialogue({state,lang,onAction,onClose,onAccuse,speechAvailable,onSpeak,onStopSpeech,onHelp,onSearch,onFarewell}:{state:State;lang:Language;onAction:(action:Action)=>void;onClose:()=>void;onAccuse?:()=>void;speechAvailable:boolean;onSpeak:(lines:readonly SpeechLine[])=>void;onStopSpeech:()=>void;onHelp:(id:string)=>void;onSearch?:(id:string)=>void;onFarewell?:(lines:readonly SpeechLine[])=>void}){
 const scroll=useRef<HTMLDivElement>(null),p=state.npc,history=p?state.messages[p]:[];
 const [menu,setMenu]=useState<Menu>('main'),[visible,setVisible]=useState(history.length);
 useEffect(()=>{if(history.length<=visible)return;const timer=setTimeout(()=>setVisible(history.length),300);return ()=>clearTimeout(timer)},[history.length,visible]);
 const pending=visible<history.length;
 useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[history,visible]);
 if(!p)return null;
 const npc=world.residents.find(n=>n.id===p)!;
 const t=(fr:string,en:string)=>lang==='fr'?fr:en,choices=availableChoices(state),trade=npc.profile?.trade,service=npc.profile?.service,done=state.socialDone[p]||[];
 const guidance=investigationGuidance(state),junior=state.difficulty==='junior',highlight=(yes:boolean)=>junior&&yes?' guided-choice':'';
 const farewell=()=>onFarewell?onFarewell([{id:'bye',speakerId:'detective',language:lang,text:goodbye[lang]},{id:'reply-bye',speakerId:p,language:lang,text:farewellReply(npc,state.caseId)[lang]}]):onClose();
 const act=(a:Action)=>{
  // Preview only the deterministic reducer's newly visible dialogue lines; no second state mutation.
  if(speechAvailable){const next=reduce(state,a);const lines=(next.messages[p]||[]).slice(history.length).map((m,i)=>speechLine(m,p+':'+(history.length+i),lang,p));if(lines.length)onSpeak(lines)}
  onAction(a);setMenu('main')
 };
 const bubble=(line:SpeechLine,speaker:'npc'|'detective',avatar=false)=>{
  const content=<>{avatar&&<img className="chat-avatar" src={assetUrl(npc.sprite)} alt=""/>}{line.text}</>;
  return speechAvailable?<button key={line.id} className={'bubble '+speaker+' speech-bubble'+(line.text.startsWith(t('J’ai un témoignage','I have a statement'))||line.text.startsWith(t('Regardez cet indice','Look at this clue'))?' confrontation-bubble':'')} onClick={()=>onSpeak([line])} aria-label={t('Réécouter : ','Replay: ')+line.text}>{content}<span aria-hidden="true" className="replay-icon"> ◖))</span></button>:<div key={line.id} className={'bubble '+speaker+(line.text.startsWith(t('J’ai un témoignage','I have a statement'))||line.text.startsWith(t('Regardez cet indice','Look at this clue'))?' confrontation-bubble':'')}>{content}</div>;
 };
 const questionButtons=(generic:boolean)=>choices.filter(c=>c.id.startsWith('generic:')===generic&&!c.gift&&!c.confrontWith&&!c.task).map(c=><button className={highlight(guidance.suggested.has(c.id))} key={c.id} disabled={pending} onClick={()=>act({type:'talk',id:c.id})}>{c.question[lang]}</button>);
 return <><div className="dialogue-dismiss" onClick={onClose} aria-hidden="true"/><section className={'dialogue panel dialogue-'+(npc.placement.x>50?'left':'right')}><header><strong><img className="chat-avatar" src={assetUrl(npc.sprite)} alt=""/> {npc.name[lang]}</strong><div className="dialogue-controls">{speechAvailable&&<button onClick={onStopSpeech} aria-label={t('Arrêter la lecture','Stop speech')} title={t('Arrêter la lecture','Stop speech')}>🔇</button>}<button onClick={onClose} aria-label={t('Fermer','Close')}>×</button></div></header>
 <div className="messages" ref={scroll} aria-live="polite">{bubble({id:p+':greeting',speakerId:p,language:lang,text:greetingReply(npc,state.caseId)[lang]},'npc')}{history.slice(0,pending?history.length-1:history.length).map((m,i)=>bubble(speechLine(m,p+':'+i,lang,p),m.speaker,m.speaker==='npc'))}</div>
 <div className="choices">{menu==='main'?<>{guidance.treasureProp&&onSearch&&<button className={'next-choice'+highlight(true)} disabled={pending} onClick={()=>onSearch(guidance.treasureProp!.id)}>🔎 {t('Fouiller : ','Search: ')}{guidance.treasureProp.name[lang]}</button>}{onAccuse&&guidance.canAccuse&&<button className={'accuse-choice next-choice'+highlight(true)} disabled={pending} onClick={onAccuse}>{t('Accuser ce personnage','Accuse this character')} ›</button>}{guidance.confront&&state.dossier.length>0&&<button className={highlight(true)} disabled={pending} onClick={()=>setMenu('confront')}>📎 {t('Présenter un indice','Present a clue')}</button>}{questionButtons(false)}{choices.filter(c=>c.task).map(c=><button className={'help-choice'+highlight(guidance.suggested.has(c.id))} key={c.id} onClick={()=>onHelp(c.id)} disabled={pending}>🧰 {t('Utiliser les objets du sac pour aider','Use backpack items to help')} · {c.task!.title[lang]}</button>)}{choices.filter(c=>c.gift).map(c=><button className={highlight(guidance.suggested.has(c.id))} key={c.id} disabled={pending} onClick={()=>act({type:'talk',id:c.id})}>🎁 {c.question[lang]}</button>)}{!guidance.confront&&resolveCase(state.caseId)?.opening&&state.dossier.length>0&&<button className={highlight(guidance.confront)} disabled={pending} onClick={()=>setMenu('confront')}>📎 {t('Présenter un indice','Present a clue')}</button>}{choices.some(c=>c.id.startsWith('generic:'))&&<button disabled={pending} onClick={()=>setMenu('chat')}>{t('Faire connaissance','Get to know them')}</button>}{Object.keys(state.bag).some(id=>canGift(world,resolveCase(state.caseId)!,id))&&<button disabled={pending} onClick={()=>setMenu('gift')}>🎁 {t('Offrir un objet','Give an item')}</button>}{(trade&&!done.includes('trade')||service&&!done.includes('service'))&&<button disabled={pending} onClick={()=>setMenu('social')}>{t('Échanger ou aider','Trade or help')}</button>}{npc.activity==='hotdog'&&<button disabled={pending} onClick={()=>setMenu('food')}>🌭 {t('Commander un hot dog','Order a hot dog')}</button>}<button className="goodbye-choice" disabled={pending} onClick={farewell}>{goodbye[lang]}</button></>:<>
 {menu==='chat'&&questionButtons(true)}{menu==='confront'&&state.dossier.map(c=><button key={c.id} className={state.difficulty==='junior'&&choices.some(q=>q.confrontWith?.includes(c.id))?'confront-ready':undefined} disabled={pending} onClick={()=>act({type:'confront',clue:c.id})}>{c.title?.[lang]||c.text[lang]}</button>)}
 {menu==='gift'&&Object.entries(state.bag).filter(([id])=>canGift(world,resolveCase(state.caseId)!,id)).map(([id,n])=><button key={id} disabled={pending} onClick={()=>act({type:'gift',item:id})}>{itemById[id].icon} {itemById[id].name[lang]} × {n}</button>)}
 {menu==='social'&&<>{trade&&!done.includes('trade')&&<button disabled={pending||!quantity(state.bag,trade.give)||!canGift(world,resolveCase(state.caseId)!,trade.give)} onClick={()=>act({type:'trade'})}>{itemById[trade.give].name[lang]} ↔ {itemById[trade.receive].name[lang]}</button>}{service&&!done.includes('service')&&<button disabled={pending||!quantity(state.bag,service.item)} onClick={()=>act({type:'service'})}>{service.request[lang]}</button>}</>}
 {menu==='food'&&<><button disabled={pending} onClick={()=>act({type:'snack',sauce:'mayo'})}>🌭 Mayonnaise</button><button disabled={pending} onClick={()=>act({type:'snack',sauce:'tomato'})}>🌭 {t('Sauce tomate','Tomato sauce')}</button></>}
 <button onClick={()=>setMenu('main')}>‹ {t('Retour','Back')}</button></>}</div></section></>;
}
