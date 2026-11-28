/* "How it works": scroll-driven 3D port and sea voyage built procedurally with three.js (boxes, canvas textures, Water add-on). */
import * as THREE from "three";
import {Water} from "three/addons/Water.js";

const $=s=>document.querySelector(s);
const section=$("#journey"),canvas=$("#sea");
const stepsData=[["Source the right factory","Tell us the product. We shortlist verified manufacturers and get you real prices, not middleman quotes."],["Inspect & approve samples","Our team visits the factory and checks samples. You approve over video call."],["Quality check & loading","Every carton is checked and counted. Then the cranes load your container onto the ship."],["Ocean freight","Your container sails from Shanghai to India, and we track it the whole way."],["Customs clearance","Duties, GST and paperwork are handled at the Indian port, so the container is released quickly."],["Delivered to your door","The container is unloaded and trucked to your shop, warehouse or site."]];
const esc=s=>s.replace(/&/g,"&amp;");
const ol=$("#jsteps");
ol.innerHTML=stepsData.map((s,i)=>`<li class="j-step${i?"":" on"}" data-i="${i}" tabindex="0" role="button"><span class="n">${i+1}</span><div><h4>${esc(s[0])}</h4><p>${esc(s[1])}</p></div></li>`).join("");
const items=[...ol.children];

