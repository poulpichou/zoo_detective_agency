import type {CaseDefinition} from './model';
import type {DossierEntry} from './dossier';
export function eliminationProgress(c:CaseDefinition,entries:readonly DossierEntry[]){
 const m=c.elimination;if(!m||!entries.some(e=>e.id===m.openingClue))return null;
 const rows=m.candidates.map(candidate=>({...candidate,alibi:entries.find(e=>e.id===candidate.alibiClue)}));
 const remaining=rows.filter(r=>!r.alibi);
 return {mission:m,rows,remaining,complete:entries.some(e=>e.id===m.conclusion.id)};
}
