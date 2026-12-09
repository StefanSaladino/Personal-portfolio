// P04: local Three.js renderer. DOM supplies copy, navigation and reduced-motion fallback.
import * as THREE from "./vendor/three.module.js";
const W=8,H=5,DEPTH=.14;
const clamp=(v)=>Math.max(0,Math.min(1,v));
const smooth=(v)=>{v=clamp(v);return v*v*(3-2*v)};
const rad=THREE.MathUtils.degToRad;
export function createOpeningScene(host,capture,onFailure){
 let renderer,texture,disposed=false,lost=false,ready=false;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.08,100);
 const exhibit=new THREE.Group();scene.add(exhibit);
 const geometries=new Set(),materials=new Set();
 const geo=g=>(geometries.add(g),g),mat=m=>(materials.add(m),m);
 const metal=mat(new THREE.MeshStandardMaterial({color:0x242321,metalness:.66,roughness:.38}));
 const edge=mat(new THREE.MeshStandardMaterial({color:0x777267,metalness:.72,roughness:.32}));
 const substrate=mat(new THREE.MeshStandardMaterial({color:0x111211,metalness:.25,roughness:.72}));
 const box=(w,h,d,m,parent=exhibit)=>{const o=new THREE.Mesh(geo(new THREE.BoxGeometry(w,h,d)),m);parent.add(o);return o};
 const body=box(W+.12,H+.12,DEPTH,metal);body.position.z=-DEPTH/2-.025;
 const rear=box(W-.08,H-.08,.035,substrate);rear.position.z=-DEPTH-.055;
 const rims=[];
 for(const [w,h,x,y] of [[W+.13,.045,0,H/2+.045],[W+.13,.045,0,-H/2-.045],[.045,H,.045+W/2,0],[.045,H,-.045-W/2,0]]){
  const o=box(w,h,.055,edge);o.position.set(x,y,.006);rims.push(o);
 }
 const fullGeometry=geo(new THREE.PlaneGeometry(W,H));
 const display=mat(new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));
 const full=new THREE.Mesh(fullGeometry,display);full.position.z=.025;exhibit.add(full);
 const panels=[];
 for(let i=0;i<3;i++){
  const g=geo(new THREE.PlaneGeometry(W,H/3)),uv=g.getAttribute("uv");
  for(let j=0;j<uv.count;j++)uv.setY(j,(uv.getY(j)+2-i)/3);
  uv.needsUpdate=true;
  const group=new THREE.Group();exhibit.add(group);
  const backing=box(W,H/3,.06,metal,group);backing.position.z=-.045;
  const surface=new THREE.Mesh(g,display);surface.position.z=.001;group.add(surface);
  group.visible=false;panels.push(group);
 }
 const hemi=new THREE.HemisphereLight(0xf0e6d2,0x2d3239,1.2);scene.add(hemi);
 const key=new THREE.DirectionalLight(0xffe8c9,2.2);key.position.set(-5,7,6);scene.add(key);
 const rimLight=new THREE.DirectionalLight(0xaabccd,1.65);rimLight.position.set(6,1,-4);scene.add(rimLight);
 const fill=new THREE.PointLight(0xffe4c4,20,18,2);fill.position.set(4,3,5);scene.add(fill);
 // Ground is rendered in real perspective; it is intentionally almost black.
 const floorMaterial=mat(new THREE.MeshStandardMaterial({color:0x10100f,roughness:.83,metalness:.12,transparent:true,opacity:0,depthWrite:false}));
 const floor=new THREE.Mesh(geo(new THREE.PlaneGeometry(120,120)),floorMaterial);
 floor.rotation.x=-Math.PI/2;floor.position.y=-3.8;scene.add(floor);
 function cleanup(){
  if(disposed)return;disposed=true;ready=false;
  if(renderer){renderer.domElement.removeEventListener("webglcontextlost",contextLost);renderer.domElement.remove();renderer.dispose();}
  texture?.dispose();for(const g of geometries)g.dispose();for(const m of materials)m.dispose();
 }
 function contextLost(e){e.preventDefault();lost=true;cleanup();onFailure();}
 try{
  renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power",premultipliedAlpha:true});
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  renderer.domElement.setAttribute("aria-hidden","true");
  renderer.domElement.addEventListener("webglcontextlost",contextLost,false);
  host.appendChild(renderer.domElement);
 }catch(e){cleanup();throw e}
 const load=new Promise((resolve,reject)=>{
  new THREE.TextureLoader().load(capture,t=>{
   if(disposed||lost){t.dispose();reject(new Error("Scene disposed"));return}
   texture=t;texture.colorSpace=THREE.SRGBColorSpace;
   texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
   display.map=texture;display.needsUpdate=true;ready=true;resolve();
  },undefined,error=>{cleanup();reject(error)});
 });
 let lastWidth=0,lastHeight=0,lastDpr=0;
 function render(s,p,mobile,px,py){
  if(!ready||disposed||lost)return false;
  const w=host.clientWidth,h=host.clientHeight;
  if(!w||!h)return false;
  const dpr=Math.min(window.devicePixelRatio||1,mobile?1.35:1.75);
  if(w!==lastWidth||h!==lastHeight||dpr!==lastDpr){
   renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);
   camera.aspect=w/h;lastWidth=w;lastHeight=h;lastDpr=dpr;
  }
  // Camera moves in world space rather than scaling the object. At arrival the
  // screen extends beyond every viewport edge, including portrait phones.
  const cover=Math.max(1,(W/H)/camera.aspect);
  const base=Math.min(1,(W/H)/camera.aspect);
  const start=cover*1.06,framed=s.scale*base;
  const reveal=smooth(p/.36);
  const fraction=start*(1-reveal)+framed*reveal;
  camera.fov=42-9*smooth(p/.6)+5*smooth((p-.79)/.21);
  const distance=W/(2*Math.tan(rad(camera.fov/2))*camera.aspect*Math.max(.2,fraction));
  camera.position.set(px*.10*s.ambient,py*.075*s.ambient,distance);
  camera.lookAt(0,0,0);camera.updateProjectionMatrix();
  const worldW=W/fraction,worldH=worldW/camera.aspect;
  exhibit.position.set(s.x*worldW/100,-s.y*worldH/100,0);
  exhibit.rotation.set(rad(s.pitch-py*1.6*s.ambient),rad(s.yaw+px*2.4*s.ambient),0);
  const split=s.split;
  full.visible=split<=.002;
  for(let i=0;i<3;i++){
   const panel=panels[i];panel.visible=!full.visible;
   panel.position.set(0,(1-i)*H/3+(1-i)*.34*split,.025+(2-i)*.54*split);
   panel.rotation.set(0,rad((i-1)*split*4),0);
  }
  body.position.z=-DEPTH/2-.025-.65*split;
  rear.position.z=-DEPTH-.055-.65*split;
  for(const r of rims){r.visible=split<.002;r.position.z=.006}
  floorMaterial.opacity=s.ambient*.83;
  floor.visible=floorMaterial.opacity>.002;
  hemi.intensity=1.15;key.intensity=1.4+.8*s.ambient;rimLight.intensity=1.7*s.ambient;
  fill.position.x=4+px*2;fill.position.y=3+py;
  renderer.render(scene,camera);return true;
 }
 return {ready:load,render,dispose:cleanup};
}
