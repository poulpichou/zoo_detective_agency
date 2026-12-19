import type {Language} from '../world/model';
export function PageControls({page,pages,onChange,lang}:{page:number;pages:number;onChange:(page:number)=>void;lang:Language}){
 if(pages<=1)return null;
 return <nav className="page-controls" aria-label={lang==='fr'?'Pages':'Pages'}><button onClick={()=>onChange(page-1)} disabled={page===0} aria-label={lang==='fr'?'Page précédente':'Previous page'}>‹</button><span>{page+1} / {pages}</span><button onClick={()=>onChange(page+1)} disabled={page+1===pages} aria-label={lang==='fr'?'Page suivante':'Next page'}>›</button></nav>;
}
