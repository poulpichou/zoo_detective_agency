// The surface is independent of geometry: four painted biome swatches and a small generated blend map.
// Moving a region in layout.ts also moves its corresponding biome center.
import {PLACEMENTS} from './layout';
import {shore} from './terrain';
export const SURFACE_BOUNDS={left:-66,top:-44,width:132,depth:88} as const;
export const SURFACE_MASK_SIZE=256;
export type BiomeWeights=readonly [number,number,number,number]; // meadow, snow, sand, tropical
const smooth=(a:number,b:number,x:number)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const center=(id:string)=>{const p=PLACEMENTS.find(p=>p.model.id===id);if(!p)throw new Error('Missing biome center '+id);return p};
const frost=center('frostlands'),desert=center('golden-dunes'),dead=center('deadlands'),jungle=center('mango-jungle'),bear=center('bearstone'),pirates=center('pirate-isles'),turtle=center('turtle-bay-cluster');
function influence(x:number,z:number,p:{x:number;z:number},rx:number,rz:number){
 return 1-smooth(.55,1.20,Math.hypot((x-p.x)/rx,(z-p.z)/rz));
}
export function biomeWeights(x:number,z:number):BiomeWeights{
 // Broad non-periodic-looking transitions, deliberately not a single painted world map.
 const u=x+2.4*Math.sin(z*.20+x*.07)+1.1*Math.sin(x*.51+z*.24),v=z+2.1*Math.sin(x*.19-z*.09)+.9*Math.cos(z*.57-x*.18);
 const snow=influence(u,v,frost,26,20),sand=Math.max(influence(u,v,desert,29,22),.55*influence(u,v,dead,19,13));
 const tropical=Math.max(influence(u,v,jungle,21,15),influence(u,v,bear,23,17),influence(u,v,pirates,9,7),influence(u,v,turtle,8,7));
 const beach=smooth(-1.65,-.2,shore(x,z))*.83*(1-snow);
 const w0=(1-snow)*(1-sand)*(1-tropical),w1=snow,w2=(1-snow)*sand,w3=(1-snow)*(1-sand)*tropical;
 return [w0*(1-beach),w1*(1-beach),w2*(1-beach)+beach,w3*(1-beach)];
}
let mask:Uint8Array|undefined;
export function makeSurfaceMask(){
 if(mask)return mask;
 const n=SURFACE_MASK_SIZE,bytes=new Uint8Array(n*n*4),b=SURFACE_BOUNDS;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const weights=biomeWeights(b.left+(x+.5)/n*b.width,b.top+(y+.5)/n*b.depth);
  for(let c=0;c<4;c++)bytes[(y*n+x)*4+c]=Math.round(weights[c]*255);
 }
 return mask=bytes;
}
