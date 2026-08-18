import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");

test("build produces dist/index.html", () => {
  assert.ok(
    fs.existsSync(path.join(distDir, "index.html")),
    "dist/index.html should exist after build",
  );
});

test("build produces non-empty asset output", () => {
  const entries = fs.readdirSync(distDir);
  assert.ok(
    entries.length > 1,
    "dist/ should contain more than just index.html (bundled assets)",
  );
});
