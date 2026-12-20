import {ISLANDS,INLETS} from './layout';
import {Mesh,mix,rgb,rand,type Tint,type Material} from './mesh';
import type {Vec3} from './math';
// Base geography only. Flat interiors and an irregular, gently sloped coastline.
export function shore(x:number,z:number){
 let d=Infinity;
 for(const [cx,cz,rx,rz] of ISLANDS){const dx=(x-cx)/rx,dz=(z-cz)/rz,a=Math.atan2(dz,dx);const r=Math.hypot(dx,dz)-.055*Math.sin(a*3+cx)-.045*Math.cos(a*5+cz)-.022*Math.sin(a*9);d=Math.min(d,(r-1)*Math.min(rx,rz))}
 for(const [cx,cz,rx,rz] of INLETS){const dx=(x-cx)/rx,dz=(z-cz)/rz;d=Math.max(d,(1-Math.hypot(dx,dz))*Math.min(rx,rz))}
 return d+.16*Math.sin(x*.93+z*.7)*Math.sin(z*.8);
}
export function ground(x:number,z:number){const d=shore(x,z);return d<-1.1?.42:Math.max(-.68,.42-(d+1.1)*.48)}
function biome(x:number,z:number):Tint{
 const green=mix(rgb(0x779d53),rgb(0x9ab064),.35+.26*Math.sin(x*.16)*Math.cos(z*.15));
 const snow=Math.max(0,Math.min(1,(-z-9)/10))*Math.max(0,Math.min(1,(-x-13)/12));
 const sand=Math.max(0,Math.min(1,(x-9)/17))*Math.max(0,Math.min(1,(5-z)/14));
 const forest=Math.max(0,Math.min(1,(z-3)/13))*Math.max(0,Math.min(1,(x+22)/18));
 const dry=Math.max(0,Math.min(1,(x-8)/10))*Math.max(0,Math.min(1,(-z-13)/8));
 return mix(mix(mix(mix(green,rgb(0x558a4c),forest*.8),rgb(0xd9b774),sand),rgb(0xa99b70),dry*.63),rgb(0xdce6dc),snow*.91);
}
const p=(x:number,z:number):Vec3=>[x,ground(x,z),z];
export function makeTerrain(){
 const m=new Mesh(),water=rgb(0x367f9f);
 // Ocean is real geometry, not a stretched atlas image. Huge extent exceeds every supported camera pitch.
 m.quad([-900,0,900],[900,0,900],[900,0,-900],[-900,0,-900],water,3,true);
 const step=.85;
 const face=(a:Vec3,b:Vec3,c:Vec3,i:number)=>{
  const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3,d=shore(x,z),height=(a[1]+b[1]+c[1])/3;
  if(Math.max(a[1],b[1],c[1])<-.44)return;
  const tint=d>-.95?mix(rgb(0xd1bb83),biome(x,z),Math.max(0,Math.min(1,(-d-.1)/.95))):biome(x,z);
  m.tri(a,b,c,mix(tint,rgb(0xc8c2a1),rand(i)*.035),d>-.95?1:0);
  if(d>-.35&&d<2.5&&height<.25){const near=Math.max(0,Math.min(1,(d+.35)/2.85)),c2=mix(rgb(0x67b7bc),water,near);m.tri([a[0],.009,a[2]],[b[0],.009,b[2]],[c[0],.009,c[2]],c2,3,true)}
 };
 for(let x=-65;x<65;x+=step)for(let z=-42;z<42;z+=step){const a=p(x,z),b=p(x,z+step),c=p(x+step,z+step),d=p(x+step,z),i=x*63+z;face(a,b,c,i);face(a,c,d,i+2000)}
 // Sparse offshore ice floes and shoreline rocks; otherwise empty areas stay flat.
 for(let i=0;i<38;i++){const x=-48+rand(i+21)*27,z=-34+rand(i+700)*6;if(shore(x,z)>1.0)m.cone(x,-.05,z,.23+rand(i+44)*.42,.14,0xd2e0dc,5,.32)}
 return m;
}
