// Homepage visibility is intentionally independent of SEO eligibility.
// Repaired source-based articles may be displayed after the publisher chooses
// to restore them; the article review notice and all indexing holds remain.
import { calendarDate, contentReportingDate, isIndexable, publicationDate } from "./article-dates.mjs";

export function homepageTopicDate(article, now = Date.now()) {
  const published = publicationDate(article, now);
  if (published) return published;
  // Only an undated repaired record may use a labeled related-news date for
  // display ordering. This must never become datePublished or sitemap lastmod.
  if (article?.date != null || article?.dateAudit?.status !== "content_repair_pending_editor") return undefined;
  const report = contentReportingDate(article);
  return report && Date.parse(report) <= now ? report : undefined;
}

export function isHomepageVisible(article, now = Date.now()) {
  if (isIndexable(article, now)) return true;
  const editorial = article?.editorial;
  return article?.dateAudit?.status === "content_repair_pending_editor" &&
    editorial?.status !== "draft" &&
    editorial?.noindex !== true && // respect explicit manual withholding
    editorial?.source?.name !== "Source not identified" &&
    /^https:\/\//i.test(editorial?.source?.url || "") &&
    Boolean(homepageTopicDate(article, now));
}

export function getHomepageArticles(articles, now = Date.now()) {
  // Modern Array.sort is stable: ties keep the existing editorial/data order.
  return articles.filter((article) => isHomepageVisible(article, now)).sort((a, b) =>
    Date.parse(homepageTopicDate(b, now)) - Date.parse(homepageTopicDate(a, now))
  );
}

// A rolling seven-calendar-day window, ending on the newest known topic day.
// The topic dates are not altered; use this only to surface recent coverage.
export function recentHomepageWindow(articles, now = Date.now(), days = 7) {
  const ordered = getHomepageArticles(articles, now);
  const latest = calendarDate(homepageTopicDate(ordered[0], now)?.slice(0, 10));
  if (!latest || days < 1) return [];
  const cutoff = Date.parse(latest) - (days - 1) * 86_400_000;
  return ordered.filter((article) =>
    Date.parse(homepageTopicDate(article, now).slice(0, 10)) >= cutoff
  );
}
