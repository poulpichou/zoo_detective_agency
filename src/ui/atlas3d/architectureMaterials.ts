// Material indices 9–24 are architectural atlas cells, in row-major order.
// Repeat counts per local unit: details stay attached to rigid landmarks when moved.
export const ARCHITECTURE_ATLAS='/assets/maps/3d-architecture-materials.png';
export const ARCHITECTURE_SIZE=1024;
export const ARCHITECTURE_GRID=4;
export const MAT={stone:9,slate:10,timber:11,thatch:12,paving:13,metal:14,terracotta:15,brass:16,carvedStone:17,cliff:18,bamboo:19,plaster:20,bark:21,moss:22,cloth:23,panel:24} as const;
export const ARCHITECTURE_MATERIALS=[
 ['stone',.85,.85],['slate',1.15,1.15],['timber',.85,.65],['thatch',1.1,1.1],
 ['paving',1.4,1.4],['metal',.65,.65],['terracotta',1.15,1.15],['brass',.7,.7],
 ['carvedStone',.45,.45],['cliff',.6,.6],['bamboo',1.1,.65],['plaster',.6,.6],
 ['bark',.8,.65],['moss',.65,.65],['cloth',1,1],['panel',.7,.7]
] as const;
// Texture modulation deliberately preserves the authored city palette and baked face shading.
export const ARCHITECTURE_MEANS=[[0.781,0.541,0.285],[0.382,0.386,0.41],[0.678,0.388,0.135],[0.778,0.522,0.197],[0.571,0.439,0.324],[0.336,0.254,0.213],[0.678,0.307,0.154],[0.694,0.466,0.146],[0.839,0.677,0.466],[0.514,0.403,0.32],[0.545,0.467,0.114],[0.881,0.706,0.49],[0.421,0.263,0.165],[0.45,0.382,0.201],[0.513,0.147,0.124],[0.409,0.223,0.12]] as const;
export const ARCHITECTURE_GLSL=`
vec3 architecture(vec3 base,vec2 uv,float m){
 float cell=m-9.0;
 vec2 repeat=vec2(.8);vec3 mean=vec3(.5);
 ${ARCHITECTURE_MATERIALS.map(([,x,y],i)=>`if(abs(cell-${i.toFixed(1)})<.5){repeat=vec2(${x.toFixed(2)},${y.toFixed(2)});mean=vec3(${ARCHITECTURE_MEANS[i].map(v=>v.toFixed(3)).join(',')});}`).join('\n ')}
 vec2 tile=vec2(mod(cell,4.0),floor(cell/4.0));
 vec2 local=mirror(uv*repeat)*.92+.04;
 vec3 paint=texture2D(uArchitecture,(tile+local)*.25).rgb;
 // Relative pigment variation preserves the landmark palette and baked shading.
 vec3 ratio=paint/max(mean,vec3(.18));
 float strength=abs(m-17.0)<.5?.35:abs(m-18.0)<.5?.48:.82;
 return base*mix(vec3(1.0),clamp(ratio,vec3(.48),vec3(1.55)),strength);
}`;
