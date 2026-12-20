type Anchor={id:string;name:string;x:number;y:number;visible:boolean;priority:number};
type Rect={x:number;y:number;w:number;h:number};
export type LabelSlots=Record<string,number>;
const hit=(a:Rect,b:Rect)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const expand=(r:Rect,p:number):Rect=>({x:r.x-p,y:r.y-p,w:r.w+2*p,h:r.h+2*p});
export function labelDetail(zoom:number,previous:boolean){return previous?zoom>=1.12:zoom>=1.25}
// Stable screen-side assignments survive tiny camera movements, including temporary occlusion.
export function stableAtlasLabels(anchors:readonly Anchor[],width:number,height:number,previous:LabelSlots={},shown:Record<string,Rect>={},detail=true){
 const visible=anchors.filter(p=>p.visible&&p.y>40&&p.y<height-20&&p.x>12&&p.x<width-12);
 const pins=visible.map(p=>({id:p.id,box:{x:p.x-7,y:p.y-7,w:14,h:14}}));
 const occupied:Rect[]=[];
 occupied.push({x:0,y:0,w:width,h:40},{x:0,y:height-40,w:115,h:40},{x:width-100,y:height-170,w:100,h:170});
 const boxes:Record<string,Rect>={},slots={...previous};
 for(const p of [...visible].sort((a,b)=>b.priority-a.priority||Number(!!shown[b.id])-Number(!!shown[a.id])||a.id.localeCompare(b.id))){
  if(!detail&&p.priority<2)continue;
  const w=Math.max(36,p.name.length*6.1+10),h=19;
  const candidates=[{x:p.x-w/2,y:p.y-28,w,h},{x:p.x+9,y:p.y-h/2,w,h},{x:p.x-w/2,y:p.y+9,w,h},{x:p.x-w-9,y:p.y-h/2,w,h}];
  // A new/reappearing label needs a quiet margin; an existing label stays until it actually collides.
  const margin=shown[p.id]||p.priority>=2?0:3,preferred=slots[p.id],order=preferred===undefined||p.priority===3?[0,1,2,3].sort((a,b)=>Number(b===preferred)-Number(a===preferred)):[preferred];
  const slot=order.find(i=>{const r=expand(candidates[i],margin);return r.x>3&&r.x+r.w<width-3&&r.y>40&&r.y+r.h<height-3&&!occupied.some(o=>hit(r,o))&&!pins.some(q=>hit(q.id===p.id?candidates[i]:r,q.box))});
  if(slot!==undefined){boxes[p.id]=candidates[slot];slots[p.id]=slot;occupied.push(candidates[slot])}
 }
 return {boxes,slots};
}
export function layoutAtlasLabels(anchors:readonly Anchor[],width:number,height:number){return stableAtlasLabels(anchors,width,height).boxes}
