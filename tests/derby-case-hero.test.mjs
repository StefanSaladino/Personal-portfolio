import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Derby hero uses the approved local artwork and preserves previous case studies",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyHero.tsx","app/work/DerbyHero.module.css"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyHero data=\{data\} \/>/);
 assert.match(s,/<CrmHeroSequence>\{hero\}<\/CrmHeroSequence>/);
 assert.match(c,/stadium-master\.webp/);
 assert.match(c,/Conceptual stadium artwork/);
 assert.match(c,/width=\{1672\} height=\{941\}/);
 assert.match(c,/fetchPriority="high"/);
 assert.equal([...c.matchAll(/currentTarget.hidden=true/g)].length,1);
 assert.doesNotMatch(c,/https?:\/\/|<svg|styles\.ball/);
 const asset=await readFile(new URL("../public/software-media/derby/stadium-master.webp",import.meta.url));
 assert.equal(createHash("sha256").update(asset).digest("hex"),"90e6e9669a90f270c1d65a086792f0d7a057c6b91f86788ce0cb157002db50ab");
 for(const field of ["index","kicker","title","accent","thesis"])assert.ok(c.includes("data."+field));
 assert.match(c,/id="case-title"/);
 assert.match(css,/grid-template-rows:auto auto minmax\(190px,53vw\) auto auto/);
 assert.doesNotMatch(c+css,/requestAnimationFrame|useEffect|<video|<canvas|animation-timeline|@keyframes|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("only Derby static export receives the new stadium hero",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){
   assert.match(html,/<div[^>]*data-derby-case-hero="r04-10"/);
   assert.match(html,/id="case-title"/);assert.match(html,/Conceptual stadium artwork/);assert.match(html,/stadium-master\.webp/);
   assert.match(html,/id="interface"/);
  }else assert.doesNotMatch(html,/<div[^>]*data-derby-case-hero="r04-10"/);
 }
});
