(()=>{"use strict";const u=window.THREE,W=window.PlushRoom,M="candy-cane";if(!u||!W||!["comic","candy-cane"].includes(M))return;const m=M==="comic",_=window.LapoBoardState={id:M,applied:!1,build:"comic-candy-02",loops:0,triangles:0,shape:!1},A="#302137",p=l=>"vec3("+new u.Color(l).toArray().map(e=>e.toFixed(5)).join(",")+")";function E(l){const e=l.geometry,a=e.attributes.position,s=l.name.toLowerCase();if(/unavailable/.test(s))return"hole";if(/playable/.test(s)||a&&e.index&&e.attributes.color&&a.count%4===0&&e.index.count===a.count*1.5&&Math.abs(a.getY(0)-.273)<.001)return"tile";if(/rail/.test(s))return"rail";if(/rebate/.test(s))return"inner";if(/shell/.test(s))return"base";e.boundingBox||e.computeBoundingBox();const r=e.boundingBox;return r.max.y-r.min.y<.043?"trim":e.attributes.color?"rail":r.max.y>.24?"inner":"base"}function H(l,e,a,s){const r=m?{tile:"#f9e3b2",hole:"#a6919d",rail:"#2b2034",inner:"#996052",base:"#562644",trim:"#f9bc47"}:{tile:"#ffdfb4",hole:"#ccb0aa",rail:"#a92e4a",inner:"#ad705f",base:"#702139",trim:"#f7c293"},n=l==="tile",o=new u.MeshPhysicalMaterial({color:r[l],roughness:n?.76:m?.66:.43,clearcoat:n?.03:m?.06:.34,clearcoatRoughness:.4,side:e.side});return o.name=M+" / "+l,n&&(o.customProgramCacheKey=()=>M+"-cells-"+a+"x"+s,o.onBeforeCompile=t=>{t.vertexShader=`varying vec2 vTrialXZ;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTrialXZ=position.xz;`),t.fragmentShader=`varying vec2 vTrialXZ;
`+t.fragmentShader;const i=p(m?"#624054":"#a35b52");t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        vec2 d=vTrialXZ+vec2(${(a/2).toFixed(3)},${(s/2).toFixed(3)});
        vec2 f=fract(d);
        vec2 e=min(f,1.-f);
        float edge=min(e.x,e.y);
        float aa=max(.007,max(fwidth(d.x),fwidth(d.y))*.85);
        float seam=1.-smoothstep(.007,.007+aa,edge);
        float printMix=fract(dot(floor(d),vec2(.217,.561)));
        diffuseColor.rgb*=.956+printMix*.077;
        diffuseColor.rgb=mix(diffuseColor.rgb,${i},seam*${m?".77":".56"});
      `)}),o}function K(l,e){const a=l*.5+.255,s=e*.5+.255,r=.42,n=[];for(const[o,t,i]of[[a-r,s-r,0],[-a+r,s-r,Math.PI*.5],[-a+r,-s+r,Math.PI],[a-r,-s+r,Math.PI*1.5]])for(let c=0;c<8;c++){const f=i+c*Math.PI/14;n.push([o+r*Math.cos(f),t+r*Math.sin(f)])}return n}function G(l){const e=[];for(const n of l){const[o,t]=n;Number.isFinite(o+t)&&(!e.length||Math.hypot(o-e.at(-1)[0],t-e.at(-1)[1])>.001)&&e.push([o,t])}if(e.length>3&&Math.hypot(e[0][0]-e.at(-1)[0],e[0][1]-e.at(-1)[1])<.001&&e.pop(),e.length<3)return null;const a=[];let s=0;for(let n=0;n<e.length;n++){const o=e[(n+e.length-1)%e.length],t=e[n],i=e[(n+1)%e.length];s+=t[0]*i[1]-t[1]*i[0];const c=Math.hypot(o[0]-t[0],o[1]-t[1]),f=Math.hypot(i[0]-t[0],i[1]-t[1]);if(((t[0]-o[0])*(i[0]-t[0])+(t[1]-o[1])*(i[1]-t[1]))/(c*f||1)>.96||Math.min(c,f)<.07){a.push(t);continue}const g=Math.min(.09,.22*c,.22*f),T=g/(Math.hypot(o[0]-t[0],o[1]-t[1])||1),$=g/(Math.hypot(i[0]-t[0],i[1]-t[1])||1),C=[t[0]+(o[0]-t[0])*T,t[1]+(o[1]-t[1])*T],v=[t[0]+(i[0]-t[0])*$,t[1]+(i[1]-t[1])*$];for(let b=0;b<=3;b++){const d=b/3,h=1-d;a.push([h*h*C[0]+2*h*d*t[0]+d*d*v[0],h*h*C[1]+2*h*d*t[1]+d*d*v[1]])}}const r=[0];for(let n=0;n<a.length;n++)r.push(r[n]+Math.hypot(a[(n+1)%a.length][0]-a[n][0],a[(n+1)%a.length][1]-a[n][1]));return{soft:a,d:r,total:r.at(-1),sign:s>=0?1:-1}}function z(l,e){const a=new u.MeshPhysicalMaterial({color:"#fffaf3",side:u.DoubleSide,roughness:m?.68:.37,clearcoat:m?.04:.67,clearcoatRoughness:m?.65:.33}),s=Math.max(2,Math.round(l/.72)),r=Math.max(3,Math.round(l/3.2));return a.name=e,a.customProgramCacheKey=()=>[M,e,l.toFixed(3)].join(":"),a.onBeforeCompile=n=>{n.vertexShader=`attribute vec2 aTrialWrap; varying vec2 vTrialWrap;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTrialWrap=aTrialWrap;`),n.fragmentShader=`varying vec2 vTrialWrap;
`+n.fragmentShader;const o=m?`
        float u=vTrialWrap.x;
        float around=vTrialWrap.y;
        float turn=fract(u*${r.toFixed(1)}+sin(around*6.283185)*.126);
        float hue=mod(floor(u*${r.toFixed(1)}+sin(around*6.283185)*.126),5.);
        float darkLine=1.-smoothstep(.022,.048,min(turn,1.-turn));
        vec3 amber=${p("#f4b241")},red=${p("#ee6a55")},turq=${p("#36a9a0")};
        vec3 c=hue<1. ? red : (hue<2. ? amber : (hue<3. ? turq : amber));
        vec2 halftone=vec2(u*${Math.round(l*13).toFixed(1)},around*7.);
        float dots=1.-smoothstep(.15,.26,length(fract(halftone)-.5));
        float printMix=smoothstep(.35,.68,turn)*(1.-smoothstep(.87,.97,turn));
        c=mix(c,${p(A)},dots*printMix*(hue<3.? .45:.12));
        c=mix(c,${p(A)},darkLine*.97);
        float highlight=pow(max(0.,sin(around*6.283185)),12.);
        diffuseColor.rgb=c*(1.+.14*highlight);
      `:`
        float around=vTrialWrap.y;
        float wave=vTrialWrap.x*${s.toFixed(1)}-around;
        float sw=fract(wave);
        float blur=min(.28,max(.014,fwidth(wave)*.63));
        float cherry=smoothstep(.19-blur,.19+blur,sw)*(1.-smoothstep(.56-blur,.56+blur,sw));
        float thin=smoothstep(.63-blur,.63+blur,sw)*(1.-smoothstep(.68-blur,.68+blur,sw));
        vec3 cream=${p("#fff1d2")},red=${p("#c92349")},line=${p("#e8908d")};
        diffuseColor.rgb=mix(mix(cream,line,thin*.88),red,cherry);
      `;n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o)},a}function D(l,e,a,s,r,n,o){const{soft:t,d:i,total:c,sign:f}=l,x=10,g=t.length,T=[],$=[],C=[],v=[];for(let h=0;h<=g;h++){const I=h%g,q=t[I],F=t[(I+g-1)%g],P=t[(I+1)%g],L=Math.hypot(P[0]-F[0],P[1]-F[1])||1,R=f*(P[1]-F[1])/L,X=-f*(P[0]-F[0])/L;for(let w=0;w<=x;w++){const Z=w/x*Math.PI*2,B=Math.cos(Z),j=Math.sin(Z);T.push(q[0]+R*(r+B*e),s+j*a,q[1]+X*(r+B*e));const k=Math.hypot(B/e,j/a)||1;if($.push(R*B/e/k,j/a/k,X*B/e/k),C.push(i[h]/c,w/x),h<g&&w<x){const y=h*(x+1)+w,S=y+x+1;f>0?v.push(y,y+1,S,y+1,S+1,S):v.push(y,S,y+1,y+1,S,S+1)}}}const b=new u.BufferGeometry;b.setAttribute("position",new u.Float32BufferAttribute(T,3)),b.setAttribute("normal",new u.Float32BufferAttribute($,3)),b.setAttribute("aTrialWrap",new u.Float32BufferAttribute(C,2)),b.setIndex(v);const d=new u.Mesh(b,n);return d.name=o,d.receiveShadow=!0,_.triangles+=v.length/3,d}const N=W.environment;W.environment=function(...l){const e=N.apply(this,l),a=e?.bed;if(!a)return e;const s=a.userData.W||l[3]?.w||5,r=a.userData.H||l[3]?.h||5,n=!!a.userData.trayShape,o=(a.userData.trayShape?.loops||[K(s,r)]).map(G).filter(Boolean),t={};a.traverse(i=>{if(!i.isMesh||!i.material?.isMeshStandardMaterial)return;const c=E(i);t[c]=(t[c]||0)+1,i.material=H(c,i.material,s,r)}),_.triangles=0;for(const i of o){const c=n?.372:.386;if(m){const f=new u.MeshStandardMaterial({color:A,roughness:.72,side:u.DoubleSide});a.add(D(i,.166,.064,c+.012,.022,f,"Comic / raised inky outline")),a.add(D(i,.137,.06,c+.034,.022,z(i.total,"Comic print"),"Comic / split Ben Day panels"))}else a.add(D(i,.151,.078,c+.028,.025,z(i.total,"Twisted candy shell"),"Candy cane / curved helical enamel"))}return Object.assign(_,{applied:!!t.tile&&o.length>0,shape:n,size:[s,r],loops:o.length,parts:t}),e}})();
