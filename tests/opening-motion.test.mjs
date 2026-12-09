import assert from "node:assert/strict";
import test from "node:test";
import {openingFrame,TRACK} from "../app/opening-motion.mjs";
test("film journey is bounded, reversible and continuous",()=>{
 for(const mobile of [false,true]){
  const start=openingFrame(0,mobile),end=openingFrame(1,mobile);
  assert.equal(start.intro,1);assert.equal(start.project,0);assert.equal(end.finish,1);assert.equal(end.aperture,0);
  assert.ok(openingFrame(.3,mobile).project>.9);assert.ok(openingFrame(.65,mobile).titleZ>0);
  for(let i=0;i<=10000;i++){const f=openingFrame(i/10000,mobile);assert.deepEqual(f,openingFrame(i/10000,mobile));assert.ok(Object.values(f).every(Number.isFinite));for(const k of ["intro","aperture","project","finish","credit"])assert.ok(f[k]>=0&&f[k]<=1,k);assert.ok(f.zoom>=1);}
  for(const p of TRACK.slice(1,-1)){const a=openingFrame(p-1e-7,mobile),b=openingFrame(p+1e-7,mobile);for(const k of Object.keys(a))assert.ok(Math.abs(a[k]-b[k])<.01,k)}
 }
});