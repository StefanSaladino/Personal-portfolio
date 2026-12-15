import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {settleFilm,filmPose,filmRaster} from "../app/film-handoff.mjs";
test("camera response is time-based at 30, 60 and 120Hz, reversible and settles exactly",()=>{
 const results=[30,60,120].map(hz=>{let p=.3;for(let i=0;i<hz/2;i++)p=settleFilm(p,.43,1000/hz);return p;});
 assert.ok(Math.max(...results)-Math.min(...results)<.001);
 for(const hz of [30,60,120]){let p=0;for(let i=0;i<hz;i++)p=settleFilm(p,1,1000/hz);assert.equal(p,1);for(let i=0;i<hz;i++)p=settleFilm(p,0,1000/hz);assert.equal(p,0);}
 assert.ok(settleFilm(0,1,16)>=.84);
});
test("gallery registration is exact at the end and the real screenshot owns the handoff",()=>{
 for(const geometry of [{sourceX:1080,sourceY:450,sourceSize:980,goalX:900,goalY:450,goalSize:1600,run:900},{sourceX:234,sourceY:570,sourceSize:500,goalX:195,goalY:280,goalSize:760,run:844}]){
  const start=filmPose(0,0,geometry),end=filmPose(1,1,geometry);
  assert.equal(start.scale,1);assert.equal(start.tx,0);assert.equal(start.crop,0);assert.equal(start.gallery,0);
  assert.ok(Math.abs(end.scale*geometry.sourceSize-geometry.goalSize)<1e-8);
  assert.equal(end.tx,geometry.goalX-geometry.sourceX);assert.equal(end.ty,geometry.goalY-geometry.sourceY);
  assert.equal(end.crop,1);assert.equal(end.opacity,0);assert.equal(end.gallery,1);
  assert.equal(filmPose(.84,1,geometry).gallery,1);
  let previous=0;for(let i=0;i<=1000;i++){const p=i/1000,f=filmPose(p,p,geometry);assert.ok(f.gallery>=previous);assert.ok(f.opacity>=0&&f.opacity<=1);assert.ok(Math.max(f.opacity,f.gallery)>.60);previous=f.gallery;}
 }
});
test("raster cap and source contracts avoid per-frame DOM masks and redundant projection work",async()=>{
 assert.equal(filmRaster(900,3,true),1100);assert.equal(filmRaster(1300,2,false),1600);
 const [s,f,c]=await Promise.all(["app/Showcase.tsx","app/film.ts","app/globals.css"].map(p=>readFile(new URL("../"+p,import.meta.url),"utf8")));
 assert.match(s,/window.scrollY - documentTop/);
 assert.match(s,/key !== lastDraw/);
 assert.doesNotMatch(s,/canvas.style.clipPath|--shade|--crop/);
 assert.match(f,/gl.scissor\(/);
 assert.match(f,/gl.disable\(gl.SCISSOR_TEST\)/);
 assert.match(c,/\.sequence\[data-gpu\] \.pin\{mask-image:none/);
 assert.match(c,/\.work-screen:focus-within \{ opacity: 1; \}/);
});
