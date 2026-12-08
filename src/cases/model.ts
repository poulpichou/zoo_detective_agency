import type {ClueSpec,Analysis} from './dossier';
import type {Copy,CityId,NpcId,ObjectId} from '../world/model';
export type Evidence='photo'|'witness'|'treasure';
export type Difficulty='junior'|'expert';
export type DialogueRule={id:string;question:Copy;answer:Copy;requires?:Evidence;grants?:Evidence;gift?:string;clue?:boolean;clueSpec?:ClueSpec;cost?:number;minTrust?:number;trustDelta?:number};
export type SearchRule={result:Copy;grants:Evidence;clueSpec?:ClueSpec};
export type CaseDefinition={id:string;title:Copy;briefing:Copy;treasure:{name:string;image:string};startCity:CityId;initialItems?:Record<string,number>;culprit:NpcId;dialogues:Record<NpcId,DialogueRule[]>;searches:Record<ObjectId,SearchRule>;requirements:Record<Difficulty,Evidence[]>;arrestEvidence:Record<Difficulty,Evidence[]>;budgets:Record<Difficulty,number>;hints:{needs:Evidence|'arrived'|'arrested';text:Copy}[];admission:Copy;analyses?:Partial<Record<Evidence,Analysis>>};
