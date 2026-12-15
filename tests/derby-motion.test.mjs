import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {derbyFrame,filmSeek,filmWeights} from "../app/cinema/derby-motion.mjs";
import {bridgeFrame} from "../app/cinema/bridge-motion.mjs";
test("Derby preserves the locked arrival, scrubs a real clip, and cuts to a separate macro shot",()=>{for(const compact of [false,true]){const edge=compact?275/425:260/410,at=q=>derbyFrame(edge+(1-edge)*q,compact);const a=at(0);assert.equal(a.bridge,1);assert.equal(bridgeFrame(a.bridge,compact).ball,1);assert.equal(a.arrival,1);assert.equal(a.film,0);assert.equal(a.title,1);assert.equal(at(.5).film,1);assert.equal(at(1).macro,1);assert.equal(at(1).film,0);const frames=Array.from({length:1001},(_,i)=>derbyFrame(i/1000,compact));assert.deepEqual(frames,Array.from({length:1001},(_,i)=>derbyFrame((1000-i)/1000,compact)).reverse());let prev=0;for(const f of frames){assert.ok(f.filmTime>=prev);prev=f.filmTime;const fallback=filmWeights(f,false);assert.equal(fallback.film,0);assert.ok(Math.abs(fallback.arrival+fallback.macro-1)<1e-8);}}assert.equal(filmSeek(0,17),0);assert.ok(filmSeek(1,17)<17);assert.equal(filmSeek(1,0),null);});
test("Derby uses a photographic match cut and genuine game capture, not stock video",async()=>{
 const [s,c,p]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","package.json"].map(p=>readFile(new URL("../"+p,import.meta.url),"utf8")));
 assert.match(s,/bridgeFrame\(derby\.bridge/);assert.match(s,/src=\{BASEBALL\}/);
 assert.match(s,/stillDerby\(derby\.q\)/);assert.match(s,/home-run-derby-dashboard\.png/);
 assert.doesNotMatch(s,/<video|swing\.mp4|createNativeShot|styles\.bat|swingGeometry/);
 assert.match(c,/1215svh/);assert.match(c,/1230svh/);
 assert.doesNotMatch(JSON.parse(p).scripts.prebuild,/prepare-derby-media/);
});
