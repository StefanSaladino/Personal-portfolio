import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {makeExample,setAction,displayWeight} from "../app/work/topset-workout-demo.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("copy preserves the completed original and creates an independent incomplete row",()=>{
 const initial=makeExample("standard");
 const copy=setAction(initial,{type:"copy"});
 assert.equal(copy.sets.length,2);
 assert.equal(copy.sets[1].complete,false);
 assert.notEqual(copy.sets[0].stages[0],copy.sets[1].stages[0]);
 const edited=setAction(copy,{type:"reps",id:2,stage:0,delta:1});
 assert.equal(edited.sets[0].stages[0].reps,8);
 assert.equal(edited.sets[1].stages[0].reps,9);
 assert.equal(setAction(edited,{type:"toggle",id:2}).sets[1].complete,true);
 assert.equal(setAction(initial,{type:"reps",id:1,stage:0,delta:1}).sets[0].stages[0].reps,8);
 assert.equal(setAction(copy,{type:"copy"}),copy);
});
test("advanced examples retain one logical set, ordered stages and parent completion",()=>{
 for(const [v,n] of [["drop",3],["pyramid",5]]){
  const initial=makeExample(v);
  assert.equal(initial.sets.length,1);
  assert.equal(initial.sets[0].stages.length,n);
  assert.equal(initial.sets[0].complete,false);
  const completed=setAction(initial,{type:"toggle",id:1});
  assert.equal(completed.sets[0].complete,true);
  assert.equal(completed.sets[0].stages.length,n);
  assert.equal(setAction(completed,{type:"toggle",id:1}).sets[0].complete,false);
  assert.equal(setAction(initial,{type:"copy"}),initial);
 }
 assert.equal(displayWeight(100,"lb"),220.46);
 assert.equal(displayWeight(100,"kg"),100);
});
test("only Top Set receives a native accessible editorial ledger",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetWorkoutChapter.tsx","app/work/TopSetWorkoutChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "topset" \? <TopSetWorkoutChapter \/> : <CaseMedia/);
 assert.match(s,/const hero = data\.theme === "topset" \? <TopSetHero data=\{data\} \/>/);
 assert.match(c,/id="interface"/);
 assert.match(c,/aria-live="polite"/);
 assert.match(c,/aria-pressed=\{state.variant===v\}/);
 assert.match(c,/Not the application UI/);
 assert.match(c,/does not save a workout, award XP or contact a server/);
 assert.doesNotMatch(c,/<img|<svg|<canvas|<video|fetch\(|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/max-width:760px/);
});
test("static export isolates the new workout chapter",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<div[^>]*data-topset-workout="r04-26"/);assert.match(html,/id="interface"/);assert.match(html,/href="#interface"/);}
  else assert.doesNotMatch(html,/<div[^>]*data-topset-workout="r04-26"/);
 }
});
