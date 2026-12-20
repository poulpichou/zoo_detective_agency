import {atlasArtwork} from '../world/atlasLayout';
import {MAX_TILT,unprojectTilt,projectTilt,type Tilt,type ReliefIntensity} from './mapTilt';
export const MAP_WIDTH=atlasArtwork.width,MAP_HEIGHT=atlasArtwork.height;
export type Point={x:number;y:number};
export type Size={width:number;height:number};
export type Camera={zoom:number;x:number;y:number};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
// Reserve actual painted pixels for every supported sensor angle, never synthesize an edge.
const paddingCache=new WeakMap<Size,Partial<Record<ReliefIntensity,Point>>>();
export function cameraPadding(v:Size,intensity:ReliefIntensity='strong'):Point{
 const cached=paddingCache.get(v)??{};if(cached[intensity])return cached[intensity]!;
 let x=0,y=0;
 for(let i=0;i<64;i++){const a=i*Math.PI/32,t={x:MAX_TILT*Math.cos(a),y:MAX_TILT*Math.sin(a)};
  for(const p of [{x:0,y:0},{x:v.width,y:0},{x:0,y:v.height},{x:v.width,y:v.height}]){
   const q=unprojectTilt(p,v,t,intensity);x=Math.max(x,-q.x,q.x-v.width);y=Math.max(y,-q.y,q.y-v.height);
  }
 }
 const result={x:Math.ceil(x+5),y:Math.ceil(y+5)};cached[intensity]=result;paddingCache.set(v,cached);return result;
}
const fit=(v:Size,intensity:ReliefIntensity)=>{const p=cameraPadding(v,intensity);return Math.max((v.width+2*p.x)/MAP_WIDTH,(v.height+2*p.y)/MAP_HEIGHT)};

