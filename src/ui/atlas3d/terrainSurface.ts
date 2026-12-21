// The surface is independent of geometry: four painted biome swatches and a small generated blend map.
// Moving a region in layout.ts also moves its corresponding biome center.
import {PLACEMENTS} from './layout';
import {shore,marsh,bearstoneTerrace,urbanCover,coastalCliff} from './geography';
export const SURFACE_BOUNDS={left:-66,top:-54,width:132,depth:98} as const;
export const SURFACE_MASK_SIZE=256;
export type BiomeWeights=readonly [number,number,number,number]; // meadow, snow, sand, tropical
const smooth=(a:number,b:number,x:number)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const center=(id:string)=>{const p=PLACEMENTS.find(p=>p.model.id===id);if(!p)throw new Error('Missing biome center '+id);return p};
const frost=center('frostlands'),iron=center('iron-hollow'),desert=center('golden-dunes'),dead=center('deadlands'),jungle=center('mango-jungle'),bear=center('bearstone'),pirates=center('pirate-isles'),turtle=center('turtle-bay-cluster');
function influence(x:number,z:number,p:{x:number;z:number},rx:number,rz:number){
 return 1-smooth(.55,1.20,Math.hypot((x-p.x)/rx,(z-p.z)/rz));
}
export function biomeWeights(x:number,z:number):BiomeWeights{
 // Broad non-periodic-looking transitions, deliberately not a single painted world map.
 const u=x+2.4*Math.sin(z*.20+x*.07)+1.1*Math.sin(x*.51+z*.24),v=z+2.1*Math.sin(x*.19-z*.09)+.9*Math.cos(z*.57-x*.18);
 const snow=Math.max(influence(u,v,frost,32,22),.68*influence(u,v,iron,20,15)),sand=Math.max(influence(u,v,desert,29,22),.12*influence(u,v,dead,19,13));
 const tropical=Math.max(influence(u,v,jungle,21,15),influence(u,v,bear,23,17),influence(u,v,pirates,9,7),influence(u,v,turtle,8,7));
 const d=shore(x,z),beach=smooth(-1.65,-.2,d)*.83*(1-snow)*(1-Math.max(coastalCliff(x,z,d)*.85,.40*smooth(19,29,x)*smooth(24,30,z)));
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

// CPU composition from the four independent swatches. One texture sample per ground pixel on the GPU.
// The alpha channel is a coastline distance field, not opacity. Generated from the live world layout.
export const BAKED_SIZE=1024;
export function makeCoastMask(){
 const n=SURFACE_MASK_SIZE,out=new Uint8Array(n*n),b=SURFACE_BOUNDS;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const d=shore(b.left+(x+.5)/n*b.width,b.top+(y+.5)/n*b.depth);
  out[y*n+x]=Math.round(Math.max(0,Math.min(1,(d+.5)/5))*255);
 }
 return out;
}
const mirrored=(v:number)=>1-Math.abs(((v*.5%1+1)%1)*2-1);
function sample(data:Uint8Array|Uint8ClampedArray,n:number,channels:number,x:number,y:number,c:number){
 const u=Math.max(0,Math.min(n-1,x*n-.5)),v=Math.max(0,Math.min(n-1,y*n-.5)),ix=Math.floor(u),iy=Math.floor(v),fx=u-ix,fy=v-iy,jx=Math.min(n-1,ix+1),jy=Math.min(n-1,iy+1);
 return (data[(iy*n+ix)*channels+c]*(1-fx)+data[(iy*n+jx)*channels+c]*fx)*(1-fy)+(data[(jy*n+ix)*channels+c]*(1-fx)+data[(jy*n+jx)*channels+c]*fx)*fy;
}
export function bakeSurface(source:Uint8Array|Uint8ClampedArray,sourceSize:number,size=BAKED_SIZE){
 if(source.length!==sourceSize*sourceSize*4)throw new Error('Invalid terrain swatches');
 const out=new Uint8Array(size*size*4),mask=makeSurfaceMask(),coast=makeCoastMask(),b=SURFACE_BOUNDS,n=SURFACE_MASK_SIZE;
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=(i+.5)/size,v=(j+.5)/size,x=b.left+u*b.width,z=b.top+v*b.depth,wx=x+2.1*Math.sin(z*.21+x*.05),wz=z+2.1*Math.cos(x*.18-z*.07),k=(j*size+i)*4;
  const coords=[[wx/20+.17,wz/20+.43],[-wz/28+.31,wx/28+.16],[wx/28+.23,wz/28+.57],[wz/15+.41,-wx/15+.22]];
  let total=0,r=0,g=0,bl=0;
  for(let c=0;c<4;c++){const w=sample(mask,n,4,u,v,c);if(w<.2)continue;const [xx,yy]=coords[c],px=mirrored(xx)*.47+(c%2)*.5+.015,py=mirrored(yy)*.47+Math.floor(c/2)*.5+.015;
   r+=sample(source,sourceSize,4,px,py,0)*w;g+=sample(source,sourceSize,4,px,py,1)*w;bl+=sample(source,sourceSize,4,px,py,2)*w;total+=w
  }
  const gloom=marsh(x,z)*.55,coastal=coastalCliff(x,z),rock=Math.max(bearstoneTerrace(x,z)*.84,coastal*.84);
  const grain=(r+g+bl)/Math.max(1,total*3),strata=coastal*(10*Math.sin(z*8+x*.85+Math.sin(x*1.8))+5*Math.sin(x*12+z*4)),rockTint=[143+grain*.22+strata,136+grain*.22+strata,116+grain*.19+strata];
  const urban=urbanCover(x,z)*.86,grid=(Math.min(Math.abs(Math.sin(x*1.7)),Math.abs(Math.sin(z*1.7)))<.16?7:0),pigment=(grain-100)*.15+3*Math.cos(x*7.1+z*5.3);
  const raw=[r,g,bl],urbanTint=[153+pigment+grid,148+pigment+grid,135+pigment+grid];
  for(let c=0;c<3;c++){const groundColor=(raw[c]/Math.max(1,total)*(1-rock)+rockTint[c]*rock)*(1-gloom*[1,.73,.55][c]);out[k+c]=groundColor*(1-urban)+urbanTint[c]*urban;}out[k+3]=sample(coast,n,1,u,v,0);
 }
 return out;
}
