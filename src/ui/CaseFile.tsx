import {useState} from 'react';
import {pageItems,recentLog} from './personalPages';
import {PageControls} from './PageControls';
import {contradictions,type ClueMark} from '../cases/dossier';
import {activeCase as authoredCase,resolveCase,EXPLORATION_ID} from '../cases/index';
import {world,type Language} from '../world/content';
import {usable,type State,type Action} from '../engine/game';
export function CaseFile({state,lang,onAction,atLocation}:{state:State;lang:Language;atLocation:boolean;onAction:(a:Action)=>void}){
 const activeCase=resolveCase(state.caseId)||authoredCase,exploring=state.caseId===EXPLORATION_ID;
 const [tab,setTab]=useState<'file'|'log'>(exploring?'log':'file'),[requested,setRequested]=useState(0),[selected,setSelected]=useState<string|null>(null);
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const conflicts=contradictions(state.dossier);
 const marks:{id:ClueMark;label:string}[]=[{id:'accepted',label:t('Accepté','Accepted')},{id:'uncertain',label:t('Incertain','Uncertain')},{id:'discarded',label:t('Écarté','Discarded')}];
 const clues=pageItems([...state.dossier].reverse(),requested,3),logs=pageItems(recentLog(state),requested,6);
 const e=clues.items.find(x=>x.id===selected)||clues.items[0],source=e&&(world.residents.find(n=>n.id===e.source)||world.props.find(p=>p.id===e.source));
 const page=tab==='log'?logs:clues;
 return <div className="notebook-body"><div className="notebook-toolbar">{!exploring?<div className="pocket-tabs"><button aria-pressed={tab==='file'} onClick={()=>{setTab('file');setRequested(0)}}>{t('Dossier','Case file')} · {state.dossier.length}</button><button aria-pressed={tab==='log'} onClick={()=>{setTab('log');setRequested(0)}}>{t('Journal','Log')}</button></div>:<strong>{t('Journal de voyage','Travel log')}</strong>}<PageControls page={page.page} pages={page.pages} lang={lang} onChange={p=>{setRequested(p);setSelected(null)}}/></div>
 {tab==='log'?<div className="notebook-log">{!logs.items.length&&<p>{t('Aucune entrée pour le moment.','No entries yet.')}</p>}{logs.items.map(l=><p className={'annotation'+(l.important?' important':'')} key={l.index}>{!exploring&&<small>{l.turn}</small>}{l.important&&<span aria-label={t('Indice','Clue')}>◆ </span>}{l.text[lang]}</p>)}</div>:<div className="notebook-spread"><section className="clue-list"><h3>{t('Objectifs','Objectives')}</h3><div className="objective-grid">{activeCase.requirements[state.difficulty].map(ev=><span className={usable(state,ev)?'complete':''} key={ev}>{usable(state,ev)?'✓':'○'} {ev==='photo'?(state.difficulty==='expert'?t('Photo vérifiée','Verified photo'):t('Photo','Photo')):ev==='witness'?t('Témoignage','Testimony'):activeCase.treasure.name}</span>)}<span className={state.arrested?'complete':''}>{state.arrested?'✓':'○'} {t('Arrestation','Arrest')}</span></div><h3>{t('Indices et preuves','Clues and evidence')}</h3>{!clues.items.length&&<p>{t('Aucun indice découvert.','No clues discovered.')}</p>}{clues.items.map(c=><button className="clue-tile" key={c.id} aria-pressed={e?.id===c.id} onClick={()=>setSelected(c.id)}><span className={'mark-dot '+(state.marks[c.id]||'uncertain')} aria-hidden="true"/><span>{c.text[lang]}</span><span>{conflicts.some(p=>p.includes(c.id))?'⚠':'›'}</span></button>)}</section><section className="clue-details">
 {e&&<article className="clue-detail"><small>{source?.name[lang]} · {world.places.find(p=>p.id===e.place)?.name[lang]} {e.turn!==null?'· '+t('Tour','Turn')+' '+e.turn:''}</small><p>{e.text[lang]}</p><select aria-label={t('Classer cet indice','Classify this clue')} value={state.marks[e.id]||'uncertain'} onChange={ev=>onAction({type:'mark',id:e.id,mark:ev.target.value as ClueMark})}>{marks.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}</select>{conflicts.some(p=>p.includes(e.id))&&<p className="conflict">⚠ {t('Contredit un autre indice découvert.','Conflicts with another discovered clue.')}</p>}{e.evidence&&activeCase.analyses?.[e.evidence]&&<AnalysisCard evidence={e.evidence} state={state} lang={lang} onAction={onAction} atLocation={atLocation}/>}</article>}</section></div>}</div>;
}
export function AnalysisCard({evidence,state,lang,onAction,atLocation=true,showFeedback=true}:{showFeedback?:boolean;atLocation?:boolean;evidence:'photo'|'witness'|'treasure';state:State;lang:Language;onAction:(a:Action)=>void}){
 const activeCase=resolveCase(state.caseId)||authoredCase;
 const task=activeCase.analyses?.[evidence];if(!task||!state[evidence])return null;
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 if(state.verified.includes(evidence))return !showFeedback&&state.feedback?.[lang]===task.explanation[lang]?null:<p>✓ {task.explanation[lang]}</p>;
 return <div className="analysis-card"><strong>{t('Examiner la preuve','Examine evidence')}</strong>{!atLocation||!state.place?<p>{t('Rends-toi dans un lieu pour examiner la preuve.','Visit a location to examine the evidence.')}</p>:<><p>{task.question[lang]}</p>{task.options.map((o,i)=><button key={i} onClick={()=>onAction({type:'analyse',evidence,option:i})}>{o[lang]}</button>)}{showFeedback&&<small aria-live="polite">{state.feedback?.[lang]}</small>}</>}</div>;
}
