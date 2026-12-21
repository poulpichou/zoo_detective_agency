import {EliminationCard} from './EliminationCard';
import {useState} from 'react';
import {assetUrl} from './assetUrl';
import {ClueArtifact} from './ClueArtifact';
import {contradictions,usedClues,clueArtifact,type ClueMark,type DossierEntry} from '../cases/dossier';
import {activeCase as authoredCase,resolveCase,EXPLORATION_ID} from '../cases/index';
import {world,type Language} from '../world/content';
import {usable,type State,type Action} from '../engine/game';

const symbol=(e:DossierEntry)=>({trace:'🪶',document:'📜',photo:'📷',confession:'💬',motive:'💭',object:'🏆'}[e.visual as NonNullable<DossierEntry['visual']>]||({geography:'🧭',identity:'👤',time:'🕰️',location:'📍',proof:'🔎',social:'💬'}[e.kind]));
export function CaseFile({state,lang,onAction,atLocation,onRead,onRegister}:{state:State;lang:Language;atLocation:boolean;onAction:(a:Action)=>void;onRead?:(text:string)=>void;onRegister:(id:string)=>void}){
 const c=resolveCase(state.caseId)||authoredCase,exploring=state.caseId===EXPLORATION_ID;
 const [selected,setSelected]=useState<string|null>(null);
 const t=(fr:string,en:string)=>lang==='fr'?fr:en,conflicts=contradictions(state.dossier),used=usedClues(state.dossier);
 const marks:{id:ClueMark;label:string}[]=[{id:'accepted',label:t('Accepté','Accepted')},{id:'uncertain',label:t('Incertain','Uncertain')},{id:'discarded',label:t('Écarté','Discarded')}];
 const clues=state.dossier;
 const e=clues.find(x=>x.id===selected),source=e&&(world.residents.find(n=>n.id===e.source)||world.props.find(p=>p.id===e.source));
 const artifact=clueArtifact(world,c,e);
 const people=state.dossier.filter(x=>x.visual==='confession'||x.visual==='motive'||x.evidence==='witness'),portraits=people.map(e=>({e,n:world.residents.find(n=>n.id===e.source)})).filter(x=>x.n);
 const showClue=(id:string)=>setSelected(id);
 if(exploring)return <div className="notebook-body"><section className="clue-details">{t('Pas d’affaire en cours. Tes voyages sont notés dans le journal.','No active case. Your travels are recorded in the log.')}</section></div>;
 return <div className="notebook-body"><div className="notebook-spread"><section className="clue-list"><h3>{t('Mes indices','My clues')} <small>{used.size}/{state.dossier.length}</small></h3>{!clues.length&&<p>{t('Aucun indice découvert.','No clues discovered.')}</p>}{clues.map(x=><button className="clue-tile" key={x.id} aria-pressed={e?.id===x.id} onClick={()=>setSelected(e?.id===x.id?null:x.id)}><span className={'clue-tick '+(used.has(x.id)?'used':'')} aria-label={used.has(x.id)?t('Utilisé','Used'):t('Pas encore utilisé','Not yet used')}>{used.has(x.id)?'✓':'○'}</span><span>{symbol(x)} {x.title?.[lang]||x.text[lang]}</span><span>{conflicts.some(p=>p.includes(x.id))?'⚠':'›'}</span></button>)}</section><section className="clue-details">
 <EliminationCard state={state} lang={lang} onAction={onAction}/><h3>{c.treasure.name} {c.date&&<small>· {c.date[lang]}</small>}</h3><div className="objective-grid">{c.requirements[state.difficulty].map(ev=><span className={usable(state,ev)?'complete':''} key={ev}>{usable(state,ev)?'✓':'○'} {ev==='photo'?(state.difficulty==='expert'?t('Preuve vérifiée','Verified proof'):t('Preuve','Proof')):ev==='witness'?t('Témoin','Witness'):t('Trésor','Treasure')}</span>)}{c.opening&&<span className={people.some(e=>e.visual==='motive')?'complete':''}>{people.some(e=>e.visual==='motive')?'✓':'○'} {t('Mobile','Motive')}</span>}<span className={state.arrested?'complete':''}>{state.arrested?'✓':'○'} {t('Arrestation','Arrest')}</span></div>
 {e?<article className="clue-detail"><div className="note-source"><small>{source?.name[lang]||'ZDA'} · {world.places.find(p=>p.id===e.place)?.name[lang]} {e.turn!==null?'· '+t('Tour','Turn')+' '+e.turn:''}</small>{onRead&&<button className="read-note" onClick={()=>onRead(e.text[lang])} aria-label={t('Lire cet indice','Read this clue')}>🔊</button>}</div>{artifact&&<ClueArtifact artifact={artifact} lang={lang}/>}<p className="handwritten note-text">{e.text[lang]}</p><div className="note-tools"><select aria-label={t('Classer cet indice','Classify this clue')} value={state.marks[e.id]||'uncertain'} onChange={ev=>onAction({type:'mark',id:e.id,mark:ev.target.value as ClueMark})}>{marks.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}</select>{e.filter&&<button onClick={()=>onRegister(e.id)}>{t('Chercher dans le registre','Find in register')}</button>}</div>{conflicts.some(p=>p.includes(e.id))&&<p className="conflict">⚠ {t('Contredit un autre indice découvert.','Conflicts with another discovered clue.')}</p>}{e.evidence&&c.analyses?.[e.evidence]&&<AnalysisCard evidence={e.evidence} state={state} lang={lang} onAction={onAction} atLocation={atLocation}/>}</article>:<><div className="case-sketch">{c.treasure.image&&<img src={assetUrl(c.treasure.image)} alt=""/>}<p className="handwritten">{c.briefing[lang]}</p>{onRead&&<button className="read-note" onClick={()=>onRead(c.briefing[lang])} aria-label={t('Lire la mission','Read the mission')}>🔊</button>}</div><div className="portrait-notes">{portraits.map(({e,n})=><button key={e.id} className="pinned-portrait" onClick={()=>showClue(e.id)}><img src={assetUrl(n!.sprite)} alt=""/><span>{n!.name[lang]}</span><small>{e.visual==='motive'?t('Aveu','Confession'):t('Témoignage','Testimony')}</small></button>)}</div></>}</section></div></div>;
}
export function AnalysisCard({evidence,state,lang,onAction,atLocation=true,showFeedback=true}:{showFeedback?:boolean;atLocation?:boolean;evidence:'photo'|'witness'|'treasure';state:State;lang:Language;onAction:(a:Action)=>void}){
 const activeCase=resolveCase(state.caseId)||authoredCase;
 const task=activeCase.analyses?.[evidence];if(!task||!state[evidence])return null;
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 if(state.verified.includes(evidence))return !showFeedback&&state.feedback?.[lang]===task.explanation[lang]?null:<p>✓ {task.explanation[lang]}</p>;
 return <div className="analysis-card"><strong>{t('Examiner la preuve','Examine evidence')}</strong>{!atLocation||!state.place?<p>{t('Rends-toi dans un lieu pour examiner la preuve.','Visit a location to examine the evidence.')}</p>:<><p>{task.question[lang]}</p>{task.options.map((o,i)=><button key={i} onClick={()=>onAction({type:'analyse',evidence,option:i})}>{o[lang]}</button>)}{showFeedback&&<small aria-live="polite">{state.feedback?.[lang]}</small>}</>}</div>;
}
