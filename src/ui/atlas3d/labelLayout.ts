type Anchor={id:string;name:string;x:number;y:number;visible:boolean;priority:number};
type Rect={x:number;y:number;w:number;h:number};
const hit=(a:Rect,b:Rect)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
export function layoutAtlasLabels(anchors:readonly Anchor[],width:number,height:number){
 const visible=anchors.filter(p=>p.visible&&p.y>40&&p.y<height-20&&p.x>12&&p.x<width-12);
 const occupied:Rect[]=visible.map(p=>({x:p.x-7,y:p.y-7,w:14,h:14}));
 occupied.push({x:0,y:0,w:width,h:40},{x:0,y:height-40,w:115,h:40},{x:width-100,y:height-170,w:100,h:170});
 const out:Record<string,Rect>={};
 for(const p of [...visible].sort((a,b)=>b.priority-a.priority)){
  const w=Math.max(36,p.name.length*6.1+10),h=19;
  const candidates=[{x:p.x-w/2,y:p.y-28,w,h},{x:p.x+9,y:p.y-h/2,w,h},{x:p.x-w/2,y:p.y+9,w,h},{x:p.x-w-9,y:p.y-h/2,w,h}];
  const box=candidates.find(r=>r.x>3&&r.x+r.w<width-3&&r.y>40&&r.y+r.h<height-3&&!occupied.some(o=>hit(r,o)));
  if(box){occupied.push(box);out[p.id]=box}
 }
 return out;
}
