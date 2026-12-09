import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {crmFrame} from "../app/cinema/crm-motion.mjs";
test("CRM uses the approved photo, no procedural substitute, and an accessible fallback",async()=>{
 const [page,scene,css,asset]=await Promise.all(["app/page.tsx","app/CrmScene.tsx","app/CrmScene.module.css","public/software-media/crm/monolith.webp"].map(p=>readFile(new URL("../"+p,import.meta.url))));
 assert.match(page.toString(),/<CrmScene \/>/);assert.doesNotMatch(page.toString(),/architecture-art/);
 assert.doesNotMatch(page.toString(),/cases\.slice/);assert.match(scene.toString(),/<TopSetFallback\/>/);assert.match(scene.toString(),/Conceptual architecture/);assert.match(scene.toString(),/href="\/work\/boomer-automation-crm\//);
 assert.match(scene.toString(),/data-crm-layer/);assert.doesNotMatch(scene.toString(),/createCrmRenderer|<canvas/);
 assert.match(css.toString(),/position:sticky/);assert.match(css.toString(),/prefers-reduced-motion/);
 assert.equal(asset.subarray(0,4).toString(),"RIFF");assert.equal(asset.subarray(8,12).toString(),"WEBP");
});
test("CRM timeline opens, holds, and exactly reassembles; it is reversible",()=>{
 assert.deepEqual([crmFrame(0).blend,crmFrame(0).separation],[0,0]);assert.deepEqual([crmFrame(.55).blend,crmFrame(.55).separation],[1,1]);assert.deepEqual([crmFrame(1).blend,crmFrame(1).separation],[0,0]);
 assert.equal(crmFrame(.19).separation,0);assert.equal(crmFrame(.88).separation,0);
 const sequence=Array.from({length:1001},(_,i)=>crmFrame(i/1000));
 assert.deepEqual(sequence,Array.from({length:1001},(_,i)=>crmFrame((1000-i)/1000)).reverse());
 for(const f of sequence)for(const k of ["separation","blend","detail","exit"])assert.ok(f[k]>=0&&f[k]<=1);
});
