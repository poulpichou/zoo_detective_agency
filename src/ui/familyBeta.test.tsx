import {expect,test,vi} from 'vitest';
vi.mock('./WorldMap',()=>({WorldMap:()=> <div data-map="2d"/>}));
import {renderToStaticMarkup} from 'react-dom/server';
import {renderToReadableStream} from 'react-dom/server.browser';
import type {ReactNode} from 'react';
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
// Await the real lazy atlas, rather than treating the Suspense loading screen as its content.
async function renderReady(node:ReactNode):Promise<string>{
 const stream=await renderToReadableStream(node);
 await stream.allReady;
 return new Response(stream).text();
}
test('investigation defaults to the real 3D atlas; explicit admin fallback selects 2D',async()=>{
 // The sensor hook reads browser preferences during rendering, but no effects/WebGL run in SSR.
 vi.stubGlobal('window',{isSecureContext:false,matchMedia:()=>({matches:false})});
 try{
  const props={city:null,lang:'fr' as const,exploring:false,interactive:true,onCity:()=>{},onHQ:()=>{}};
  const html=await renderReady(<AtlasExperiment {...props}/>);
  expect(html).toContain('aria-label="Carte 3D du monde"');expect(html).not.toContain('data-map="2d"');
  const fallback=renderToStaticMarkup(<AtlasExperiment {...props} enabled={false}/>);
  expect(fallback).toContain('data-map="2d"');expect(fallback).not.toContain('Carte 3D du monde');
 }finally{vi.unstubAllGlobals()}
});
