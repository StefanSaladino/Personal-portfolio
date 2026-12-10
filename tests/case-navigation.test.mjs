import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";
const root=path.resolve(import.meta.dirname,"..");
const read=p=>readFile(path.join(root,p),"utf8");
test("R04.02 opts in only from portfolio and case study routes, with reduced-motion opt-out",async()=>{
 const [home,study,resume,layout,css]=await Promise.all(["app/page.tsx","app/work/CaseStudy.tsx","app/resume/page.tsx","app/layout.tsx","app/case-navigation.css"].map(read));
 assert.match(home,/import "\.\/case-navigation\.css"/);
 assert.match(study,/import "\.\.\/case-navigation\.css"/);
 assert.doesNotMatch(resume+layout,/case-navigation\.css/);
 assert.match(css,/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*auto/);
 assert.match(css,/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*none/);
 assert.match(css,/animation-duration:\s*220ms/);
 assert.doesNotMatch(css,/filter:|backdrop-filter:|animation-delay:|view-transition-name:/);
 assert.match(study,/href="\/#software"/);
 assert.match(study,/href=\{nextHref\} data-analytics-event="case_study_open"/);
 assert.match(study,/data\.nextHref\.startsWith\("\/work\/"\)/);
 assert.doesNotMatch(study,/preventDefault\(|startViewTransition\(|setTimeout\(|requestAnimationFrame\(|scrollTo\(/);
});
test("static export includes the transition stylesheet and retains direct navigation",async()=>{
 const routes=["index.html","work/boomer-automation-crm/index.html","work/home-run-derby/index.html","work/collaborative-pwa/index.html","work/top-set/index.html"];
 for(const route of routes){
  const html=await read("out/"+route);
  const links=[...html.matchAll(/<link\b[^>]*>/g)].map(m=>m[0]).filter(t=>/rel="stylesheet"/.test(t)).map(t=>t.match(/href="([^"]+\.css)"/)?.[1]).filter(Boolean);
  const css=(await Promise.all(links.map(h=>read("out/"+h.replace(/^\//,""))))).join("\n");
  assert.match(css,/@view-transition\s*\{\s*navigation:\s*auto/);
  assert.match(css,/@view-transition\s*\{\s*navigation:\s*none/);
  if(route!=="index.html"){assert.match(html,/href="\/#software"/);assert.match(html,/data-case-foundation="r04-01"/);}
 }
});
