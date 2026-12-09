import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "out");

const routeFiles = [
  "index.html",
  "work-media/stefan-saladino.jpg",
  "resume/index.html",
  "work/boomer-automation-crm/index.html",
  "work/collaborative-pwa/index.html",
  "work/home-run-derby/index.html",
  "work/top-set/index.html",
  "robots.txt",
  "sitemap.xml",
  "Stefan_Saladino_Resume_2026.pdf",
];

test("exports every public portfolio route", async () => {
  for (const routeFile of routeFiles) {
    await access(path.join(out, routeFile));
  }
});

test("publishes Top Set as a complete portfolio case study", async () => {
  const [homepage, caseStudy, sitemap] = await Promise.all([
    readFile(path.join(out, "index.html"), "utf8"),
    readFile(path.join(out, "work/top-set/index.html"), "utf8"),
    readFile(path.join(out, "sitemap.xml"), "utf8"),
    access(path.join(out, "projects/top-set-active-workout.jpeg")),
  ]);

  assert.match(homepage, /Top Set/);
  assert.match(homepage, /\/work\/top-set/);
  assert.match(caseStudy, /Published product/);
  assert.match(caseStudy, /Active lift/);
  assert.match(caseStudy, /125 XP/);
  assert.match(sitemap, /\/work\/top-set/);
});

