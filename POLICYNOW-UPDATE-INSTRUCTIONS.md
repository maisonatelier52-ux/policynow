# PolicyNow cumulative changed-files update — December 16, 2026

This patch is prepared against the supplied `policynow (2).zip`. It combines the previous
date-integrity, article-repair, homepage, original-category, hydration and sitemap fixes
with the new source-reference, metadata, trust-disclosure and editorial-review updates.
It is **not a complete project** and does not include production image assets.

## Install
1. Back up your current project and retain its `public/image` folder.
2. Stop the development server.
3. Extract the changed-files ZIP into the project root (the directory containing
   `package.json`) so the relative paths are preserved. Overwrite matching files.
4. Delete only the generated `.next` folder. Run npm install if needed.
5. Run `npm test`, `npm run date:validate`, and `npm run build`.
6. Start locally with `npm run dev`. Compare the homepage and check both sitemaps
   before deploying. Do not request indexing of held articles.

## Verified locally
- Production build completed; all 17 automated tests and the date validator passed.
- All 123 rendered article pages checked: 0 title tags over 65 characters (maximum 65),
  0 meta descriptions over 160 characters (maximum 160). Article headlines, existing
  dates, existing category names and homepage ordering are preserved.
- All 49 previously indirect Google News citation URLs have been replaced with direct
  publisher reports or matching editions/source documents. All 49 are rendered as
  source links. Fourteen publisher pages were retrieved directly; the other 35 URLs
  were corroborated through matching publisher search results. Exact original-edition
  identity, reuse permission and every factual claim are not yet independently verified.
- The prior source URLs and attribution are preserved internally for review.
  A matching edition is not automatically the original edition or author.
- Six primary-document analysis drafts are included, with primary evidence linked in
  the relevant articles; draft analysis text is hidden until the named editor signs off.
- 77 unique main-sitemap URLs; 70 article holds remain noindex; 53 articles are eligible
  for ordinary indexing, not necessarily indexed by Google. Valid News sitemap, empty
  until genuinely new, eligible human-reviewed original news is published.
- The three stale paths identified in the December 15 audit, and the unrelated Kennedy
  Center path, returned HTTP 404 locally; all four have noindex and no homepage canonical.
  The misleading Kennedy Center-to-birthright-citizenship redirect was removed.
- Both sitemaps and robots.txt returned HTTP 200 locally. The obsolete Host rule is removed.

## What still requires the publisher
- Read `docs/PolicyNow-editorial-trust-review.md` and the per-article review CSV.
- Supply true legal publisher, owner(s), registration jurisdiction, business address,
  responsible editor, actual funding and related commercial interests. Disclosure
  status is transparent, not complete. No facts were invented.
- Supply verified contributor credentials, employment history, work links and relevant
  conflict/pseudonym disclosures, and confirm usage rights for the existing photographs.
  The existing submitted photos have been retained.
- A real editor must check every claim, source edition, rights, first publication date,
  image and any analysis draft before approving. Do not claim original reporting from
  rewritten or syndicated material. No human approval has been asserted.
- Deploy after reviewing the changes. Obtain access to the verified Search Console
  property to inspect stale URLs and submit the clean sitemap. The live site has not
  been changed or reverified; Google indexing is outside the project build.
