import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {SCENARIOS,weightedBonus,exampleScore} from "../app/work/topset-competition-demo.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("example awards demonstrate equal relative improvement, baseline, caps and cardio",()=>{
 const totals=SCENARIOS.map(s=>s.people.map(p=>exampleScore(p).total));
 assert.deepEqual(totals,[[90,90],[70,85],[125,125],[15,85]]);
 assert.equal(exampleScore(SCENARIOS[3].people[0]).liftingDay,false);
 assert.equal(exampleScore(SCENARIOS[3].people[1]).liftingDay,true);
 const cap=exampleScore(SCENARIOS[2].people[1]);
 assert.deepEqual([cap.lifting,cap.exercise,cap.progression,cap.cardio],[50,30,30,15]);
});
test("weighted progression tiers, eligibility assumptions and duplicate example inputs",()=>{
 assert.deepEqual([weightedBonus(null,105),weightedBonus(100,100.9),weightedBonus(100,101),weightedBonus(100,102.5),weightedBonus(100,105)],[0,0,5,10,15]);
 assert.equal(exampleScore({lifts:1,exercises:["a","a"],improvements:[{id:"a",prior:100,current:105},{id:"a",prior:100,current:103}],runs:[14,20,35]}).total,80);
 assert.equal(exampleScore({lifts:0,exercises:[],improvements:[{id:"a",prior:100,current:105}],runs:[14,361]}).total,0);
});
test("R04.28 is scoped to Top Set and preserves earlier chapters",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetCompetitionChapter.tsx","app/work/TopSetCompetitionChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "topset" && <TopSetCompetitionChapter \/>/);
 assert.match(s,/id: "competition", label: "Competition"/);
 assert.match(s,/<TopSetProgressChapter \/>/);
 assert.match(c,/id="competition"/);
 assert.match(c,/aria-live="polite"/);
 assert.match(c,/aria-pressed=\{selected===index\}/);
 assert.match(c,/No live standings/);
 assert.match(c,/never awards actual XP/);
 assert.doesNotMatch(c,/<img|<svg|<canvas|<video|fetch\(|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/max-width:760px/);
});
test("export isolates competition and preserves its anchor",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<div[^>]*data-topset-competition="r04-28"/);assert.match(html,/id="competition"/);assert.match(html,/href="#competition"/);}
  else assert.doesNotMatch(html,/<div[^>]*data-topset-competition="r04-28"/);
 }
});
