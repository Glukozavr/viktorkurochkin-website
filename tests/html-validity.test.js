import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { HtmlValidate } from "html-validate";

const html = fs.readFileSync(path.resolve("dist", "index.html"), "utf8");
const htmlvalidate = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    // Prettier formats void elements as self-closing and the doctype as
    // lowercase — both are valid HTML5, just a different (also valid) style.
    "void-style": "off",
    "doctype-style": "off",
  },
});

test("dist/index.html is valid HTML", async () => {
  const report = await htmlvalidate.validateString(html);
  const messages = report.results.flatMap((r) => r.messages);
  assert.equal(report.valid, true, JSON.stringify(messages, null, 2));
});
