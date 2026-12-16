# PolicyNow date-integrity fix — 15 December 2026

See EDITORIAL-RECOVERY.md for the subsequent technical and content recovery changes.

## Results
- All 123 article records, original content and URL slugs are retained.
- 37 machine-readable publication dates are aligned with the already-recorded visible dates. The December 10 publication-date cluster decreased from 41 to 4 in the initial fix and to 1 in the researched follow-up (two articles show December 10 when the clearly labeled news date is included). No publication dates were randomized or invented.
- 18 original-source dates before 2026 are recorded separately from PolicyNow's own publication dates.
- Articles 3, 4, 5 and 10 have no independently established PolicyNow publication date and are held from indexing. Articles 3–5 show corroborated related news dates, separately labeled: Broadcom December 9 (Reuters), Dutch ASML lobbying December 7 (Reuters, plus AP follow-up December 9), Havuja December 10 (company announcement). Their old publication dates are preserved in audit history only. The December 10 original commentary (article 123) retains its existing recorded site date; related reporting does not establish a different publication date.
- 70 articles are held from indexing because the date review identified source/content discrepancies or unresolved verification issues. 53 article URLs remain indexable; the main sitemap originally contained 93 unique URLs; the background-page recovery and original category restoration result in 77 unique sitemap page URLs.
- Sitemap lastmod no longer uses deployment dates or mass editorial-review dates. No lastmod is emitted unless an explicit, substantive modification date is recorded. The current dataset therefore emits no lastmod values.
- Visible article bylines, Open Graph publication dates, article structured data, RSS and listing ordering use the same date rules.
- /news-sitemap.xml returns valid XML, currently with zero eligible articles. robots.txt advertises both XML sitemaps.

## Editorial dates
The first publication date on PolicyNow belongs in article.date (YYYY-MM-DD). A genuinely recorded timestamp with timezone can refine it using publishedAt. Do not replace it with the underlying event date, source publication date or date of a deployment.
Use dateAudit.verifiedContentDate for a corroborated related news report or announcement when the actual first publication date is unconfirmed; the article and listing labels identify it as a news date, never datePublished. Use editorial.originalPublished for a matching original-source date. It is not the date of first publication on PolicyNow.
Set updatedAt (or editorial.dateModified) only after a meaningful editorial change. Review dates are not substantive modification dates.
For missing, conflicted or mismatched records, consult the per-article dateAudit and docs/PolicyNow-date-audit.csv. Existing visible site dates were synchronized; CMS or version-control history is still required to establish historical publication independently.

## Publication safeguards
Before removing a hold, an editor must check the headline, summary, key points, body, cited source, dates, and factual claims, then correct the article and change dateAudit.status from content_source_mismatch or content_repair_pending_editor only after approval, then clear dateAudit.recommendNoindex and any applicable editorial.noindex/draft flags. Do not bulk-clear them.
For a genuinely eligible News report, only once an editor has verified the content and authentic first publication date, set editorial.verified, editorial.publicationDateVerified and editorial.newsSitemapEligible to true and dateAudit.eligibleForNewsSitemap to true (or remove the explicit false). The news sitemap automatically limits eligibility to the previous two days. Partner/special content is excluded.
The former ID-based mutation scripts are archived under scripts/legacy, not runnable through the editorial commands. Current editorial commands validate without overwriting content.

## Deployment
1. Back up the current deployment and article data.
2. Extract this source archive and integrate with the existing repository. The supplied original archive did not contain the public/image assets; preserve those assets and other production-only files.
3. Run npm ci, npm test, npm run date:validate, npm run build.
4. Deploy, then verify /sitemap.xml, /news-sitemap.xml, /rss.xml and /robots.txt on the production domain.
5. Submit the clean main sitemap in Google Search Console. Do not request indexing for held pages.
6. Review all 53 corrected drafts and the 17 other held articles; verify source claims, first-publication dates and image rights before clearing holds.

## Local verification
Production build completed (169 generated pages); 14 automated tests passed; the read-only data validator passed. All 123 generated articles were checked for expected indexing directives, displayed dates and date metadata. The main sitemap and RSS were parsed and validated; the local dynamic news sitemap returned well-formed XML. The live site has not been deployed or modified.

Google guidance:
- https://developers.google.com/search/docs/appearance/publication-dates
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap

This is a date-focused project repair, not a completed human fact-check, copyright review, or confirmation of ownership and authorship.
