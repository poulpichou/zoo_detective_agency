// Minimal perspective camera math for the optional WebGL atlas. Y is up, Z is south.
export type Vec3=readonly [number,number,number];
export type Camera3D={x:number;z:number;zoom:number;yaw:number};
export type Viewport={width:number;height:number};
export type Motion={x:number;y:number};
export const DEFAULT_CAMERA:Camera3D={x:0,z:0,zoom:1,yaw:0};
const rad=Math.PI/180;
export const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export const sub=(a:Vec3,b:Vec3):Vec3=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
export const cross=(a:Vec3,b:Vec3):Vec3=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const dot=(a:Vec3,b:Vec3)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export function unit(v:Vec3):Vec3{const n=Math.hypot(...v)||1;return [v[0]/n,v[1]/n,v[2]/n]}
export function multiply(a:Float32Array,b:Float32Array){const out=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)out[c*4+r]+=a[k*4+r]*b[c*4+k];return out}
function lookAt(eye:Vec3,target:Vec3){
 const z=unit(sub(eye,target)),x=unit(cross([0,1,0],z)),y=cross(z,x);
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);
}
function perspective(aspect:number){const f=1/Math.tan(40*rad/2),near=.5,far=220,nf=1/(near-far);return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0])}
export function clampCamera(c:Camera3D):Camera3D{const zoom=clamp(c.zoom,.85,2.8),limit=zoom>=1?Math.min(11,(zoom-1)*12):0;return {zoom,yaw:clamp(c.yaw,-40,40),x:limit?clamp(c.x,-limit,limit):0,z:limit?clamp(c.z,-limit*.65,limit*.65):0}}
export function cameraMatrix(camera:Camera3D,v:Viewport,motion:Motion={x:0,y:0}){
 const c=clampCamera(camera),aspect=Math.max(1,v.width)/Math.max(1,v.height),distance=Math.max(33,51/aspect)/c.zoom;
 const pitch=(52-clamp(motion.x*2.2,-11,11))*rad,yaw=(c.yaw+clamp(motion.y*2.2,-11,11))*rad,target:Vec3=[c.x,.9,c.z];
 const eye:Vec3=[target[0]+distance*Math.cos(pitch)*Math.sin(yaw),target[1]+distance*Math.sin(pitch),target[2]+distance*Math.cos(pitch)*Math.cos(yaw)];
 return multiply(perspective(aspect),lookAt(eye,target));
}
export function project3D(p:Vec3,m:Float32Array,v:Viewport){
 const [x,y,z]=p,w=m[3]*x+m[7]*y+m[11]*z+m[15];
 const nx=(m[0]*x+m[4]*y+m[8]*z+m[12])/w,ny=(m[1]*x+m[5]*y+m[9]*z+m[13])/w,nz=(m[2]*x+m[6]*y+m[10]*z+m[14])/w;
 return {x:(nx+1)*v.width/2,y:(1-ny)*v.height/2,visible:w>0&&Math.abs(nx)<=1&&Math.abs(ny)<=1&&Math.abs(nz)<=1};
}
export function pan3D(c:Camera3D,dx:number,dy:number,v:Viewport):Camera3D{
 const scale=Math.max(33,51/(v.width/Math.max(1,v.height)))*.73/(v.height*c.zoom),a=c.yaw*rad;
 return clampCamera({...c,x:c.x-dx*scale*Math.cos(a)-dy*scale*1.25*Math.sin(a),z:c.z+dx*scale*Math.sin(a)-dy*scale*1.25*Math.cos(a)});
}
