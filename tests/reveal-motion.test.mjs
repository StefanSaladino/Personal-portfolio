import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {revealFrame} from "../app/cinema/reveal-motion.mjs";
import {derbyFrame} from "../app/cinema/derby-motion.mjs";
test("product aperture extends rather than changes approved Derby timeline",()=>{for(const compact of [false,true]){const edge=compact?425/535:410/520;const at=revealFrame(edge,compact);assert.equal(at.derby,1);assert.equal(at.radius,0);assert.equal(at.link,false);assert.equal(derbyFrame(at.derby,compact).macro,1);const end=revealFrame(1,compact);assert.equal(end.radius,78);assert.equal(end.capture,1);assert.equal(end.copy,1);assert.equal(end.scale,1);assert.equal(end.link,true);const frames=Array.from({length:1001},(_,i)=>revealFrame(i/1000,compact));assert.deepEqual(frames,Array.from({length:1001},(_,i)=>revealFrame((1000-i)/1000,compact)).reverse());for(const f of frames){assert.ok(f.radius>=0&&f.radius<=78);assert.ok(f.capture>=0&&f.capture<=1);if(f.q===0)assert.equal(f.visible,false);}}});
test("genuine practice capture, accessible case study and motion fallback replace legacy Derby card",async()=>{const [s,c,p]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","app/page.tsx"].map(p=>readFile(new URL("../"+p,import.meta.url),"utf8")));assert.match(s,/\/projects\/home-run-derby-dashboard\.png/);assert.match(s,/href="\/work\/home-run-derby\//);assert.match(s,/<DerbyProduct fallback\/>/);assert.match(s,/revealFrame\(collab\.reveal/);assert.match(c,/clip-path:circle/);assert.match(c,/620svh/);assert.match(c,/635svh/);assert.match(c,/prefers-reduced-motion:reduce/);assert.doesNotMatch(p,/cases\.slice/);assert.doesNotMatch(p,/home-run-derby-dashboard\.png/);});


test("the expanding aperture always contains the real product, never an empty fading surface",()=>{
 for(const compact of [false,true]){
  const edge=compact?425/535:410/520;let previous=0;
  for(let i=1;i<=1000;i++){const f=revealFrame(edge+(1-edge)*i/1000,compact);assert.ok(f.visible);assert.equal(f.surface,1);assert.equal(f.capture,1);assert.ok(f.radius>=previous);previous=f.radius;}
  assert.equal(previous,78);
 }
});
test("the homepage mounts only one baseball image",async()=>{
 const [source,css,budget]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","app/cinema/render-budget.mjs"].map(p=>readFile(new URL("../"+p,import.meta.url),"utf8")));
 assert.equal((source.match(/src=\{BASEBALL\}/g)||[]).length,1);
 assert.doesNotMatch(source,/styles\.macroBall/);
 assert.match(css,/\.derbyWorld \.baseball\{opacity:var\(--ball\)\}/);
 assert.match(css,/left:calc\(68% - 18% \* var\(--ball-advance\)\)/);
 assert.match(budget,/ball-\|derby-title/);
});
