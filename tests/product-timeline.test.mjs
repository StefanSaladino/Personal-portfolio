import test from "node:test";
import assert from "node:assert/strict";
import {productTimeline,stillDerby} from "../app/cinema/product-timeline.mjs";
test("footage removal shortens both runways without changing remaining chapter boundaries",()=>{
 for(const compact of [false,true]){
  const d=compact?15:0;
  const old=[0,260+d,410+d,1010+d,1130+d,1310+d];
  const next=[0,260+d,315+d,915+d,935+d,1115+d];
  for(let i=0;i<old.length;i++)assert.ok(Math.abs(productTimeline(next[i]/next.at(-1),compact)-old[i]/old.at(-1))<1e-9);
  let last=0;for(let i=0;i<=1000;i++){const p=productTimeline(i/1000,compact);assert.ok(p>=last&&p<=1);last=p;}
  assert.equal(last,1);
 }
});
test("ball photograph transitions continuously into the macro aperture",()=>{
 assert.deepEqual(stillDerby(0),{arrival:1,macro:0,title:1,scale:1});
 assert.deepEqual(stillDerby(1),{arrival:0,macro:1,title:0,scale:1.32});
 for(let i=0;i<=100;i++){const v=stillDerby(i/100);assert.ok(Math.abs(v.arrival+v.macro-1)<1e-9);assert.ok(v.scale>=1&&v.scale<=1.32);}
});
