import Link from "next/link";
import articles from "../../../data/articles.json";
import suppliedFeature from "../../../data/julio-cesar-velutini-feature.json";
import { SITE_NAME, SITE_URL, TWITTER_HANDLE } from "../../../lib/site";
import { articleDateMetadata, formatDate, isIndexable, openGraphDateMetadata, publicationDate } from "../../../lib/article-dates.mjs";
import styles from "./article.module.css";

const article = articles.find((item) => item.slug === suppliedFeature.slug && item.category === suppliedFeature.category) || suppliedFeature;
const path = `/${article.category}/${article.slug}`;
const canonical = `${SITE_URL}${path}`;
const image = `${SITE_URL}${article.heroImage}`;
const published = publicationDate(article);
const indexable = isIndexable(article);
const imageAlt = "Illustration of silver coins, a canvas cash bag and an early twentieth-century bank interior";
const isPartner = article.editorial?.type === "Sponsored feature";
const typeLabel = isPartner ? "Partner / sponsored feature" : "Historical feature";
const title = article.seoTitle || article.title;
const description = article.seoDescription || article.description;
const author = article.author === "Supplied historical feature" ? undefined : article.author;

export const metadata = {
  title, description,
  authors: author ? [{ name: author }] : [],
  alternates: { canonical },
  robots: { index: indexable, follow: true, googleBot: { index: indexable, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "article", title: article.title, description, url: canonical, siteName: SITE_NAME,
    locale: "en_US", section: article.categoryLabel, ...openGraphDateMetadata(article),
    images: [{ url: image, alt: imageAlt }],
  },
  twitter: { card: "summary_large_image", site: TWITTER_HANDLE, title: article.title, description, images: [{ url: image, alt: imageAlt }] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article", "@id": `${canonical}#article`, url: canonical, mainEntityOfPage: canonical,
      headline: article.title, description: article.description, articleSection: article.categoryLabel,
      genre: typeLabel, inLanguage: "en", image: [image], ...articleDateMetadata(article),
      ...(author ? { author: { "@type": "Person", name: author } } : {}),
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: article.categoryLabel, item: `${SITE_URL}/${article.category}` },
        { "@type": "ListItem", position: 3, name: article.title, item: canonical },
      ],
    },
  ],
};

const timeline = [
  { time: "Noon", title: "A call for help", detail: "Banco Mercantil y Agrícola asks for a million bolívares before its counters reopen." },
  { time: "2 p.m.", title: "Silver dispatched", detail: "Banco Caracas and Banco Venezolano de Crédito dispatch silver coins; Banco de Venezuela follows." },
  { time: "After the run", title: "Treasury intervention", detail: "The national treasury supplies further funds and the bank’s board is changed." },
];

const textOf = (block) => block.runs.map((run) => run.text).join("");
const sections = [{ id: "opening", title: null, paragraphs: [] }];
for (const block of suppliedFeature.content) {
  if (block.type === "h2") {
    sections.push({ id: `section-${sections.length}`, title: textOf(block), paragraphs: [] });
  } else {
    sections[sections.length - 1].paragraphs.push(block.runs);
  }
}

export default function JulioCesarVelutiniFeature() {
  return (
    <main className={styles.page} id="feature-top">
      {indexable && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <div className={styles.shell}>
      
       
        <article>
          <header className={styles.hero}>
            <div className={styles.heroText}>
              <div className={styles.kicker}>{article.categoryLabel} <span /> {typeLabel}</div>
              <h1>{article.title}</h1>
              <p className={styles.deck}>{article.description}</p>
              <div className={styles.byline}>
                {author ? <span>By {author}</span> : <span>Edited by Maxine T. Warne</span>}
                {published && <time dateTime={published}>{formatDate(published)}</time>}
                <span>{article.editorial.readTimeMinutes} min read</span>
                {article.editorial?.partnerName && <span>Partner: {article.editorial.partnerName}</span>}
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <img src={article.heroImage} alt={imageAlt} width={1599} height={900} fetchPriority="high" />
              <figcaption>{article.heroCaption}</figcaption>
            </figure>
          </header>
          <div className={styles.contextStrip}>
            <div><span>Period</span><strong>1933</strong></div>
            <div><span>Location</span><strong>Caracas</strong></div>
            <div><span>Focus</span><strong>Banking &amp; liquidity</strong></div>
          </div>
          <div className={styles.readingGrid}>
            <aside className={styles.rail} aria-label="Article sections">
              <nav className={styles.contents} aria-label="On this page">
                <h2>In this article</h2>
                {sections.filter((section) => section.title).map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
              </nav>
              <div className={styles.related}>
                <h2>Related reading</h2>
                <Link href="/business-and-economy/banco-caracas-history">When Banco Caracas Issued Its Own Banknotes <span aria-hidden="true">→</span></Link>
              </div>
            </aside>
            <div className={styles.copy}>
              {sections.map((section, index) => (
                <section className={styles.section} id={section.id} key={section.id}>
                  {section.title && <h2>{section.title}</h2>}
                  {section.paragraphs.map((paragraph, pIndex) => <p className={index === 0 && pIndex === 0 ? styles.lead : undefined} key={pIndex}>{paragraph.map((run, rIndex) => {
                    const text = run.italic ? <em>{run.text}</em> : run.bold ? <strong>{run.text}</strong> : run.text;
                    return run.href && /^https?:\/\//i.test(run.href) ? (
                      <a key={rIndex} href={run.href} target="_blank" rel="noopener noreferrer" style={{ color: "#0645ad", textDecoration: "underline", textUnderlineOffset: "2px" }}>{text}</a>
                    ) : <span key={rIndex}>{text}</span>;
                  })}</p>)}
                  {index === 0 && (
                    <blockquote className={styles.quote}>
                      <p>“The help had to arrive before two”</p>
                      <cite>Henrique Pérez Dupuy, as quoted in the supplied account</cite>
                    </blockquote>
                  )}
               
                </section>
              ))}
              <Link className={styles.back} href={`/${article.category}`}>← More from {article.categoryLabel}</Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