/* ---- scroll progress ---- */
const DAY_T0=.44,DAY_T1=.68;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
let P=0,target=0;
function readScroll(){const r=section.getBoundingClientRect();target=clamp(-r.top/Math.max(1,r.height-innerHeight))}
addEventListener("scroll",readScroll,{passive:true});addEventListener("resize",readScroll);readScroll();P=target;
const params=new URLSearchParams(location.search);
if(params.has("p")){const pp=parseFloat(params.get("p"));const go=()=>{const r=section.getBoundingClientRect();scrollTo({top:r.top+scrollY+(r.height-innerHeight)*pp,behavior:"instant"})};go();addEventListener('load',go);setTimeout(go,300);target=P=pp}
let curStep=-1;
function setUI(p){
 const idx=Math.min(5,Math.floor(p*6));
 if(idx!==curStep){curStep=idx;items.forEach((li,i)=>li.classList.toggle("on",i===idx))}
 const sail=smooth((p-DAY_T0)/(DAY_T1-DAY_T0));
 const day=p<DAY_T0?1+Math.round(p/DAY_T0*5):6+Math.round(sail*28);
 $("#jday").textContent="Day "+day;
 $("#jfill").style.width=(sail*100)+"%";$("#jboat").style.left=(sail*100)+"%";
}
items.forEach(li=>{const go=()=>{const i=+li.dataset.i,r=section.getBoundingClientRect(),top=r.top+scrollY,span=r.height-innerHeight;scrollTo({top:top+span*((i+.5)/6),behavior:"smooth"})};li.addEventListener("click",go);li.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
setUI(P);

/* ---- scene ---- */
let renderer=null;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true})}catch(e){renderer=null}
if(renderer){
$("#jfallback").style.display="none";
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
const scene=new THREE.Scene();
const HAZE=0xc9d3dc;
scene.fog=new THREE.Fog(HAZE,120,900);
const camera=new THREE.PerspectiveCamera(38,1,.5,3000);

// sky dome
const sky=new THREE.Mesh(new THREE.SphereGeometry(1500,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec3 vP;void main(){float h=clamp(normalize(vP).y,0.,1.);vec3 hor=vec3(.82,.86,.9),top=vec3(.52,.68,.84);gl_FragColor=vec4(mix(hor,top,pow(h,.55)),1.);}"}));
scene.add(sky);
scene.add(new THREE.HemisphereLight(0xdfeaf5,0x6c7a86,1.5));
const sunL=new THREE.DirectionalLight(0xfff3e0,2.4);sunL.position.set(-60,90,80);scene.add(sunL);

// water
const waterNormals=new THREE.TextureLoader().load("vendor/waternormals.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping});
const water=new Water(new THREE.PlaneGeometry(4000,4000),{textureWidth:512,textureHeight:512,waterNormals,sunDirection:sunL.position.clone().normalize(),sunColor:0xffffff,waterColor:0x5d7a90,distortionScale:2.2,fog:true,alpha:.97});
water.rotation.x=-Math.PI/2;if(!params.has('nw'))scene.add(water);
water.material.uniforms.size.value=2.2;

/* helpers */
const PAL=[0xd9453a,0x2f6fb5,0xe0b42b,0x3d9a5b,0x8a8f98,0xf2f2f2,0xc4622d,0x2b5d8c,0x7d3c98,0x2aa5a0];
const matCache={};const lam=c=>matCache[c]||(matCache[c]=new THREE.MeshLambertMaterial({color:c}));
const box=(w,h,d,c,x=0,y=0,z=0,parent)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lam(c));m.position.set(x,y,z);if(parent)parent.add(m);return m};
function rand(seed){let s=seed;return()=>((s=(s*16807)%2147483647)/2147483647)}
function containers(count,fill,seed){ // instanced coloured containers; fill(i,rnd) returns [x,y,z]
 const g=new THREE.BoxGeometry(5,2,2.2),m=new THREE.MeshLambertMaterial({color:0xffffff}),im=new THREE.InstancedMesh(g,m,count),rnd=rand(seed),d=new THREE.Object3D(),col=new THREE.Color();
 for(let i=0;i<count;i++){const[x,y,z,ry]=fill(i,rnd);d.position.set(x,y,z);d.rotation.y=ry||0;d.updateMatrix();im.setMatrixAt(i,d.matrix);col.setHex(PAL[Math.floor(rnd()*PAL.length)]);col.offsetHSL(0,0,(rnd()-.5)*.08);im.setColorAt(i,col)}
 return im}
function canvasTex(w,h,draw){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function flagMesh(kind){
 const t=canvasTex(120,80,(g,w,h)=>{if(kind==="cn"){g.fillStyle="#de2910";g.fillRect(0,0,w,h);g.fillStyle="#ffde00";g.font="34px serif";g.fillText("★",10,36);g.font="12px serif";["★","★","★","★"].forEach((s,i)=>g.fillText(s,44+(i%2)*10,12+i*11))}
 else{g.fillStyle="#ff9933";g.fillRect(0,0,w,h/3);g.fillStyle="#fff";g.fillRect(0,h/3,w,h/3);g.fillStyle="#138808";g.fillRect(0,2*h/3,w,h/3);g.strokeStyle="#000080";g.lineWidth=2;g.beginPath();g.arc(w/2,h/2,9,0,7);g.stroke()}});
 return new THREE.Mesh(new THREE.PlaneGeometry(6,4),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}))}

/* quay with crane, stacks, sheds, lamps, flag */
function buildDock(kind,seed){
 const g=new THREE.Group(),rnd=rand(seed);
 box(190,2.4,46,0x9ca4ac,0,1.2,-27.2,g); // slab (front edge z=-4.2)
 box(190,.08,.6,0xe6c230,0,2.44,-4.5,g); // yellow edge line
 for(let x=-90;x<=90;x+=7){box(.9,1.4,.9,0x1b1b1f,x,2.7,-4.8,g);box(1,2.6,.6,0x15151a,x,.7,-4.3,g)} // bollards + fenders
 const st=containers(170,(i,r)=>{const col=Math.floor(i/12),row=i%12;const x=-84+col*12+(row%2)*5.1,lane=Math.floor(row/2);const z=-10-lane*4.6;if(Math.abs(x)<14&&z>-17)return[999,0,0];return[x+(r()-.5)*.4,3.4+Math.floor(r()*3)*2.02,z]},seed);g.add(st);
 for(let s=0;s<4;s++){ // sheds
  const sx=-70+s*46,shed=new THREE.Group();
  box(34,10,18,0xd9dfe4,0,5,0,shed);
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(9.5,9.5,36,20,1,false,0,Math.PI),lam(0xb02a22));roof.rotation.z=Math.PI/2;roof.rotation.y=0;roof.rotation.x=Math.PI/2;roof.position.y=10;roof.scale.set(1,1,.55);
  const roof2=new THREE.Mesh(new THREE.CylinderGeometry(9.5,9.5,36,24,1,false,Math.PI/2*0,Math.PI),lam(0xb02a22));roof2.rotation.set(0,0,Math.PI/2);roof2.rotation.order="XYZ";roof2.position.set(0,10,0);roof2.scale.set(.45,1,1);
  shed.add(roof2);shed.position.set(sx,2.4,-40);g.add(shed)}
 // lamps
 for(let x=-80;x<=80;x+=32){const p=box(.35,16,.35,0x555a60,x,10.4,-7,g);box(2.2,.6,1,0xffffff,x,18.5,-7,g)}
 // flag
 const pole=box(.3,17,.3,0x888e94,28,10.9,-6,g);const fl=flagMesh(kind);fl.position.set(31,17.2,-6);g.add(fl);
 // gantry crane
 const crane=new THREE.Group(),CR=kind==="cn"?0xd8281e:0xc62a20;
 [[-5,-6],[5,-6],[-5,-16],[5,-16]].forEach(([x,z])=>box(.9,20,.9,CR,x,12.4,z,crane));
 [[-5,6],[5,6]].forEach(([x,z])=>{});
 box(12,1.2,.9,CR,0,22,-6,crane);box(12,1.2,.9,CR,0,22,-16,crane);box(12,1.4,1,CR,0,12.4,-6,crane);
 box(1.4,1.6,36,CR,-5,22.4,-2,crane);box(1.4,1.6,36,CR,5,22.4,-2,crane); // boom rails (z from -20 to 16)
 box(3,3.2,3,0x2a2a2e,0,24.6,-12,crane); // machinery house
 const trolley=new THREE.Group();box(4,1,3,0x25252a,0,0,0,trolley);crane.add(trolley);trolley.position.set(0,21,-12);
 const rope=box(.12,1,.12,0x111111,0,0,0,trolley);
 const spreader=new THREE.Group();box(5.2,.3,2.4,0x303038,0,0,0,spreader);const cargo=box(5,2,2.2,0x2f6fb5,0,-1.2,0,spreader);cargo.userData.cargo=true;crane.add(spreader);
 crane.position.set(0,2.4,0);g.add(crane);
 g.userData={trolley,spreader,cargo,rope};
 return g}
