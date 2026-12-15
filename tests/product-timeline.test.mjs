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
test("one ball travels continuously and never crossfades into a duplicate",()=>{
 assert.deepEqual(stillDerby(0),{advance:0,title:1,scale:1});
 assert.deepEqual(stillDerby(1),{advance:1,title:0,scale:1.32});
 let previous=stillDerby(0);
 for(let i=1;i<=1000;i++){const v=stillDerby(i/1000);assert.ok(v.advance>=previous.advance&&v.title<=previous.title&&v.scale>=previous.scale&&v.scale<=1.32);assert.ok(v.scale-previous.scale<.001);previous=v;}
});
