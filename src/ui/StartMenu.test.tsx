import {expect,test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {authoredCases} from '../cases/index';
import {StartMenu} from './StartMenu';
import {SettingsMenu} from './SettingsMenu';
import {DeviceSpeech} from '../dialogue/deviceSpeech';
import type {BetaState} from './useBeta';
const noop=()=>{};
const beta:BetaState={status:'ready',installed:true,canInstall:false,update:false,install:async()=>{},applyUpdate:noop,phase:null,checkResult:null,autoUpdate:true,changeAutoUpdate:noop,checkUpdate:noop,forceDownload:async()=>{},canForceDownload:true};
const cases=[...authoredCases].reverse(),latest=cases[0];
const props={lang:'en' as const,beta,cases,allowSurprise:true,selected:latest.id,definition:latest,code:'',invalidCode:false,caseError:false,saveError:false,onMode:noop,onSelect:noop,onCode:noop,onStart:noop,onRetry:noop};
test('chooser uses the authored catalogue, not an old hard-coded Magic Guitar edition',()=>{
 const html=renderToStaticMarkup(<StartMenu {...props} mode="junior"/>);
 expect(cases.some(c=>c.id==='magic-guitar-02')).toBe(true);expect(cases.some(c=>c.id==='magic-guitar-01')).toBe(false);
 for(const c of cases)expect(html).toContain(c.title.en.replaceAll('&','&amp;'));
 expect(html).toContain('World available offline');expect(html).toContain('Surprise case');
});
test('free exploration disables every case button without disabling Start',()=>{
 const html=renderToStaticMarkup(<StartMenu {...props} mode="explore"/>);
 const list=html.split('class="start-case-list"')[1].split('</div>')[0];
 expect((list.match(/disabled=""/g)||[]).length).toBe(cases.length+1);
 expect(html).toContain('Explore the world as you wish');expect(html).not.toContain(latest.briefing.en);
 expect(html.match(/<button[^>]*class="primary start-action"[^>]*>/)?.[0]).not.toContain('disabled');
});
test('settings General has one Start new, compact language choices, and no testing studio',()=>{
 const html=renderToStaticMarkup(<SettingsMenu lang="en" beta={beta} speech={new DeviceSpeech(null,null)} speechEnabled speechAvailable map3D onNew={noop} onLanguage={noop} onSpeech={noop} onMap3D={noop}/>);
 expect(html.match(/Start new/g)?.length).toBe(1);expect(html).toContain('Download latest');expect(html).toContain('>Audio</button>');expect(html).toContain('aria-label="English"');expect(html).not.toContain('Voice studio');expect(html).not.toContain('Return to cases');expect(html).not.toContain('2D map (fallback)');
});
