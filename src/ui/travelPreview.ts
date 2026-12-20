import {travelCostFor} from '../world/neighbors';
import type {AtlasPoint} from '../world/atlasRoutes';
import type {Point,Size} from './mapCamera';
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
export function previewCost(current:string|null,destination:string,base:number,exploring:boolean){return travelCostFor(current,destination,base,exploring)}
// Rounded joins follow the authored schematic waypoints. Coordinates are in screen pixels so dashes stay constant across zoom levels.
export function routePath(points:AtlasPoint[],size:Size):string{
 if(points.length<2)return '';
 const p=points.map(q=>({x:q.x*size.width,y:q.y*size.height})),format=(q:Point)=>q.x.toFixed(1)+' '+q.y.toFixed(1);
 const toward=(a:Point,b:Point)=>{const length=Math.hypot(b.x-a.x,b.y-a.y),f=length?Math.min(22,length*.32)/length:0;return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}};
 let d='M '+format(p[0]);
 for(let i=1;i<p.length-1;i++){const before=toward(p[i],p[i-1]),after=toward(p[i],p[i+1]);d+=' L '+format(before)+' Q '+format(p[i])+' '+format(after)}
 return d+' L '+format(p[p.length-1]);
}
export type PopupLayout={left:number;top:number;width:number;side:'above'|'below';arrow:number};
export function destinationPopup(anchor:Point,viewport:Size):PopupLayout|null{
 if(anchor.x<0||anchor.x>viewport.width||anchor.y<0||anchor.y>viewport.height)return null;
 const margin=8,gap=16,topSafe=48,bottomSafe=viewport.height-margin,height=86,width=Math.max(128,Math.min(204,viewport.width-64));
 const rightSafe=viewport.width-(viewport.height<=310?100:54);
 const left=clamp(anchor.x-width/2,margin,Math.max(margin,rightSafe-width));
 const side=anchor.y+gap+height<=bottomSafe||anchor.y-gap-height<topSafe?'below':'above';
 const top=clamp(side==='below'?anchor.y+gap:anchor.y-gap-height,topSafe,Math.max(topSafe,bottomSafe-height));
 return {left,top,width,side,arrow:clamp(anchor.x-left,12,width-12)};
}

export const TRAVEL_DURATION_MS=1500;
export const travelProgress=(elapsed:number)=>clamp(elapsed/TRAVEL_DURATION_MS,0,1);
