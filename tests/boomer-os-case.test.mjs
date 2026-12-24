import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Boomer OS draft builds but stays unlisted and out of search until approved",async()=>{
 const [page,projects,sitemap,html]=await Promise.all(["app/work/boomer-os/page.tsx","app/projects.ts","app/sitemap.ts","out/work/boomer-os/index.html"].map(read));
 assert.match(page,/<CaseStudy data=\{data\}/);
 assert.match(page,/robots: \{ index: false, follow: false \}/);
 assert.match(html,/noindex/);
 assert.match(html,/Design decision/);
 assert.doesNotMatch(projects,/boomer-os/);
 assert.doesNotMatch(sitemap,/boomer-os/);
});
