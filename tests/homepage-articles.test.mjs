import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { homepageTopicDate, isHomepageVisible, getHomepageArticles, recentHomepageWindow } from "../lib/homepage-articles.mjs";
import { isIndexable, isNewsSitemapEligible, articleDateMetadata, listingDateLabel } from "../lib/article-dates.mjs";

const now = Date.parse("2026-12-16T06:00:00Z");
const data = JSON.parse(readFileSync(new URL("../data/articles.json", import.meta.url),"utf8"));
const article = (id) => data.find((a) => a.id === id);

test("front page displays latest repaired topics while preserving data order for equal dates", () => {
  const visible = getHomepageArticles(data, now);
  assert.equal(visible.length, 106);
  assert.deepEqual(visible.slice(0,6).map((a) => a.id), [66,68,69,65,6,7]);
  assert.ok(visible.every((a,i) => i === 0 || Date.parse(homepageTopicDate(a,now)) <= Date.parse(homepageTopicDate(visible[i-1],now))));
  assert.deepEqual(recentHomepageWindow(data,now).map((a) => a.id), [66,68,69,65,6,7,64,123,5,3,8,12,13,39,46,49,55,4,15,100]);
});

test("restoring homepage visibility does not release indexing hold or unrelated records", () => {
  assert.equal(data.filter(a => isIndexable(a,now)).length,53);
  assert.equal(data.filter(a => isNewsSitemapEligible(a,now)).length,0);
  assert.equal(data.filter(a => isHomepageVisible(a,now) && !isIndexable(a,now)).length,53);
  for (const a of data.filter(a => !isIndexable(a,now) && a.dateAudit.status !== "content_repair_pending_editor")) {
    assert.equal(isHomepageVisible(a,now),false);
  }
  const a = article(68);
  assert.equal(isHomepageVisible({...a,dateAudit:{...a.dateAudit,status:"content_source_mismatch"}},now),false);
  assert.equal(isHomepageVisible({...a,date:"2026-12-17"},now),false);
  assert.equal(isHomepageVisible({...a,editorial:{...a.editorial,status:"draft"}},now),false);
  assert.equal(isHomepageVisible({...a,editorial:{...a.editorial,noindex:true}},now),false);
});

test("undated repaired articles use their related reporting date solely for presentation", () => {
  const a = article(5);
  assert.equal(homepageTopicDate(a,now),"2026-12-10");
  assert.equal(isHomepageVisible(a,now),true);
  assert.match(listingDateLabel(a),/^News date: December 10, 2026 · Editorial review$/);
  assert.equal(articleDateMetadata(a,now).datePublished,undefined);
  assert.equal(isIndexable(a,now),false);
});
