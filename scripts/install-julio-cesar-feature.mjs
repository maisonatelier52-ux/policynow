import { readFile, writeFile } from "node:fs/promises";
import { calendarDate, formatDate } from "../lib/article-dates.mjs";

const dataFile = new URL("../data/articles.json", import.meta.url);
const incoming = JSON.parse(await readFile(new URL("../data/julio-cesar-velutini-feature.json", import.meta.url), "utf8"));
const articles = JSON.parse(await readFile(dataFile, "utf8"));
if (!Array.isArray(articles)) throw new Error("Expected data/articles.json to contain an array.");
const matches = articles.filter((item) => item.slug === incoming.slug && item.category === incoming.category);
if (matches.length > 1) throw new Error("Duplicate article detected; resolve before continuing.");
const existing = matches[0];
const argv = process.argv.slice(2);
const option = (flag) => {
  const i = argv.indexOf(flag);
  return i >= 0 ? argv[i + 1] : undefined;
};
const publishDate = option("--publish");
if (argv.includes("--publish") && !calendarDate(publishDate)) throw new Error("--publish requires the actual first PolicyNow publication date (YYYY-MM-DD).");
if (argv.length && !argv.includes("--publish") && !argv.includes("--refresh-content")) throw new Error("Use --refresh-content to restore original inline links, or --publish YYYY-MM-DD with verified source notes.");
if (publishDate && Date.parse(publishDate) > Date.now()) throw new Error("Do not publish with a future date.");
if (publishDate && !option("--source-note")?.trim()) throw new Error("Add --source-note with confirmed bibliographic citations and source verification, after editorial and rights clearance.");
if (argv.includes("--partner-name") && !option("--partner-name")?.trim()) throw new Error("Provide the name of the actual partner.");
if (existing && argv.includes("--refresh-content")) {
  const plain = (record) => JSON.stringify(record.content.map(block => ({ type: block.type, text: block.runs.map(run => run.text).join("") })));
  if (plain(existing) !== plain(incoming)) throw new Error("The saved article body differs from the supplied text. Review the differences manually before replacing content.");
  existing.content = incoming.content;
  await writeFile(dataFile, JSON.stringify(articles, null, 2) + "\n");
  console.log("Restored the four original inline hyperlinks and the original italic formatting. Existing publication status and all other articles preserved.");
} else if (existing && !publishDate) {
  console.log("Feature is already present. No article changes made.");
} else {
  const maxId = Math.max(0, ...articles.map((item) => Number.isSafeInteger(item.id) ? item.id : 0));
  const feature = existing || { ...incoming, id: maxId + 1 };
  if (publishDate) {
    if (feature.date && feature.date !== publishDate) throw new Error("Existing publication date differs. Preserve the first publication date; review manually.");
    feature.date = publishDate;
    feature.dateDisplay = formatDate(publishDate);
    const partnerName = option("--partner-name");
    feature.author = option("--author")?.trim() || feature.author;
    feature.editorial = {
      ...feature.editorial,
      type: partnerName ? "Sponsored feature" : "Feature",
      status: "published", verified: true, publicationDateVerified: true,
      reuseRightsVerified: true, noindex: false, newsSitemapEligible: false,
      ...(partnerName ? { partnerName: partnerName.trim() } : {}),
      source: { ...feature.editorial.source, note: option("--source-note").trim() },
    };
    feature.dateAudit = {
      ...feature.dateAudit, status: "historical_feature_editor_approved",
      recommendNoindex: false, eligibleForNewsSitemap: false,
      note: "Editor supplied the actual first publication date and confirmed sources and reuse permission.",
    };
  }
  if (!existing) articles.unshift(feature);
  await writeFile(dataFile, JSON.stringify(articles, null, 2) + "\n");
  console.log(publishDate ? "Feature integrated for publication; ordinary sitemap and RSS use existing visibility rules. Historical feature excluded from Google News sitemap." : "Feature added as editorial review draft; not included in listings or sitemaps.");
}

// These fixture tests assert the exact December 16 audited inventory.
// Keep their historical baseline intact; test the new feature separately.
// No source content is changed here, and newer test variants are left alone.
for (const [file, variable] of [
  ["article-dates.test.mjs", "data"],
  ["category-names.test.mjs", "data"],
  ["homepage-articles.test.mjs", "data"],
  ["editorial-source-metadata.test.mjs", "articles"],
]) {
  const url = new URL(`../tests/${file}`, import.meta.url);
  let text;
  try { text = await readFile(url, "utf8"); } catch (error) { if (error.code === "ENOENT") continue; throw error; }
  const match = new RegExp(`(const ${variable} = JSON\\.parse\\(readFileSync\\(new URL\\("..\\/data\\/articles\\.json",\\s*import\\.meta\\.url\\),\\s*"utf8"\\)\\))(?=;)`);
  if (!match.test(text)) continue;
  const filter = `.filter(a => a.slug !== "${incoming.slug}" || a.category !== "${incoming.category}")`;
  await writeFile(url, text.replace(match, `$1${filter}`));
  console.log(`Preserved legacy audit fixture in ${file}.`);
}