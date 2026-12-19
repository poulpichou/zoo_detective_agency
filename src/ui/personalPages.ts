import type {State} from '../engine/game';
export function pageItems<T>(items:readonly T[],requested:number,size:number){
 const pages=Math.max(1,Math.ceil(items.length/size)),page=Math.min(pages-1,Math.max(0,requested));
 return {page,pages,items:items.slice(page*size,(page+1)*size)};
}
// Highlight only collected investigative text, never predictions or undiscovered clues.
export function recentLog(state:State){
 const important=new Set(state.dossier.map(e=>JSON.stringify(e.text)));
 return state.log.map((entry,index)=>({...entry,index,important:important.has(JSON.stringify(entry.text))})).reverse();
}
