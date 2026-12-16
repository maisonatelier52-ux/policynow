# Editorial and publisher-trust completion checklist
Prepared December 16, 2026. Local project only.

## Results and evidence
| Item | Result |
| --- | --- |
| Indirect Google News source fields | 49 replaced; 0 remain in public article source URL fields |
| Direct URL corroboration | 14 publisher pages retrieved, 35 matching publisher search results; not 49 full independent claim checks |
| SEO title/description | All 123 rendered pages within 65/160 characters respectively; 0 over either length |
| Existing publication dates | Retained, source and PolicyNow dates separate |
| Human factual verification | Pending; review CSV covers all 123 records |
| Primary-source analysis | Six drafts, with linked primary documents, not published pending named editor approval |
| Ownership and funding | Disclosure gaps clearly identified; actual details still required |
| Contributors | Existing photos and listed names/roles preserved; professional history and identity verification pending |
| Indexing protections | 70 noindex article records; 53 eligible records, no News sitemap entries |
| Main sitemap | 77 unique page URLs, HTTP 200 locally |
| Stale URLs | Four local 404s, noindex, no homepage canonical; actual index cleanup pending recrawl |
| Build | Production build successful; 17 tests and date validator passed |

The direct-source CSV includes each former Google News link, previous attribution,
replacement URL, research basis and the new corroboration status. Some links point to
a matching syndicated edition or an official document rather than the same earlier
publisher's edition. A source link is not evidence that the article may lawfully be
republished. The original author is not inferred from a replacement reference.

An editor should compare the New York Fed's December 11 reserve-purchase reporting
and the time period labels on its operational schedule before approving the Treasury
purchase draft. Its indexing hold remains. Some reporting editions (e.g. the El Paso
airspace reopening) also require reconciliation before approval.

## Human sign-off
Use `PolicyNow-human-editor-review.csv`. For each article:
1. Retrieve original record and supporting primary documents; record exact title,
   author, edition, URL and source publication date, with supporting evidence.
2. Compare headline, deck, body, each key point, each quote, every number and attributed
   claim. Correct inaccuracies and ambiguous time references. Do not mark a rewrite as
   firsthand reporting or claim an interview that never happened.
3. Verify syndication/license permission and photo rights, captions, subject identity
   and disclosure of illustration. Where rights are absent, replace with original work,
   licensed assets or a brief independently composed analysis with source links.
4. Establish the actual first PolicyNow publication date from logs or version history.
   Record only substantive modification dates when changes are actually published.
5. Record the responsible editor by genuine name, review date and disposition. The
   prior draft/hold remains in place until actual approval.
6. For the six analysis drafts, edit the text as needed, set `editorial.analysisDraft.approved`
   to true, and fill `approvedBy` and `approvedOn` only when a genuine editor signs off.
   The analysis does not publish automatically and is not a claim of original interviews.
7. After successful approval, resolve the record's status and remove applicable holds
   individually. A news-sitemap entry also requires genuine new News report, confirmed
   first publication date, explicit eligibility and human verification. Never backdate.

## Publisher-supplied information
Fill in the actual legal publisher/operating entity, legal registration name and number,
jurisdiction, business address and country, beneficial and controlling owners,
responsible publisher/editor, actual revenue and funding sources and relevant commercial
relationships. Disclose AI-assisted production/pseudonyms accurately. Update
`data/static-pages.json` only with confirmed facts. The current page describes unknown
fields as not yet disclosed, not as facts.

For each listed contributor, request identity/role confirmation, employment history,
professional credentials, published work, externally verifiable profile links, any
conflicts and pseudonym usage, and photo permissions. The existing photos are retained
as provided. Update `data/authors.json` once information is supplied; mark credentials
confirmed only after verification. No fictitious qualifications have been added.

## Search Console after deployment
1. Obtain access to the verified PolicyNow domain property.
2. Test the four removed URLs in URL Inspection (live test). They should return a
   real 404, not a homepage redirect. Retain crawlability so Google sees the status.
3. Submit https://www.policynow.org/sitemap.xml under Sitemaps; inspect Coverage/Page
   Indexing, manual actions and Core Web Vitals. Do not submit held pages for indexing.
4. Submit the news sitemap only once there is genuine eligible new reporting. A valid
   empty news sitemap is intentional while eligibility is pending.
5. If a permanently removed URL has no replacement, retain the 404 (or 410 if appropriate).
   Use a permanent redirect only for a truly equivalent replacement. For urgent temporary
   search suppression, use the Search Console removals tool as appropriate; this is not
   a substitute for permanent status codes. Google controls recrawl and index timing.
6. Request indexing sparingly for a small set of fully reviewed pages.

Official Google guidance:
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- https://developers.google.com/search/docs/crawling-indexing/301-redirects
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap

This package does not modify the live deployment, perform Search Console submissions
or certify publisher identity, article claims, image rights or syndication rights.
