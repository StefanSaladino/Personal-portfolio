import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {epley,compare} from "../app/work/topset-progress-demo.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("weighted progression uses the documented Epley range and strict new-best comparison",()=>{
 assert.equal(epley(100,12),140);
 for(const r of [0,13,NaN])assert.equal(epley(100,r),null);
 assert.equal(epley(0,5),null);
 const higher=compare("weighted",0),lower=compare("weighted",1),equal=compare("weighted",2),outside=compare("weighted",3);
 assert.equal(higher.status,"new-best");
 assert.equal(higher.best,higher.latest);
 assert.equal(lower.status,"retained");
 assert.equal(lower.best,lower.prior);
 assert.equal(equal.status,"matched");
 assert.equal(outside.latest,null);
 assert.equal(outside.best,outside.prior);
 assert.equal(outside.volume,1300);
});
test("bodyweight comparisons exclude added and assisted observations",()=>{
 assert.equal(compare("bodyweight",0).best,12);
 assert.equal(compare("bodyweight",1).best,10);
 for(const i of [2,3]){const result=compare("bodyweight",i);assert.equal(result.latest,null);assert.equal(result.status,"not-comparable");assert.equal(result.best,10);assert.equal(result.change,null);}
});
test("R04.27 integrates only on Top Set with accessible local controls",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetProgressChapter.tsx","app/work/TopSetProgressChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "topset" && <TopSetProgressChapter \/>/);
 assert.match(s,/id: "progression", label: "Progression"/);
 assert.match(s,/<TopSetWorkoutChapter \/>/);
 assert.match(c,/id="progression"/);
 assert.match(c,/aria-live="polite"/);
 assert.match(c,/aria-pressed=\{selected===index\}/);
 assert.match(c,/No actual workout history/);
 assert.match(c,/not a recreation of the Progress screen/);
 assert.doesNotMatch(c,/<img|<svg|<canvas|<video|fetch\(|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/max-width:760px/);
});
test("static export isolates progression and keeps chapter navigation",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<div[^>]*data-topset-progression="r04-27"/);assert.match(html,/id="progression"/);assert.match(html,/href="#progression"/);}
  else assert.doesNotMatch(html,/<div[^>]*data-topset-progression="r04-27"/);
 }
});
