import {newInvestigations} from './newInvestigations';
import {goldenHatCase} from './goldenHat';
import {goldenFishyCase} from './goldenFishy';
import {goldenThorCase} from './goldenThor';
import {goldenBookCase} from './goldenBook';
import {goldenEggCase} from './goldenEgg';
import {magicGuitarCase,extendedMagicGuitarCase} from './magicGuitar';
import {trailCase} from './trail';
import {stoneCornCase} from './stoneCorn';
import {goldenBananaCase} from './goldenBanana';
import {harmonicaCase} from './harmonica';
import {goldenPickle} from './goldenPickle';
import {resolveProceduralCase} from './procedural';
import type {CaseDefinition} from './model';
import {copy,world} from '../world/content';
export const activeCase=goldenPickle;
export const EXPLORATION_ID='free-exploration';
export const explorationCase:CaseDefinition={id:EXPLORATION_ID,safeInventory:true,title:copy('Exploration libre','Free exploration'),briefing:copy('Explore le monde à ton rythme !','Explore the world at your own pace!'),treasure:{name:'',image:''},startCity:'zootown',culprit:'',dialogues:{},searches:{},requirements:{junior:[],expert:[]},arrestEvidence:{junior:[],expert:[]},budgets:{junior:0,expert:0},hints:[],admission:copy('','')};
export const authoredCases:readonly CaseDefinition[]=[goldenPickle,trailCase,harmonicaCase,stoneCornCase,goldenBananaCase,extendedMagicGuitarCase,goldenHatCase,goldenFishyCase,goldenThorCase,goldenBookCase,goldenEggCase,...newInvestigations];
export function resolveCase(id:string){if(id===EXPLORATION_ID)return explorationCase;if(id===magicGuitarCase.id)return magicGuitarCase;return authoredCases.find(c=>c.id===id)??resolveProceduralCase(world,id);}

