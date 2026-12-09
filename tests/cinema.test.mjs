import test from "node:test";
import assert from "node:assert/strict";
import {scrollProgress,sampleCamera,selectScene,renderSize} from "../app/cinema/motion.mjs";
import {mountCinema} from "../app/cinema/lifecycle.mjs";

function verifyMath(check){
 check(scrollProgress(0,3000,1000)===0,"start");check(scrollProgress(-1000,3000,1000)===.5,"midpoint");check(scrollProgress(-9999,3000,1000)===1,"end");check(scrollProgress(1,100,100)===0,"short track");
 const track=[{at:0,position:[0,0,0],target:[0,0,-1],fov:40,ease:"smooth"},{at:1,position:[4,2,8],target:[0,2,-1],fov:60}];
 check(JSON.stringify(sampleCamera(track,.5))===JSON.stringify({position:[2,1,4],target:[0,1,-1],fov:50}),"camera");
 const forward=Array.from({length:101},(_,i)=>JSON.stringify(sampleCamera(track,i/100))),reverse=Array.from({length:101},(_,i)=>JSON.stringify(sampleCamera(track,(100-i)/100))).reverse();
 check(forward.every((v,i)=>v===reverse[i]),"reverse");
 let bad=false;try{sampleCamera(track.slice(0,1),.5);}catch{bad=true;}check(bad,"invalid track");
 check(selectScene([{top:-100,bottom:300},{top:300,bottom:1300}],800)===1,"one owner");check(selectScene([{top:900,bottom:1500}],800)===-1,"offscreen");check(selectScene([{top:-300,bottom:0}],800)===-1,"edge");
 const size=renderSize(3840,2160,3);check(size.width*size.height<=2500000&&size.dpr<=1.75,"pixel cap");check(renderSize(0,100)===null,"zero size");
}
function fakeBrowser(){
 const target=()=>{const events=new Map();return{addEventListener(k,f){if(!events.has(k))events.set(k,new Set());events.get(k).add(f);},removeEventListener(k,f){events.get(k)?.delete(f);},fire(k,e={}){events.get(k)?.forEach(f=>f(e));}}};
 const env=Object.assign(target(),{innerHeight:800,devicePixelRatio:2,document:Object.assign(target(),{hidden:false}),AbortController:class{signal={aborted:false};abort(){this.signal.aborted=true;}}});
 const reduced=Object.assign(target(),{matches:false}),compact=Object.assign(target(),{matches:false}),queue=new Map();let id=0;
 env.matchMedia=q=>q.includes("reduced-motion")?reduced:compact;env.requestAnimationFrame=f=>{queue.set(++id,f);return id;};env.cancelAnimationFrame=n=>queue.delete(n);env.flush=()=>{const jobs=[...queue.values()];queue.clear();jobs.forEach(f=>f());};env.pending=()=>queue.size;
 const el=(top,height)=>Object.assign(target(),{top,height,attrs:new Map(),getBoundingClientRect(){return {top:this.top,bottom:this.top+this.height,width:800,height:this.height};},setAttribute(k,v){this.attrs.set(k,v);},removeAttribute(k){this.attrs.delete(k);}});
 return {env,reduced,compact,el};
}
async function verifyLifecycle(check){
 const {env,reduced,compact,el}=fakeBrowser(),tracks=[el(0,1600),el(1600,1600)],stages=[el(0,800),el(1600,800)];let creates=0,disposes=0,preloads=0;const renders=[];
 const scenes=tracks.map((track,i)=>({track,stage:stages[i],create(){creates++;return{render(frame){renders.push({i,...frame});},dispose(){disposes++;}};},preload(){preloads++;}}));
 const settle=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
 const stop=mountCinema(scenes,env);env.flush();await settle();env.flush();
 check(creates===1&&renders.at(-1).i===0&&preloads===1,"initial and preload");check(stages[0].attrs.has("data-cinema-ready")&&env.pending()===0,"ready idle");
 tracks[0].top=-400;env.fire("scroll");env.fire("scroll");check(env.pending()===1,"coalesced");env.flush();check(renders.at(-1).progress===.5,"scroll");
 compact.matches=true;compact.fire("change");env.flush();check(renders.at(-1).layout==="compact","compact");
 tracks[0].top=-1600;tracks[1].top=0;env.fire("scroll");env.flush();await settle();env.flush();check(creates===2&&disposes===1&&renders.at(-1).i===1&&!stages[0].attrs.has("data-cinema-ready"),"handoff");
 let prevented=false;stages[1].fire("webglcontextlost",{preventDefault(){prevented=true;}});check(prevented&&!stages[1].attrs.has("data-cinema-ready"),"loss");
 stages[1].fire("webglcontextrestored");env.flush();await settle();env.flush();check(creates===3&&disposes===2&&stages[1].attrs.has("data-cinema-ready"),"restore");
 reduced.matches=true;reduced.fire("change");check(disposes===3&&!stages[1].attrs.has("data-cinema-ready"),"reduced");env.fire("scroll");check(env.pending()===0,"reduced idle");
 reduced.matches=false;reduced.fire("change");env.flush();await settle();env.flush();check(creates===4,"resume");
 env.document.hidden=true;env.document.fire("visibilitychange");check(disposes===4&&env.pending()===0,"hidden");stop();stop();check(disposes===4,"cleanup");
 const x=fakeBrowser(),stage=x.el(0,800);let resolve,late=0;const end=mountCinema([{track:x.el(0,1600),stage,create:()=>new Promise(r=>{resolve=r;})}],x.env);
 x.env.flush();await settle();end();resolve({render(){throw Error("stale render");},dispose(){late++;}});await settle();check(late===1&&!stage.attrs.has("data-cinema-ready"),"late result");
 const y=fakeBrowser(),s=y.el(0,800);let errors=0,drops=0;const cleanup=mountCinema([{track:y.el(0,1600),stage:s,create:()=>({render(){throw Error("failure");},dispose(){drops++;}}),onError(){errors++;}}],y.env);
 y.env.flush();await settle();y.env.flush();check(errors===1&&drops===1&&!s.attrs.has("data-cinema-ready"),"render failure");cleanup();
}

test("cinema math is bounded and reversible",()=>verifyMath((v,m)=>assert.ok(v,m)));
test("cinema lifecycle releases, recovers and keeps fallback",async()=>verifyLifecycle((v,m)=>assert.ok(v,m)));
