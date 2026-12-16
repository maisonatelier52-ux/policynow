# PolicyNow — editorial and SEO recovery update (15 December 2026)

Historical recovery record. The December 16 follow-up in `docs/PolicyNow-editorial-trust-review.md` supersedes the earlier redirect and citation/metadata status. The unrelated Kennedy Center redirect was removed; the old URL now returns 404.

This patch builds on the previously delivered date-integrity and December 10 research fixes. Apply it to the previous project root, retaining existing production assets. It is a local source-code update, not a deployment or Search Console action.

## What changed
- Six previously mismatched articles (IDs 2, 3, 4, 5, 12, 84) now have newly written draft summaries, key points and bodies from dated, matching reporting. Matching source links and additional references are recorded in the data. Article 84's title now describes objections to the proposed fee rather than implying an established legal challenge. Its URL is unchanged.
- The original source/content mismatch flags have been replaced for those six with `content_repair_pending_editor`. All remain noindex and require human review, actual publication date confirmation, image relevance/rights and editorial clearance. No human verification is claimed.
- The remaining 47 previously mismatched records now contain freshly researched draft headlines, descriptions, key points, bodies and matching source references. There are now 53 repaired drafts (47 new and six prior), zero records retaining the known mismatch status, and 17 other held articles. All 70 held articles are excluded from indexing, the main sitemap and RSS. At the publisher’s request, the 53 repaired records with recorded or clearly labeled related-news dates are eligible for homepage and ticker display; they retain their noindex and editorial-review status. The 17 other held records remain withheld from listings. See docs/PolicyNow-47-article-repairs.csv for the per-article changes and source URLs. This is not a human fact-check or publication clearance.
- At the publisher’s request, the original seven category names and separate landing pages have been restored: U.S. & Policy, Politics & Governance, Business & Economy, Global Affairs, Technology, Finance & Markets, and Partner & Press Releases. Category consolidation was an earlier SEO recommendation, not a current requirement. The existing article paths and the unrelated article 114 correction redirect are preserved.
- The 11 entity/background pages and five hub pages are noindex and omitted from the sitemap until independently verified and explicitly approved for indexing. No content or URLs were deleted.
- The ownership page clearly identifies which legal publisher, owner, address and funding details have not been supplied. No identity, address, ownership or funding information has been invented. Author profiles identify which professional details are not yet supplied; placeholder social URLs were removed.
- The root layout no longer assigns homepage canonical or positive indexing directives to every page. Twelve static informational pages now have self-referencing canonical URLs. The 404 has no homepage canonical and has only a noindex directive.
- An app-level 308 redirect for the apex host preserves paths and query strings and targets HTTPS www directly. A CDN/hosting redirect can still act before the app; test production after deployment.
- The main sitemap currently has 77 unique URLs: 53 article URLs and 24 non-article URLs. No fabricated lastmod values. News sitemap returns valid XML with zero eligible articles.

## Remaining editorial workflow
1. Pause bulk publishing and retain a backup of the source project.
2. Use the 53 repaired drafts and the 17 other held records as the editorial review queue. All 47 new draft repairs have replacement sources and a change history. Read the original sources and check each factual claim.
3. Human editors must read the relevant original sources, reconcile headline, summary, key points, article body, dates, photos and licensing, and check factual claims. Never bulk-mark articles as verified.
4. Correct a record first, set `dateAudit.status` to a truthful resolved review status, then document the reviewer, date, verified first publication date and supporting sources. Only remove `dateAudit.recommendNoindex` and applicable editorial holds after actual clearance. A record marked `content_source_mismatch` or `content_repair_pending_editor` cannot be indexed even if another flag is accidentally cleared.
5. Confirm legal publisher, owners/controlling persons, actual business address and country, responsible editor, actual funding and material commercial relationships; publish the accurate information. Confirm whether pseudonyms or AI-assisted production are used and disclose them accurately. Do not infer identities or qualifications from names.
6. Obtain real past employment, qualifications, reporting experience and verifiable work links from each contributor.
7. Verify the 11 background articles and five hub pages independently. A background record is indexable only if its own `editorial.verified` and `editorial.indexApproved` are explicitly true. A hub is indexable only when at least one approved background record exists.
8. Human verification and source rights are still pending; do not submit held pages for indexing.

## Deployment and Google Search Console
- Run `npm ci`, `npm test`, `npm run date:validate` and `npm run build`.
- Deploy the updated source and preserve the existing production images and environment configuration.
- Check the HTTP/HTTPS apex and www variants at the host/CDN. The preferred URL is https://www.policynow.org; ensure a single permanent redirect from each noncanonical host/scheme where possible. This cannot be guaranteed by app code alone.
- Open https://search.google.com/search-console/ and choose the verified PolicyNow property. In Sitemaps, submit https://www.policynow.org/sitemap.xml and https://www.policynow.org/news-sitemap.xml after deploying. The News sitemap may remain empty until fresh approved reporting exists.
- Use URL Inspection to verify an approved article and a held article. Noindex does not immediately delete already-indexed URLs; Google has to crawl and recognize the directive.
- The project has not been deployed and Search Console has not been resubmitted or accessed.

## Local validation
The new build succeeded (169 generated pages), all 14 automated tests passed, and the read-only validator passed. All 123 generated article pages were checked for robots directives; the 53 repaired drafts were checked for rendered headlines, key points, source links, canonicals and unverified date labels. Local HTTP checks verified the new slug redirect (308), a 77-URL main sitemap with no lastmod values, an empty well-formed news sitemap, and RSS exclusion of all 70 held records.

## References and limitations
Reviewed reference URLs are stored with each corrected draft in data/articles.json and in docs/PolicyNow-date-audit.csv. The underlying draft review is not independent reporting or human fact-checking. The attached project still lacks original image assets; no asset rights are established here.