/* ship */
function buildShip(){
 const g=new THREE.Group();
 const sh=new THREE.Shape();sh.moveTo(-18,-3.5);sh.lineTo(10,-3.5);sh.lineTo(18.5,0);sh.lineTo(10,3.5);sh.lineTo(-18,3.5);sh.lineTo(-18,-3.5);
 const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:4.2,bevelEnabled:false}),lam(0x111114));hull.rotation.x=-Math.PI/2;hull.position.y=-1.4;g.add(hull);
 box(36,.15,6.9,0x7a2a22,0,-1.1,0,g).scale.set(1.002,1,1.002); // red waterline band
 const deck=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),lam(0x55595f));deck.rotation.x=-Math.PI/2;deck.position.y=2.8;deck.scale.set(.98,.98,1);g.add(deck);
 // bridge + windows
 const wt=canvasTex(128,128,(c,w,h)=>{c.fillStyle="#f4f5f7";c.fillRect(0,0,w,h);c.fillStyle="#273241";for(let r=0;r<5;r++){for(let i=0;i<9;i++)c.fillRect(6+i*13,10+r*24,9,10)}});
 const br=new THREE.Mesh(new THREE.BoxGeometry(5.5,8,6.2),[1,1,1,1,1,1].map((_,i)=>new THREE.MeshLambertMaterial({map:wt})));br.position.set(-13.5,7,0);g.add(br);
 box(3,1.2,5,0xf4f5f7,-13.5,11.4,0,g);box(1.4,3.2,1.4,0x111114,-16.5,12.5,0,g);box(.2,6,.2,0x888888,-13.5,15,0,g);box(2.4,.15,.15,0x888888,-13.5,14,0,g);
 const col=new THREE.Color();
 const stack=containers(70,(i,r)=>{const c=Math.floor(i/18),row=i%18,lane=row%3-1,lvl=Math.floor(row/3);const hts=[3,5,4,6,2,4,5][c%7];if(lvl>=Math.min(hts,5)-0)return[999,0,0];return[-8+c*5.2,4.1+lvl*2.02,lane*2.3]},7);g.add(stack);
 const label=canvasTex(512,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#fff";c.font="800 46px Sora,Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("IMPORTNOW",w/2,h/2)});
 [1,-1].forEach(s=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(14,1.7),new THREE.MeshBasicMaterial({map:label,transparent:true}));m.position.set(0,1.6,s*3.52);if(s<0)m.rotation.y=Math.PI;g.add(m)});
 return g}

