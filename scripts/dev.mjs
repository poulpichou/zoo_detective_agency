import {spawn,spawnSync} from 'node:child_process';
import {existsSync,mkdirSync,openSync,closeSync,readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as sleep} from 'node:timers/promises';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const vite=resolve(root,'node_modules/vite/bin/vite.js'),dir=resolve(root,'node_modules/.zda-dev'),pidfile=resolve(dir,'pid'),log=resolve(dir,'dev.log');
const alive=pid=>{try{process.kill(pid,0);return true}catch(e){return e.code!=='ESRCH'}};
function owned(pid){
 const check=process.platform==='win32'
  ?spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',`(Get-CimInstance Win32_Process -Filter "ProcessId = ${pid}").CommandLine`],{encoding:'utf8'})
  :spawnSync('ps',['-p',String(pid),'-o','args='],{encoding:'utf8'});
 if(check.status!==0)return false;
 return check.stdout.toLowerCase().includes(vite.toLowerCase());
}
function savedPid(){if(!existsSync(pidfile))return null;const s=readFileSync(pidfile,'utf8').trim();if(!/^\d+$/.test(s)||Number(s)<=1)throw Error('Invalid PID file');return Number(s)}
async function main(){
 const action=process.argv[2],pid=savedPid();
 if(action==='stop'){
  if(!pid){console.log('ZDA dev server is not running.');return}
  if(alive(pid)){
   if(!owned(pid))throw Error('PID ownership could not be verified; refusing to stop another process.');
   process.kill(pid,'SIGTERM');
   for(let i=0;i<50&&alive(pid);i++)await sleep(100);
   if(alive(pid))throw Error('Server did not stop; check PID '+pid);
  }
  unlinkSync(pidfile);console.log('ZDA dev server stopped.');return;
 }
 if(action!=='start')throw Error('Use start or stop.');
 if(pid&&alive(pid)){if(!owned(pid))throw Error('PID ownership could not be verified.');console.log('ZDA dev server already running.');return}
 if(!existsSync(vite))throw Error('Run npm ci --include=dev first.');
 mkdirSync(dir,{recursive:true});
 const fd=openSync(log,'w');
 let child;
 try{child=spawn(process.execPath,[vite,'--host',process.env.ZDA_DEV_HOST||'0.0.0.0','--port','5173','--strictPort'],{cwd:root,detached:true,windowsHide:true,stdio:['ignore',fd,fd]});await new Promise((ok,fail)=>{child.once('spawn',ok);child.once('error',fail)})}finally{closeSync(fd)}
 writeFileSync(pidfile,String(child.pid));child.unref();
 for(let i=0;i<50;i++){
  if(!alive(child.pid)){unlinkSync(pidfile);throw Error('Vite failed to start. See '+log)}
  if(/Local:.*5173/.test(readFileSync(log,'utf8'))){console.log('ZDA dev server: http://localhost:5173');console.log('Log: '+log);return}
  await sleep(100);
 }
 console.log('Server launched; check '+log+' for readiness.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
