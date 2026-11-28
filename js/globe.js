/* Hero globe: Earth with China to India trade routes. three.js + public three.js example planet textures (MIT). */
import * as THREE from "three";
const canvas=document.getElementById("globe"),box=document.getElementById("globeBox"),labelsEl=document.getElementById("glabels");
if(canvas){
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true})}catch(e){renderer=null}
if(renderer){
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(0,0,9);
const R=2,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const ll=(lat,lon,r=R)=>{const phi=(90-lat)*Math.PI/180,th=(lon+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(th),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(th))};
const outer=new THREE.Group(),globe=new THREE.Group();scene.add(outer);outer.add(globe);
const loader=new THREE.TextureLoader(),base="vendor/";
const tex=(f,srgb=true)=>{const t=loader.load(base+f);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const SUN=new THREE.Vector3(-.5,.35,.8).normalize();
const earthMat=new THREE.MeshPhongMaterial({map:tex("earth_atmos_2048.jpg"),normalMap:tex("earth_normal_2048.jpg",false),normalScale:new THREE.Vector2(.8,-.8),specularMap:tex("earth_specular_2048.jpg",false),specular:new THREE.Color(0x5a76a0),shininess:26,emissiveMap:tex("earth_lights_2048.png"),emissive:new THREE.Color(0xffc27a),emissiveIntensity:1.5});
// city lights only on the night side
earthMat.onBeforeCompile=sh=>{sh.uniforms.uSun={value:SUN};
 sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vWN;").replace("#include <begin_vertex>","#include <begin_vertex>\nvWN=normalize(mat3(modelMatrix)*normal);");
 sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vWN;\nuniform vec3 uSun;").replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance*=smoothstep(.05,-.28,dot(normalize(vWN),uSun));")};
globe.add(new THREE.Mesh(new THREE.SphereGeometry(R,96,96),earthMat));
const clouds=new THREE.Mesh(new THREE.SphereGeometry(R*1.012,64,64),new THREE.MeshPhongMaterial({map:tex("earth_clouds_1024.png"),transparent:true,opacity:.7,depthWrite:false}));globe.add(clouds);
scene.add(new THREE.AmbientLight(0x6f86b0,.7));
const sun=new THREE.DirectionalLight(0xffffff,3);sun.position.copy(SUN).multiplyScalar(10);scene.add(sun);
// atmosphere rim + soft halo
outer.add(new THREE.Mesh(new THREE.SphereGeometry(R*1.02,64,64),new THREE.ShaderMaterial({transparent:true,depthWrite:false,
 vertexShader:"varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",
 fragmentShader:"varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-max(dot(vN,vV),0.),3.);gl_FragColor=vec4(.35,.55,1.,f*.9);}"})));
outer.add(new THREE.Mesh(new THREE.SphereGeometry(R*1.12,64,64),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,
 vertexShader:"varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec3 vN;void main(){float i=pow(max(.6-dot(vN,vec3(0.,0.,1.)),0.),2.2);gl_FragColor=vec4(.42,.66,1.,i);}"})));

// cities and routes
const cn=[["Shanghai",31.23,121.47],["Yiwu",29.31,120.08],["Guangzhou",23.13,113.26]];
const inn=[["Nhava Sheva",18.95,72.95],["Hyderabad",17.38,78.48],["Chennai",13.08,80.27]];
const pairs=[[0,0],[1,2],[2,1],[2,0],[0,2]];
const labels=[];
function addCity([name,lat,lon],country,red){
 const p=ll(lat,lon,R*1.003);
 const dot=new THREE.Mesh(new THREE.SphereGeometry(.035,16,16),new THREE.MeshBasicMaterial({color:red?0xe3241b:0xffffff}));dot.position.copy(p);globe.add(dot);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.06,.075,32),new THREE.MeshBasicMaterial({color:red?0xff3b30:0xffffff,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));
 ring.position.copy(p);ring.lookAt(p.clone().multiplyScalar(2));globe.add(ring);
 const el=document.createElement("div");el.className="gl"+(["Yiwu","Nhava Sheva","Hyderabad"].includes(name)?" opt":"");el.innerHTML=`<svg class="flag"><use href="#flag-${country}"/></svg>${name}`;labelsEl.appendChild(el);
 labels.push({el,p,ring,off:(Math.random()*2)});
}
cn.forEach(c=>addCity(c,"cn",true));inn.forEach(c=>addCity(c,"in",false));
const pulses=[];
pairs.forEach(([a,b],i)=>{
 const A=ll(cn[a][1],cn[a][2],R),B=ll(inn[b][1],inn[b][2],R);
 const mid=A.clone().add(B).multiplyScalar(.5).normalize().multiplyScalar(R*(1+A.distanceTo(B)*.13));
 const curve=new THREE.QuadraticBezierCurve3(A,mid,B);
 const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)),new THREE.LineBasicMaterial({color:0xe3241b,transparent:true,opacity:.85}));globe.add(line);
 const pulse=new THREE.Mesh(new THREE.SphereGeometry(.03,12,12),new THREE.MeshBasicMaterial({color:0xfff2d0}));globe.add(pulse);pulses.push({curve,pulse,off:i*.2});
});
// orientation: bring Asia toward the camera
const focus=ll(24,95,1);
outer.rotation.x=24*Math.PI/180*.8;
const baseY=Math.atan2(-focus.x,focus.z);globe.rotation.y=baseY;
function resize(){const w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
resize();addEventListener("resize",resize);
const v=new THREE.Vector3(),cam=camera.position;
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(box);
function frame(t){
 requestAnimationFrame(frame);if(!vis)return;
 const s=t/1000;
 if(!reduce){globe.rotation.y=baseY+Math.sin(s*.15)*.12;clouds.rotation.y=s*.01}
 outer.updateMatrixWorld(true);
 pulses.forEach(({curve,pulse,off})=>pulse.position.copy(curve.getPoint(((s*.18+off)%1))));
 const w=box.clientWidth,h=box.clientHeight;
 labels.forEach(L=>{
  L.ring.scale.setScalar(1+((s*.8+L.off)%1)*1.2);L.ring.material.opacity=.8*(1-((s*.8+L.off)%1));
  v.copy(L.p).applyMatrix4(globe.matrixWorld);
  const facing=v.clone().normalize().dot(cam.clone().sub(v).normalize());
  v.project(camera);
  L.el.style.opacity=facing>.18?1:0;
  L.el.style.transform=`translate(${(v.x*.5+.5)*w+10}px,${(-v.y*.5+.5)*h-12}px)`;
 });
 renderer.render(scene,camera);
}
requestAnimationFrame(frame);
}
}
