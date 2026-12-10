import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {RECOVERY_PATHS,advance,previous} from "../app/work/topset-recovery-demo.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("illustrative recovery traces retain authoritative state and bound navigation",()=>{
 const [lost,ambiguous,conflict,retry]=RECOVERY_PATHS;
 assert.deepEqual(lost.stages.map(s=>s.server),[8,8,9,9]);
 assert.deepEqual(ambiguous.stages.map(s=>s.server),[2,3,3,3]);
 assert.deepEqual(ambiguous.stages.map(s=>s.device),[2,2,2,3]);
 assert.deepEqual(conflict.stages.map(s=>s.server),[8,10,10,10]);
 assert.equal(conflict.stages[2].queue,"Conflict");
 assert.equal(conflict.stages[3].device,10);
 assert.equal(conflict.stages[3].receipt,false);
 assert.deepEqual(retry.stages.map(s=>s.attempt),[0,1,2,3,4,0]);
 assert.equal(retry.stages[4].queue,"Blocked");
 for(const p of RECOVERY_PATHS){assert.equal(advance(p,p.stages.length-1),p.stages.length-1);assert.equal(advance(p,0),1);}
 assert.equal(previous(0),0);
});
test("R04.29 is isolated, preserves other chapters and is explicitly local",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetRecoveryChapter.tsx","app/work/TopSetRecoveryChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "topset" && <TopSetRecoveryChapter \/>/);
 assert.match(s,/id: "recovery", label: "Recovery"/);
 assert.match(s,/<TopSetCompetitionChapter \/>/);
 assert.match(c,/id="recovery"/);
 assert.match(c,/aria-live="polite"/);
 assert.match(c,/aria-current=\{index===step\?"step":undefined\}/);
 assert.match(c,/No network activity/);
 assert.match(c,/does not access IndexedDB/);
 assert.match(c,/Use server version/);
 assert.match(c,/Retry sync/);
 assert.doesNotMatch(c,/<img|<svg|<canvas|<video|fetch\(|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/max-width:760px/);
});
test("export isolates recovery and retains the navigation anchor",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<div[^>]*data-topset-recovery="r04-29"/);assert.match(html,/id="recovery"/);assert.match(html,/href="#recovery"/);}
  else assert.doesNotMatch(html,/<div[^>]*data-topset-recovery="r04-29"/);
 }
});
