import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isIndexable, isNewsSitemapEligible } from "../lib/article-dates.mjs";
const articles = JSON.parse(readFileSync(new URL("../data/articles.json", import.meta.url), "utf8"));
const now = Date.parse("2026-12-16T12:00:00Z");

test("all 123 article metadata titles and descriptions are concise and unique", () => {
  assert.equal(articles.length, 123);
  assert.equal(new Set(articles.map(a => a.seoTitle)).size, articles.length);
  for (const a of articles) {
    assert.ok(a.seoTitle.trim().length > 0 && (a.seoTitle + " | PolicyNow").length <= 65, a.id);
    assert.ok(a.seoDescription.trim().length > 0 && a.seoDescription.length <= 160, a.id);
  }
});

test("all 49 former indirect citations have HTTPS direct references and keep provenance", () => {
  const reviewed = articles.filter(a => a.dateAudit?.sourceLinkAudit);
  assert.equal(reviewed.length, 49);
  for (const a of articles) {
    assert.ok(!/news\.google\.com/i.test(a.editorial?.source?.url || ""), a.id);
  }
  for (const a of reviewed) {
    const review = a.dateAudit.sourceLinkAudit;
    assert.ok(review.previousIndirectUrl.includes("news.google.com"));
    assert.equal(a.editorial.source.url, review.directUrl);
    assert.equal(new URL(review.directUrl).protocol, "https:");
    assert.equal(review.exactOriginalEditionVerified, false);
    assert.equal(review.humanReviewCompleted, false);
    assert.equal(review.reuseRightsVerified, false);
  }
});

test("six primary-document analysis drafts are not approved or automatically eligible for News sitemap", () => {
  const drafts = articles.filter(a => a.editorial?.analysisDraft);
  assert.equal(drafts.length, 6);
  for (const a of drafts) {
    assert.equal(a.editorial.analysisDraft.approved, false);
    assert.equal(a.editorial.analysisDraft.approvedBy, null);
    assert.ok(a.editorial.analysisDraft.primarySources.length);
    assert.equal(isNewsSitemapEligible(a,now), false);
  }
  assert.equal(articles.filter(a => isIndexable(a,now)).length,53);
});
