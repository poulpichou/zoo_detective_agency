import {magicGuitarCase} from './magicGuitar';
import {trailCase} from './trail';
import {stoneCornCase} from './stoneCorn';
import {goldenBananaCase} from './goldenBanana';
import {harmonicaCase} from './harmonica';
import {goldenPickle} from './goldenPickle';
import {generateCase,parseCaseCode} from './generator';
import type {CaseDefinition} from './model';
import {copy,world} from '../world/content';
export const activeCase=goldenPickle;
export const EXPLORATION_ID='free-exploration';
export const explorationCase:CaseDefinition={id:EXPLORATION_ID,safeInventory:true,title:copy('Exploration libre','Free exploration'),briefing:copy('Explore le monde à ton rythme !','Explore the world at your own pace!'),treasure:{name:'',image:''},startCity:'zootown',culprit:'',dialogues:{},searches:{},requirements:{junior:[],expert:[]},arrestEvidence:{junior:[],expert:[]},budgets:{junior:0,expert:0},hints:[],admission:copy('','')};
export function resolveCase(id:string){if(id===EXPLORATION_ID)return explorationCase;if(id===magicGuitarCase.id)return magicGuitarCase;if(id===trailCase.id)return trailCase;if(id===harmonicaCase.id)return harmonicaCase;if(id===stoneCornCase.id)return stoneCornCase;if(id===goldenBananaCase.id)return goldenBananaCase;if(id===goldenPickle.id)return goldenPickle;const seed=parseCaseCode(id);return seed===null?null:generateCase(world,seed,Number(id.trim()[3]));}
