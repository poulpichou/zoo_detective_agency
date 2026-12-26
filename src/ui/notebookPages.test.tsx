import {expect,test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {NotebookSpread} from './CaseFile';
import {goldenThorCase} from '../cases/goldenThor';
import {goldenEggCase} from '../cases/goldenEgg';
import {dossierCatalog} from '../cases/dossier';
import {world} from '../world/content';
import {createEngine} from '../engine/game';
for(const c of [goldenThorCase,goldenEggCase])test(c.id+' right page only renders selected content',()=>{
 const cat=dossierCatalog(world,c),e=createEngine(world,c),opening=c.opening!,mission=c.elimination||c.parallelLeads!,entry=cat.find(x=>x.id===mission.openingClue)!;
 const state={...e.initial(),dossier:[cat.find(x=>x.id===opening.id)!,entry]};
 const page=(selected:string)=>renderToStaticMarkup(<NotebookSpread state={state} lang="en" selected={selected} setSelected={()=>{}} onAction={()=>{}} onRegister={()=>{}} atLocation={false}/>).split('<section class="clue-details">')[1];
 expect(page('briefing')).toContain('objective-grid');expect(page('briefing')).not.toMatch(/class="(elimination-card|parallel-leads)"/);
 expect(page(opening.id)).toContain(opening.text.en);expect(page(opening.id)).not.toMatch(/class="(objective-grid|elimination-card|parallel-leads)"/);
 expect(page(c.elimination?'elimination':'parallel')).toContain(c.elimination?'elimination-card':'parallel-leads');expect(page(c.elimination?'elimination':'parallel')).not.toContain('objective-grid');
});
