import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Boomer OS takes the CRM case study's place and the old page stays reachable but unlisted",async()=>{
 const [page,crm,projects,sitemap,scene,html,crmHtml]=await Promise.all(["app/work/boomer-os/page.tsx","app/work/boomer-automation-crm/page.tsx","app/projects.ts","app/sitemap.ts","app/CrmScene.tsx","out/work/boomer-os/index.html","out/work/boomer-automation-crm/index.html"].map(read));
 assert.match(page,/<CaseStudy data=\{data\}/);
 assert.doesNotMatch(page,/robots:/);
 assert.doesNotMatch(html,/noindex/);
 assert.match(html,/Design decision/);
 assert.match(page,/nextHref: "\/work\/home-run-derby"/);
 assert.match(projects,/\["Boomer OS", "Operations platform", "boomer-os"\]/);
 assert.doesNotMatch(projects,/boomer-automation-crm/);
 assert.match(sitemap,/\/work\/boomer-os`/);
 assert.doesNotMatch(sitemap,/boomer-automation-crm/);
 assert.match(scene,/href="\/work\/boomer-os\/"/);
 assert.match(crm,/robots: \{ index: false, follow: false \}/);
 assert.match(crmHtml,/noindex/);
});
