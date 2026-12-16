import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  articleDateMetadata, calendarDate, publicationDate, sourcePublicationDate, contentReportingDate, listingDateLabel,
  publicationLabel, modificationDate, isIndexable, isNewsSitemapEligible,
  openGraphDateMetadata, toRfc822, newestFirst, escapeXml,
} from "../lib/article-dates.mjs";
const now = Date.parse("2026-12-15T06:30:00Z");
const data = JSON.parse(readFileSync(new URL("../data/articles.json", import.meta.url), "utf8"));
const article = (id) => data.find((a) => a.id === id);

test("calendar validation rejects malformed, impossible and missing dates", () => {
  for (const bad of [null, "", "2026-2-1", "2026-02-30", "2025-02-29", "2026-13-01"]) assert.equal(calendarDate(bad), undefined);
  assert.equal(calendarDate("2024-02-29"), "2024-02-29");
});
test("source dates cannot substitute for missing or future site publication dates", () => {
  assert.equal(publicationDate({date: null, editorial:{originalPublished:"2025-01-01"}}, now), undefined);
  assert.equal(publicationDate({date:"2026-12-16"}, now), undefined);
  assert.equal(publicationDate(article(10), now), undefined);
  assert.equal(sourcePublicationDate(article(10)), "2025-10-27");
  assert.equal(toRfc822(undefined), undefined);
});
test("archive source date is separate from PolicyNow first publication date", () => {
  assert.equal(sourcePublicationDate(article(27)), "2025-09-15");
  assert.equal(publicationDate(article(27), now), "2026-02-06");
  assert.equal(articleDateMetadata(article(27), now).datePublished, "2026-02-06");
  assert.equal(openGraphDateMetadata(article(27), now).publishedTime, "2026-02-06");
  assert.equal(publicationLabel(article(27)), "February 6, 2026");
});
test("bulk review date and equal/invalid/future dates never masquerade as modification", () => {
  const a = { date:"2026-02-06", editorial:{reviewed:"2026-12-10"}, dateAudit:{checkedOn:"2026-12-15"} };
  assert.equal(modificationDate(a, now), undefined);
  for (const bad of ["2026-02-06","2026-02-05","2026-12-16","2026-02-30"]) {
    assert.equal(modificationDate({...a,updatedAt:bad}, now), undefined);
  }
  assert.equal(modificationDate({...a,updatedAt:"2026-12-08"}, now),"2026-12-08");
  assert.deepEqual(articleDateMetadata(a,now),{datePublished:"2026-02-06"});
});
test("all 123 records have consistent date labels; December 10 batch is reduced", () => {
  assert.equal(data.length,123);
  assert.equal(data.filter(a=>a.date==="2026-12-10").length,1);
  for (const a of data) assert.equal(a.dateDisplay,publicationLabel(a));
});
test("researched December news dates never replace unconfirmed PolicyNow publication dates", () => {
  const expected = [[3, "2026-12-09"], [4, "2026-12-07"], [5, "2026-12-10"]];
  for (const [id, date] of expected) {
    const a = article(id);
    assert.equal(contentReportingDate(a), date);
    assert.equal(publicationDate(a, now), undefined);
    assert.equal(articleDateMetadata(a, now).datePublished, undefined);
    assert.equal(openGraphDateMetadata(a, now).publishedTime, undefined);
    assert.equal(isIndexable(a, now), false);
    assert.match(listingDateLabel(a), /^News date:/);
  }
  assert.equal(data.filter(a => (publicationDate(a, now) ?? contentReportingDate(a)) === "2026-12-10").length, 2);
});
test("hold flags are honored, including dedicated and special pages", () => {
  assert.equal(data.filter(a=>!isIndexable(a,now)).length,70);
  for (const id of [1,2,4,10,12,84,121,122]) assert.equal(isIndexable(article(id),now),false);
  assert.equal(isIndexable(article(123),now),true);
  assert.equal(sourcePublicationDate(article(4)),"2026-12-07");
  assert.equal(article(4).dateAudit.status,"content_repair_pending_editor");
  assert.equal(isIndexable({...article(1), dateAudit:{status:"content_source_mismatch",recommendNoindex:false}},now),false);
  assert.equal(isIndexable({date:"2026-12-12",editorial:{source:{name:"Source not identified"}}},now),false);
});
test("news sitemap excludes held, old, press-release, unverified and future content", () => {
  const eligible = {date:"2026-12-14",category:"business-and-economy",editorial:{type:"News report",verified:true,publicationDateVerified:true,newsSitemapEligible:true}};
  assert.equal(isNewsSitemapEligible(eligible,now),true);
  assert.equal(isNewsSitemapEligible({...eligible,date:"2026-12-13"},now),false);
  assert.equal(isNewsSitemapEligible({...eligible,date:"2026-12-16"},now),false);
  assert.equal(isNewsSitemapEligible({...eligible,dateAudit:{recommendNoindex:true}},now),false);
  assert.equal(isNewsSitemapEligible({...eligible,dateAudit:{eligibleForNewsSitemap:false}},now),false);
  assert.equal(isNewsSitemapEligible({...eligible,category:"featured-pr"},now),false);
  assert.equal(isNewsSitemapEligible({...eligible,editorial:{...eligible.editorial,type:"Press release"}},now),false);
  assert.equal(isNewsSitemapEligible({...eligible,editorial:{...eligible.editorial,verified:false}},now),false);
  assert.equal(data.filter(a=>isNewsSitemapEligible(a,now)).length,0);
});
test("date-only rendering is stable and timezone-aware recorded timestamps are supported", () => {
  const a={date:"2026-12-14",publishedAt:"2026-12-14T23:00:00-05:00"};
  assert.equal(publicationDate(a,now),"2026-12-14T23:00:00-05:00");
  assert.equal(publicationLabel(a),"December 14, 2026");
  assert.equal(toRfc822("2026-12-14"),"Mon, 14 Dec 2026 00:00:00 GMT");
  assert.equal(escapeXml("A & B < C"),"A &amp; B &lt; C");
  assert.equal([{date:null},{date:"2026-11-02"},{date:"2026-11-03"}].sort(newestFirst)[0].date,"2026-11-03");
});

