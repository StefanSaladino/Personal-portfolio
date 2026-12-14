import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R05.01 separates website and software navigation while preserving project links",async()=>{
 const [h,p,s,c,d,co,crm]=await Promise.all(["app/SiteHeader.tsx","app/page.tsx","app/CrmScene.tsx","app/work/CaseStudy.tsx","app/work/DerbyExperience.tsx","app/work/CollabHero.tsx","app/work/CrmClosing.tsx"].map(read));
 assert.match(h,/\["Websites", "\/#work"\]/);
 assert.match(h,/\["Software", "\/#software"\]/);
 const library=p.match(/<aside className="template-library"[\s\S]*?<\/aside>/)?.[0];
 assert.ok(library);
 assert.match(library,/library-clients/);
 assert.match(library,/https:\/\/davidcolavita\.com\//);
 assert.match(library,/https:\/\/mike4wasagabeach\.ca\//);
 assert.doesNotMatch(p.match(/<section id="software"[\s\S]*?<\/section>/)?.[0]??"",/other-clients/);
 for(const name of ["Home Run Derby","Top Set","Collaborative PWA","Boomer Automation CRM"])assert.ok(s.includes('aria-label="Read '+name+' case study"'),name);
 assert.doesNotMatch(c+co,/Case study \/ \{data\.index\}/);
 assert.doesNotMatch(d,/HRD \/ 0[1-4]|Home plate \/ 01|Next case study \/ 03/);
 assert.doesNotMatch(crm,/Next case study \/ 02/);
 assert.match(d,/First base \/ Player experience/);
});
test("export exposes distinct shared navigation and keeps the client links outside software",async()=>{
 for(const route of ["index.html","work/boomer-automation-crm/index.html","work/home-run-derby/index.html","work/collaborative-pwa/index.html","work/top-set/index.html","resume/index.html"]){
  const html=await read("out/"+route);
  assert.match(html,/href="\/#work">Websites/);
  assert.match(html,/href="\/#software">Software/);
 }
 const home=await read("out/index.html");
 const library=home.match(/<aside[^>]*class="template-library"[\s\S]*?<\/aside>/)?.[0];
 assert.ok(library);
 assert.match(library,/davidcolavita\.com/);
 assert.match(library,/mike4wasagabeach\.ca/);
});
