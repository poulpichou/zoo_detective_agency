import {authoredCases,resolveCase,EXPLORATION_ID} from '../src/cases/index';
import {world} from '../src/world/content';
import {auditQuality,qualityMarkdown} from '../src/cases/qualityAudit';
import {writeFileSync,mkdirSync} from 'node:fs';
import {dirname,relative,resolve} from 'node:path';
const args=process.argv.slice(2),outIndex=args.indexOf('--out'),output=outIndex>=0?args[outIndex+1]:undefined;
if(outIndex>=0&&!output)throw new Error('--out requires a path');
const caseId=args.find((a,i)=>!a.startsWith('--')&&(outIndex<0||i!==outIndex+1));
const cases=args.includes('--all')?authoredCases:[resolveCase(caseId||'golden-thor-01')];
if(cases.some(c=>!c||c.id===EXPLORATION_ID)){console.error('Unknown/non-investigation case:',caseId);process.exitCode=1;}
else{
 const reports=cases.map(c=>auditQuality(world,c!));
 const summary=['# ZDA case quality — developer report','','Tested routes, not shortest travel or wall-clock time. Review findings are advisory.','', '| Case | Graph min J/E | Tested turns J/E | Travel legs J/E | Return visits J/E | Review flags | Validation |','|---|---:|---:|---:|---:|---:|---|',...reports.map(r=>{const j=r.routes.junior,e=r.routes.expert;return '| '+r.caseId+' | '+(r.pacing.minimum.junior.discoveries??'—')+'/'+(r.pacing.minimum.expert.discoveries??'—')+' | '+(j?.turns??'—')+'/'+(e?.turns??'—')+' | '+(j?.travelLegs??'—')+'/'+(e?.travelLegs??'—')+' | '+(j?.repeatCities??'—')+'/'+(e?.repeatCities??'—')+' | '+(r.pacing.issues.length+r.findings.length)+' | '+(r.validation.ok?'PASS':'FAIL')+' |'}),''].join('\n');
 const body=args.includes('--json')?JSON.stringify(args.includes('--all')?reports:reports[0],null,2):args.includes('--all')?summary+'\n'+reports.map(qualityMarkdown).join('\n---\n'):qualityMarkdown(reports[0]);
 if(output){const target=resolve(output),root=resolve(import.meta.dirname,'..');if(target===root||['public','dist'].includes(relative(root,target).split(/[\\/]/)[0]))throw new Error('Do not export secret quality reports inside public/ or dist/.');mkdirSync(dirname(target),{recursive:true});writeFileSync(target,body+'\n');console.log('Wrote '+target)}else console.log(body);
 if(reports.some(r=>!r.validation.ok||r.findings.some(i=>i.severity==='error')))process.exitCode=1;
 else if(args.includes('--strict')&&reports.some(r=>r.pacing.issues.length||r.findings.length))process.exitCode=2;
}
