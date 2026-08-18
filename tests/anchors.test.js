import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";

const html = fs.readFileSync(path.resolve("dist", "index.html"), "utf8");
const { document } = new JSDOM(html).window;

test("every in-page anchor link resolves to an existing element id", () => {
  const inPageLinks = [...document.querySelectorAll('a[href^="#"]')];
  assert.ok(
    inPageLinks.length > 0,
    "expected at least one in-page navigation link",
  );

  const broken = inPageLinks
    .map((a) => a.getAttribute("href").slice(1))
    .filter((id) => !document.getElementById(id));

  assert.deepEqual(broken, [], `broken in-page anchors: ${broken.join(", ")}`);
});

test("placeholder contact links are explicitly marked with data-todo", () => {
  const todoLinks = [...document.querySelectorAll('a[data-todo="true"]')];
  assert.ok(
    todoLinks.length >= 2,
    "expected the LinkedIn and email placeholders to be marked data-todo",
  );

  for (const link of todoLinks) {
    const href = link.getAttribute("href");
    assert.match(
      href,
      /TODO/,
      `placeholder link should have an obvious TODO href, got: ${href}`,
    );
  }
});

test("external links open safely in a new tab", () => {
  const externalLinks = [...document.querySelectorAll('a[target="_blank"]')];
  for (const link of externalLinks) {
    assert.match(
      link.getAttribute("rel") ?? "",
      /noopener/,
      `external link ${link.getAttribute("href")} should set rel="noopener"`,
    );
  }
});
