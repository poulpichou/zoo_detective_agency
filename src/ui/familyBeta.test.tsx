import {expect,test,vi} from 'vitest';
vi.mock('./WorldMap',()=>({WorldMap:()=>null}));
import {renderToStaticMarkup} from 'react-dom/server';
import {Briefing,briefingLines} from './Briefing';
import {ResidentRegister} from './ResidentRegister';
import {AtlasExperiment} from './atlas3d/AtlasExperiment';
import {world} from '../world/content';
import {trailCase} from '../cases/trail';
test('briefing uses the actual headquarters and chief, with four bilingual lines',()=>{
 const html=renderToStaticMarkup(<Briefing definition={trailCase} lang="fr" onSpeak={()=>{}} onFinish={()=>{}}/>);
 expect(html).toContain('headquarters.webp');expect(html).toContain('chief_baxter.webp');expect(html).toContain('Chief Baxter');
 expect(briefingLines(trailCase,'fr')).toHaveLength(4);expect(briefingLines(trailCase,'en')[1].text).toBe(trailCase.briefing.en);
});
test('register shows static entries in a scrolling list with public filters and no guilt labels',()=>{
 const html=renderToStaticMarkup(<ResidentRegister lang="fr" onClear={()=>{}}/>);
 expect(html.match(/class="register-entry"/g)).toHaveLength(world.residents.length);expect(html).toContain('Toutes espèces');expect(html).toContain('Toutes régions');expect(html).not.toContain('Coupable');
});
test('world atlas 3D switch is available in investigation mode',()=>{
 const previous=globalThis.sessionStorage;
 Object.defineProperty(globalThis,'sessionStorage',{configurable:true,value:{getItem:()=> 'off',setItem:()=>{}}});
 try{const html=renderToStaticMarkup(<AtlasExperiment city={null} lang="fr" exploring={false} interactive onCity={()=>{}} onHQ={()=>{}}/>);expect(html).toContain('3D · Monde')}finally{Object.defineProperty(globalThis,'sessionStorage',{configurable:true,value:previous})}
});
