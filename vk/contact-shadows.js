(()=>{"use strict";const x=THREE,R=new Map,Y=43,S=.61,G=(t,n,i)=>Math.max(n,Math.min(i,t)),L=new x.Vector4(0,0,1,1),j=new x.Vector4(0,0,1,1),C=new x.Vector2,H={value:null};function I(t){L.set(t.bed.position.x,t.bed.position.z,((t.bed.userData.W||5)+.908)/5.908,((t.bed.userData.H||5)+.908)/5.908),j.set(t.green.position.x,t.green.position.z,t.green.scale.x,t.green.scale.z);const n=t.bed.userData;C.set((n.shadowW||0)*t.bed.scale.x,(n.shadowH||0)*t.bed.scale.z),H.value=n.shadowMask||null}function O(t,n,i,u){const s=n+"x"+i+":"+t.map(e=>e.join(",")).sort().join(";");let l=R.get(s);if(l)return l;const d=n+2*S,v=i+2*S,a=Math.ceil(Y*d),f=Math.ceil(Y*v),M=document.createElement("canvas");M.width=a,M.height=f;const c=M.getContext("2d",{willReadFrequently:!0});c.setTransform(a/d,0,0,f/v,(.5+S)*a/d,(.5+S)*f/v);const y=u.map((e,o)=>{const r=u[(o+u.length-1)%u.length],m=u[(o+1)%u.length],T=Math.sign(r[0]-e[0]),D=Math.sign(r[1]-e[1]),F=Math.sign(m[0]-e[0]),V=Math.sign(m[1]-e[1]),A=T*V-D*F<0?.194:.146;return[e[0]+A*T,e[1]+A*D,...e,e[0]+A*F,e[1]+A*V]});c.fillStyle="#fff",c.beginPath();for(let e=0;e<y.length;e++){let[o,r,m,T,D,F]=y[e];e?c.lineTo(o,r):c.moveTo(o,r),c.quadraticCurveTo(m,T,D,F)}c.closePath(),c.fill();const g=c.getImageData(0,0,a,f).data,p=a*f,w=new Uint8Array(p),h=new Float32Array(p),U=new Uint8Array(p);for(let e=0;e<p;e++)w[e]=g[e*4+3]>127?1:0;const k=Math.SQRT2;for(let e=0;e<p;e++)h[e]=999;for(let e=1;e<f-1;e++)for(let o=1;o<a-1;o++){let r=e*a+o,m=w[r];(w[r-1]!==m||w[r+1]!==m||w[r-a]!==m||w[r+a]!==m)&&(h[r]=.5)}for(let e=1;e<f;e++)for(let o=1;o<a-1;o++){let r=e*a+o;h[r]=Math.min(h[r],h[r-1]+1,h[r-a]+1,h[r-a-1]+k,h[r-a+1]+k)}for(let e=f-2;e>=0;e--)for(let o=a-2;o>=1;o--){let r=e*a+o;h[r]=Math.min(h[r],h[r+1]+1,h[r+a]+1,h[r+a+1]+k,h[r+a-1]+k)}for(let e=0;e<p;e++)U[e]=Math.round(255*G(.5+(w[e]?-1:1)*h[e]/Y,0,1));const z=new Uint8Array(p*4);for(let e=0;e<p;e++){const o=e*4;z[o]=z[o+1]=z[o+2]=U[e],z[o+3]=255}const b=new x.DataTexture(z,a,f,x.RGBAFormat);b.minFilter=b.magFilter=x.LinearFilter,b.generateMipmaps=!1,b.needsUpdate=!0;let W=[],_=[],B=[],E=[];for(let e=0;e<3;e++){let o=e*4;for(const[r,m]of[[0,0],[0,1],[1,1],[1,0]])W.push((r-.5)*d,0,(m-.5)*v),_.push(r,m),B.push(e);E.push(o,o+1,o+2,o,o+2,o+3)}const q=new x.BufferGeometry;for(const[e,o,r]of[["position",W,3],["uv",_,2],["receiver",B,1]])q.setAttribute(e,new x.Float32BufferAttribute(o,r));return q.setIndex(E),q.userData.contactShared=!0,l={tex:b,geo:q},R.set(s,l),l}const N=`attribute float receiver;
uniform float planeMode; uniform float lift; uniform float size; uniform float footY; uniform float fade;
varying vec2 coord;varying vec2 xz;varying float which;varying float hLift;
void main(){
 coord=uv; which=receiver; vec4 w=modelMatrix*vec4(position,1.);
 float floorY=receiver<.5?-.141:(receiver<1.5?.277:.209);
 // The ground contact is transformed with the cat on this frame, never with a delayed camera/light.
 float h=clamp(footY-floorY+lift,0.,1.4);
 w.xz+=vec2(.115,-.075)*size+vec2(.28,-.19)*h;
 w.y=floorY;xz=w.xz;hLift=h/max(size,.35);
 if(planeMode<3.5 && abs(receiver-planeMode)>.25){gl_Position=vec4(3.,3.,3.,1.);return;}
 gl_Position=projectionMatrix*viewMatrix*w;
}`,Q=`uniform sampler2D field;uniform float planeMode;uniform float fade;uniform vec3 ink;uniform vec4 tray;uniform vec4 mat;uniform vec2 trayShape;uniform sampler2D trayShapeMask;
varying vec2 coord;varying vec2 xz;varying float which;varying float hLift;
float rect(vec2 p,vec2 a,float r){vec2 q=abs(p)-(a-vec2(r));return length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-r;}
void main(){
 if(planeMode>3.5){bool inTray=rect((xz-tray.xy)/tray.zw,vec2(2.954),.56)<0.;
 if(trayShape.x>0.){
  vec2 q=(xz-tray.xy)/trayShape+.5;
  inTray=q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&texture2D(trayShapeMask,vec2(q.x,1.-q.y)).a>=.5;
 }
 bool inMat=rect((xz-mat.xy)/mat.zw,vec2(2.775,2.300),.62)<0.;
 if((which<.5&&(inTray||inMat))||(which>.5&&which<1.5&&!inTray)||(which>1.5&&!inMat))discard;}
 float d=texture2D(field,coord).r-.5;
 float h=clamp(hLift,0.,1.4);float broad=(1.-smoothstep(-.166-.087*h,.245+.16*h,d))*.268;
 float seam=(1.-smoothstep(-.10-.09*h,.083+.16*h,d))*.224;
 float a=(broad+seam)*fade/(1.+1.67*h);if(a<.003)discard;
 gl_FragColor=vec4(ink,a);
 #include <colorspace_fragment>
}`;function X(t,n,i,u){let{tex:s,geo:l}=O(t,n,i,u);const d={field:{value:s},planeMode:{value:2},ink:{value:new x.Color("#584338")},fade:{value:1},lift:{value:0},size:{value:1},footY:{value:.17},tray:{value:L},mat:{value:j},trayShape:{value:C},trayShapeMask:H},v=new x.ShaderMaterial({vertexShader:N,fragmentShader:Q,uniforms:d,transparent:!0,depthWrite:!1,toneMapped:!1}),a=new x.Mesh(l,v);return a.name="Rounded footprint • receiver contact",a.position.set((n-1)/2,0,(i-1)/2),a.renderOrder=.2,a.frustumCulled=!1,a}function P(t,n,i,u,s,l,d,v){let a=(t-s.x)/s.z,f=(n-s.y)/s.w,M=(i+v)/s.z,c=(u+v)/s.w;if(Math.abs(a)-M>l||Math.abs(f)-c>d)return 0;const y=Math.abs(a)+M-l+.64,g=Math.abs(f)+c-d+.64;return Math.hypot(Math.max(0,y),Math.max(0,g))+Math.min(0,Math.max(y,g))<.64?2:1}function Z(t,n=!1){const i=t.root.scale.x,u=t.root.position.y,s=t.shadow,l=s.material.uniforms,d=(Math.max(0,t.carry?.castLift??t.carry?.l??0)+(t.model.visible?Math.max(0,t.model.position.y):0))*i;if(l.size.value=i,l.footY.value=u,l.lift.value=d,n){l.planeMode.value=2;return}const v=t.root.position.x+s.position.x*i,a=t.root.position.z+s.position.z*i,f=(t.w*.5+.42)*i,M=(t.h*.5+.42)*i,c=.11+.32*(d+Math.max(0,u+.146)),y=P(v,a,f,M,L,2.954,2.954,c),g=P(v,a,f,M,j,2.775,2.3,c);l.planeMode.value=C.x>0&&y?4:y===2?1:g===2?2:!y&&!g?0:4}function J(t,n){t.shadow.material.uniforms.fade.value=1-n,t.shadow.visible=n<.998}window.MurmShadows=Object.freeze({make:X,layout:I,follow:Z,sleep:J})})();
