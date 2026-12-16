import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import {
  calendarDate, publicationDate, publicationLabel, isIndexable, modificationDate,
  sourcePublicationDate, isNewsSitemapEligible, articlePath,
} from "../lib/article-dates.mjs";

const articles = JSON.parse(await readFile(new URL("../data/articles.json", import.meta.url), "utf8"));
const paths = new Set();
const ids = new Set();
let indexable = 0, held = 0, undated = 0, archive = 0, newsEligible = 0;
for (const article of articles) {
  const path = articlePath(article);
  assert(!paths.has(path), `Duplicate path: ${path}`);
  assert(!ids.has(article.id), `Duplicate article ID: ${article.id}`);
  paths.add(path); ids.add(article.id);
  if (article.date != null) {
    assert(calendarDate(article.date), `Invalid calendar date: ${path}`);
    assert(publicationDate(article), `Future publication date: ${path}`);
    assert.equal(article.dateDisplay, publicationLabel(article), `Visible publication date mismatch: ${path}`);
  } else {
    undated++;
    assert(!isIndexable(article), `Undated article cannot be indexable: ${path}`);
  }
  if (article.editorial?.originalPublished != null) {
    assert(sourcePublicationDate(article), `Invalid source publication date: ${path}`);
    if (sourcePublicationDate(article) < "2026-01-01") archive++;
  }
  if (article.dateAudit?.status === "content_source_mismatch") {
    assert(!article.editorial?.originalPublished, `Mismatched original source date: ${path}`);
    assert(!isIndexable(article), `Mismatched article cannot be indexed: ${path}`);
  }
  if (article.dateAudit?.status === "content_repair_pending_editor") {
    assert(!isIndexable(article), `Repaired draft cannot be indexed: ${path}`);
    assert.equal(article.editorial?.verified, false, `Unapproved repair marked verified: ${path}`);
    assert.equal(article.editorial?.publicationDateVerified, false, `Draft date incorrectly approved: ${path}`);
    assert.equal(article.editorial?.newsSitemapEligible, false, `Draft eligible for news sitemap: ${path}`);
    assert(article.editorial?.source?.url?.startsWith("https://"), `Replacement source missing: ${path}`);
    assert(article.editorial?.keyPoints?.length >= 3, `Replacement key points missing: ${path}`);
  }
  if (article.dateAudit?.recommendNoindex) assert(!isIndexable(article), `Hold bypassed: ${path}`);
  if (modificationDate(article)) assert(Date.parse(modificationDate(article)) > Date.parse(publicationDate(article)));
  if (isIndexable(article)) indexable++; else held++;
  if (isNewsSitemapEligible(article)) newsEligible++;
}
console.log(JSON.stringify({ total: articles.length, indexable, held, undated, archiveSourcesBefore2026: archive, newsEligible }, null, 2));
console.log("Read-only date validation passed. No article files were modified.");
