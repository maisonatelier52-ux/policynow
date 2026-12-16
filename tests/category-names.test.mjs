import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CATEGORY_LABELS, CATEGORY_ORDER, categoryLabel, sectionForArticle } from "../lib/site.js";
import { isIndexable, isNewsSitemapEligible } from "../lib/article-dates.mjs";
const data = JSON.parse(readFileSync(new URL("../data/articles.json",import.meta.url),"utf8"));
const now = Date.parse("2026-12-16T06:00:00Z");
test("the original seven navigation categories are separate and in original order", () => {
  assert.deepEqual(CATEGORY_ORDER, ["us","politics-and-policy","business-and-economy","global-affairs","technology-and-innovation","finance-and-markets","featured-pr"]);
  assert.deepEqual(Object.values(CATEGORY_LABELS), ["U.S. & Policy","Politics & Governance","Business & Economy","Global Affairs","Technology","Finance & Markets","Partner & Press Releases"]);
  for(const a of data) {
    assert.equal(sectionForArticle(a),a.category);
    assert.ok(CATEGORY_LABELS[a.category],a.id);
    assert.equal(categoryLabel(a.category),CATEGORY_LABELS[a.category]);
  }
  assert.equal(data.filter(a=>isIndexable(a,now)).length,53);
  assert.equal(data.filter(a=>isNewsSitemapEligible(a,now)).length,0);
});