test("all 47 new replacements and six previously repaired records remain safely held", () => {
  const newlyRepaired = [1,6,7,8,9,13,15,20,23,24,26,39,46,49,55,64,65,68,69,77,78,83,85,86,87,88,90,91,92,93,94,95,96,97,98,99,100,107,109,110,112,113,114,115,117,118,120];
  assert.equal(data.filter(a=>a.dateAudit?.status==="content_source_mismatch").length,0);
  const repaired = data.filter(a=>a.dateAudit?.status==="content_repair_pending_editor");
  assert.equal(repaired.length,53);
  for (const a of repaired) {
    assert.equal(a.dateAudit.recommendNoindex,true);
    assert.equal(a.editorial.verified,false);
    assert.equal(a.editorial.publicationDateVerified,false);
    assert.equal(a.editorial.newsSitemapEligible,false);
    assert.equal(isIndexable(a,now),false);
    assert.equal(isNewsSitemapEligible(a,now),false);
    assert.equal(isIndexable({...a,dateAudit:{...a.dateAudit,recommendNoindex:false}},now),false);
    assert.match(a.editorial.source.url,/^https:\/\//);
    assert.equal(a.editorial.keyPoints.length,3);
    assert.ok(a.content.filter(block=>block.type==="p").length>=3);
  }
  for (const id of newlyRepaired) {
    const a=article(id);
    assert.equal(a.dateAudit.contentRepairDate,"2026-12-15");
    assert.equal(a.dateAudit.contentRepairSources[0],a.editorial.source.url);
    assert.equal(a.dateAudit.researchedSourceDate,a.editorial.originalPublished);
    assert.notEqual(a.editorial.source.url,a.dateAudit.previousMismatchedSource.url);
  }
  assert.equal(article(9).editorial.originalPublished,null);
  assert.equal(article(114).slug,"judge-blocks-trump-revised-birthright-citizenship-order");
});
