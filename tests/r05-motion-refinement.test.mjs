import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {mountInteractionMode} from "../app/interaction-mode.mjs";
import {mountEntrance} from "../app/cinema/entrance.mjs";
import {mountCinema} from "../app/cinema/lifecycle.mjs";
function target(){
 const events=new Map(),attrs=new Map();
 return {attrs,events,addEventListener(k,f){if(!events.has(k))events.set(k,new Set());events.get(k).add(f);},removeEventListener(k,f){events.get(k)?.delete(f);},fire(k,e={}){events.get(k)?.forEach(f=>f(e));},setAttribute(k,v){attrs.set(k,v);},removeAttribute(k){attrs.delete(k);}};
}
test("pointer styling is removed by keyboard input without blurring any control",()=>{
 const root=target(),doc=Object.assign(target(),{documentElement:root});
 const stop=mountInteractionMode(doc);
 doc.fire("pointerdown");
 assert.equal(root.attrs.get("data-input-modality"),"pointer");
 doc.fire("keydown",{key:"Shift"});
 assert.equal(root.attrs.get("data-input-modality"),"pointer");
 doc.fire("keydown",{key:"Tab"});
 assert.equal(root.attrs.has("data-input-modality"),false);
 doc.fire("pointerdown");doc.fire("keydown",{key:"Enter"});
 assert.equal(root.attrs.has("data-input-modality"),false);
 stop();doc.fire("pointerdown");assert.equal(root.attrs.size,0);
});
test("entrance runs once, only when visible, and respects motion policy changes",()=>{
 const element=target(),policy=Object.assign(target(),{matches:true});
 const instances=[];
 const env={matchMedia:()=>policy,IntersectionObserver:class{constructor(fn){this.fn=fn;instances.push(this);}observe(e){this.element=e;}disconnect(){this.disconnected=true;}}};
 const stop=mountEntrance(element,env);
 instances[0].fn([{isIntersecting:false}]);assert.equal(element.attrs.size,0);
 instances[0].fn([{isIntersecting:true}]);assert.equal(element.attrs.get("data-entrance-played"),"true");assert.equal(instances[0].disconnected,true);
 policy.matches=false;policy.fire("change");assert.equal(element.attrs.size,0);
 policy.matches=true;policy.fire("change");assert.equal(instances.length,1);
 stop();assert.equal(element.attrs.size,0);
 assert.doesNotThrow(()=>mountEntrance(element,{})());
});
test("offscreen cinema scrolls do not schedule layout work, entry and exit still render or release",async()=>{
 const doc=Object.assign(target(),{hidden:false}),reduced=Object.assign(target(),{matches:false}),compact=Object.assign(target(),{matches:false});
 let observer,reads=0,top=2000,disposed=0,rendered=0,id=0;
 const jobs=new Map();
 const env=Object.assign(target(),{document:doc,innerHeight:800,devicePixelRatio:1,AbortController,matchMedia:q=>q.includes("reduced-motion")?reduced:compact,requestAnimationFrame:f=>{jobs.set(++id,f);return id;},cancelAnimationFrame:n=>jobs.delete(n),IntersectionObserver:class{constructor(fn){observer=this;this.fn=fn;}observe(){}disconnect(){this.disconnected=true;}}});
 const track=Object.assign(target(),{getBoundingClientRect(){reads++;return {top,bottom:top+1600,height:1600,width:800};}});
 const stage=Object.assign(target(),{getBoundingClientRect(){return {top:0,bottom:800,height:800,width:800};}});
 const flush=()=>{const all=[...jobs.values()];jobs.clear();all.forEach(f=>f());};
 const settle=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
 const stop=mountCinema([{track,stage,create:()=>({render(){rendered++;},dispose(){disposed++;}})}],env);
 observer.fn([{target:track,isIntersecting:false}]);flush();const before=reads;
 for(let i=0;i<30;i++)env.fire("scroll");assert.equal(jobs.size,0);assert.equal(reads,before);
 top=0;observer.fn([{target:track,isIntersecting:true}]);flush();await settle();flush();assert.equal(rendered,1);
 top=-1700;observer.fn([{target:track,isIntersecting:false}]);flush();assert.equal(disposed,1);
 env.fire("scroll");assert.equal(jobs.size,0);
 stop();assert.equal(observer.disconnected,true);
});
test("global keyboard focus remains present and closing fades are time-based",async()=>{
 const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
 const [css,h,c,t]=await Promise.all(["app/globals.css","app/SiteHeader.tsx","app/work/CollabClosing.module.css","app/work/TopSetClosing.module.css"].map(read));
 assert.match(css,/html\[data-input-modality="pointer"\] :focus:not\(/);
 assert.match(css,/a:focus-visible,[\s\S]*?outline: 3px solid var\(--accent\)/);
 assert.match(h,/mountInteractionMode\(document\)/);
 for(const sheet of [c,t]){assert.match(sheet,/data-entrance-played="true"/);assert.doesNotMatch(sheet,/animation-timeline:/);assert.match(sheet,/prefers-reduced-motion:reduce/);}
});
