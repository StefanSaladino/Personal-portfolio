import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {resume} from "../tools/resume/resume-data.mjs";
test("resume includes paid media platforms and preserves approved employment dates",async()=>{
 const skills=resume.skills.find(([label])=>label==="Digital marketing & analytics")[1];
 for(const platform of ["Google Ads","YouTube","Meta Ads","LinkedIn Ads","Google Analytics 4","Google Tag Manager","conversion tracking"])assert.ok(skills.includes(platform),platform);
 assert.equal(resume.experience[0].dates,"2023 - Present");
 assert.equal(resume.experience[1].dates,"2020 - 2025");
 const pdf=await readFile(new URL("../public/Stefan_Saladino_Resume_2026.pdf",import.meta.url),"ascii");
 assert.match(pdf,/\/Count 2\b/);
 for(const platform of ["Google Ads","YouTube","Meta Ads","LinkedIn Ads","Google Analytics 4"])assert.ok(pdf.includes(platform),platform);
});
