import {Mesh,rgb, type Material} from '../mesh';
import type {Vec3} from '../math';
import {MAT} from '../architectureMaterials';
export {MAT};
// Local front faces +Z. Building details are modeled only when they affect the silhouette.
export function disk(m:Mesh,x:number,y:number,z:number,r:number,color:number,mat:Material=1,sides=12){
 for(let i=0;i<sides;i++){const a=i*Math.PI*2/sides,b=(i+1)*Math.PI*2/sides;m.tri([x,y,z],[x+r*Math.cos(a),y+r*Math.sin(a),z],[x+r*Math.cos(b),y+r*Math.sin(b),z],rgb(color),mat,true)}
}
export function frontBar(m:Mesh,a:Vec3,b:Vec3,w:number,color:number,mat:Material=14){
 const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,sx=-dy/l*w/2,sy=dx/l*w/2;
 m.quad([a[0]+sx,a[1]+sy,a[2]],[b[0]+sx,b[1]+sy,b[2]],[b[0]-sx,b[1]-sy,b[2]],[a[0]-sx,a[1]-sy,a[2]],rgb(color),mat,true);
}
export function wheel(m:Mesh,x:number,y:number,z:number,r:number,teeth=10){
 for(let i=0;i<teeth;i++){const a=i*Math.PI*2/teeth,b=(i+1)*Math.PI*2/teeth,pt=(t:number,s:number):Vec3=>[x+Math.cos(t)*r*s,y+Math.sin(t)*r*s,z];m.quad(pt(a,.72),pt(a,1),pt(b,1),pt(b,.72),rgb(0xd8a54e),MAT.brass,true);m.quad(pt(a+.06,.98),pt(a+.06,1.15),pt(b-.06,1.15),pt(b-.06,.98),rgb(0xb27a39),MAT.brass,true)}
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5;frontBar(m,[x,y,z+.004],[x+r*.85*Math.cos(a),y+r*.85*Math.sin(a),z+.004],r*.13,0xe2b261,MAT.brass)}
 disk(m,x,y,z+.015,r*.21,0xb47932,MAT.brass,8);
}
export function archPanel(m:Mesh,x:number,y:number,z:number,w:number,h:number,color:number,frame:number,mat:Material=9,border=.12){
 // h is the full height, including semicircular arch. A separate ring creates the voussoir joints.
 const r=w/2,top=y+h-r,f=z+.015,tint=rgb(color);
 m.quad([x-r,y,f],[x+r,y,f],[x+r,top,f],[x-r,top,f],tint,mat,true);
 for(let i=0;i<10;i++){const a=i*Math.PI/10,b=(i+1)*Math.PI/10,pt=(a:number,rr:number):Vec3=>[x+rr*Math.cos(a),top+rr*Math.sin(a),f];m.tri([x,top,f],pt(a,r),pt(b,r),tint,mat,true);m.quad(pt(a+.012,r),pt(a+.012,r+border),pt(b-.012,r+border),pt(b-.012,r),rgb(i%2?frame:frame),9)}
 for(const d of [-1,1])m.box(x+d*(r+border/2),y,z,border,h-r,.13,frame,9);
}
export function window(m:Mesh,x:number,y:number,z:number,w:number,h:number,arched=false){
 if(arched)archPanel(m,x,y,z,w,h,0xcd8c3c,0xe0c391,MAT.brass,.055);
 else {m.box(x,y,z,w,h,.035,0x745138,11);m.box(x,y+.06,z+.025,w*.79,h*.80,.02,0xe6aa56,MAT.brass)}
 m.box(x,y,z+.045,.032,h*.83,.035,0x755031,11);m.box(x,y+h*.38,z+.045,w*.92,.027,.035,0x755031,11);
}
export function roof(m:Mesh,x:number,y:number,z:number,w:number,d:number,h:number,color:number,mat:Material=10,curved=false){
 const a=x-w*.56,b=x+w*.56,f=z+d*.57,k=z-d*.57,r=y+h;
 if(!curved){m.quad([a,y,f],[b,y,f],[b,r,z],[a,r,z],rgb(color),mat);m.quad([a,r,z],[b,r,z],[b,y,k],[a,y,k],rgb(color),mat)}
 else {for(const s of [-1,1]){const d1=z+s*d*.34,d2=z+s*d*.57;m.quad([a,r,z],[b,r,z],[b,y+h*.28,d1],[a,y+h*.28,d1],rgb(color),mat);m.quad([a,y+h*.28,d1],[b,y+h*.28,d1],[b,y,d2],[a,y,d2],rgb(color),mat);m.box(x,y-.045,d2,w*1.14,.075,.095,0x9c6835,11)}}
 for(const xx of [a,b])m.tri([xx,y,f],[xx,y,k],[xx,r,z],rgb(0x987048),11);
 m.box(x,r-.025,z,w*1.12,.075,.085,0x9d7546,11);
}
export function cabin(m:Mesh,w=1.2,d=1,h=.9,wall=0xc3945d,roofColor=0x8b6945,thatch=false){
 m.box(0,0,0,w,h,d,wall,11);
 for(const s of [-1,1])m.box(s*(w/2-.055),0,d/2+.025,.075,h,.08,0x795032,11);
 roof(m,0,h,0,w,d,w*.32,roofColor,thatch?12:10,true);
 m.box(-w*.18,.03,d/2+.02,w*.27,h*.68,.04,0x62452f,11);window(m,w*.26,h*.38,d/2+.025,w*.24,h*.39);
 m.box(0,0,d/2+.18,w*1.08,.1,.38,0xb6956b,9);
}
export function stairs(m:Mesh,x:number,z:number,w:number,d:number,h:number,steps=6,carpet=false){
 for(let i=0;i<steps;i++){const t=i/steps;const y=h*(1-t),depth=d/steps+.012;m.box(x,0,z+t*d,w,y,depth,0xc9b593,9);if(carpet)m.box(x,y+.005,z+t*d,w*.38,.021,depth,0xad4030,MAT.cloth)}
}
export function pillar(m:Mesh,x:number,y:number,z:number,w:number,h:number,color=0xd1b58b){
 m.box(x,y,z,w*1.4,.11,w*1.4,color,9);m.box(x,y+.1,z,w,h-.22,w,color,9);m.box(x,y+h-.12,z,w*1.43,.13,w*1.43,color,9);
}
export function banner(m:Mesh,x:number,y:number,z:number,w:number,h:number,color=0x437a4c){
 const a=x-w/2,b=x+w/2;m.quad([a,y+h,z],[b,y+h,z],[b,y+.15,z],[a,y+.15,z],rgb(color),MAT.cloth,true);m.tri([a,y+.15,z],[b,y+.15,z],[x,y,z+.01],rgb(color),MAT.cloth,true);
 m.box(x,y+h,z,w*1.14,.045,.045,0xc49e49,MAT.brass);disk(m,x,y+h*.61,z+.01,w*.20,0xe2bf64,MAT.brass,8);
}
export function bamboo(m:Mesh,x:number,z:number,h:number,seed:number){
 for(let i=0;i<4;i++){const dx=(i%2-.5)*.17,dz=(Math.floor(i/2)-.5)*.17,y=h*(.79+(seed+i)%3*.11);
 m.cone(x+dx,0,z+dz,.037,y,0x80a54a,5,.024,MAT.bamboo);
 for(const side of [-1,1]){const a:Vec3=[x+dx,y*.78,z+dz],b:Vec3=[x+dx+side*.33,y*.66,z+dz+.16],c:Vec3=[x+dx+side*.16,y*.86,z+dz+.25];m.tri(a,b,c,rgb(side===1?0x5e893b:0x86a94b),0,true)}
 }
}