test("keeps the contact details private and LinkedIn exact", async () => {
  const homepage = await readFile(path.join(out, "index.html"), "utf8");
  assert.match(homepage, /Email me/i);
  assert.match(homepage, /https:\/\/www\.linkedin\.com\/in\/stefan-saladino-32101a1a4/i);
  assert.doesNotMatch(homepage, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
});

test("includes GA4 and the portfolio engagement events", async () => {
  const files = await Promise.all([
    readFile(path.join(out, "index.html"), "utf8"),
    readFile(path.join(root, "app/Analytics.tsx"), "utf8"),
    readFile(path.join(root, "app/page.tsx"), "utf8"),
  ]);
  const content = files.join("\n");

  for (const value of [
    "G-7ZZLSDQWS9",
    "case_study_open",
    "client_site_visit",
    "contact_intent",
    "social_profile_visit",
  ]) {
    assert.match(content, new RegExp(value));
  }
});

test("keeps every case-study hero inside the mobile viewport", async () => {
  const [caseStudy, stylesheet, homepageSource, crmPage, crmExport] = await Promise.all([
    readFile(path.join(root, "app/work/CaseStudy.tsx"), "utf8"),
    readFile(path.join(root, "app/globals.css"), "utf8"),
    readFile(path.join(root, "app/page.tsx"), "utf8"),
    readFile(path.join(root, "app/work/boomer-automation-crm/page.tsx"), "utf8"),
    readFile(path.join(out, "work/boomer-automation-crm/index.html"), "utf8"),
  ]);

  assert.match(caseStudy, /case-title-line case-title-base/);
  assert.match(caseStudy, /case-title-line case-title-accent/);
  assert.match(stylesheet, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(stylesheet, /\.case-title\s*\{[^}]*min-width:\s*0/s);
  assert.match(stylesheet, /\.case-title h1\s*\{[^}]*max-width:\s*100%/s);
  assert.match(crmPage, /accent:\s*"Automation CRM"/);
  assert.doesNotMatch(crmPage, /BoomerAutomationCRM/);
  assert.doesNotMatch(homepageSource, /BoomerAutomationCRM/);

  const visibleText = crmExport.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  assert.match(visibleText, /Boomer\s+Automation CRM/);
});

test("exports eight selectable projects, the filmstrip poster and silent showreel", async () => {
  const home = await readFile(path.join(out, "index.html"), "utf8");
  const film = await readFile(path.join(root, "app/film.ts"), "utf8");
  const showcase = await readFile(path.join(root, "app/Showcase.tsx"), "utf8");
  assert.match(home, /Play showreel/);
  assert.match(home, /Scroll to explore/);
  assert.match(home, /id="work"/);
  assert.match(home, /id="software"/);
  for (const name of [
    "Æther",
    "Calibre",
    "Oltre",
    "White Forest Homes",
    "Longonot Group",
    "Sticazzi",
    "Boomer Automation",
    "Threshold",
  ]) {
    assert.ok(home.includes('aria-label="' + name + '"'));
  }
  assert.equal(home.match(/aria-pressed="true"/g)?.length, 1);
  for (const file of ["strip.webp", "showreel.mp4", "custom-home.webp", "exhibition.webp"]) {
    await access(path.join(out, "work-media", file));
  }
  for (const match of home.matchAll(/src="(\/work-media\/[^"]+)"/g)) {
    await access(path.join(out, match[1]));
  }
  for (const match of film.matchAll(/"(.*?)\.(webp|jpg)"/g)) {
    await access(path.join(out, "work-media", match[1] + "." + match[2]));
  }
  assert.match(showcase, /prefers-reduced-motion: reduce/);
  assert.match(showcase, /webglcontextlost/);
  assert.match(showcase, /webglcontextrestored/);
  assert.match(showcase, /cancelAnimationFrame/);
  assert.match(showcase, /preload="none"/);
  assert.match(film, /TRIANGLE_STRIP/);
  assert.doesNotMatch(home, /Ideas made|signal-stage|crm-window|oltre-apertura/);
});

test("the responsive navigation uses a fixed header and a native modal", async () => {
  const header = await readFile(path.join(root, "app/SiteHeader.tsx"), "utf8");
  const styles = await readFile(path.join(root, "app/SiteHeader.module.css"), "utf8");
  const css = await readFile(path.join(root, "app/globals.css"), "utf8");
  assert.match(header, /aria-controls="mobile-navigation"/);
  assert.match(header, /showModal\(\)/);
  assert.match(header, /Close navigation/);
  assert.match(styles, /\.header\s*\{[^}]*position:\s*fixed/s);
  assert.match(styles, /height:\s*100dvh/);
  assert.match(css, /html:has\(dialog\[open\]\)\s*\{\s*overflow:\s*hidden/s);
  for (const page of routeFiles.filter((f) => f.endsWith(".html"))) {
    const html = await readFile(path.join(out, page), "utf8");
    assert.match(html, /<dialog[^>]+id="mobile-navigation"/);
    assert.match(html, /href="\/resume"/);
    assert.match(html, /href="\/#contact"/);
  }
});

test("serves the résumé as a web page with explicit PDF actions", async () => {
  const [resumeSource, resumeExport, sitemap] = await Promise.all([
    readFile(path.join(root, "app/resume/page.tsx"), "utf8"),
    readFile(path.join(out, "resume/index.html"), "utf8"),
    readFile(path.join(out, "sitemap.xml"), "utf8"),
  ]);

  assert.match(resumeSource, /<main[^>]+id="resume-document"/s);
  assert.match(resumeSource, /download="Stefan_Saladino_Resume_2026\.pdf"/);
  assert.match(resumeExport, /Open PDF/);
  assert.match(resumeExport, /Download PDF/);
  assert.match(resumeExport, /Stefan_Saladino_Resume_2026\.pdf/);
  assert.match(sitemap, /\/resume/);
});

test("contains no backend or hosting starter scaffold", async () => {
  for (const forbidden of [
    ".openai/hosting.json",
    "app/chatgpt-auth.ts",
    "db",
    "drizzle",
    "worker",
    "vite.config.ts",
    "wrangler.toml",
  ]) {
    await assert.rejects(access(path.join(root, forbidden)));
  }
});

test("editorial portfolio retains case studies and eliminates directional link icons", async () => {
  for (const file of ["app/page.tsx","app/Showcase.tsx","app/SiteHeader.tsx","app/Icons.tsx","app/work/CaseStudy.tsx","app/resume/page.tsx"]) {
    const content = await readFile(path.join(root, file), "utf8");
    assert.doesNotMatch(content, /<Arrow\b|<FrameStep\b|[←→↑↓↗↘↖↙]/u);
  }
  const home = await readFile(path.join(out, "index.html"), "utf8");
  assert.match(home, /software-studies/);
  assert.match(home, /editorial-about/);
  assert.match(home, /study-boomer-automation-crm/);
  for (const image of ["home-run-derby-dashboard.png","collaborative-pwa-private-blurred.png","top-set-active-workout.jpeg"]) {
    await access(path.join(out,"projects",image));
  }
  const caseSource = await readFile(path.join(root,"app/work/CaseStudy.tsx"),"utf8");
  assert.doesNotMatch(caseSource, /className="case-principles"/);
  assert.match(caseSource,/case-takeaway/);
});

test("About never uses a homepage screenshot as a portrait",async()=>{const home=await readFile(path.join(out,"index.html"),"utf8");const section=home.match(/<section[^>]*id="about"[\s\S]*?<\/section>/)?.[0];assert.ok(section);assert.match(section,/about-credit/);assert.doesNotMatch(section,/stefan-saladino\.jpg|about-portrait/);});

test("software handoff is reversible, accessible and separate from the opening projection", async () => {
  const home = await readFile(path.join(out,"index.html"),"utf8");
  const source = await readFile(path.join(root,"app/SoftwareHandoff.tsx"),"utf8");
  assert.match(home,/data-handoff="film-gate"/);
  assert.match(home,/id="software-title"/);
  assert.match(source,/prefers-reduced-motion: reduce/);
  assert.match(source,/cancelAnimationFrame/);
  assert.match(source,/aria-hidden="true"/);
  const { handoffFrame } = await import("../app/handoff-motion.mjs");
  assert.deepEqual(handoffFrame(0),{gate:1,exposure:1,settle:1});
  assert.deepEqual(handoffFrame(1),{gate:0,exposure:0,settle:0});
  assert.deepEqual(handoffFrame(-1),handoffFrame(0));
  assert.deepEqual(handoffFrame(2),handoffFrame(1));
  let last = handoffFrame(0);
  for(let i=1;i<=1000;i++) {
    const value = handoffFrame(i/1000);
    assert.deepEqual(value,handoffFrame(i/1000));
    for(const key of Object.keys(value)) {
      assert.ok(value[key]>=0 && value[key]<=1);
      assert.ok(value[key]<=last[key]+1e-10);
    }
    last=value;
  }
});

test("mobile handoff animates without a pinned scroll track",async()=>{const source=await readFile(path.join(root,"app/SoftwareHandoff.tsx"),"utf8");const css=await readFile(path.join(root,"app/globals.css"),"utf8");const home=await readFile(path.join(out,"index.html"),"utf8");assert.match(home,/data-revision="r02-mobile"/);assert.match(source,/const p = compact\.matches/);assert.doesNotMatch(source,/reduced\.matches\s*\|\|\s*compact\.matches/);assert.match(css,/R02\.1/);});

test("links to the complete Boomer Automation design library outside the reel",async()=>{
  const home=await readFile(path.join(out,"index.html"),"utf8");
  const library=home.match(/<aside[^>]*class="template-library"[\s\S]*?<\/aside>/)?.[0];
  assert.ok(library);
  assert.match(library,/https:\/\/stefansaladino\.github\.io\/website-templates\//);
  assert.match(library,/Explore website templates/);
  assert.match(library,/target="_blank"/);
  assert.match(library,/data-analytics-event="concept_visit"/);
  assert.doesNotMatch(library,/[←→↑↓↗↘↖↙]/u);
});

test("CRM is a standalone interactive architecture demonstration",async()=>{
 const home=await readFile(path.join(out,"index.html"),"utf8");
 const source=await readFile(path.join(root,"app/CrmExperience.tsx"),"utf8");
 assert.match(home,/data-experience="crm-layers"/);
 assert.match(home,/Try the permission boundary/);
 assert.match(home,/Illustrative system cutaway/);
 assert.match(home,/\/work\/boomer-automation-crm\//);
 assert.match(source,/setExpanded/);
 assert.match(source,/prefers-reduced-motion: reduce/);
 assert.doesNotMatch(source,/<Arrow\b|[←→↑↓↗↘↖↙]/u);
 const {accessExample}=await import("../app/crm-demo.mjs");
 for(const same of [false,true])for(const role of [false,true])assert.equal(accessExample(same,role).allowed,same&&role);
});

test("Derby chapter includes a playable local pitch and actual product interface",async()=>{
 const home=await readFile(path.join(out,"index.html"),"utf8");
 const source=await readFile(path.join(root,"app/DerbyExperience.tsx"),"utf8");
 assert.match(home,/data-experience="derby-pitch"/);
 assert.match(home,/Start pitch/);
 assert.match(home,/View game interface/);
 assert.match(home,/\/projects\/home-run-derby-dashboard.png/);
 assert.match(home,/\/work\/home-run-derby\//);
 assert.match(source,/cancelAnimationFrame/);
 assert.match(source,/prefers-reduced-motion: reduce/);
 assert.doesNotMatch(source,/<Arrow\b|[←→↑↓↗↘↖↙]/u);
 const {pitchFrame,swingResult}=await import("../app/derby-demo.mjs");
 assert.equal(swingResult(.67),"early");assert.equal(swingResult(.68),"hit");assert.equal(swingResult(.88),"hit");assert.equal(swingResult(.89),"late");
 assert.deepEqual(pitchFrame(-1),pitchFrame(0));assert.deepEqual(pitchFrame(2),pitchFrame(1));
 for(let i=0;i<=1000;i++){const p=i/1000,f=pitchFrame(p);assert.ok(Number.isFinite(f.scale));assert.equal(f.inZone,swingResult(p)==="hit");}
});
