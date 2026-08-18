import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";

// jsdom doesn't paint or lay out the page, so axe rules that depend on real
// rendering (contrast, visibility-by-CSS) can't run reliably here. Everything
// else — semantics, labelling, landmarks, alt text — still runs headlessly.
const RENDER_DEPENDENT_RULES = ["color-contrast"];
const axeSource = fs.readFileSync(
  path.resolve("node_modules", "axe-core", "axe.min.js"),
  "utf8",
);

test("dist/index.html has no axe violations (structural/semantic rules)", async () => {
  const html = fs.readFileSync(path.resolve("dist", "index.html"), "utf8");
  const dom = new JSDOM(html, {
    runScripts: "dangerously",
    resources: "usable",
    url: "http://localhost/",
  });

  dom.window.eval(axeSource);

  const rules = Object.fromEntries(
    RENDER_DEPENDENT_RULES.map((id) => [id, { enabled: false }]),
  );
  const results = await dom.window.axe.run(dom.window.document, { rules });

  assert.equal(
    results.violations.length,
    0,
    JSON.stringify(results.violations, null, 2),
  );

  dom.window.close();
});
