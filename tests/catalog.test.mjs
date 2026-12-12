import assert from "node:assert/strict";
import test from "node:test";
import { guidance } from "../knowledge/catalog.mjs";
import { searchGuidance } from "../knowledge/search.mjs";

const allowedDomains = new Set([
  "design",
  "ui-ux",
  "design-system",
  "motion",
  "accessibility",
  "responsive-design",
  "react",
  "review",
  "implementation",
]);

test("guidance catalog has unique identifiers", () => {
  const ids = guidance.map((item) => item.id);
  assert.ok(ids.length > 0, "catalog should not be empty");
  assert.equal(new Set(ids).size, ids.length, "catalog IDs must be unique");
});

test("every guidance entry has searchable, valid fields", () => {
  for (const item of guidance) {
    assert.equal(typeof item.id, "string");
    assert.ok(item.id.length > 0);
    assert.equal(typeof item.title, "string");
    assert.ok(item.title.length > 0);
    assert.ok(allowedDomains.has(item.domain), `unknown domain: ${item.domain}`);
    assert.ok(Array.isArray(item.tags) && item.tags.length > 0, `${item.id} needs tags`);
    assert.ok(item.tags.every((tag) => typeof tag === "string" && tag.length > 0));
    assert.equal(typeof item.text, "string");
    assert.ok(item.text.length > 0);
    assert.ok(Array.isArray(item.sources) && item.sources.length > 0, `${item.id} needs source IDs`);
    assert.ok(item.sources.every((source) => typeof source === "string" && source.length > 0));
  }
});

test("natural-language lookups prioritize entries that cover the task", () => {
  const results = searchGuidance({ query: "How can I keep keyboard focus in a dialog?" });

  assert.deepEqual(results.slice(0, 2).map(({ id }) => id), [
    "component-primitives",
    "accessible-interactions",
  ]);
});

test("project design file lookups surface the workflow for reusing visual decisions", () => {
  const [match] = searchGuidance({
    query: "Where should I record design tokens in DESIGN.md?",
    domain: "design-system",
    limit: 1,
  });
  assert.equal(match?.id, "design-system-memory");
});

test("irrelevant questions and word fragments do not produce matches", () => {
  for (const query of ["How can I groom a golden retriever?", "What's a golden retriever?", "a and the", "interrup", "?!"]) {
    assert.deepEqual(searchGuidance({ query }), [], query);
  }
});

test("hyphens, common plurals, and repeated words preserve equivalent results", () => {
  assert.deepEqual(
    searchGuidance({ query: "reduced-motion", domain: "motion" }),
    searchGuidance({ query: "reduced motion motion", domain: "motion" }),
  );
  assert.deepEqual(
    searchGuidance({ query: "dialogs menus comboboxes" }),
    searchGuidance({ query: "dialog menu combobox" }),
  );
});

test("keyword searches preserve domain filters and result limits", () => {
  const results = searchGuidance({
    query: "landing page audience offer primary action objections proof",
    domain: "design",
    limit: 1,
  });

  assert.deepEqual(results.map(({ id }) => id), ["landing-page-brief"]);
  assert.equal(searchGuidance({ query: "a11y", limit: 1 })[0]?.id, "accessible-interactions");
  assert.deepEqual(searchGuidance({ query: "keyboard focus", domain: "react" }), []);
});
