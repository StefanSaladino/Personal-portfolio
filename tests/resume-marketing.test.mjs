import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";

test("download serves the exact approved modern two-page resume", async () => {
  const pdf = await readFile(new URL("../public/Stefan_Saladino_Resume_2026.pdf", import.meta.url));
  assert.ok(pdf.subarray(0, 5).equals(Buffer.from("%PDF-")));
  assert.equal(createHash("sha256").update(pdf).digest("hex"), "db4d8cb0c3e2ff2db67578815804b31471ec39282082f2225d48178f4ecbed0e");
});
