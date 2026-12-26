import {expect,test} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {world} from '../world/content';
import {goldenThorCase} from './goldenThor';
import {goldenFishyCase} from './goldenFishy';
import {goldenEggCase} from './goldenEgg';
import {goldenPickle} from './goldenPickle';
import {createEngine,searchUnlocked,type Action} from '../engine/game';
import {dossierCatalog,potentialClue,dialogueId,searchId,clueArtifact} from './dossier';
import {itemSourceLocations,collection} from '../engine/inventory';
import {CaseFile} from '../ui/CaseFile';
import {cityExits,isSecretCity} from '../world/neighbors';
function play(c:typeof goldenThorCase){
 const e=createEngine(world,c);let s={...e.initial(),bag:{}};const act=(a:Action)=>s=e.reduce(s,a);
 const visit=(place:string,npc?:string)=>{const p=world.places.find(p=>p.id===place)!;if(s.city!==p.city)act({type:'travel',city:p.city});act({type:'visit',place});if(npc)act({type:'selectNpc',npc})};
 const talk=(npc:string,id:string)=>{visit(world.places.find(p=>p.residents.includes(npc))!.id,npc);act({type:'talk',id})};
 const search=(id:string)=>{visit(world.props.find(p=>p.id===id)!.place);act({type:'search',id})};
 return {e,act,visit,talk,search,state:()=>s};
}
test('Dinosaur Transformer: specific alibis need context; optional facts can be collected before the roster',()=>{
 const p=play(goldenThorCase),cat=dossierCatalog(world,goldenThorCase),id=dialogueId('ore-sorting-snake','foundry_alibi');
 p.talk('ore-sorting-snake','foundry_alibi');p.talk('crystal-gecko','machinist_alibi');expect(p.state().dossier.some(e=>e.id===id)).toBe(false);
 p.search('toyforge-assembly-workshop-prototype');expect(potentialClue(cat,p.state().dossier,searchId('toyforge-assembly-workshop-prototype'))).toBe(true);
 p.search('toyforge-design-office-blueprint');p.talk('ore-sorting-snake','foundry_alibi');expect(p.state().dossier.some(e=>e.id===id)).toBe(false);
 p.talk('salamander-foundry-worker','foundry');p.talk('ore-sorting-snake','foundry_alibi');p.talk('lizard-component-machinist','machinist');p.talk('crystal-gecko','machinist_alibi');expect(p.state().dossier.some(e=>e.id===goldenThorCase.elimination!.conclusion.id)).toBe(true);
 p.talk('armadillo-assembler','alibi');p.act({type:'confront',clue:goldenThorCase.elimination!.conclusion.id});
 expect(searchUnlocked(p.state(),goldenThorCase.searches['toyforge-assembly-workshop-finished'])).toBe(false);
 p.search('toyforge-component-workshop-gears');p.act({type:'collect',id:'toyforge-component-workshop-gears'});p.search('iron-mine-mining-equipment-stall-rope');p.act({type:'collect',id:'iron-mine-mining-equipment-stall-rope'});
 p.visit('toyforge-assembly-workshop','armadillo-assembler');p.act({type:'help',id:'repair',items:['gear','rope']});
 p.search('toyforge-assembly-workshop-finished');p.act({type:'accuse',suspect:'armadillo-assembler',justification:'confession'});expect(p.e.won(p.state())).toBe(true);
 expect(p.state().dossier.some(e=>e.id===searchId('toyforge-design-office-helmets'))).toBe(false);
});
test('Fishy: early receipt and denial, missing rope directions from another NPC, nest remains locked',()=>{
 const p=play(goldenFishyCase);
 p.search('pirate-village-shipyard-hull');p.talk('pirate-cargo_handler','denial');p.act({type:'confront',clue:searchId('pirate-village-shipyard-hull')});
 p.talk('pirate-boat_keeper','request');expect(p.e.missingItems(p.state())).toContain('rope');
 p.visit(world.places.find(x=>x.residents.includes('pirate-cartographer'))!.id,'pirate-cartographer');p.act({type:'whereItem',item:'rope'});
 expect(p.state().feedback?.en).toMatch(/Pirate Village.*Chandlery/i);
 expect(searchUnlocked(p.state(),goldenFishyCase.searches['turtle-bay-turtle-nursery-nest'])).toBe(false);
});
test('Egg: workshop plans exist from the start and the return tag names banana warehouse',()=>{
 const p=play(goldenEggCase);p.search('tropico-workshop-plans');expect(p.state().dossier.some(x=>x.id===searchId('tropico-workshop-plans'))).toBe(true);
 p.search('panda-baskets');const e=p.state().dossier.find(x=>x.id===searchId('panda-baskets'))!;expect(e.text.en).toMatch(/banana warehouse/i);expect(clueArtifact(world,goldenEggCase,e)?.type).toBe('document');
 expect(searchUnlocked(p.state(),goldenEggCase.searches['tropico-workshop-banana-machine'])).toBe(false);
});
test('Pickle: start at District with three snacks; cache cannot be searched without photo',()=>{
 const e=createEngine(world,goldenPickle),s=e.initial();expect(s.city).toBe('zootown');expect(s.bag.apple).toBe(3);
 const p=play(goldenPickle);p.search('bag');expect(p.state().treasure).toBe(false);expect(p.state().searched).not.toContain('bag');
 p.search('bench');p.search('bag');expect(p.state().treasure).toBe(true);
});
test('food sources are real world props, routes to hidden destinations are local',()=>{
 const ids=['pirate-village-tavern-counter','pirate-ship-galley-food','pirate-ship-hold-crates','district-burger-restaurant-counter','main-street-candy-store-counter','pilgrim-village-sacred-kitchen-table'];
 for(const id of ids){const p=world.props.find(p=>p.id===id)!;expect(p,id).toBeDefined();const source=collection(world,goldenThorCase,p)!;expect(source,id).toBeDefined();expect(itemSourceLocations(world,goldenThorCase,source.itemId,[],()=>false).some(l=>l.prop.id===id)).toBe(true)}
 expect(isSecretCity('secret-dock')).toBe(true);expect(isSecretCity('spy-turtle-lab')).toBe(true);expect(cityExits('turtle-bay',false).find(e=>e.destination==='secret-dock')?.direction).toBe('right');
});
