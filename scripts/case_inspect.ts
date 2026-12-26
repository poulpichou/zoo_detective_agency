import {resolveCase} from '../src/cases/index';
import {world} from '../src/world/content';
import {auditPacing,caseMermaid} from '../src/cases/pacingAudit';
import {validateCase} from '../src/cases/solver';
const id=process.argv[2]||'golden-pickle-01',c=resolveCase(id);
if(!c){console.error('Unknown case code:',id);process.exitCode=1;}
else{
 const result=validateCase(world,c),audit=auditPacing(world,c);
 if(process.argv.includes('--graph')){console.log(caseMermaid(c,audit.nodes));process.exit(0);}
 console.log(JSON.stringify({caseId:c.id,treasure:c.treasure.name,culprit:c.culprit,searches:c.searches,dialogues:c.dialogues,validation:result,pacing:audit},null,2));
 if(!result.ok)process.exitCode=1;
}
