import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {NOTE,STEPS,nextNoteStep} from "../app/work/collab-note-demo.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("fictional next-login lifecycle is ordered and immutable",()=>{
 assert.equal(STEPS.length,4);
 assert.deepEqual(STEPS.map(s=>s.label),["Compose","Pending","Seen","Dismissed"]);
 assert.deepEqual(STEPS.map(s=>s.location),[0,0,1,1]);
 assert.deepEqual([0,1,2,3,-1,NaN].map(nextNoteStep),[1,2,3,0,0,0]);
 assert.ok(Object.isFrozen(STEPS)&&STEPS.every(Object.isFrozen));
 assert.ok(STEPS[2].detail.includes("seen_at"));
 assert.ok(NOTE.length>0);
});
test("R04.20 uses only original product capture and local controls",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabSyncChapter.tsx","app/work/CollabSyncChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "collab" && <CollabSyncChapter/);
 assert.match(s,/id: "synchronization", label: "Synchronization"/);
 assert.match(c,/id="synchronization"/);
 assert.match(c,/data-collab-sync="r04-20"/);
 assert.match(c,/Fictional message · No live account/);
 assert.match(c,/not recreated app screens/);
 assert.match(c,/aria-live="polite"/);
 assert.match(c,/onClick=\{\(\)=>setStep\(s=>nextNoteStep\(s\)\)\}/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(c+css,/fetch\(|supabase\.from|setInterval\(|setTimeout\(|<canvas|<svg|scrollTo\(|preventDefault\(/);
});
test("R04.20 exported only on Collaborative",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){assert.match(html,/data-collab-sync="r04-20"/);assert.match(html,/href="#synchronization"/);}
  else assert.doesNotMatch(html,/data-collab-sync="r04-20"/);
 }
});
