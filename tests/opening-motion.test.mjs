import assert from "node:assert/strict";
import test from "node:test";
import {openingFrame,TRACK} from "../app/opening-motion.mjs";
test("camera timeline is bounded, reversible and continuous across all beats",()=>{
 for(const mobile of [false,true]){
  const start=openingFrame(0,mobile),end=openingFrame(1,mobile);
  assert.equal(start.split,0);assert.equal(end.split,0);assert.equal(openingFrame(.62,mobile).split,1);
  for(let i=0;i<=10000;i++){const p=i/10000,f=openingFrame(p,mobile);assert.deepEqual(f,openingFrame(p,mobile));assert.ok(Object.values(f).every(Number.isFinite));assert.ok(f.split>=0&&f.split<=1&&f.scale>0&&f.copy>=0&&f.copy<=1)}
  for(const [p] of TRACK.slice(1,-1)){const a=openingFrame(p-1e-6,mobile),b=openingFrame(p+1e-6,mobile);for(const k of Object.keys(a))assert.ok(Math.abs(a[k]-b[k])<.001,k)}
 }
});
