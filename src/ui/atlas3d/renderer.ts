import {assembleWorld} from './model';
import {assetUrl} from '../assetUrl';
import {STRIDE} from './mesh';
import {ARCHITECTURE_ATLAS,ARCHITECTURE_GLSL,ARCHITECTURE_SIZE} from './architectureMaterials';
import {bakeSurface,BAKED_SIZE,SURFACE_BOUNDS} from './terrainSurface';
export const VERTEX_SHADER=`attribute vec3 aPosition;attribute vec3 aColor;attribute vec2 aUV;attribute float aMaterial;
uniform mat4 uViewProjection;varying mediump vec3 vColor;varying mediump vec2 vUV;varying mediump float vMaterial;varying mediump vec2 vWorld;
void main(){vColor=aColor;vUV=aUV;vMaterial=aMaterial;vWorld=aPosition.xz;gl_Position=uViewProjection*vec4(aPosition,1.0);}`;
const b=SURFACE_BOUNDS;
export const FRAGMENT_SHADER=`precision mediump float;
varying mediump vec3 vColor;varying mediump vec2 vUV;varying mediump float vMaterial;varying mediump vec2 vWorld;
uniform sampler2D uTexture;uniform sampler2D uTerrain;uniform float uTerrainReady;uniform sampler2D uArchitecture;uniform float uArchitectureReady;
vec2 mirror(vec2 uv){return 1.0-abs(fract(uv*.5)*2.0-1.0);}
vec2 swatch(vec2 uv,vec2 quadrant){return mirror(uv)*.47+quadrant*.5+.015;}
${ARCHITECTURE_GLSL}
void main(){
 float m=floor(vMaterial+.5);
 if(m>8.5&&uArchitectureReady>.5){gl_FragColor=vec4(architecture(vColor,vUV,m),1.0);return;}
 float detail=m>8.5?(m>10.5&&m<12.5?2.0:1.0):m>7.5?1.0:m>5.5?3.0:m>3.5?0.0:m;
 float grain=texture2D(uTexture,swatch(vUV,vec2(mod(detail,2.0),floor(detail/2.0)))).r;
 vec3 color=vColor*(.64+.72*grain);
 vec2 q=(vWorld-vec2(${b.left.toFixed(1)},${b.top.toFixed(1)}))/vec2(${b.width.toFixed(1)},${b.depth.toFixed(1)});
 if(m>3.5&&m<5.5&&uTerrainReady>.5){
  vec3 paint=texture2D(uTerrain,q).rgb;color=mix(vColor,paint,.86)*(.84+.32*grain);
  if(m>4.5)color*=clamp(vColor.r/.47,.70,1.08);
 }
 if(m>5.5&&m<6.5){
  float a=sin(vWorld.x*.57+sin(vWorld.y*.21)*2.1),c=sin(vWorld.y*.86+vWorld.x*.41+sin(vWorld.x*.18)*1.8);
  float ripple=smoothstep(.73,.98,a*.56+c*.44);
  color=vColor*(.96+.045*a+.028*c)+vec3(.025,.042,.050)*ripple;
  if(uTerrainReady>.5&&q.x>0.0&&q.x<1.0&&q.y>0.0&&q.y<1.0){
   float d=texture2D(uTerrain,q).a,near=1.0-smoothstep(.05,.85,d);
   color=mix(color,vec3(.28,.69,.70),near*.65);
   float foam=(1.0-smoothstep(.025,.072,abs(d-.15-.023*a)))+.42*(1.0-smoothstep(.013,.04,abs(d-.35-.035*c)));
   color=mix(color,vec3(.87,.95,.89),min(.63,foam)*near);
  }
 }
 if(m>6.5&&m<7.5){
  if(uTerrainReady>.5){
   float d=texture2D(uTerrain,q).a;
   if(d>.23)discard;
   color=mix(color,vec3(.28,.69,.70),smoothstep(.035,.23,d));
  }
 }
 if((m>2.5&&m<3.5)||(m>6.5&&m<7.5))color*=.94+.07*sin(vWorld.x*2.2+vWorld.y*.74);
 if(m>7.5&&m<8.5){float strata=.94+.06*sin(vUV.y*12.0+sin(vWorld.x*2.0+vWorld.y*.8)*1.3);color=vColor*(.72+.52*grain)*strata;}
 // Architectural motifs use the existing grey grain texture and inexpensive local-coordinate patterns.
 if(m>8.5){
  vec2 uv=vUV;
  if(m<9.5|| (m>12.5&&m<13.5)||abs(m-22.0)<.5){
   vec2 pos=uv*vec2(m<9.5?5.0:7.0,m<9.5?7.0:7.0);
   pos.x+=.5*mod(floor(pos.y),2.0);vec2 cell=fract(pos);float joint=min(min(cell.x,1.0-cell.x),min(cell.y,1.0-cell.y));
   color=vColor*(.74+.46*grain)*mix(.82,1.0,smoothstep(.015,.10,joint));
  }else if(m<10.5||abs(m-15.0)<.5){vec2 tile=uv*vec2(8.0,12.0);tile.x+=.5*mod(floor(tile.y),2.0);float edge=min(fract(tile.x),fract(tile.y));color=vColor*(.77+.42*grain)*mix(.84,1.0,smoothstep(.02,.13,edge));}
  else if(m<11.5||abs(m-19.0)<.5||abs(m-21.0)<.5||abs(m-24.0)<.5){float seam=smoothstep(.025,.12,fract(uv.x*8.0));color=vColor*(.72+.50*grain)*mix(.83,1.0,seam);}
  else if(m<12.5){float braid=.89+.11*sin(uv.x*61.0+2.0*sin(uv.y*12.0));color=vColor*(.69+.53*grain)*braid;}
  else{color=vColor*(.82+.30*grain);}
 }
 gl_FragColor=vec4(color,1.0);
}`;
function shader(gl:WebGLRenderingContext,type:number,source:string){
 const result=gl.createShader(type);if(!result)throw new Error('Shader unavailable');
 gl.shaderSource(result,source);gl.compileShader(result);
 if(!gl.getShaderParameter(result,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(result);gl.deleteShader(result);throw new Error(message||'Shader compilation failed')}return result;
}
function readImage(path:string,maxSize=1024):Promise<{data:Uint8ClampedArray;size:number}>{
 return new Promise((resolve,reject)=>{
  const image=new Image();
  image.onerror=()=>reject(new Error('image unavailable'));
  image.onload=()=>{try{const canvas=document.createElement('canvas'),size=Math.min(maxSize,image.naturalWidth,image.naturalHeight);canvas.width=canvas.height=size;const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx||!size)throw new Error('image decode');ctx.drawImage(image,0,0,size,size);resolve({data:ctx.getImageData(0,0,size,size).data,size})}catch(e){reject(e)}};
  image.src=assetUrl(path);
 });
}
// Hysteresis prevents flickering between scenery meshes while pinch-zooming near the threshold.
export function overviewLOD(zoom:number,eco:boolean,wasOverview:boolean){return zoom<(eco?(wasOverview?2.85:2.45):(wasOverview?1.95:1.65))}
export type TextureState='loading'|'ready'|'simplified'|'error';
let bakedCache:Promise<Uint8Array>|undefined;
function terrainPixels(){
 if(!bakedCache)bakedCache=readImage('/assets/maps/3d-terrain-biomes-v2.png').catch(()=>readImage('/assets/maps/3d-terrain-biomes.webp')).then(({data,size})=>bakeSurface(data,size)).catch(e=>{bakedCache=undefined;throw e});
 return bakedCache;
}
export function createAtlasRenderer(canvas:HTMLCanvasElement,onTextures:(status:TextureState,detail?:string)=>void=()=>{}){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,powerPreference:'low-power'});
 if(!gl)throw new Error('WebGL unavailable');
 const program=gl.createProgram(),buffer=gl.createBuffer(),textures=[gl.createTexture(),gl.createTexture(),gl.createTexture()];let vs:WebGLShader|undefined,fs:WebGLShader|undefined,disposed=false;
 const dispose=()=>{disposed=true;if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);for(const t of textures)if(t)gl.deleteTexture(t)};
 try{
  if(!program||!buffer||textures.some(t=>!t))throw new Error('WebGL allocation failed');
  vs=shader(gl,gl.VERTEX_SHADER,VERTEX_SHADER);fs=shader(gl,gl.FRAGMENT_SHADER,FRAGMENT_SHADER);gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'WebGL link failed');
  const matrix=gl.getUniformLocation(program,'uViewProjection'),ready=gl.getUniformLocation(program,'uTerrainReady'),architectureReadyUniform=gl.getUniformLocation(program,'uArchitectureReady');
  if(!matrix||!ready||!architectureReadyUniform)throw new Error('WebGL uniforms unavailable');
  const {vertices,triangles,groups,sharedTriangles,overviewVertices}=assembleWorld(true),overview=overviewVertices!,overviewTriangles=overview.length/(STRIDE*3);
  // Shared world and both scenery levels in one buffer. The full view is contiguous; distant view uses two ranges.
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices.byteLength+overview.byteLength,gl.STATIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,vertices);gl.bufferSubData(gl.ARRAY_BUFFER,vertices.byteLength,overview);
  const attrs=[['aPosition',3,0],['aColor',3,12],['aUV',2,24],['aMaterial',1,32]].map(([name,count,offset])=>({location:gl.getAttribLocation(program,String(name)),count:Number(count),offset:Number(offset)}));
  if(attrs.some(a=>a.location<0))throw new Error('WebGL attributes unavailable');
  const samplers=['uTexture','uTerrain','uArchitecture'].map(name=>gl.getUniformLocation(program,name));if(samplers.some(s=>!s))throw new Error('WebGL texture uniform unavailable');
  const bind=(i:number)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i])};
  const drain=()=>{for(let i=0;i<8&&gl.getError()!==gl.NO_ERROR;i++){}};
  const upload=(i:number,size:number,data:Uint8Array|Uint8ClampedArray)=>{
   drain();bind(i);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   const err=gl.getError();if(err!==gl.NO_ERROR)throw new Error('GPU '+err);
   // Mipmapping is optional: if unsupported, linear filtering remains complete.
   if(size>1&&(size&(size-1))===0){gl.generateMipmap(gl.TEXTURE_2D);if(gl.getError()===gl.NO_ERROR)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
  };
  for(let i=0;i<textures.length;i++)upload(i,1,new Uint8Array([128,128,128,255]));
  let latest:Float32Array|undefined,latestOverview=false,terrainReady=false,architectureReady=false;
  let terrainStatus:TextureState='loading',terrainDetail='',archDetail='Arch…';
  const report=()=>onTextures(terrainStatus,[archDetail,terrainDetail].filter(Boolean).join(' · '));
  const reportTerrain=(status:TextureState,detail='')=>{terrainStatus=status;terrainDetail=detail;report()};
  function draw(viewProjection:Float32Array,useOverview=latestOverview){
   latest=viewProjection;latestOverview=useOverview;gl!.useProgram(program);gl!.bindBuffer(gl!.ARRAY_BUFFER,buffer);
   for(const a of attrs){gl!.enableVertexAttribArray(a.location);gl!.vertexAttribPointer(a.location,a.count,gl!.FLOAT,false,STRIDE*4,a.offset)}
   for(let i=0;i<textures.length;i++){bind(i);gl!.uniform1i(samplers[i],i)}
   gl!.uniform1f(ready,terrainReady?1:0);gl!.uniform1f(architectureReadyUniform,architectureReady?1:0);gl!.enable(gl!.DEPTH_TEST);gl!.clearColor(.22,.49,.60,1);gl!.viewport(0,0,canvas.width,canvas.height);gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT);gl!.uniformMatrix4fv(matrix,false,viewProjection);if(useOverview){gl!.drawArrays(gl!.TRIANGLES,0,sharedTriangles*3);gl!.drawArrays(gl!.TRIANGLES,triangles*3,overviewTriangles*3)}
   else gl!.drawArrays(gl!.TRIANGLES,0,triangles*3);
   return useOverview?sharedTriangles+overviewTriangles:triangles;
  }
  report();
  void (async()=>{
   for(const maxSize of [ARCHITECTURE_SIZE,ARCHITECTURE_SIZE/2]){
    try{const {data,size}=await readImage(ARCHITECTURE_ATLAS,maxSize);if(disposed)return;upload(2,size,data);architectureReady=true;archDetail='Arch '+size+'px';report();if(latest)draw(latest);return}catch{if(disposed)return}
   }
   archDetail='Arch fallback';report();
  })();
  void readImage('/assets/maps/3d-materials.webp').then(({data,size})=>{if(disposed)return;try{upload(0,size,data);if(latest)draw(latest)}catch{/* optional micro-grain */}}).catch(()=>{});
  void terrainPixels().then(data=>{
   if(disposed)return;
   try{upload(1,BAKED_SIZE,data);terrainReady=true;reportTerrain('ready')}
   catch(error){
    try{
     const size=BAKED_SIZE/2,small=new Uint8Array(size*size*4);
     for(let z=0;z<size;z++)for(let x=0;x<size;x++){const i=(z*2*BAKED_SIZE+x*2)*4;small.set(data.subarray(i,i+4),(z*size+x)*4)}
     upload(1,size,small);terrainReady=true;reportTerrain('ready','512px');
    }catch{
    // If the phone cannot upload the texture, use its RGB colors at mesh vertices as a visible, less detailed fallback.
    for(let i=0;i<vertices.length;i+=STRIDE){const material=vertices[i+8];if(material!==4&&material!==5)continue;const x=Math.max(0,Math.min(BAKED_SIZE-1,Math.floor((vertices[i]-b.left)/b.width*BAKED_SIZE))),z=Math.max(0,Math.min(BAKED_SIZE-1,Math.floor((vertices[i+2]-b.top)/b.depth*BAKED_SIZE))),k=(z*BAKED_SIZE+x)*4;for(let c=0;c<3;c++)vertices[i+3+c]=data[k+c]/255*.86+vertices[i+3+c]*.14}
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferSubData(gl.ARRAY_BUFFER,0,vertices);reportTerrain('simplified',String(error));
    }
   }
   if(latest)draw(latest);
  }).catch(error=>{if(!disposed)reportTerrain('error',String(error))});
  return {triangles,overviewTriangles:sharedTriangles+overviewTriangles,groups,vertexBytes:vertices.byteLength+overview.byteLength,draw,dispose};
 }catch(error){dispose();throw error}
}
