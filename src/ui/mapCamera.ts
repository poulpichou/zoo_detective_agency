export const MAP_WIDTH=1872,MAP_HEIGHT=1053;
export type Point={x:number;y:number};
export type Size={width:number;height:number};
export type Camera={zoom:number;x:number;y:number};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
const fit=(v:Size)=>Math.min(v.width/MAP_WIDTH,v.height/MAP_HEIGHT);
export const defaultZoom=(v:Size)=>Math.max(2,Math.max(v.width/MAP_WIDTH,v.height/MAP_HEIGHT)/fit(v));
export const maximumZoom=(v:Size)=>Math.max(5,defaultZoom(v));
export function mapFrame(c:Camera,v:Size){
 const scale=fit(v)*c.zoom,width=MAP_WIDTH*scale,height=MAP_HEIGHT*scale;
 return {width,height,left:v.width/2-c.x*width,top:v.height/2-c.y*height};
}
export function clampCamera(c:Camera,v:Size):Camera{
 const zoom=clamp(c.zoom,1,maximumZoom(v)),f=mapFrame({...c,zoom},v);
 const x=Math.min(.5,v.width/(2*f.width)),y=Math.min(.5,v.height/(2*f.height));
 return {zoom,x:clamp(c.x,x,1-x),y:clamp(c.y,y,1-y)};
}
export function initialCamera(v:Size,point:Point={x:.5,y:.5}):Camera{return clampCamera({zoom:defaultZoom(v),...point},v)}
export function panCamera(c:Camera,v:Size,delta:Point):Camera{
 const f=mapFrame(c,v);return clampCamera({...c,x:c.x-delta.x/f.width,y:c.y-delta.y/f.height},v);
}
export function zoomCamera(c:Camera,v:Size,factor:number,from:Point,to:Point=from):Camera{
 const f=mapFrame(c,v),zoom=clamp(c.zoom*factor,1,maximumZoom(v)),next=mapFrame({...c,zoom},v);
 const x=c.x+(from.x-v.width/2)/f.width-(to.x-v.width/2)/next.width;
 const y=c.y+(from.y-v.height/2)/f.height-(to.y-v.height/2)/next.height;
 return clampCamera({zoom,x,y},v);
}
export const midpoint=(a:Point,b:Point):Point=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
export const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);
type Rect={left:number;right:number;top:number;bottom:number};
const overlaps=(a:Rect,b:Rect)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
export type LabelCity={id:string;name:string;x:number;y:number;priority:number};
export type LabelPosition={side:'above'|'below'|'left'|'right';width:number};
// Place screen-size labels without obscuring nearby city pins or each other. Unplaced labels appear when zoomed in.
export function placeLabels(cities:LabelCity[],camera:Camera,viewport:Size):Record<string,LabelPosition>{
 const f=mapFrame(camera,viewport),points=cities.map(c=>({...c,px:f.left+c.x*f.width,py:f.top+c.y*f.height})).filter(p=>p.px>=0&&p.px<=viewport.width&&p.py>=0&&p.py<=viewport.height);
 const pins=points.map(p=>({id:p.id,left:p.px-11,right:p.px+11,top:p.py-11,bottom:p.py+11}));
 const compact=viewport.height<=310,used:Rect[]=[{left:viewport.width-56,right:viewport.width,top:44,bottom:94},{left:viewport.width-(compact?98:56),right:viewport.width,top:viewport.height-(compact?100:188),bottom:viewport.height}],result:Record<string,LabelPosition>={};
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
