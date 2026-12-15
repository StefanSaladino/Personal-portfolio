import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createNativeShot} from "../app/cinema/native-shot.mjs";
function mockVideo(){
 let time=0;const v={readyState:2,error:null,muted:false,loop:true,playbackRate:0,plays:0,pauses:0,seeks:0,events:new Map(),play(){this.plays++;return Promise.resolve();},pause(){this.pauses++;},addEventListener(k,f){this.events.set(k,f)},removeEventListener(k){this.events.delete(k)},get currentTime(){return time},set currentTime(t){time=t;this.seeks++},advance(t){time=t}};return v;
}
test("one play per entry, no seeking during 2,000 scroll updates, pause and replay on re-entry",async()=>{const v=mockVideo();const shot=createNativeShot(v,()=>{});shot.setActive(true);await Promise.resolve();assert.ok(shot.ready());v.advance(2);for(let i=0;i<2000;i++)shot.setActive(true);assert.equal(v.plays,1);assert.equal(v.seeks,0);assert.equal(v.currentTime,2);assert.equal(v.playbackRate,1);assert.equal(v.loop,false);shot.setActive(false);assert.equal(v.pauses,1);assert.equal(shot.ready(),false);shot.setActive(true);await Promise.resolve();assert.equal(v.seeks,1);assert.equal(v.plays,2);assert.ok(shot.ready());shot.dispose();assert.equal(v.events.size,0)});
test("late play promise and autoplay rejection do not show an inactive or broken video",async()=>{const v=mockVideo();let resolve;v.play=()=>new Promise(r=>resolve=r);const shot=createNativeShot(v,()=>{});shot.setActive(true);shot.reset();resolve();await Promise.resolve();assert.equal(shot.ready(),false);const denied=mockVideo();denied.play=()=>Promise.reject(Error("blocked"));const d=createNativeShot(denied,()=>{});d.setActive(true);await Promise.resolve();assert.equal(d.ready(),false);d.dispose();shot.dispose()});
test("video error restores fallback and is not retried on every scroll frame",async()=>{const v=mockVideo();const shot=createNativeShot(v,()=>{});shot.setActive(true);await Promise.resolve();v.error={code:3};v.events.get("error")();assert.equal(shot.ready(),false);shot.setActive(true);assert.equal(v.plays,1);shot.dispose()});
test("stock sports playback is no longer mounted in the software exhibition",async()=>{
 const [s,c,p]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","package.json"].map(p=>readFile(new URL("../"+p,import.meta.url),"utf8")));
 assert.doesNotMatch(s,/<video|createNativeShot|derbyShot|trainingShot|\.currentTime\s*=/);
 assert.match(s,/productTimeline\(progress,layout==="compact"\)/);
 assert.match(s,/stillDerby\(derby\.q\)/);
 assert.match(c,/1215svh/);assert.match(c,/1230svh/);
 assert.doesNotMatch(JSON.parse(p).scripts.prebuild,/prepare-derby-media|prepare-top-training|optimize-scroll-media/);
});
