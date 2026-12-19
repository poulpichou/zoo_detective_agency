import {useState} from 'react';
import {contradictions,type ClueMark} from '../cases/dossier';
import {activeCase as authoredCase,resolveCase,EXPLORATION_ID} from '../cases/index';
import {world,type Language} from '../world/content';
import {usable,type State,type Action} from '../engine/game';
export function CaseFile({state,lang,onAction,atLocation}:{state:State;lang:Language;atLocation:boolean;onAction:(a:Action)=>void}){
 const activeCase=resolveCase(state.caseId)||authoredCase;
 const exploring=state.caseId===EXPLORATION_ID;
 const [tab,setTab]=useState<'file'|'log'>(exploring?'log':'file');
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const conflicts=contradictions(state.dossier);
 const marks:{id:ClueMark;label:string}[]=[{id:'accepted',label:t('Accepté','Accepted')},{id:'uncertain',label:t('Incertain','Uncertain')},{id:'discarded',label:t('Écarté','Discarded')}];
 return <><h3>📓 {t('Carnet','Notebook')}</h3>{!exploring&&<div className="case-tabs"><button aria-pressed={tab==='file'} onClick={()=>setTab('file')}>{t('Dossier','Case file')}</button><button aria-pressed={tab==='log'} onClick={()=>setTab('log')}>{t('Journal','Log')}</button></div>}
 {tab==='log'?state.log.map((l,i)=><p className="annotation" key={i}>{!exploring&&<small>{l.turn}</small>} {l.text[lang]}</p>):<>
 <h3>{t('Objectifs','Objectives')}</h3>{activeCase.requirements[state.difficulty].map(e=><p key={e}>{usable(state,e)?'✓':'○'} {e==='photo'?t('Photo vérifiée','Verified photograph'):e==='witness'?t('Témoignage','Testimony'):activeCase.treasure.name}</p>)}<p>{state.arrested?'✓':'○'} {t('Arrestation','Arrest')}</p>
 <h3>{t('Indices et preuves','Clues and evidence')}</h3>{!state.dossier.length&&<p>{t('Aucun indice découvert.','No clues discovered.')}</p>}
 {state.dossier.map(e=>{const source=world.residents.find(n=>n.id===e.source)||world.props.find(p=>p.id===e.source);return <article className="clue-card" key={e.id}><small>{source?.name[lang]} · {world.places.find(p=>p.id===e.place)?.name[lang]} {e.turn!==null?'· '+t('Tour','Turn')+' '+e.turn:''}</small><p>{e.text[lang]}</p><select aria-label={t('Classer cet indice','Classify this clue')} value={state.marks[e.id]||'uncertain'} onChange={ev=>onAction({type:'mark',id:e.id,mark:ev.target.value as ClueMark})}>{marks.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}</select>{conflicts.some(p=>p.includes(e.id))&&<p className="conflict">⚠ {t('Contredit un autre indice découvert.','Conflicts with another discovered clue.')}</p>}{e.evidence&&activeCase.analyses?.[e.evidence]&&<AnalysisCard evidence={e.evidence} state={state} lang={lang} onAction={onAction} atLocation={atLocation}/>}</article>})}
 </>}</>;
}
export function AnalysisCard({evidence,state,lang,onAction,atLocation=true}:{atLocation?:boolean;evidence:'photo'|'witness'|'treasure';state:State;lang:Language;onAction:(a:Action)=>void}){
 const activeCase=resolveCase(state.caseId)||authoredCase;
 const task=activeCase.analyses?.[evidence];if(!task||!state[evidence])return null;
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 if(state.verified.includes(evidence))return <p>✓ {task.explanation[lang]}</p>;
 return <div className="analysis-card"><strong>{t('Examiner la preuve','Examine evidence')}</strong>{!atLocation||!state.place?<p>{t('Rends-toi dans un lieu pour examiner la preuve.','Visit a location to examine the evidence.')}</p>:<><p>{task.question[lang]}</p>{task.options.map((o,i)=><button key={i} onClick={()=>onAction({type:'analyse',evidence,option:i})}>{o[lang]}</button>)}<small aria-live="polite">{state.feedback?.[lang]}</small></>}</div>;
}
