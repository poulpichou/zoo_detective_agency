import {Mesh,rgb,mix,rand,line,type Material} from '../mesh';
import type {Vec3} from '../math';
import {MAT} from '../architectureMaterials';
export const palette={plaster:0xead0a0,stone:0xbeb19b,roof:0xb56b43,wood:0x8b5c34,thatch:0xc6a35a,leaf:0x508547,pine:0x3e694d,snow:0xe1e9df};
export function house(m:Mesh,x:number,y:number,z:number,w=1.4,d=1.15,h=1.1,wall=palette.plaster,roof=palette.roof,material:Material=1){
 m.box(x,y,z,w,h,d,wall,material);const a=x-w*.57,b=x+w*.57,l=z-d*.57,r=z+d*.57,t=y+h,top=t+w*.36,rc=rgb(roof);
 m.quad([a,t,r],[x,top,r],[x,top,l],[a,t,l],rc,2);m.quad([x,top,r],[b,t,r],[b,t,l],[x,top,l],rc,2);
 m.tri([a,t,r],[b,t,r],[x,top,r],rgb(wall),material);m.tri([b,t,l],[a,t,l],[x,top,l],rgb(wall),material);
 m.box(x,y+.04,z+d/2+.018,w*.22,h*.64,.04,0x604b3e,2);
 for(const side of [-1,1]){m.box(x+side*w*.30,y+h*.51,z+d/2+.021,w*.17,h*.25,.04,0xe6c27b);m.box(x+side*w*.30,y+h*.51,z-d/2-.021,w*.17,h*.25,.04,0xe6c27b)}
}
export function pavilion(m:Mesh,x:number,y:number,z:number,r=1,h=.85,roof=palette.thatch){
 m.cone(x,y-.1,z,r*.91,.22,0x9f7145,8,r*.91,2);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;m.box(x+Math.cos(a)*r*.67,y,z+Math.sin(a)*r*.67,.10,h,.10,palette.wood,2)}
 m.cone(x,y+h,z,r*1.1,r*.63,roof,8,.13,2);
}
export function tree(m:Mesh,x:number,y:number,z:number,h=1,kind:'pine'|'round'|'palm'='round'){
 m.box(x,y-.05,z,h*.12,h*.67,h*.12,0x775635,2);
 if(kind==='pine'){m.cone(x,y+h*.26,z,h*.32,h*.78,0x3f754b,6,0,0);m.cone(x,y+h*.56,z,h*.24,h*.68,0x538653,6,0,0)}
 else if(kind==='palm'){for(let i=0;i<5;i++){const a=i*2*Math.PI/5,tip:Vec3=[x+Math.cos(a)*h*.6,y+h*.76,z+Math.sin(a)*h*.6],root:Vec3=[x,y+h,z];const side:Vec3=[x+Math.cos(a+.65)*h*.31,y+h*.99,z+Math.sin(a+.65)*h*.31];m.tri(root,side,tip,rgb(0x578f47),0);m.tri(root,tip,[x+Math.cos(a-.65)*h*.31,y+h*.97,z+Math.sin(a-.65)*h*.31],rgb(0x3a6b37),0)}}
 else m.ellipsoid(x,y+h*.82,z,h*.39,h*.46,h*.39,0x618d43,6,3,0x53833e,0);
}
export function trees(m:Mesh,coords:readonly (readonly [number,number])[],kind:'pine'|'round'|'palm'='round',height=1,y=0){coords.forEach(([x,z],i)=>tree(m,x,y,z,height*(.8+rand(i+32)*.45),kind))}
export function arch(m:Mesh,x:number,y:number,z:number,w=1.6,h=1.3,frame=0xb4a68e,closed=false){
 const r=w/2,f=z+.06;
 for(const s of [-1,1])m.box(x+s*(r+.19),y-.1,z,.38,h+.12,.45,frame);
 m.quad([x-r,y-.08,f],[x+r,y-.08,f],[x+r,y+h,f],[x-r,y+h,f],rgb(0x343a37),1,true);
 for(let i=0;i<9;i++){const a=i*Math.PI/9,b=(i+1)*Math.PI/9,inner=(t:number):Vec3=>[x+r*Math.cos(t),y+h+r*Math.sin(t),f],outer=(t:number):Vec3=>[x+(r+.22)*Math.cos(t),y+h+(r+.22)*Math.sin(t),f+.05];m.tri([x,y+h,f],inner(a),inner(b),rgb(0x313936),1,true);m.quad(inner(a),outer(a),outer(b),inner(b),rgb(frame))}
 if(closed){for(let i=-3;i<=3;i++)m.box(x+i*r*.23,y,z+.14,.065,h+r*.52,.08,0x88613d,2);m.box(x,y+.30,z+.17,w,.10,.08,0x9b7945,2)}
}
export function tower(m:Mesh,x:number,y:number,z:number,w=1,h=2.2,wall=palette.plaster,roof=palette.roof){
 m.box(x,y,z,w,h,w,wall);m.box(x,y+h*.84,z,w*1.12,.16,w*1.12,0xd8bc88);
 m.cone(x,y+h,z,w*.77,w*.85,roof,4,.08,2);m.box(x,y+h*.52,z+w/2+.02,w*.27,h*.27,.05,0x6e5542,2);
}
export function platform(m:Mesh,x:number,y:number,z:number,w:number,d:number,hex=0xcbb17e){m.box(x,y-.08,z,w,.14,d,hex)}
export function pond(m:Mesh,x:number,y:number,z:number,rx:number,rz:number,hex=0x4b98ad){
 for(let i=0;i<16;i++){const a=i*Math.PI/8,b=(i+1)*Math.PI/8;m.tri([x,y,z],[x+rx*Math.cos(b),y,z+rz*Math.sin(b)],[x+rx*Math.cos(a),y,z+rz*Math.sin(a)],rgb(hex),3,true)}
}
export function cliff(m:Mesh,x:number,y:number,z:number,w:number,h:number,d:number,hex=0x9e9787,material:Material=1){m.ellipsoid(x,y+h*.36,z,w*.5,h*.64,d*.5,hex,7,4,0xb8ab93,material)}
export function ridgeHeight(peaks:readonly (readonly [number,number,number,number,number])[],x:number,z:number){
 let h=0;for(const [px,pz,v,sx,sz] of peaks){const d=((x-px)/sx)**2+((z-pz)/sz)**2;h=Math.max(h,v*Math.exp(-d))}return Math.max(0,h-.16)*(1+.09*Math.sin(x*2.8+z*1.7)*Math.cos(z*2.3));
}
export function ridge(m:Mesh,peaks:readonly (readonly [number,number,number,number,number])[],bounds:readonly [number,number,number,number],snow=true){
 const height=(x:number,z:number)=>ridgeHeight(peaks,x,z),[left,right,front,back]=bounds,step=.72;
 const p=(x:number,z:number):Vec3=>[x,height(x,z),z],face=(a:Vec3,b:Vec3,c:Vec3,i:number)=>{const y=(a[1]+b[1]+c[1])/3;if(y<.025)return;const base=snow?mix(rgb(0xaebbc1),rgb(0xf0f5eb),Math.min(1,.47+y*.16)):y>1.4?rgb(0x918d83):rgb(0x74884d);m.tri(a,b,c,mix(base,rgb(0xb9b5a3),.09*rand(i)),snow?1:y<1.4?5:MAT.cliff)};
 for(let x=left;x<right;x+=step)for(let z=front;z<back;z+=step){const a=p(x,z),b=p(x,z+step),c=p(x+step,z+step),d=p(x+step,z),i=(x+20)*71+(z+20);face(a,b,c,i);face(a,c,d,i+1000)}
}
export function rails(m:Mesh,x:number,y:number,z:number,length:number){for(const s of [-1,1])m.box(x+s*.23,y+.01,z,.055,.045,length,0x615b4d);for(let i=0;i<5;i++)m.box(x,y,z-length/2+length*i/4,.66,.055,.09,0x795c42,2)}
export function boat(m:Mesh,x:number,y:number,z:number,scale=1,sail=0xa55a43){
 m.ellipsoid(x,y+.32*scale,z,1.25*scale,.45*scale,.50*scale,0x805433,10,4,undefined,2);
 m.box(x-.35*scale,y+.45*scale,z,.65*scale,.38*scale,.7*scale,0xa27442,2);
 for(const d of [-.35,.48]){m.box(x+d*scale,y+.48*scale,z,.10*scale,1.85*scale,.10*scale,0x765635,2);m.quad([x+(d-.42)*scale,y+1.12*scale,z-.06],[x+(d+.42)*scale,y+1.12*scale,z-.06],[x+(d+.30)*scale,y+2.08*scale,z-.12],[x+(d-.30)*scale,y+2.08*scale,z-.12],rgb(sail),2,true)}
}
