import type {Size} from './mapCamera';
import type {Tilt,ReliefIntensity} from './mapTilt';
export type DepthPatch={id:string;x:number;y:number;width:number;height:number;depth:number;kind:'cloud'|'terrain'|'foreground'};
// Rectangles use the same normalized padded panorama as the atlas pins. A positive depth
// brings a feature toward the viewer; negative depth makes the painted sky recede.
export const depthPatches:readonly DepthPatch[]=[
 {id:'west-clouds',x:.055,y:.052,width:.25,height:.105,depth:-1.25,kind:'cloud'},
 {id:'east-clouds',x:.695,y:.053,width:.25,height:.112,depth:-1.25,kind:'cloud'},
 {id:'snow-peaks',x:.267,y:.055,width:.405,height:.245,depth:.9,kind:'terrain'},
 {id:'mine',x:.06,y:.095,width:.25,height:.236,depth:.75,kind:'terrain'},
 {id:'capital',x:.062,y:.278,width:.275,height:.26,depth:.85,kind:'terrain'},
 {id:'valley-villages',x:.32,y:.265,width:.26,height:.27,depth:.4,kind:'terrain'},
 {id:'desert-palace',x:.765,y:.24,width:.18,height:.2,depth:.65,kind:'terrain'},
 {id:'jungle-canopy',x:.472,y:.43,width:.474,height:.335,depth:1.2,kind:'foreground'},
 {id:'pirate-island',x:.055,y:.635,width:.25,height:.25,depth:1.1,kind:'foreground'},
 {id:'underwater-domes',x:.618,y:.712,width:.326,height:.205,depth:.85,kind:'foreground'}
];
export const waterPatches=[
 {id:'west-water',x:.057,y:.598,width:.105,height:.038},
 {id:'island-water',x:.305,y:.855,width:.075,height:.035},
 {id:'south-water',x:.54,y:.895,width:.085,height:.04}
] as const;
export function depthOffset(depth:number,tilt:Tilt,frame:Size,intensity:ReliefIntensity='strong'){
 const gain=(intensity==='strong'?Math.max(1.8,Math.min(2.7,frame.width/650)):Math.max(.65,Math.min(1.2,frame.width/1300)))*depth;
 return {x:tilt.y*gain,y:tilt.x*gain};
}
// Smooth depth field: each painted region blends into its neighbours instead of
// showing a second copy of the original artwork. Values are encoded in RGBA bytes.
const smooth=(t:number)=>t*t*(3-2*t);
export function sampleDepth(x:number,y:number){
 let depth=0,cloud=0;
 for(const p of depthPatches){
  const radius=Math.hypot((x-p.x-p.width/2)/(p.width/2),(y-p.y-p.height/2)/(p.height/2));
  const weight=smooth(Math.max(0,Math.min(1,(1-radius)/.5)));
  depth+=(p.depth-depth)*weight;
  if(p.kind==='cloud')cloud=Math.max(cloud,weight);
  else cloud*=1-weight;
 }
 return {depth,cloud};
}
export function makeDepthTexture(width=256,height=144){
 const bytes=new Uint8Array(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const p=sampleDepth((x+.5)/width,(y+.5)/height),i=(y*width+x)*4;
  bytes[i]=Math.round(128+80*p.depth);bytes[i+1]=Math.round(255*p.cloud);bytes[i+3]=255;
 }
 return {width,height,bytes};
}
