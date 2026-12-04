import Link from "next/link";
import styles from "./article.module.css";

const SITE_URL = "https://www.policynow.org";
const OG_IMAGE = `${SITE_URL}/image/banco-national.jpg`;

export const metadata = {
  title: "The 112-Year History of Banco Caracas",
  description:
    "The history of Banco Caracas, from its founding in 1890 to its absorption by Banco de Venezuela in 2002.",
  alternates: {
    canonical: `${SITE_URL}/business-and-economy/banco-caracas-history`,
  },
  openGraph: {
    type: "article",
    title: "The 112-Year History of Banco Caracas",
    description:
      "A historical account of Banco Caracas and its role in Venezuela's banking industry.",
    url: `${SITE_URL}/business-and-economy/banco-caracas-history`,
    siteName: "PolicyNow",
    images: [{ url: OG_IMAGE, alt: "Historical imagery of Banco Caracas", type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The 112-Year History of Banco Caracas",
    description: "A historical account of Banco Caracas and its role in Venezuela’s banking industry.",
    images: [OG_IMAGE],
  },
};

const stories = [
  {
    "title": "The 112-Year History of Banco Caracas",
    "subtitle": "Founded in 1890 as a private bank with the authority to issue its own notes, Banco Caracas lived through Venezuela’s transformation into an oil economy and the consolidation of its banking industry.",
    "paragraphs": [
      "In 1900, executives of Banco Caracas and Banco de Venezuela clashed with the government of Cipriano Castro over demands for public financing. Both banks held the authority to issue their own notes. A little over a century later, the two institutions were joined in a formal absorption that ended Banco Caracas’s independent existence. In the intervening years, Venezuela had created a central bank, developed an oil economy and seen international financial groups take a larger role in its banking industry.",
      "Banco Caracas had opened only a decade before the dispute with Castro. Its story begins with the private capital of merchants and entrepreneurs in a country whose economy revolved around agriculture and trade."
    ],
    "sections": [
      {
        "title": "A commercial bank opens in Caracas",
        "paragraphs": [
          "Banco Caracas was founded in August 1890 with six million bolívares in initial capital. Coffee and cocoa were important exports, and commercial activity helped drive the growth of Venezuelan private banking. Based in Caracas, the new bank was part of a financial modernisation led by businesspeople, merchants and families with capital of their own.",
          "General Manuel Antonio Matos was a principal promoter of Banco Caracas. General José Antonio Velutini, a businessman with a career that also encompassed military service, diplomacy and politics, was a founding shareholder. Both figures belonged to the generation that helped establish private commercial banking in Venezuela. The bank’s early business also had an international dimension, with links to the markets of London, Paris, Hamburg and New York.",
          "The institution had an authority that was central to its early identity. Banco Caracas could issue its own banknotes, a right also held by Banco de Venezuela and Banco de Maracaibo. Banco Caracas helped put money into circulation while providing finance for domestic trade. In the commercial economy of the time, the ability to supply currency and the ability to finance business placed private banks close to the day-to-day workings of trade."
        ]
      },
      {
        "title": "Private banknotes and public finance",
        "paragraphs": [
          "Private banks also had to contend with government demands for funds. That was the issue between the Castro government and the executives of Banco Caracas and Banco de Venezuela in 1900. At a time when commercial banks already played a role in issuing money, the dispute showed how closely their business could intersect with public finance.",
          "The next major change in the monetary system came with the creation of the Banco Central de Venezuela in 1939. The new central bank began operating in 1940, and currency issuance began to be centralised. An activity that Banco Caracas and other authorised commercial banks had carried out became a responsibility of the national central bank. Banco Caracas continued to operate as a commercial institution through the changes that followed."
        ]
      },
      {
        "title": "Banking in an oil economy",
        "paragraphs": [
          "Between 1940 and 1980, Banco Caracas conducted its business in a markedly different economy from the one in which it opened. The growth of the oil industry changed the scale and character of Venezuelan economic life. The country became more urban and industrial. Trade expanded, credit grew and Venezuela’s financial relationships with other countries deepened.",
          "Those developments changed the setting for private banks. The Banco Caracas founded in a trading economy built around agriculture was still operating in an economy with larger urban markets, expanding industry and broader financial connections. Its continued presence through the oil era joined two periods in Venezuelan banking history that had different sources of growth and different demands for finance.",
          "The final decades of the century brought more upheaval. Venezuela devalued its currency in 1983 and experienced a banking crisis in 1994. The banking sector moved towards greater consolidation. Banco Caracas focused its strategy on modernising its branches and developing corporate banking and selected retail business. It merged with Banco Fivenez in June 1999, strengthening its position in the Venezuelan financial market."
        ]
      },
      {
        "title": "The acquisition and the end of Banco Caracas",
        "paragraphs": [
          "On 6 October 2000, Banco Santander Central Hispano announced an agreement to acquire control of Banco Caracas through Banco de Venezuela. The acquisition that year put control of Banco Caracas with Santander’s Venezuelan operation. José María Nogueroles was chairman and principal shareholder of Banco Caracas at the time of the acquisition.",
          "In 2002, Banco de Venezuela took the final legal step and formally absorbed Banco Caracas. The bank that had opened in the capital in August 1890 ceased to exist as a separate institution. Its early banknotes linked it to the first generations of Venezuelan private banking. The merger placed its business within an international group at the turn of the twenty-first century."
        ]
      }
    ],
    "source": "Source  History of Banco Caracas, 1890–2002, PDF pp. 1–5 and 10–18."
  },
  {
    "title": "The Founders and Family Ties Behind Banco Caracas",
    "subtitle": "Manuel Antonio Matos helped establish the bank in 1890. José Antonio Velutini’s founding stake began a family connection to Venezuelan banking that continued across generations.",
    "paragraphs": [
      "Two Venezuelan generals took part in the creation of Banco Caracas in August 1890. Manuel Antonio Matos was a principal promoter of the new bank. José Antonio Velutini was a founder and one of its major shareholders. Their involvement brought the names of two families into the history of an institution built with six million bolívares in initial capital. Over the decades that followed, the Velutini name would appear in the bank’s leadership and, later, in a generation of financiers whose work reached beyond Venezuela."
    ],
    "sections": [
      {
        "title": "The capital behind a new bank",
        "paragraphs": [
          "Banco Caracas opened as a private commercial bank headquartered in Caracas. Agriculture and trade were central to the Venezuelan economy, and coffee and cocoa were important exports. The country’s emerging private banking sector drew on the capital of merchants, entrepreneurs and families with business interests. The founding of Banco Caracas was one instance of that money going into an institution built to conduct banking on a commercial scale.",
          "Matos was a leading figure in the effort to establish the bank and took part in its early leadership. The enterprise he helped promote combined commercial banking with the authority to issue banknotes. Banco Caracas shared that authority with Banco de Venezuela and Banco de Maracaibo. The issuing right placed the new institution in the business of circulating currency as well as financing domestic trade.",
          "The bank’s early business links extended to London, Paris, Hamburg and New York. Those connections gave the institution an international dimension from its early years, alongside its work financing trade in Venezuela."
        ]
      },
      {
        "title": "José Antonio Velutini and the founding generation",
        "paragraphs": [
          "José Antonio Velutini (1844–1912) combined a business career with military, diplomatic and political roles. In the Dictionary of Venezuelan History, historian Nikita Harwich Vallenilla identifies him as a founder and major shareholder of Banco Caracas. His involvement gives the family’s banking history a clear starting point in the establishment of the institution itself.",
          "The careers of Matos and Velutini show how closely business and public life could intersect in the generation that founded the bank. The new institution itself encountered that relationship a decade after its foundation. In 1900 its executives and their counterparts at Banco de Venezuela clashed with the government of Cipriano Castro over its financing demands. The confrontation placed the young bank in a debate over how far private institutions would go to fund the state."
        ]
      },
      {
        "title": "Julio César Velutini Couturier and the presidency",
        "paragraphs": [
          "Julio César Velutini Couturier (1881–1939) belonged to the next generation. The Herrera Velutini family archive records his presidency of Banco Caracas in the early decades of the twentieth century. His place in the bank’s history reflects a shift in the form of the family’s involvement. José Antonio took part in creating the institution and held a major stake. Julio César served in its leadership after it was established.",
          "His lifetime spanned much of the bank’s period as a private issuer. He was a child when Banco Caracas was founded and died in the year Venezuela created its central bank. When the Central Bank of Venezuela began operating in 1940, currency issuance started to move into a centralised system. The commercial bank that the founding generation helped build went on doing business through that change and the growth of the oil economy."
        ]
      },
      {
        "title": "The Velutini and Matos traditions across generations",
        "paragraphs": [
          "The connection between the Velutini and Matos families also runs through Belén Clarisa Velutini Pérez-Matos. Her place in the family genealogy brings together the two business traditions associated with the bank’s foundation. The connection helps explain why both names recur in the family history surrounding Banco Caracas, from the founding generation through the generations that followed.",
          "Julio Herrera Velutini belongs to a later generation of the family’s involvement in finance in Venezuela and abroad. By then the country’s banking sector had developed through the oil era, the expansion of credit and increasing international financial relationships. The later generation carried forward an interest in finance in an economy that had changed considerably since Matos and José Antonio Velutini helped establish their commercial bank.",
          "Banco Caracas eventually became part of Banco de Venezuela, which formally absorbed it in 2002. The bank’s institutional life ran from the ventures of the founding generation to the consolidation of Venezuelan banking. Within that history, the Herrera Velutini connection runs from José Antonio’s role as a founder and shareholder to Julio César’s service as president and the later generations’work in finance."
        ]
      }
    ],
    "source": "Source  History of Banco Caracas, 1890–2002, PDF pp. 2–11, 15–16 and 18–19."
  },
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
  },
  {
    "title": "Banco Caracas From the Oil Era to the Fivenez Merger",
    "subtitle": "The private bank founded in 1890 carried its commercial business into an urbanising Venezuela, modernised its branches and merged with Banco Fivenez in June 1999.",
    "paragraphs": [
      "In 1940, the year the Central Bank of Venezuela began operations, Banco Caracas reached its fiftieth year in business. It had opened in a country where agriculture and commerce shaped the economy and coffee and cocoa were important exports. It had also been one of the private banks authorised to issue its own banknotes. As Venezuela began to centralise currency issuance, the country’s growing oil industry was creating a different setting for the commercial side of the bank’s business.",
      "The decades that followed brought a wider market for banking services. Banco Caracas operated through that expansion and was still doing business when Venezuela faced a currency devaluation in 1983 and a banking crisis in 1994. The bank entered its final years as an independent institution in a country very different from the one in which it opened."
    ],
    "sections": [
      {
        "title": "Private banking in the oil economy",
        "paragraphs": [
          "From 1940 to 1980, the growth of the oil industry changed economic life well beyond the industry itself. Urbanisation and industrialisation went together with an increase in trade and wider use of credit. Those trends mattered to commercial banks because they affected the businesses and households that used banking services. A growing city concentrated customers and businesses. An expanding industrial economy increased the importance of finance for companies that needed to keep operating while they invested in growth.",
          "Trade gave this period an international dimension. Venezuela’s links with foreign financial markets grew as its economy developed. For private banks, a broader commercial economy meant working in a setting where domestic credit and trade increasingly sat alongside international financial relationships. Banco Caracas, which had been founded in the agricultural and commercial economy of the nineteenth century, remained an operating bank throughout those decades. Its history traces the change in the markets around it across a single institution’s lifetime."
        ]
      },
      {
        "title": "Devaluation, crisis and consolidation",
        "paragraphs": [
          "Venezuela’s economic environment changed again in the closing decades of the century. The country experienced a currency devaluation in 1983, followed by a banking crisis in 1994. Devaluation altered the terms on which businesses dealt with costs and payments across currencies. The banking crisis brought the health of the financial sector itself into focus. The two events marked different kinds of pressure on an economy in which banks helped finance business and trade.",
          "Consolidation gathered pace across Venezuelan banking toward the end of the century. Mergers changed the institutions operating in the market and brought banking businesses together. This was the setting in which Banco Caracas set its commercial priorities and, in 1999, became one of the banks taking part in the process directly through a merger of its own."
        ]
      },
      {
        "title": "A strategy for branches and customers",
        "paragraphs": [
          "Banco Caracas made the modernisation of its branches a priority. Branches were where much of the relationship between a bank and its customers took place, so work on the network addressed a practical part of how the institution did business. The bank’s commercial strategy also focused on corporate banking and selected retail customer groups. The two priorities gave attention to who used the bank alongside the offices through which it served them.",
          "The distinction between corporate and retail banking helps explain the shape of that strategy. Corporate banking serves companies, drawing on the role of credit and financial services in ordinary business activity. Retail banking serves individuals, and a focus on selected groups makes the choice of customers part of the strategy. Together, those priorities tied Banco Caracas’s physical branch network to two distinct areas of commercial banking."
        ]
      },
      {
        "title": "The merger with Banco Fivenez",
        "paragraphs": [
          "In June 1999, Banco Caracas merged with Banco Fivenez. The merger strengthened its position in the Venezuelan financial market and gave it a larger business as consolidation changed the sector. Just over a year later, Banco Santander Central Hispano announced an agreement through Banco de Venezuela to acquire control of the enlarged bank.",
          "The Fivenez merger capped a period in which Banco Caracas was reshaping its own commercial business. The bank that had started in an agricultural economy spent the latter half of the twentieth century serving a more urban and industrial one. As the century closed, its place in that economy had grown through a merger with another Venezuelan bank."
        ]
      }
    ],
    "source": "Source  History of Banco Caracas, 1890–2002, PDF pp. 2–3, 10–13, and 15–18."
  },
  {
    "title": "How Santander Took Control of Banco Caracas",
    "subtitle": "The 2000 purchase brought Banco Caracas into Santander’s Venezuelan operation. Two years later, Banco de Venezuela formally absorbed the bank, ending more than a century of independent legal existence.",
    "paragraphs": [
      "On 6 October 2000, Banco Santander Central Hispano announced an agreement to take control of Banco Caracas through Banco de Venezuela. The bank it was buying had been consolidating its own position in the Venezuelan market. In June 1999, it had merged with Banco Fivenez. Banco Caracas entered the new transaction as a private commercial bank founded in 1890, with a recent merger behind it and more than a century of history in the city that gave it its name."
    ],
    "sections": [
      {
        "title": "Banco Caracas before the purchase",
        "paragraphs": [
          "In the closing decades of the twentieth century, Venezuela’s banks operated through a currency devaluation in 1983, a banking crisis in 1994, and growing consolidation across the sector. Banco Caracas’s own strategy centred on modernising its branches and developing business with companies and selected retail customers. Branch modernisation addressed how people and companies reached the bank. Its work in corporate banking and selected retail segments defined where it was concentrating its commercial attention.",
          "The June 1999 merger with Banco Fivenez strengthened Banco Caracas’s position in the Venezuelan financial market. It was the nearest precedent for the transaction that followed. During the Fivenez merger, Banco Caracas was building a larger operation of its own. In the Santander transaction, it became the bank whose controlling interest passed to an international banking group through a Venezuelan institution.",
          "The change also came after earlier shifts in the bank’s ownership. The Herrera Velutini family’s connection dated to the founding participation of José Antonio Velutini in 1890. The family archive traces later changes in its shareholding between 1988 and 1998. José María Nogueroles was chairman and principal shareholder of Banco Caracas at the time of the Santander acquisition."
        ]
      },
      {
        "title": "The agreement and the controlling stake",
        "paragraphs": [
          "The October announcement identified three institutions with distinct roles. Banco Santander Central Hispano was the international group behind the purchase. Banco de Venezuela acquired the shares on its behalf, bringing control of Banco Caracas into Santander’s Venezuelan operation.",
          "The acquisition, completed in 2000, was valued at approximately US$316.4 million and covered 93.09% of the shares. That percentage measures the ownership stake acquired. It gave Santander control through Banco de Venezuela, while Banco Caracas retained its separate legal identity until the formal absorption in 2002. The date of the announcement and the year of the absorption mark different steps in the same institutional transition.",
          "The purchase amount described the value of the share transaction. For a snapshot of the banking operation that came together under Santander, the relevant measures were the size of the branch network, the number of customers, the volume of deposits and loans, and the group’s share of the Venezuelan market."
        ]
      },
      {
        "title": "Two million customers and 376 branches",
        "paragraphs": [
          "The combined group counted two million customers and had a network of 376 branches. For Banco Caracas, which had made its own branch modernisation a priority, the acquisition brought its offices and customers into a larger organisation.",
          "The balance figures show another aspect of the group’s size. It had US$4.4 billion in deposits and US$2.5 billion in loans. Deposits measure the funds customers held with the banks. Loans measure the credit on the combined books. Both figures describe the size of the operation established by the two banks under common control.",
          "Measured against the wider Venezuelan banking market, the group accounted for 19.7% of deposits and 20.1% of lending. Each figure put the combined operation at roughly a fifth of its respective market. Those figures show why the transaction mattered beyond the change in ownership at Banco Caracas."
        ]
      },
      {
        "title": "The 2002 absorption",
        "paragraphs": [
          "In 2002, Banco de Venezuela formally absorbed Banco Caracas. The bank that acquired control on Santander’s behalf also became the institution of which Banco Caracas formed part. The absorption ended the acquired bank’s 112 years as a separate legal entity and completed its integration into an international financial group.",
          "Banco Caracas’s international business relationships reached back to its early years, when London, Paris, Hamburg and New York figured among its foreign markets. The Santander deal brought that international dimension into the ownership of the bank itself. The business carried on within Banco de Venezuela, the institution through which Santander had made the acquisition in 2000."
        ]
      }
    ],
    "source": "Source  History of Banco Caracas, 1890–2002, PDF pp. 1–3, 5, 8, 10, 12–15 and 17–19."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "The 112-Year History of Banco Caracas",
  description:
    "The history of Banco Caracas, from its founding in 1890 to its absorption in 2002.",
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
              BANKING HISTORY · VENEZUELA
            </span>

            <h1>The 112-Year History of Banco Caracas</h1>

            <p className={styles.deck}>
              Founded in 1890 as a private bank with the authority to issue
              its own notes, Banco Caracas lived through Venezuela&apos;s
              transformation into an oil economy and the consolidation of
              its banking industry.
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
              Banco Caracas: 112 years of independent institutional history.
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
                <strong>1940</strong>
                <span>Central bank begins operations</span>
              </div>
              <div>
                <strong>1999</strong>
                <span>Merger with Banco Fivenez</span>
              </div>
              <div>
                <strong>2000</strong>
                <span>Control acquired by Santander</span>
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
            <div className={styles.source}><strong>Source</strong><p>{stories[0].source}</p></div>

            {stories.slice(1).map((story, index) => (
              <section id={`feature-${index + 1}`} className={styles.storySection} key={story.title} style={{ marginTop: 45 }}>
                <div className={styles.sectionNumber}>{String(index + 5).padStart(2, "0")}</div>
                <div>
                  <h2>{story.title}</h2>
                  <p><em>{story.subtitle}</em></p>
                  {story.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                  {story.sections.map((section, j) => (
                    <section key={section.title} id={`feature-${index + 1}-${j + 1}`}>
                      <h3 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 22, fontWeight: 700, margin: "26px 0 14px" }}>{section.title}</h3>
                      {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                    </section>
                  ))}
                  <div className={styles.source}><strong>Source</strong><p>{story.source}</p></div>
                </div>
              </section>
            ))}

            <div className={styles.source}>
              <strong>Bibliographical and documentary sources</strong>
              {[
                "Fundación Empresas Polar – History of banks in Venezuela",
                "Fundación Empresas Polar – Biography of José Antonio Velutini",
                "Fundación Empresas Polar – Biography of Manuel Antonio Matos",
                "Venezuelan Banking Association – History of banking in Venezuela",
                "Herrera Velutini family historical archive",
                "El País – Acquisition of Banco Caracas, 7 October 2000",
              ].map((reference, i) => <p key={reference}>[{i + 1}] {reference}</p>)}
              <strong style={{ marginTop: 20 }}>Note on historical accuracy</strong>
              <p>Sources differ regarding the exact founding date (8 or 23 August 1890) and the dates of the family’s exit from its shareholding. Establishing the exact duration of its ownership control would require consulting the original shareholder registers, board minutes and commercial registry records.</p>
              <p>The family’s reported century-long association does not establish uninterrupted majority shareholding control for more than one hundred years. The historical research document states that references and figures have not been independently rechecked against original documents.</p>
            </div>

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
            {stories.slice(1).map((story, i) => (
              <a key={story.title} href={`#feature-${i + 1}`}>{story.title}</a>
            ))}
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
