import articles from "../data/articles";
import authors from "../data/authors";
import {
  pillarArticles,
  PILLAR_CATEGORIES,
  isPillarIndexable,
  isPillarHubIndexable,
} from "../data/pillars";
import { CATEGORY_ORDER, SITE_URL } from "../lib/site";
import {
  articlePath,
  isIndexable,
  modificationDate,
} from "../lib/article-dates.mjs";

const STATIC_ROUTES = [
  "",
  "/about-us",
  "/advertising-and-sponsored-content-policy",
  "/author",
  "/contact",
  "/corrections-policy",
  "/editorial-policy",
  "/legal",
  "/our-team",
  "/ownership-and-funding",
  "/privacy-policy",
  "/right-of-reply-policy",
  "/source-methodology",
  "/terms-and-conditions",
];

export default function sitemap() {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));

  const categoryEntries = CATEGORY_ORDER.map((category) => ({
    url: `${SITE_URL}/${category}`,
  }));

  const authorEntries = authors.map((author) => ({
    url: `${SITE_URL}/author/${author.id}`,
  }));

  const postEntries = articles
    .filter((article) => isIndexable(article))
    .map((article) => {
      const lastModified = modificationDate(article);

      return {
        url: `${SITE_URL}${articlePath(article)}`,
        ...(lastModified ? { lastModified } : {}),
        ...(article.heroImage
          ? { images: [new URL(article.heroImage, SITE_URL).href] }
          : {}),
      };
    });

  const pillarHubs = Object.keys(PILLAR_CATEGORIES)
    .filter(isPillarHubIndexable)
    .map((category) => ({
      url: `${SITE_URL}/${category}`,
    }));

  const pillarEntries = pillarArticles
    .filter(isPillarIndexable)
    .map((article) => {
      const lastModified = modificationDate(article);

      return {
        url: `${SITE_URL}${article.path}`,
        ...(lastModified ? { lastModified } : {}),
      };
    });

  const entries = [
    ...staticEntries,
    ...categoryEntries,
    ...authorEntries,
    ...postEntries,
    ...pillarHubs,
    ...pillarEntries,
  ];

  return [
    ...new Map(
      entries.map((entry) => [entry.url, entry])
    ).values(),
  ];
}
