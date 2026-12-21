import {Mesh,mix,rgb,rand,type Tint} from './mesh';
import {ground,shore,rawGround,RIVERS,riverSamples,channelAt} from './geography';
import type {Vec3} from './math';
export {ground,shore} from './geography';
function biome(x:number,z:number):Tint{
 const green=mix(rgb(0x779d53),rgb(0x9ab064),.35+.26*Math.sin(x*.16)*Math.cos(z*.15));
 const snow=Math.max(0,Math.min(1,(-z-7)/11))*Math.max(0,Math.min(1,(-x+7)/19));
 const sand=Math.max(0,Math.min(1,(x-9)/17))*Math.max(0,Math.min(1,(5-z)/14));
 const forest=Math.max(0,Math.min(1,(z-3)/13))*Math.max(0,Math.min(1,(x+22)/18));
 return mix(mix(mix(green,rgb(0x558a4c),forest*.8),rgb(0xd9b774),sand),rgb(0xdce6dc),snow*.94);
}
const p=(x:number,z:number):Vec3=>[x,ground(x,z),z];
export function makeTerrain(adaptive=true){
 const m=new Mesh(),water=rgb(0x367f9f);
 // Ocean and shoreline are separate surface material, independent of the land.
 m.quad([-900,0,900],[900,0,900],[900,0,-900],[-900,0,-900],water,6,true);
 const step=.78;
 const face=(a:Vec3,b:Vec3,c:Vec3,i:number)=>{
  const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3,d=shore(x,z),height=(a[1]+b[1]+c[1])/3;
  if(Math.max(a[1],b[1],c[1])<-.44)return;
  const slope=Math.max(a[1],b[1],c[1])-Math.min(a[1],b[1],c[1]),rock=slope>.62&&rawGround(x,z)>.85&&(d>-3.2||z<-10)&&!(x>18&&z>22);
  const tint=rock?rgb(x>12?0xa49b86:0x94958c):d>-.95?mix(rgb(0xd1bb83),biome(x,z),Math.max(0,Math.min(1,(-d-.1)/.95))):biome(x,z);
  m.tri(a,b,c,mix(tint,rgb(0xc8c2a1),rand(i)*.035),rock?(x>14&&z<1?8:1):4);
  if(d>-.35&&d<2.5&&height<.25){const near=Math.max(0,Math.min(1,(d+.35)/2.85)),c2=mix(rgb(0x67b7bc),water,near);m.tri([a[0],.009,a[2]],[b[0],.009,b[2]],[c[0],.009,c[2]],c2,6,true)}
 };
 // Reuse grid points: more relief and water, still a single static mesh.
 const nx=Math.ceil(130/step),nz=Math.ceil(94/step),grid=Array.from({length:nx+1},(_,i)=>Array.from({length:nz+1},(_,j)=>p(-65+i*step,-52+j*step)));
 const fine=(i:number,j:number)=>{const a=grid[i][j],b=grid[i][j+1],c=grid[i+1][j+1],d=grid[i+1][j];face(a,b,c,i*63+j);face(a,c,d,i*63+j+2000)};
 // Coarsen only flat inland 2x2 blocks. Boundary midpoints are retained wherever a fine neighbor uses them.
 const coarse=new Set<string>(),key=(i:number,j:number)=>i+','+j;
 if(adaptive)for(let i=0;i+2<=nx;i+=2)for(let j=0;j+2<=nz;j+=2){
  const a=grid[i][j],b=grid[i][j+2],c=grid[i+2][j+2],d=grid[i+2][j],center=grid[i+1][j+1];
  if([a,b,c,d,center].some(v=>shore(v[0],v[2])> -2.4||channelAt(v[0],v[2])))continue;
  // At most 5 cm of interpolation error on the original grid. Keep relief, coast and river bed exact.
  const mids=[[grid[i][j+1],a,b],[grid[i+1][j+2],b,c],[grid[i+2][j+1],c,d],[grid[i+1][j],d,a],[center,a,c]];
  if(mids.every(([p,u,v])=>Math.abs(p[1]-(u[1]+v[1])*.5)<.045))coarse.add(key(i,j));
 }
 for(let i=0;i<nx;i+=2)for(let j=0;j<nz;j+=2){
  if(!coarse.has(key(i,j))){for(let u=i;u<Math.min(i+2,nx);u++)for(let v=j;v<Math.min(j+2,nz);v++)fine(u,v);continue}
  const a=grid[i][j],b=grid[i][j+2],c=grid[i+2][j+2],d=grid[i+2][j],center=grid[i+1][j+1];
  const sides=[[a,grid[i][j+1],i-2,j],[b,grid[i+1][j+2],i,j+2],[c,grid[i+2][j+1],i+2,j],[d,grid[i+1][j],i,j-2]] as const;
  const rim:Vec3[]=[];for(const [corner,mid,u,v] of sides){rim.push(corner);if(!coarse.has(key(u,v)))rim.push(mid)}
  if(rim.length===4){face(a,b,c,i*63+j);face(a,c,d,i*63+j+2000)}
  else for(let k=0;k<rim.length;k++)face(center,rim[k],rim[(k+1)%rim.length],i*63+j+k);
 }
 for(let r=0;r<RIVERS.length;r++){
  const samples=riverSamples(RIVERS[r]);
  const edges=samples.map((s,i)=>{const a=samples[Math.max(0,i-1)].p,b=samples[Math.min(samples.length-1,i+1)].p,dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1,ox=-dz/l*s.w,oz=dx/l*s.w;return [[s.p[0]+ox,s.p[1],s.p[2]+oz],[s.p[0]-ox,s.p[1],s.p[2]-oz]] as const});
  for(let i=1;i<samples.length;i++){
   const a=samples[i-1].p,b=samples[i].p,drop=Math.abs(a[1]-b[1]);if(shore(a[0],a[2])>.1&&shore(b[0],b[2])>.1)continue;const tint=rgb(drop>.23?0xc6eeed:r===2?0x4bbbcc:0x54a8bb);
   m.quad(edges[i-1][0],edges[i-1][1],edges[i][1],edges[i][0],tint,7,true);
   if(r===2&&drop>.23){
    const lerp=(v:readonly [Vec3,Vec3],f:number):Vec3=>{const p=mix(v[0],v[1],f);return [p[0],p[1]+.024,p[2]]};
    for(const f of [.16,.40,.67,.84])m.quad(lerp(edges[i-1],f),lerp(edges[i-1],f+.025),lerp(edges[i],f+.025),lerp(edges[i],f),rgb(0xe8f5ef),7,true);
   }
   if(drop>.23&&i%2===0){const c=edges[i][0],d=edges[i][1];m.quad([c[0],c[1]+.025,c[2]],[d[0],d[1]+.025,d[2]],[d[0]+.10,d[1]+.035,d[2]+.08],[c[0]+.10,c[1]+.035,c[2]+.08],rgb(0xe8f5e9),3,true)}
  }
 }
 for(let i=0;i<45;i++){const x=-48+rand(i+21)*27,z=-48+rand(i+700)*6;if(shore(x,z)>1.0)m.cone(x,-.05,z,.23+rand(i+44)*.42,.14,0xd2e0dc,5,.32)}
 return m;
}
