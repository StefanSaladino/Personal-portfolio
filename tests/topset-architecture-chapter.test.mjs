import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.30 replaces Top Set architecture only with source-grounded data boundaries",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetArchitectureChapter.tsx","app/work/TopSetArchitectureChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "crm" \? <CrmTenancyChapter \/> : data\.theme === "collab" \? <CollabArchitectureChapter \/> : data\.theme === "topset" \? <TopSetArchitectureChapter \/>/);
 assert.match(s,/<TopSetRecoveryChapter \/>/);
 assert.match(c,/id="architecture"/);
 assert.match(c,/id="architecture-heading"/);
 for(const token of ["workout_sessions","workout_exercises","workout_sets","workout_set_segments","exercise_catalog","scoring_events","exercise_progress_observations","apply_lifting_workout_mutation","get_my_exercise_progress_history","freeze_my_monthly_training_report_source","muscle-volume-v1","lifting-v1","Not deployment topology","never an additional XP source"])assert.ok(c.includes(token),token);
 assert.deepEqual([...c.matchAll(/id:"([^"]+)"/g)].map(m=>m[1]),["progress","competition","volume"]);
 assert.doesNotMatch(c,/<img|<svg|<canvas|<video|useState|useEffect|fetch\(|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/max-width:760px/);
 assert.doesNotMatch(css,/position:sticky|animation-timeline/);
});
test("static export isolates Top Set architecture while preserving all other routes",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<figure[^>]*data-topset-architecture="r04-30"/);assert.match(html,/id="architecture"/);assert.match(html,/href="#architecture"/);}
  else assert.doesNotMatch(html,/<figure[^>]*data-topset-architecture="r04-30"/);
 }
});
