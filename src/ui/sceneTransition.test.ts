import {afterEach,expect,it,vi} from 'vitest';
import {sceneTransition} from './sceneTransition';
afterEach(()=>vi.unstubAllGlobals());
const environment=(reduced=false,transition?:unknown)=>{
 vi.stubGlobal('window',{matchMedia:()=>({matches:reduced})});vi.stubGlobal('document',{startViewTransition:transition});
};
it('commits native scene navigation exactly once during snapshot update',async()=>{
 const commit=vi.fn(),transition=vi.fn((update:()=>Promise<void>)=>({finished:Promise.resolve().then(update)}));
 environment(false,transition);await sceneTransition(commit);expect(transition).toHaveBeenCalledOnce();expect(commit).toHaveBeenCalledOnce();
});
it('commits directly for reduced motion or absent native transition support',async()=>{
 const commit=vi.fn(),transition=vi.fn();environment(true,transition);await sceneTransition(commit);expect(commit).toHaveBeenCalledOnce();expect(transition).not.toHaveBeenCalled();
 environment();await sceneTransition(commit);expect(commit).toHaveBeenCalledTimes(2);
});
it('falls back once if native transition throws or fails after updating',async()=>{
 const first=vi.fn();environment(false,()=>{throw Error('unsupported')});await sceneTransition(first);expect(first).toHaveBeenCalledOnce();
 const second=vi.fn();environment(false,(update:()=>Promise<void>)=>({finished:Promise.resolve().then(update).then(()=>{throw Error('skipped')})}));await sceneTransition(second);expect(second).toHaveBeenCalledOnce();
});
