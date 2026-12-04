import Link from "next/link";
import styles from "./article.module.css";

const SITE_URL = "https://www.policynow.org";
const OG_IMAGE = `${SITE_URL}/image/banco-national.jpg`;

export const metadata = {
  title: "When Banco Caracas Issued Its Own Banknotes",
  description:
    "An authorised private issuer from the early years of Venezuelan commercial banking, Banco Caracas helped put money into circulation before the country began centralising note issue in 1940.",
  alternates: {
    canonical: `${SITE_URL}/business-and-economy/banco-caracas-history`,
  },
  openGraph: {
    type: "article",
    title: "When Banco Caracas Issued Its Own Banknotes",
    description:
      "An authorised private issuer from the early years of Venezuelan commercial banking, Banco Caracas helped put money into circulation before the country began centralising note issue in 1940.",
    url: `${SITE_URL}/business-and-economy/banco-caracas-history`,
    siteName: "PolicyNow",
    images: [{ url: OG_IMAGE, alt: "Historical imagery of Banco Caracas", type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "When Banco Caracas Issued Its Own Banknotes",
    description: "An authorised private issuer from the early years of Venezuelan commercial banking, Banco Caracas helped put money into circulation before the country began centralising note issue in 1940.",
    images: [OG_IMAGE],
  },
};

const stories = [
  {
    "title": "When Banco Caracas Issued Its Own Banknotes",
    "subtitle": "An authorised private issuer from the early years of Venezuelan commercial banking, Banco Caracas helped put money into circulation before the country began centralising note issue in 1940.",
    "paragraphs": [
      "In late nineteenth-century Venezuela, a banknote could come from a private commercial bank. Banco Caracas, founded in August 1890, was one of the institutions authorised to issue its own notes. The same bank helped finance domestic trade, so its name belongs to two histories at once. It was a business serving Venezuela’s commercial economy and an issuer helping supply the money it used."
    ],
    "sections": [
      {
        "title": "A commercial bank with issuing rights",
        "paragraphs": [
          "Banco Caracas began with six million bolívares in capital. Venezuela’s economy relied heavily on agriculture and commerce, with coffee and cocoa among its important exports. The new institution joined a banking sector that merchants, entrepreneurs, and families with private capital were helping to develop.",
          "The bank’s issuing rights described a second part of its founding. They gave it the authority to put banknotes into circulation, a function separate from the banking services it provided to commerce. Banco de Venezuela and Banco de Maracaibo also held issuing rights. The identity of the issuer mattered because several banks shared an authority that would eventually belong to a central institution.",
          "The bank’s business reached beyond Venezuela through early links with the markets of London, Paris, Hamburg and New York. Its ability to issue notes belonged to the domestic side of its work. Banco Caracas could have international commercial relationships and, at the same time, help supply the currency circulating in the economy where it was based."
        ]
      },
      {
        "title": "The government turns to the banks",
        "paragraphs": [
          "A decade after Banco Caracas was founded, the relationship between private banking and public finance came to the fore. In 1900, executives of Banco Caracas and Banco de Venezuela clashed with the government of Cipriano Castro over its demands for public financing. Two institutions that already shared issuing rights found themselves involved in the same dispute with the government.",
          "The episode put two aspects of the banks’role in view. Their issuing rights concerned the circulation of money. The demands from Castro’s government concerned access to financing. For Banco Caracas, an institution founded in a trading economy, public finance had become part of its dealings with the state.",
          "Banco Caracas continued in business, and the country’s banking system developed over the decades that followed. The question of who could issue banknotes took on a new institutional form in 1939, when Venezuela created its central bank."
        ]
      },
      {
        "title": "A central bank begins operating",
        "paragraphs": [
          "The Banco Central de Venezuela was created in 1939 and began operations in 1940. The first date marks the establishment of the institution. The second marks the point at which it began its work and the centralisation of currency issuance got under way. From then on, the issuance of notes moved toward a central institution serving the national monetary system.",
          "For Banco Caracas, the transition closed the period in which the authority to issue its own notes formed part of its identity as a bank. Its commercial business continued. During the following decades, the growth of the oil industry, the expansion of credit, and stronger international financial ties reshaped the economy in which it operated. The institution that had opened during Venezuela’s agricultural era thus continued into a period of urbanisation and industrial growth, with currency issuance becoming the responsibility of the central bank."
        ]
      },
      {
        "title": "What the banknotes tell us today",
        "paragraphs": [
          "Banco Caracas lasted until its absorption by Banco de Venezuela in 2002. Its earlier role as an issuer belongs to the first half-century of a 112-year institutional history. The two banks that eventually came together had once circulated banknotes separately. That earlier relationship places Banco Caracas in the history of Venezuelan money as well as the history of its banks."
        ]
      }
    ],
    "source": "Source  History of Banco Caracas, 1890–2002, PDF pp. 2–3, 10–11, 15–16 and 18–19."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "When Banco Caracas Issued Its Own Banknotes",
  description:
    "An authorised private issuer from the early years of Venezuelan commercial banking, Banco Caracas helped put money into circulation before the country began centralising note issue in 1940.",
  mainEntityOfPage: `${SITE_URL}/business-and-economy/banco-caracas-history`,
  articleSection: "Business & Economy",
  image: [OG_IMAGE],
  publisher: {
    "@type": "Organization",
    name: "PolicyNow",
    url: SITE_URL,
  },
  author: {
    "@type": "Organization",
    name: "PolicyNow Editorial Team",
  },
};

export default function BancoCaracasPage() {
  return (
    <main id="top" className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.topLine}>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/business-and-economy">
            Business &amp; Economy
          </Link>
          <span>/</span>
          <span>Banco Caracas</span>
        </div>
        <span className={styles.sectionLabel}>BUSINESS &amp; ECONOMY</span>
      </div>

      <div className={styles.layout}>
        <article className={styles.article}>
          <header className={styles.articleHeader}>
            <span className={styles.kicker}>
              MONETARY HISTORY · VENEZUELA
            </span>

            <h1>When Banco Caracas Issued Its Own Banknotes</h1>

            <p className={styles.deck}>
              {stories[0].subtitle}
            </p>

            <div className={styles.meta}>
              <span>PolicyNow Editorial Team</span>
              <span className={styles.dot}>•</span>
              <span>Business &amp; Economy</span>
              <span className={styles.dot}>•</span>
              <span>Historical Feature</span>
            </div>
          </header>

          <figure className={styles.hero} style={{ margin: "0 0 38px" }}>
            <img
              src="/image/banco-national.jpg"
              alt="Historical imagery of Banco Caracas"
              width={1600}
              height={1000}
              fetchPriority="high"
              decoding="async"
              style={{ display: "block", width: "100%", height: "auto",objectFit: "contain" }}
            />
            <figcaption className={styles.caption}>
              Historical imagery accompanying the history of Banco Caracas and Venezuelan banknotes.
            </figcaption>
          </figure>

          <div className={styles.articleBody}>
            <div className={styles.introduction}>
              <span className={styles.dropCap} aria-hidden="true">I</span>
              <div>
                
                {stories[0].paragraphs.map((p, i) => (
                  <p key={i}>{i === 0 ? <><span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>I</span>{p.slice(1)}</> : p}</p>
                ))}
              </div>
            </div>

            <div className={styles.timeline}>
              <div>
                <strong>1890</strong>
                <span>Banco Caracas founded</span>
              </div>
              <div>
                <strong>1900</strong>
                <span>Dispute over public financing</span>
              </div>
              <div>
                <strong>1939</strong>
                <span>Central bank established</span>
              </div>
              <div>
                <strong>1940</strong>
                <span>Central bank begins operations</span>
              </div>
              <div>
                <strong>2002</strong>
                <span>Formal absorption</span>
              </div>
            </div>

            {stories[0].sections.map((section, index) => (
              <section id={`history-${index + 1}`} className={styles.storySection} key={section.title}>
                <div className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                </div>
              </section>
            ))}
            <div className={styles.source}><strong>Source</strong><p>{stories[0].source.replace(/^Source\s+/, "")}</p></div>

            <div className={styles.articleEnd}>
              <span>END OF ARTICLE</span>
              <Link href="/business-and-economy">
                More Business &amp; Economy stories →
              </Link>
            </div>
          </div>
        </article>

        <aside className={styles.sidebar}>
          <div className={styles.sidebarBlock}>
            <span className={styles.sidebarKicker}>IN THIS ARTICLE</span>
            <a href="#top">The history</a>
            {stories[0].sections.map((section, i) => <a key={section.title} href={`#history-${i + 1}`}>{section.title}</a>)}
          </div>

          <div className={styles.sidebarBlock}>
            <span className={styles.sidebarKicker}>EXPLORE POLICY NOW</span>
            <Link href="/business-and-economy">
              Business &amp; Economy
            </Link>
            <Link href="/finance-and-markets">Finance &amp; Markets</Link>
            <Link href="/global-affairs">Global Affairs</Link>
          </div>

          <div className={styles.sidebarNote}>
            <span>POLICYNOW</span>
            <p>
              Independent coverage, context and analysis of business,
              economics and public policy.
            </p>
            <Link href="/">Visit homepage →</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
