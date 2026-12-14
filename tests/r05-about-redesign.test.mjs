import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("about preserves navigation, authentic narrative and uncropped portrait composition",async()=>{
 const [home,c,css,config]=await Promise.all(["app/page.tsx","app/AboutChapter.tsx","app/AboutChapter.module.css","next.config.ts"].map(read));
 assert.match(config,/NEXT_PUBLIC_ABOUT_PORTRAIT: String\(hasOriginalPortrait\(\)\)/);
 assert.ok(config.includes("22203e7ec7596d5aa13b5e4a941eedd1b89f1e3e713cfb6f40372e67ef63c8e4"));
 assert.match(home,/<AboutChapter \/>/);
 assert.match(c,/id="about" tabIndex=\{-1\}/);
 assert.match(c,/id="capabilities"/);
 assert.match(c,/href="\/resume"/);
 assert.match(c,/href="#contact"/);
 assert.match(c,/width=\{1152\} height=\{1536\}/);
 assert.match(c,/onError=\{\(\)=>setUnavailable\(true\)\}/);
 assert.match(css,/object-fit:contain/);
 assert.match(css,/data-portrait-unavailable="true"/);
 assert.match(c,/NEXT_PUBLIC_ABOUT_PORTRAIT/);
 assert.match(c,/data-about-redesign="r05-05a-portrait"/);
 assert.match(css,/\.edition\{/);
 assert.match(css,/\.story:global\(#capabilities\)/);
 assert.match(css,/portraitArrival 760ms/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(css,/filter\s*:|object-fit:cover|animation-timeline|position:sticky/);
 assert.doesNotMatch(c,/stefan-saladino\.jpg|contemplative_coastal_sunset_portrait/);
});
test("supplied JPEG must match the original bytes when added",async t=>{
 let bytes;
 try{bytes=await readFile(new URL("../public/work-media/about-portrait.jpeg",import.meta.url));}
 catch(e){if(e.code==="ENOENT"){t.skip("Original photograph still needs to be uploaded — release blocker");return;}throw e;}
 assert.equal(bytes.length,267248);
 assert.equal(createHash("sha256").update(bytes).digest("hex"),"22203e7ec7596d5aa13b5e4a941eedd1b89f1e3e713cfb6f40372e67ef63c8e4");
});
