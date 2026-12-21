// Developer-only snapshot for family/LLM case authoring. No runtime/PWA dependency.
import {existsSync,mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join,relative,resolve} from 'node:path';
import {world} from '../src/world/content';
import {items} from '../src/world/items';
import {encyclopediaCities,regionLore} from '../src/world/encyclopedia';
import {regionLinks} from '../src/world/atlas';
import {neighborLinks} from '../src/world/neighbors';
import {authoredCases} from '../src/cases/index';
import {missionTreasuresV6} from '../src/cases/treasures';
import {RELEASE} from '../src/release';
import {questions,topicQuestions,personalities} from '../src/dialogue/library';
const root=resolve(import.meta.dirname,'..'),output=resolve(process.argv[2]||join(root,'case-authoring-context.json'));
const read=(path:string)=>readFileSync(join(root,path),'utf8');
function files(dir:string):string[]{return readdirSync(join(root,dir),{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(dir+'/'+d.name):[dir+'/'+d.name]).sort()}
const docPaths=[...files('doc/design').filter(p=>p.endsWith('.md')),...['doc/gameplay/gameplay.md','doc/gameplay/mission_types.md','doc/gameplay/case_authoring.md','doc/gameplay/items.md','doc/project/handoff.md','doc/project/roadmap.md']];
// The world catalogue is authoritative; atlas-only lore must not be mistaken for playable scenes.
const cities=encyclopediaCities.map(city=>({...city,playable:world.cities.some(c=>c.id===city.id&&!!c.background&&world.places.some(p=>p.city===c.id&&!!p.background)),placeIds:world.places.filter(p=>p.city===city.id).map(p=>p.id)}));
const assetPaths=[...new Set([...world.cities.map(c=>c.background),...world.places.map(p=>p.background),...world.residents.map(n=>n.sprite),...missionTreasuresV6.map(t=>t.image),...authoredCases.map(c=>c.treasure.image)].filter((p):p is string=>!!p))].sort();
const missingAssets=assetPaths.filter(p=>!existsSync(join(root,'public',p.replace(/^\//,''))));
const snapshot={schemaVersion:1,gameRelease:RELEASE,usage:'DEVELOPER ONLY: includes complete secret solutions. Author fixed reviewed bilingual cases, do not ship this export in public/. Runtime world records override provisional lore. No automatic story generation.',world,cities,regionLore,regionLinks,neighborLinks,items,treasures:missionTreasuresV6,dialogueVocabulary:{questions,topicQuestions,personalities},authoredCases,assetPaths,missingAssets,documentation:Object.fromEntries(docPaths.map(p=>[p,read(p)])),contracts:Object.fromEntries(['src/world/model.ts','src/cases/model.ts','src/cases/dossier.ts','src/engine/inventory.ts'].map(p=>[p,read(p)]))};
if(output===root||relative(root,output).split(/[\\/]/)[0]==='public'||relative(root,output).split(/[\\/]/)[0]==='dist')throw new Error('Do not export secret authoring context inside public/ or dist/.');
mkdirSync(dirname(output),{recursive:true});writeFileSync(output,JSON.stringify(snapshot,null,2)+'\n');
console.log('Exported '+output+' — '+cities.filter(c=>c.playable).length+' playable cities / '+world.places.length+' places / '+world.residents.length+' residents / '+world.props.length+' props / '+authoredCases.length+' authored cases. Missing referenced assets: '+missingAssets.length);
if(missingAssets.length){console.error(missingAssets.join('\n'));process.exitCode=1}
