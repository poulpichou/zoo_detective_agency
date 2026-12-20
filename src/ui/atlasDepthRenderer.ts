import {depthOffset,makeDepthTexture} from './atlasDepth';
import type {Size} from './mapCamera';
import type {Tilt,ReliefIntensity} from './mapTilt';
const vertex=`attribute vec2 a_position;
varying vec2 v_uv;
void main(){gl_Position=vec4(a_position,0.,1.);v_uv=vec2((a_position.x+1.)*.5,(1.-a_position.y)*.5);}`;
const fragment=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v_uv;
uniform sampler2D u_art,u_depth;
uniform vec2 u_shift;
uniform float u_cloud;
void main(){
 vec2 field=texture2D(u_depth,v_uv).rg;
 float depth=(field.r*255.-128.)/80.;
 vec2 uv=v_uv-depth*u_shift-vec2(field.g*u_cloud,0.);
 gl_FragColor=texture2D(u_art,clamp(uv,vec2(0.),vec2(1.)));
}`;
export function createDepthRenderer(canvas:HTMLCanvasElement,image:HTMLImageElement){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
 if(!gl)return null;
 const shader=(type:number,source:string)=>{
  const result=gl.createShader(type);if(!result)throw Error('Map shader unavailable');
  gl.shaderSource(result,source);gl.compileShader(result);if(!gl.getShaderParameter(result,gl.COMPILE_STATUS)){gl.deleteShader(result);throw Error('Map shader failed')}
  return result;
 };
 const program=gl.createProgram();if(!program)return null;
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null}
 gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const texture=(unit:number,name:string)=>{
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program,name),unit);return t;
 };
 const art=texture(0,'u_art');gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
 const map=makeDepthTexture(),field=texture(1,'u_depth');gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,map.width,map.height,0,gl.RGBA,gl.UNSIGNED_BYTE,map.bytes);
 const shift=gl.getUniformLocation(program,'u_shift'),cloud=gl.getUniformLocation(program,'u_cloud');let checked=false;
 return {
  draw(frame:Size,tilt:Tilt,phase:number,intensity:ReliefIntensity){
   if(gl.isContextLost()||frame.width<=0||frame.height<=0)return false;
   const scale=Math.min(window.devicePixelRatio||1,2048/frame.width,1152/frame.height);
   const width=Math.max(1,Math.round(frame.width*scale)),height=Math.max(1,Math.round(frame.height*scale));
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height)}
   else gl.viewport(0,0,width,height);
   const d=depthOffset(1,tilt,frame,intensity);
   gl.uniform2f(shift,d.x/frame.width,d.y/frame.height);gl.uniform1f(cloud,Math.sin(phase)*2.4/frame.width);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!checked){checked=true;return gl.getError()===gl.NO_ERROR}return true;
  },
  dispose(){gl.deleteTexture(art);gl.deleteTexture(field);gl.deleteBuffer(buffer);gl.deleteProgram(program)}
 };
}
