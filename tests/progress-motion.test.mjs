import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {progressFrame,EXAMPLE_SET,setMetrics} from "../app/cinema/progress-motion.mjs";
import {topFrame} from "../app/cinema/top-motion.mjs";
test("workout story preserves arrival, orders footage and set-derived metrics, and reverses",()=>{for(const compact of [false,true]){const edge=compact?1025/1325:1010/1310;const a=progressFrame(edge,compact);assert.equal(a.top,1);assert.equal(topFrame(a.top,compact).screen,1);assert.equal(a.detail,0);assert.equal(a.film,0);const end=progressFrame(1,compact);assert.equal(end.competition,1);assert.equal(end.link,true);const frames=Array.from({length:1001},(_,i)=>progressFrame(i/1000,compact));assert.deepEqual(frames,Array.from({length:1001},(_,i)=>progressFrame((1000-i)/1000,compact)).reverse());for(const f of frames){assert.ok(f.competition<=f.metric&&f.metric<=f.history&&f.history<=f.detail);assert.ok(f.phoneScale>=1-1e-9&&f.phoneScale<=1.2+1e-9);}}assert.equal(setMetrics(EXAMPLE_SET).volume,800);assert.equal(setMetrics(EXAMPLE_SET).e1rm.toFixed(1),"126.7");});
test("the actual workout capture flows directly into the progress exhibit",async()=>{
 const [s,c,p]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","package.json"].map(p=>readFile(new URL("../"+p,import.meta.url),"utf8")));
 assert.match(s,/topFrame\(workout\.top/);assert.match(s,/top-set-active-workout\.jpeg/);
 assert.doesNotMatch(s,/data-training-film|bench\.mp4|<video/);
 assert.match(s,/single set does not establish a rank or XP award/);
 assert.match(c,/1215svh/);assert.match(c,/1230svh/);
 assert.doesNotMatch(JSON.parse(p).scripts.prebuild,/prepare-top-training/);
 assert.match(s,/<TopSetFallback\/>/);
});
