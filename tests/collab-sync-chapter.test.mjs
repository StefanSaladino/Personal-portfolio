import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {INITIAL,EVENTS,traceEvent} from "../app/work/collab-sync-trace.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("local trace distinguishes write/read and stale response",()=>{
 const a=traceEvent(INITIAL,"write");assert.equal(a.saved,"planned");assert.equal(a.author,"planned");assert.equal(a.reader,"idea");
 const b=traceEvent(a,"read");assert.equal(b.reader,"planned");assert.equal(b.phase,2);
 const c=traceEvent(b,"newer");const d=traceEvent(c,"older");assert.equal(d.accepted,2);assert.equal(d.ignored,true);assert.equal(d.saved,"planned");
 assert.equal(traceEvent(d,"reset"),INITIAL);assert.equal(traceEvent(INITIAL,"older"),INITIAL);assert.equal(EVENTS.length,5);
});
test("case-specific data trace has no duplicate phone or note storyboard",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabSyncChapter.tsx","app/work/CollabSyncChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "collab" && <CollabSyncChapter \/>/);
 assert.match(c,/data-sync-refinement="database-trace"/);assert.match(c,/requestCounter.current !== requestId/);
 assert.match(c,/not a claim that date-idea lists automatically subscribe/);assert.match(c,/aria-live="polite"/);
 assert.match(css,/prefers-reduced-motion:no-preference/);
 assert.doesNotMatch(c+css,/<img|deviceSpace|noteRail|Coffee and a walk|<svg|<canvas|fetch\(|setTimeout\(/);
});
test("sync trace is exclusive to Collaborative",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){assert.match(html,/data-sync-refinement="database-trace"/);assert.match(html,/href="#synchronization"/);}
  else assert.doesNotMatch(html,/data-sync-refinement="database-trace"/);
 }
});
