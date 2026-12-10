import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.19 inspects five measured areas of the original capture without recreating app screens",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabProductChapter.tsx","app/work/CollabProductChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "collab" \? <CollabProductChapter src=\{data\.imageSrc\} \/>/);
 assert.match(c,/id="interface"/);
 assert.match(c,/WIDTH=1013,HEIGHT=2048/);
 const rows=[...c.matchAll(/name:"([^"]+)",top:(\d+),bottom:(\d+)/g)];
 assert.deepEqual(rows.map(r=>r[1]),["Add a date idea","Save a place","Save a recipe","Make a bet","Leave a note"]);
 let end=0;
 for(const r of rows){assert.ok(+r[2]>end&&+r[3]>+r[2]&&+r[3]<=2048);end=+r[3];}
 assert.match(c,/aria-pressed=\{active===i\}/);assert.match(c,/aria-live="polite"/);
 assert.match(c,/No live actions or personal data are submitted/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(c+css,/fetch\(|supabase\.from|<canvas|<svg|scrollTo\(|preventDefault\(/);
});
test("R04.19 is exclusive to the Collaborative route",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){assert.match(html,/data-collab-product-capture="original"/);assert.match(html,/id="interface"/);}
  else assert.doesNotMatch(html,/data-collab-product-capture="original"/);
 }
});
