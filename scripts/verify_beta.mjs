import {readdirSync,readFileSync,statSync} from 'node:fs';
import {join,relative,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const dist=process.argv[2]?resolve(process.argv[2]):fileURLToPath(new URL('../dist/',import.meta.url));
const requireCheck=(ok,msg)=>{if(!ok)throw Error(msg)};
const info=JSON.parse(readFileSync(join(dist,'build-info.json'),'utf8'));
requireCheck(/^P[0-9]+\.[0-9]+$/.test(info.version),'Missing release version');
const index=readFileSync(join(dist,'index.html'),'utf8');
const scripts=[...index.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)];
requireCheck(scripts.length>0,'Missing boot module');
for(const [,src] of scripts){const file=join(dist,src);requireCheck(statSync(file).isFile()&&file.endsWith('.js'),'Invalid boot module: '+src)}
const manifest=JSON.parse(readFileSync(join(dist,'manifest.webmanifest'),'utf8'));
requireCheck(manifest.display==='fullscreen'&&manifest.orientation==='landscape'&&manifest.start_url==='./'&&manifest.scope==='./','Invalid install manifest');
for(const icon of manifest.icons){
 const data=readFileSync(join(dist,icon.src)),[w,h]=icon.sizes.split('x').map(Number);
 requireCheck(data.readUInt32BE(16)===w&&data.readUInt32BE(20)===h,'Icon dimensions differ: '+icon.src);
}
requireCheck(manifest.icons.some(i=>i.sizes==='192x192')&&manifest.icons.some(i=>i.sizes==='512x512'&&i.purpose==='any')&&manifest.icons.some(i=>i.purpose==='maskable'),'Missing required PNG icons');
for(const [legacy,current] of [['icon-192.png','raccoon-192.png'],['icon-512.png','raccoon-512.png'],['icon-maskable-512.png','raccoon-maskable-512.png'],['apple-touch-icon.png','raccoon-apple-180.png']])requireCheck(readFileSync(join(dist,'icons',legacy)).equals(readFileSync(join(dist,'icons',current))),'Legacy icon differs: '+legacy);
const architecture=readFileSync(join(dist,'assets/maps/3d-architecture-materials.png'));
requireCheck(architecture.readUInt32BE(16)===1024&&architecture.readUInt32BE(20)===1024,'Invalid architecture atlas dimensions');
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);
const sw=readFileSync(join(dist,'sw.js'),'utf8'),urls=new Set([...sw.matchAll(/url:"([^"]+)"/g)].map(m=>m[1].replace(/^\.\//,'')));
requireCheck(!urls.has('build-info.json'),'Server release metadata must not be precached');
requireCheck(index.includes('launch-repair')&&index.includes('launch-retry'),'Missing independent launch recovery controls');
const intended=files(dist).filter(p=>/\.(js|css|html|svg|webp|png|ttf|webmanifest)$/.test(p)&&!/^sw\.js$|^workbox-.*\.js$/.test(relative(dist,p)));
const missing=intended.map(p=>relative(dist,p).split(sep).join('/')).filter(p=>!urls.has(p));
requireCheck(!missing.length,'Missing offline resources: '+missing.join(', '));
const bytes=intended.reduce((n,p)=>n+statSync(p).size,0);
console.log('Beta '+info.version+' verified: '+intended.length+' precached files, '+(bytes/1e6).toFixed(1)+' MB, fullscreen landscape manifest and install icons.');
