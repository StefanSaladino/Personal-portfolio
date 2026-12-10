import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {flightModel,flightPoint,flightTrace,WALL_FT,WALL_HEIGHT_FT} from "../app/work/derby-flight.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("illustrative flight is finite, bounded and physically consistent",()=>{
 const outcomes=new Set();
 for(let s=65;s<=110;s++)for(let a=8;a<=50;a++){
  const m=flightModel(s,a);outcomes.add(m.outcome);
  assert.ok(Object.values(m).filter(v=>typeof v==="number").every(Number.isFinite));
  assert.ok(m.duration>0&&m.range>0&&m.apex>=3);
  const start=flightPoint(m,0),end=flightPoint(m,m.duration);
  assert.deepEqual(start,{x:0,y:3});
  if(m.outcome==="wall"){assert.ok(Math.abs(end.x-WALL_FT)<1e-8);assert.ok(end.y<=WALL_HEIGHT_FT+1e-8);}
  else{assert.ok(Math.abs(end.y)<1e-8);assert.ok(Math.abs(end.x-m.range)<1e-8);}
  assert.ok(m.range<900&&m.apex<250);
  assert.equal(flightTrace(m).length,73);
 }
 assert.deepEqual([...outcomes].sort(),["clear","short","wall"]);
 assert.deepEqual(flightModel(NaN,NaN),flightModel(95,28));
});
test("flight chapter is a separate Derby-only interactive exhibit",async()=>{
 const [s,h,c,p]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyHero.tsx","app/work/DerbyFlightChapter.tsx","app/work/DerbyFlightChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "hrd" && <DerbyFlightChapter \/>/);
 assert.ok(s.indexOf("<DerbyFlightChapter />")<s.indexOf("<DerbyProductReveal data={data} />"));
 assert.match(h,/href="#ball-flight"/);
 assert.match(c,/data-derby-flight="contact-02"/);
 assert.match(c,/requestAnimationFrame\(tick\)/);
 assert.match(c,/cancelAnimationFrame/);
 assert.match(c,/prefers-reduced-motion: reduce/);
 assert.match(c,/document\.hidden/);
 assert.match(c,/IntersectionObserver/);
 assert.match(c,/role="status"/);
 assert.match(c,/Not the actual game engine/);
 assert.match(p,/max-width:760px/);
});
test("flight exhibit exported only on Derby",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){assert.match(html,/data-derby-flight="contact-02"/);assert.match(html,/id="ball-flight"/);assert.match(html,/href="#ball-flight"/);}
  else assert.doesNotMatch(html,/data-derby-flight="contact-02"/);
 }
});