const dockA=buildDock("cn",11),dockB=buildDock("in",23);
const D=560;dockB.position.x=D;scene.add(dockA);scene.add(dockB);
const ship=buildShip();scene.add(ship);
// skyline far behind both docks
const sk=new THREE.Group(),r2=rand(5);for(let i=0;i<46;i++){const h=18+r2()*70,w=8+r2()*14;box(w,h,w,0xaeb9c3,-120+i*20+(r2()*8),h/2,-150-r2()*20,sk)}sk.position.x=0;scene.add(sk);
const sk2=sk.clone();sk2.position.x=D-40;scene.add(sk2);
// truck on dock B quay
const truck=new THREE.Group();box(5,2.4,2.4,0xe8e8ea,-4,1.8,0,truck);box(2.2,2.4,2.4,0x1e4f8f,-.4,1.8,0,truck);box(10,.5,2.5,0x222,-5,.9,0,truck);const tc=box(5,2,2.2,0x2f6fb5,-5.5,2.4,0,truck);truck.position.set(D-30,2.4,-9.2);scene.add(truck);

/* camera path (offsets from ship) */
const KF=[
 [0,   [44,20,50],[-2,5,-6]],
 [.18, [-40,14,36],[2,4,-6]],
 [.30, [22,30,34],[0,10,-4]],
 [.44, [-14,22,38],[0,7,-5]],
 [.52, [-26,8,28],[8,3,0]],
 [.62, [20,9,32],[0,4,0]],
 [.70, [30,20,52],[-6,5,-8]],
 [.84, [-20,22,44],[4,6,-6]],
 [1.0, [28,18,40],[-4,5,-8]]];
const lerpv=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function camAt(p){let i=0;while(i<KF.length-2&&p>KF[i+1][0])i++;const a=KF[i],b=KF[i+1],t=smooth((p-a[0])/(b[0]-a[0]));return[lerpv(a[1],b[1],t),lerpv(a[2],b[2],t)]}

function craneAnim(dock,ph,dir,active){
 const {trolley,spreader,cargo,rope}=dock.userData;
 if(dir<0)ph=1-ph;
 let z,y,att;
 if(ph<.2){z=-12;y=22-(ph/.2)*17;att=0}else if(ph<.4){z=-12;y=5+((ph-.2)/.2)*17;att=1}else if(ph<.7){z=-12+12*smooth((ph-.4)/.3);y=22;att=1}else if(ph<.9){z=0;y=22-((ph-.7)/.2)*14;att=1}else{z=0-12*smooth((ph-.9)/.1);y=22;att=0}
 if(!active){z=-12;y=22;att=0}
 trolley.position.set(0,24.4-2.4+(-0),dock.userData.z0=z); // trolley rides on boom
 trolley.position.y=22.2;trolley.position.z=z;
 spreader.position.set(0,y-1.4+2.4,z);
 cargo.visible=!!att;
 rope.scale.y=Math.max(.1,(22-y));rope.position.y=-(22-y)/2
}

function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<700?58:38;camera.updateProjectionMatrix()}
resize();addEventListener("resize",resize);
let on=true;new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe($("#jsticky"));
requestAnimationFrame(function loop(t){requestAnimationFrame(loop);if(on)tick(t)});
function tick(t){ // single render step
 P+=(target-P)*.12;if(Math.abs(target-P)<1e-4)P=target;setUI(P);
 const sail=smooth((P-DAY_T0)/(DAY_T1-DAY_T0)),sx=D*sail;
 ship.position.set(sx,Math.sin(t/900)*.08,0);ship.rotation.z=Math.sin(t/1300)*.012;
 const[co,lo]=camAt(P);
 const SH=camera.aspect>1.1?-15:0,K=camera.aspect>1.1?1.5:1.9;camera.position.set(sx+SH+co[0]*K,co[1]*1.25+Math.sin(t/2000)*.25,co[2]*K);camera.lookAt(sx+SH+lo[0],lo[1]+(camera.aspect>1.1?0:3.6),lo[2]);
 water.position.x=Math.round(camera.position.x/50)*50;sky.position.copy(camera.position);
 water.material.uniforms.time.value=t/1000*.5;
 const lu=clamp((P-.28)/(.44-.28));craneAnim(dockA,(lu*2)%1||0,1,P>.28&&P<.45);
 const uu=clamp((P-.74)/(.88-.74));craneAnim(dockB,(uu*2)%1||0,-1,P>.74&&P<.9);
 truck.visible=P>.76;truck.position.x=D-30+(P>.9?smooth((P-.9)/.1)*30:0);
 renderer.render(scene,camera);
}
}
