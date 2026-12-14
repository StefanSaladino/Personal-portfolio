import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {mountClosingCue} from "../app/closing-cue.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("closing chapter uses real imagery, preserves portrait and offers normal navigation",async()=>{
 const [home,c,css,config,cue]=await Promise.all(["app/page.tsx","app/AboutChapter.tsx","app/AboutChapter.module.css","next.config.ts","app/closing-cue.mjs"].map(read));
 assert.match(config,/NEXT_PUBLIC_ABOUT_PORTRAIT: String\(hasOriginalPortrait\(\)\)/);
 assert.ok(config.includes("22203e7ec7596d5aa13b5e4a941eedd1b89f1e3e713cfb6f40372e67ef63c8e4"));
 assert.match(home,/<AboutChapter \/>/);
 for(const s of ['id="about" tabIndex={-1}','id="capabilities"','href="/resume"','href="#contact"','width={1152} height={1536}','onError={()=>setUnavailable(true)}','data-about-redesign="r05-05e"','aria-hidden="true"','data-closing-shot=""','data-closing-portrait=""'])assert.ok(c.includes(s),s);
 assert.match(css,/\.portrait img\{[^}]*object-fit:contain/);
 assert.match(css,/\.montage\{[^}]*visibility:hidden/);
 assert.match(css,/cutLeft 1580ms/);
 assert.match(css,/cutRight 1660ms/);
 assert.match(css,/portraitResolve 1850ms/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/grid-template-areas:"portrait" "identity"/);
 assert.match(css,/\.opening:focus-within \.montage\{display:none\}/);
 assert.doesNotMatch(css,/filter\s*:|animation-timeline|position:sticky/);
 assert.doesNotMatch(cue,/requestAnimationFrame|addEventListener\("scroll"/);
 assert.doesNotMatch(c,/stefan-saladino\.jpg|contemplative_coastal_sunset_portrait/);
 for(const asset of ["boomer.webp","calibre.webp","oltre.webp"]){assert.ok(c.includes(asset));assert.ok((await readFile(new URL("../public/work-media/"+asset,import.meta.url))).length>0);}
});
test("supplied JPEG must be present and match the original bytes",async()=>{
 const bytes=await readFile(new URL("../public/work-media/about-portrait.jpeg",import.meta.url));
 assert.equal(bytes.length,267248);
 assert.equal(createHash("sha256").update(bytes).digest("hex"),"22203e7ec7596d5aa13b5e4a941eedd1b89f1e3e713cfb6f40372e67ef63c8e4");
});
function harness({ready=true,motion=true,broken=false}={}){
 let cb,disconnected=0,focus=false;const events=new Map(),policyEvents=new Map();
 const image={complete:ready,naturalWidth:broken?0:1152};
 const node={dataset:{},querySelectorAll:()=>[image],contains:()=>focus,addEventListener:(k,v)=>events.set(k,v),removeEventListener:k=>events.delete(k)};
 const policy={matches:motion,addEventListener:(k,v)=>policyEvents.set(k,v),removeEventListener:k=>policyEvents.delete(k)};
 const env={document:{activeElement:null},matchMedia:()=>policy,IntersectionObserver:class{constructor(fn){cb=fn}observe(){}disconnect(){disconnected++}}};
 const cleanup=mountClosingCue(node,env);
 return {node,image,events,policy,policyEvents,cleanup,enter:(ratio=.25)=>cb([{target:node,isIntersecting:ratio>0,intersectionRatio:ratio}]),focus:()=>{focus=true;events.get("focusin")?.()},disconnected:()=>disconnected};
}
test("closing cue plays once only when visible and loaded, without scroll listeners",()=>{
 const h=harness({ready:false});h.enter();assert.equal(h.node.dataset.cue,undefined);
 h.image.complete=true;h.events.get("load")();assert.equal(h.node.dataset.cue,"playing");assert.equal(h.disconnected(),1);
 h.enter(0);h.enter();assert.equal(h.disconnected(),1);
 h.cleanup();assert.equal(h.node.dataset.cue,undefined);assert.equal(h.events.size,0);
});
test("fast scroll does not launch late; missing images, focus and reduced motion settle",()=>{
 const h=harness({ready:false});h.enter();h.enter(0);h.image.complete=true;h.events.get("load")();assert.equal(h.node.dataset.cue,undefined);h.enter();assert.equal(h.node.dataset.cue,"playing");h.focus();assert.equal(h.node.dataset.cue,"settled");
 const r=harness({motion:false});assert.equal(r.node.dataset.cue,"settled");
 const b=harness({broken:true});b.enter();assert.equal(b.node.dataset.cue,"settled");
 const p=harness();p.enter();p.policy.matches=false;p.policyEvents.get("change")();assert.equal(p.node.dataset.cue,"settled");
});
