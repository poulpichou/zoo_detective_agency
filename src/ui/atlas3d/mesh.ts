import {cross,dot,sub,unit,type Vec3} from './math';
export type Tint=Vec3;
export type Material=0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24; // grass, masonry, wood, water, painted terrain, foothills, sea, rivers, sandstone, ashlar, roof, timber, thatch, paving, iron, terracotta, brass, carved stone, cliff, bamboo, plaster, bark, moss, cloth, carved wood
export const STRIDE=9;
export const rgb=(hex:number):Tint=>[(hex>>16&255)/255,(hex>>8&255)/255,(hex&255)/255];
export const mix=(a:Vec3,b:Vec3,t:number):Vec3=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
export const rand=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const shade=unit([-.65,1,.8]);
export type Transform={x:number;y:number;z:number;scale:number;yaw:number};
export function transform(p:Vec3,t:Transform):Vec3{const a=t.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return [t.x+(p[0]*c+p[2]*s)*t.scale,t.y+p[1]*t.scale,t.z+(-p[0]*s+p[2]*c)*t.scale]}
export function inverseXZ(x:number,z:number,t:Transform):readonly [number,number]{const a=t.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=(x-t.x)/t.scale,dz=(z-t.z)/t.scale;return [dx*c-dz*s,dx*s+dz*c]}
export class Mesh{
 readonly data:number[]=[];
 tri(a:Vec3,b:Vec3,c:Vec3,tint:Tint,material:Material=1,unlit=false){
  const n=unit(cross(sub(b,a),sub(c,a))),light=unlit?1:.69+.31*Math.max(0,dot(n,shade));
  // Coarse repeating local coordinates give the painted detail consistent physical scale.
  const top=Math.abs(n[1])>.55,side=Math.abs(n[0])>Math.abs(n[2]),scale=material>=9?1:material===3?.20:material===8?.88:material===0||material>=4?.36:.60;
  for(const p of [a,b,c])this.data.push(...p,tint[0]*light,tint[1]*light,tint[2]*light,(top?p[0]:side?p[2]:p[0])*scale,(top?p[2]:p[1])*scale,material);
 }
 quad(a:Vec3,b:Vec3,c:Vec3,d:Vec3,tint:Tint,material:Material=1,unlit=false){this.tri(a,b,c,tint,material,unlit);this.tri(a,c,d,tint,material,unlit)}
 box(x:number,y:number,z:number,w:number,h:number,d:number,hex:number,material:Material=1){
  const a=x-w/2,b=x+w/2,c=y+h,l=z-d/2,r=z+d/2,t=rgb(hex);
  this.quad([a,y,r],[b,y,r],[b,c,r],[a,c,r],t,material);this.quad([b,y,l],[a,y,l],[a,c,l],[b,c,l],t,material);
  this.quad([a,y,l],[a,y,r],[a,c,r],[a,c,l],t,material);this.quad([b,y,r],[b,y,l],[b,c,l],[b,c,r],t,material);
  this.quad([a,c,r],[b,c,r],[b,c,l],[a,c,l],t,material);
 }
 cone(x:number,y:number,z:number,r:number,h:number,hex:number,sides=8,topRadius=0,material:Material=1){
  const tint=rgb(hex);
  for(let i=0;i<sides;i++){const a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides;
   const p:Vec3=[x+r*Math.cos(a),y,z+r*Math.sin(a)],q:Vec3=[x+r*Math.cos(b),y,z+r*Math.sin(b)],u:Vec3=[x+topRadius*Math.cos(a),y+h,z+topRadius*Math.sin(a)],v:Vec3=[x+topRadius*Math.cos(b),y+h,z+topRadius*Math.sin(b)];
   this.tri(p,u,q,tint,material);if(topRadius){this.tri(q,u,v,tint,material);this.tri([x,y+h,z],v,u,tint,material)}
  }
 }
 ellipsoid(x:number,y:number,z:number,rx:number,ry:number,rz:number,hex:number,sides=8,rings=5,alternate?:number,material:Material=1){
  const point=(a:number,b:number):Vec3=>[x+rx*Math.sin(b)*Math.cos(a),y+ry*Math.cos(b),z+rz*Math.sin(b)*Math.sin(a)];
  for(let i=0;i<sides;i++)for(let j=0;j<rings;j++){
   const a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides,h=j*Math.PI/rings,k=(j+1)*Math.PI/rings,t=rgb(alternate!==undefined&&i%2?alternate:hex);
   const p=point(a,h),q=point(b,h),r=point(b,k),s=point(a,k);if(j>0)this.tri(p,q,s,t,material);if(j<rings-1)this.tri(q,r,s,t,material);
  }
 }
 append(source:Mesh,t:Transform,adjust?:(p:Vec3)=>Vec3){
  for(let i=0;i<source.data.length;i+=STRIDE){const p=transform([source.data[i],source.data[i+1],source.data[i+2]],t);this.data.push(...(adjust?adjust(p):p),...source.data.slice(i+3,i+STRIDE))}
 }
 get triangles(){return this.data.length/(STRIDE*3)}
 toArray(){return new Float32Array(this.data)}
}
export function line(mesh:Mesh,a:Vec3,b:Vec3,width:number,tint:Tint,material:Material=1){
 const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1,ox=-dz/l*width/2,oz=dx/l*width/2;
 mesh.quad([a[0]+ox,a[1],a[2]+oz],[b[0]+ox,b[1],b[2]+oz],[b[0]-ox,b[1],b[2]-oz],[a[0]-ox,a[1],a[2]-oz],tint,material,true);
}
