import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {expect,it,vi} from 'vitest';
const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8'),source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(href='https://zda.test/game/',scope='https://zda.test/game/',worker='https://zda.test/game/sw.js'){
 const fix={hidden:true,isConnected:true},detail={textContent:''},retry={onclick:()=>{}},repair={onclick:async()=>{}},unregister=vi.fn(async()=>true),replace=vi.fn(),timer=vi.fn(),storage=vi.fn();
 const elements={'launch-fix':fix,'launch-detail':detail,'launch-retry':retry,'launch-repair':repair};
 runInNewContext(source,{URL,location:{href,origin:new URL(href).origin,replace},document:{getElementById:(id)=>elements[id]},window:{addEventListener:vi.fn()},navigator:{serviceWorker:{getRegistration:async()=>({scope,active:{scriptURL:worker},unregister})}},setTimeout:timer,localStorage:{clear:storage,removeItem:storage},caches:{delete:storage}});
 return {fix,repair,retry,unregister,replace,timer,storage};
}
it('shows independent recovery after the boot timeout',()=>{
 const {fix,timer}=setup();expect(fix.hidden).toBe(true);expect(timer.mock.calls[0][1]).toBe(8000);timer.mock.calls[0][0]();expect(fix.hidden).toBe(false);
});
it('unregisters the app worker and reloads without touching save or cache storage',async()=>{
 const {repair,unregister,replace,storage}=setup();await repair.onclick();expect(unregister).toHaveBeenCalledOnce();expect(replace.mock.calls[0][0]).toMatch(/^https:\/\/zda\.test\/game\/\?zda-reload=/);expect(storage).not.toHaveBeenCalled();
});
it('returns from mistaken asset navigation to the app root; do not unregister unrelated worker',async()=>{
 const {repair,unregister,replace,storage}=setup('https://zda.test/game/assets/maps/world.webp','https://zda.test/game/','https://zda.test/game/other.js');
 await repair.onclick();expect(unregister).not.toHaveBeenCalled();expect(replace.mock.calls[0][0]).toMatch(/^https:\/\/zda\.test\/game\/\?zda-reload=/);expect(storage).not.toHaveBeenCalled();
});