export const defaultZoom=(v:Size,intensity:ReliefIntensity='strong')=>Math.max(2,Math.max(v.width/MAP_WIDTH,v.height/MAP_HEIGHT)/fit(v,intensity));
export const maximumZoom=(v:Size,intensity:ReliefIntensity='strong')=>Math.max(5,defaultZoom(v,intensity));
export function mapFrame(c:Camera,v:Size,intensity:ReliefIntensity='strong'){
 const scale=fit(v,intensity)*c.zoom,width=MAP_WIDTH*scale,height=MAP_HEIGHT*scale;
 return {width,height,left:v.width/2-c.x*width,top:v.height/2-c.y*height};
}
export function clampCamera(c:Camera,v:Size,intensity:ReliefIntensity='strong'):Camera{
 const zoom=clamp(c.zoom,1,maximumZoom(v,intensity)),f=mapFrame({...c,zoom},v,intensity);
 const p=cameraPadding(v,intensity),x=Math.min(.5,(v.width/2+p.x)/f.width),y=Math.min(.5,(v.height/2+p.y)/f.height);
 return {zoom,x:clamp(c.x,x,1-x),y:clamp(c.y,y,1-y)};
}
export function initialCamera(v:Size,point:Point={x:.5,y:.5},intensity:ReliefIntensity='strong'):Camera{return clampCamera({zoom:defaultZoom(v,intensity),...point},v,intensity)}
export function panCamera(c:Camera,v:Size,delta:Point,intensity:ReliefIntensity='strong'):Camera{
 const f=mapFrame(c,v,intensity);return clampCamera({...c,x:c.x-delta.x/f.width,y:c.y-delta.y/f.height},v,intensity);
}
export function zoomCamera(c:Camera,v:Size,factor:number,from:Point,to:Point=from,intensity:ReliefIntensity='strong'):Camera{
 const f=mapFrame(c,v,intensity),zoom=clamp(c.zoom*factor,1,maximumZoom(v,intensity)),next=mapFrame({...c,zoom},v,intensity);
 const x=c.x+(from.x-v.width/2)/f.width-(to.x-v.width/2)/next.width;
 const y=c.y+(from.y-v.height/2)/f.height-(to.y-v.height/2)/next.height;
 return clampCamera({zoom,x,y},v,intensity);
}
// Reframe only when needed; retain as much local detail as possible.
export function fitRouteCamera(c:Camera,v:Size,points:Point[],tilt:Tilt,intensity:ReliefIntensity):Camera{
 if(points.length<2)return c;
 const f=mapFrame(c,v,intensity),inside=points.every(p=>{const q=projectTilt({x:f.left+p.x*f.width,y:f.top+p.y*f.height},v,tilt,intensity);return q.x>=24&&q.x<=v.width-58&&q.y>=46&&q.y<=v.height-24});
 if(inside)return c;
 const left=Math.min(...points.map(p=>p.x)),right=Math.max(...points.map(p=>p.x)),top=Math.min(...points.map(p=>p.y)),bottom=Math.max(...points.map(p=>p.y)),base=mapFrame({zoom:1,x:.5,y:.5},v,intensity);
 const zoom=clamp(Math.min(c.zoom,(v.width-115)/Math.max(1,(right-left)*base.width),(v.height-115)/Math.max(1,(bottom-top)*base.height)),1,c.zoom);
 return clampCamera({zoom,x:(left+right)/2,y:(top+bottom)/2},v,intensity);
}
export function interpolateCamera(a:Camera,b:Camera,t:number,v:Size,intensity:ReliefIntensity='strong'):Camera{
 const p=clamp(t,0,1),e=p*p*(3-2*p);
 return clampCamera({zoom:a.zoom+(b.zoom-a.zoom)*e,x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e},v,intensity);
}
export const midpoint=(a:Point,b:Point):Point=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
export const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);
type Rect={left:number;right:number;top:number;bottom:number};
const overlaps=(a:Rect,b:Rect)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
export type LabelCity={id:string;name:string;x:number;y:number;priority:number};
export type LabelPosition={side:'above'|'below'|'left'|'right';width:number};
// Place screen-size labels without obscuring nearby city pins or each other. Unplaced labels appear when zoomed in.
export function placeLabels(cities:LabelCity[],camera:Camera,viewport:Size,intensity:ReliefIntensity='strong'):Record<string,LabelPosition>{
 const f=mapFrame(camera,viewport,intensity),points=cities.map(c=>({...c,px:f.left+c.x*f.width,py:f.top+c.y*f.height})).filter(p=>p.px>=0&&p.px<=viewport.width&&p.py>=0&&p.py<=viewport.height);
 const pins=points.map(p=>({id:p.id,left:p.px-11,right:p.px+11,top:p.py-11,bottom:p.py+11}));
 const compact=viewport.height<=310,used:Rect[]=[{left:viewport.width-56,right:viewport.width,top:44,bottom:94},{left:viewport.width-(compact?98:56),right:viewport.width,top:viewport.height-(compact?122:232),bottom:viewport.height}],result:Record<string,LabelPosition>={};
 for(const p of [...points].sort((a,b)=>b.priority-a.priority)){
  const width=Math.max(42,Math.ceil(p.name.length*6.7+12)),half=width/2;
  const options:{side:LabelPosition['side'];rect:Rect}[]=[
   {side:'below',rect:{left:p.px-half,right:p.px+half,top:p.py+13,bottom:p.py+31}},
   {side:'above',rect:{left:p.px-half,right:p.px+half,top:p.py-31,bottom:p.py-13}},
   {side:'right',rect:{left:p.px+13,right:p.px+13+width,top:p.py-9,bottom:p.py+9}},
   {side:'left',rect:{left:p.px-13-width,right:p.px-13,top:p.py-9,bottom:p.py+9}}
  ];
  const selected=options.find(({rect:r})=>r.left>=3&&r.right<=viewport.width-3&&r.top>=44&&r.bottom<=viewport.height-3&&!used.some(u=>overlaps(r,u))&&!pins.some(pin=>pin.id!==p.id&&overlaps(r,pin)));
  if(selected){used.push(selected.rect);result[p.id]={side:selected.side,width};}
 }
 return result;
}
