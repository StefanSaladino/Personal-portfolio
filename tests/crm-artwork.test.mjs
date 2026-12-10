import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const assets=[{"name":"tenancy","size":15134,"hash":"79a4e263aa6df3f12143fab3d63284e3a7d00abd772c2f9e6227e9a12fb34f64"},{"name":"authority","size":8762,"hash":"01c81458f9cf7d0b6322bacb4447f736ed0ee7b0826ac2ca4d5ca3fa218f0191"},{"name":"inspection","size":27968,"hash":"5ac2479ce50bb3dd56db757303ff13a3b57e016937676e5ef8d0fe98804ebfdf"},{"name":"materials","size":23966,"hash":"1f2ea4127c3c5f78fa59c8e4eef5e79d0340997fb335e4de99611e2d0800aac0"}];
test("CRM locally hosted photographic artwork is intact",async()=>{
 for(const item of assets){const b=await readFile(new URL("../public/software-media/crm/"+item.name+".webp",import.meta.url));assert.equal(b.length,item.size);assert.equal(createHash("sha256").update(b).digest("hex"),item.hash);}
});
test("all four artwork assets appear in the exported CRM case study only",async()=>{
 const html=await readFile(new URL("../out/work/boomer-automation-crm/index.html",import.meta.url),"utf8");for(const item of assets)assert.ok(html.includes("/software-media/crm/"+item.name+".webp"));
 for(const slug of ["home-run-derby","collaborative-pwa","top-set"]){const other=await readFile(new URL("../out/work/"+slug+"/index.html",import.meta.url),"utf8");for(const item of assets)assert.ok(!other.includes("/software-media/crm/"+item.name+".webp"));}
});
