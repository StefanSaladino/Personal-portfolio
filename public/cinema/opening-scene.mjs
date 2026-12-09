// P05/06: an optical camera through actual OLTRE footage, with DOM semantic layers above it.
import * as THREE from "./vendor/three.module.js";
export function createOpeningScene(host,poster,onFailure){
 let renderer,still,filmTexture,videoSource,disposed=false,ready=false;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.05,100);
 const geometry=new THREE.PlaneGeometry(16,9);
 const material=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false});
 const plane=new THREE.Mesh(geometry,material);scene.add(plane);
 const cleanup=()=>{if(disposed)return;disposed=true;ready=false;still?.dispose();filmTexture?.dispose();geometry.dispose();material.dispose();if(renderer){renderer.domElement.removeEventListener("webglcontextlost",lost);renderer.domElement.remove();renderer.dispose();}};
 function lost(e){e.preventDefault();cleanup();onFailure();}
 try{
  renderer=new THREE.WebGLRenderer({alpha:false,antialias:false,powerPreference:"low-power"});
  renderer.setClearColor(0x101512);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-hidden","true");renderer.domElement.addEventListener("webglcontextlost",lost);
  host.appendChild(renderer.domElement);
 }catch(e){cleanup();throw e}
 const load=new Promise((resolve,reject)=>new THREE.TextureLoader().load(poster,t=>{
  if(disposed){t.dispose();reject(new Error("Disposed"));return}
  still=t;still.colorSpace=THREE.SRGBColorSpace;material.map=still;material.needsUpdate=true;ready=true;resolve();
 },undefined,e=>{cleanup();reject(e)}));
 let width=0,height=0,dpr=0;
 function render(f,video){
  if(!ready||disposed)return false;
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return false;
  const ratio=Math.min(window.devicePixelRatio||1,w<821?1.25:1.65);
  if(w!==width||h!==height||ratio!==dpr){width=w;height=h;dpr=ratio;renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);camera.aspect=w/h}
  if(video.readyState>=2&&video.videoWidth>0&&!video.error){
   if(video!==videoSource){filmTexture?.dispose();filmTexture=new THREE.VideoTexture(video);filmTexture.colorSpace=THREE.SRGBColorSpace;videoSource=video;}
   if(material.map!==filmTexture){material.map=filmTexture;material.needsUpdate=true;}
  }else if(material.map!==still){material.map=still;material.needsUpdate=true;}
  camera.fov=f.fov;
  const cover=Math.max(1,(16/9)/camera.aspect),angle=THREE.MathUtils.degToRad(camera.fov/2);
  const travel=16/(2*Math.tan(angle)*camera.aspect*cover*f.zoom);
  camera.position.set(0,0,travel);camera.lookAt(0,0,0);camera.updateProjectionMatrix();
  plane.rotation.y=THREE.MathUtils.degToRad(f.yaw);
  plane.scale.setScalar(1+Math.abs(f.yaw)*.018);
  renderer.render(scene,camera);return true;
 }
 return {ready:load,render,dispose:cleanup};
}
