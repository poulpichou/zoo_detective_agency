import type {CaseDefinition} from '../cases/model';
import type {World,Prop} from '../world/model';
import {copy} from '../world/model';
import {itemById,quantity,adjustBag,type Bag} from '../world/items';
const foodSources:Record<string,string>={'pirate-village-tavern-counter':'pineapple','pirate-ship-galley-food':'mango','pirate-ship-hold-crates':'apple','district-burger-restaurant-counter':'bread','main-street-candy-store-counter':'chocolate','pilgrim-village-sacred-kitchen-table':'bread'};
export function renewable(w:World,c:CaseDefinition,id:string){return itemById[id]?.edible&&id.startsWith('hotdog-')||w.props.some(p=>p.collect?.itemId===id||foodSources[p.id]===id)||Object.values(c.itemSources||{}).includes(id)}
export function counted(w:World,c:CaseDefinition,id:string){const i=itemById[id];return !!i&&(!!i.edible||(['craft','nature'].includes(i.category)&&!['compass','jar'].includes(id)&&renewable(w,c,id)))}
export function canGift(w:World,c:CaseDefinition,id:string){return !c.safeInventory||counted(w,c,id)&&renewable(w,c,id)}
export function addInventory(w:World,c:CaseDefinition,bag:Bag,id:string,n:number){return adjustBag(bag,id,c.safeInventory?Math.max(0,Math.min(n,(counted(w,c,id)?3:1)-quantity(bag,id))):n)}
export function collection(w:World,c:CaseDefinition,p:Prop):Prop['collect']{const id=c.itemSources?.[p.id]||foodSources[p.id];if(!id)return p.collect;const item=itemById[id];return item?{itemId:id,quantity:1,label:copy('Prendre '+item.name.fr,'Take '+item.name.en),result:copy(item.name.fr+' dans le sac.',item.name.en+' in the bag.')}:undefined}
export function collectionAvailable(w:World,c:CaseDefinition,p:Prop,bag:Bag,collected:readonly string[]){const item=collection(w,c,p);return !!item&&(c.safeInventory?quantity(bag,item.itemId)<(counted(w,c,item.itemId)?3:1):!collected.includes(p.id))}

// All currently accessible sources, based on real world POIs and case overrides.
export function itemSourceLocations(w:World,c:CaseDefinition,id:string,known:readonly string[],hasEvidence:(e:import('../cases/model').Evidence)=>boolean){
 return w.props.filter(p=>collection(w,c,p)?.itemId===id&&(!c.searches[p.id]?.requiresEvidence||hasEvidence(c.searches[p.id].requiresEvidence!))&&(c.searches[p.id]?.requiresClues||[]).every(dep=>known.includes(dep))).flatMap(p=>{const place=w.places.find(x=>x.id===p.place),city=w.cities.find(x=>x.id===place?.city);return place&&city?.background?[{prop:p,place,city}]:[]});
}
