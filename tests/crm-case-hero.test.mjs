import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("CRM hero uses the verified approved monolith, not an upscale or invented product interface",async()=>{
 const [s,a,c,b]=await Promise.all([read("app/work/CaseStudy.tsx"),read("app/work/CrmHeroArtwork.tsx"),read("app/work/CaseStudy.module.css"),readFile(new URL("../public/software-media/crm/monolith-master.webp",import.meta.url))]);
 assert.equal(createHash("sha256").update(b).digest("hex"),"9d3927fc44a57270ba00fe53bfd941b12332a2bfc59b7f0688d26b5005db4e08");
 assert.match(s,/data\.theme === "crm" && <CrmHeroArtwork \/>/);
 assert.match(a,/monolith-master\.webp/);
 assert.match(a,/width=\{1672\}/);
 assert.match(a,/height=\{940\}/);
 assert.match(a,/fetchPriority="high"/);
 assert.match(a,/Conceptual visualization · Private platform/);
 assert.match(c,/grid-template-areas: "index artwork" "title artwork" "thesis artwork"/);
 assert.match(c,/grid-template-areas: "index" "title" "thesis" "artwork"/);
 assert.doesNotMatch(a,/useEffect|requestAnimationFrame|<canvas|<video|onClick|setTimeout/);
 assert.doesNotMatch(a,/[←→↑↓↗↘↖↙]/u);
});
test("static export displays the new hero only on CRM",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="boomer-automation-crm"){
   assert.match(html,/<figure[^>]*data-crm-case-art="r04-03"/);
   assert.match(html,/<img[^>]*src="\/software-media\/crm\/monolith-master\.webp"/);
   assert.match(html,/id="case-title"/);
  }else assert.doesNotMatch(html,/<figure[^>]*data-crm-case-art="r04-03"/);
 }
});
