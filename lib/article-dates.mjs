// Dates in this project are date-only unless an explicitly recorded publication
// timestamp is provided. Never synthesize a publication time or use a batch
// review date as a meaningful modification.
const DAY_MS = 86_400_000;

export function calendarDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value
    ? value : undefined;
}

// A genuinely recorded absolute timestamp, including its timezone, is optional.
function recordedDate(value, now = Date.now()) {
  const date = calendarDate(value);
  if (date) return Date.parse(date) <= now ? date : undefined;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) || !calendarDate(value.slice(0, 10))) return undefined;
  const t = Date.parse(value);
  return Number.isFinite(t) && t <= now ? value : undefined;
}

export function publicationDate(article, now = Date.now()) {
  const day = calendarDate(article?.date ?? article?.publishedAt);
  const timestamp = recordedDate(article?.publishedAt, now);
  // A recorded timestamp may refine the existing publication day, but may not
  // silently replace it with a different date.
  if (day && timestamp && timestamp.slice(0, 10) === day) return timestamp;
  if (day && Date.parse(day) <= now) return day;
  // A future or invalid value is never substituted from source material.
  return article?.date == null && timestamp ? timestamp : undefined;
}

export function modificationDate(article, now = Date.now()) {
  const published = publicationDate(article, now);
  // Only explicit substantive page updates are accepted. editorial.reviewed
  // and dateAudit.checkedOn are not publication/modification dates.
  const update = recordedDate(article?.updatedAt ?? article?.editorial?.dateModified, now);
  if (!published || !update || Date.parse(update) <= Date.parse(published)) return undefined;
  return update;
}

export function sourcePublicationDate(article) {
  const status = article?.dateAudit?.status;
  if (status === "content_source_mismatch") return undefined;
  return calendarDate(article?.editorial?.originalPublished);
}

// A corroborated date of the related event/report is useful while a page's
// own first publication date is unresolved. It must not feed SEO date metadata.
export function contentReportingDate(article) {
  return calendarDate(article?.dateAudit?.verifiedContentDate);
}

export function formatDate(value) {
  // Render the recorded calendar day, not a local-time reinterpretation of it.
  const day = calendarDate(typeof value === "string" ? value.slice(0, 10) : value);
  if (!day) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));
}

export function publicationLabel(article) {
  return formatDate(publicationDate(article)) || "Publication date not established";
}

export function newestFirst(a, b) {
  return (Date.parse(publicationDate(b)) || 0) - (Date.parse(publicationDate(a)) || 0) ||
    String(a?.slug || "").localeCompare(String(b?.slug || ""));
}

export function hasUnresolvedContentMismatch(article) {
  return article?.dateAudit?.status === "content_source_mismatch";
}

export function isIndexable(article, now = Date.now()) {
  return Boolean(publicationDate(article, now)) &&
    !hasUnresolvedContentMismatch(article) &&
    // Corrected drafts must be deliberately cleared by an editor.
    article?.dateAudit?.status !== "content_repair_pending_editor" &&
    article?.dateAudit?.recommendNoindex !== true &&
    article?.editorial?.source?.name !== "Source not identified" &&
    article?.editorial?.status !== "draft" &&
    article?.editorial?.noindex !== true;
}

export function isNewsSitemapEligible(article, now = Date.now()) {
  if (!isIndexable(article, now) || article?.special || article?.category === "featured-pr") return false;
  const editorial = article?.editorial || {};
  // Date audit is not an editorial fact check. A human must explicitly clear
  // the article and confirm its own first publication date.
  if (editorial.newsSitemapEligible !== true || editorial.publicationDateVerified !== true ||
      editorial.verified !== true || article?.dateAudit?.eligibleForNewsSitemap === false ||
      editorial.type !== "News report") return false;
  const value = publicationDate(article, now);
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && timestamp <= now && now - timestamp < 2 * DAY_MS;
}

export function toRfc822(value) {
  if (!value) return undefined;
  const time = Date.parse(value);
  // RSS requires a full RFC-822 date. Midnight UTC is solely the serialization
  // convention when the record contains a day but no clock time.
  return Number.isFinite(time) ? new Date(time).toUTCString() : undefined;
}

export function escapeXml(value = "") {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function articlePath(article) {
  return `/${article.category}/${article.slug}`;
}

export function articleDateMetadata(article, now = Date.now()) {
  const published = publicationDate(article, now);
  const modified = modificationDate(article, now);
  return {
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
  };
}

export function openGraphDateMetadata(article, now = Date.now()) {
  const { datePublished, dateModified } = articleDateMetadata(article, now);
  return {
    ...(datePublished ? { publishedTime: datePublished } : {}),
    ...(dateModified ? { modifiedTime: dateModified } : {}),
  };
}

export function listingDateLabel(article) {
  const relatedDate = contentReportingDate(article);
  const label = !publicationDate(article) && relatedDate
    ? `News date: ${formatDate(relatedDate)}`
    : publicationLabel(article);
  return label + (isIndexable(article) ? "" : " · Editorial review");
}
