import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("native dialogs have synchronized controls and meaningful entry focus",async()=>{
 const [header,showcase]=await Promise.all(["app/SiteHeader.tsx","app/Showcase.tsx"].map(read));
 assert.match(header,/aria-expanded=\{menuOpen\}/);
 assert.match(header,/onClose=\{\(\) => setMenuOpen\(false\)\}/);
 assert.match(header,/closeButton\.current\?\.focus\(\{ preventScroll: true \}\)/);
 assert.match(showcase,/flushSync\(\(\) => \{ setPlaying\(reel\); setEnlarged\(!reel\); \}\);\s*dialog\.showModal\(\)/);
 assert.match(showcase,/id="project-viewer"/);
 assert.match(showcase,/aria-controls="project-viewer"/);
 assert.match(showcase,/viewerClose\.current\?\.focus/);
 assert.match(showcase,/opener\.focus\(\{ preventScroll: true \}\)/);
 assert.match(showcase,/intro\.inert = pastIntro && !intro\.contains\(focused\)/);
});
test("skip targets and permanent software routes do not depend on animation",async()=>{
 const [home,caseStudy,derby,primitives,resume,handoff]=await Promise.all(["app/page.tsx","app/work/CaseStudy.tsx","app/work/DerbyExperience.tsx","app/work/CaseStudyPrimitives.tsx","app/resume/page.tsx","app/SoftwareHandoff.tsx"].map(read));
 assert.ok(caseStudy.lastIndexOf('className="skip-link"')<caseStudy.lastIndexOf("<SiteHeader />"));
 assert.doesNotMatch(derby,/className="skip-link"/);
 assert.match(derby,/id="interface" tabIndex=\{-1\}/);
 assert.match(primitives,/tabIndex=\{id \? -1 : undefined\}/);
 assert.match(resume,/id="resume-document" tabIndex=\{-1\}/);
 assert.match(handoff,/aria-label="Direct links to software case studies"/);
 assert.ok(home.indexOf("<SoftwareHandoff />")<home.indexOf("<CrmScene />"));
 assert.match(handoff,/cases\.map/);
 assert.doesNotMatch(home,/className="software-route-index"/);
 assert.match(home,/aria-labelledby="contact-heading"/);
});
