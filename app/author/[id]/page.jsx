import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "../../../data/articles";
import authors from "../../../data/authors";
import {
  SITE_NAME,
  SITE_URL,
  categoryLabel,
  postTypeLabel,
} from "../../../lib/site";

function getSocialLinks(author) {
  return Object.entries(author.social || {}).filter(([, value]) => {
    if (typeof value !== "string" || !value.trim()) return false;

    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  });
}

export function generateStaticParams() {
  return authors.map((author) => ({ id: author.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const author = authors.find((person) => person.id === id);

  if (!author) return {};

  const profileUrl = `${SITE_URL}/author/${author.id}`;
  const imageUrl = new URL(author.image, SITE_URL).href;

  return {
    title: author.name,
    description: author.bio,

    alternates: {
      canonical: profileUrl,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: `${author.name} | ${SITE_NAME}`,
      description: author.bio,
      url: profileUrl,
      siteName: SITE_NAME,
      type: "profile",
      images: [
        {
          url: imageUrl,
          alt: author.name,
        },
      ],
    },

    twitter: {
      card: "summary",
      title: `${author.name} | ${SITE_NAME}`,
      description: author.bio,
      images: [imageUrl],
    },
  };
}

export default async function ContributorPage({ params }) {
  const { id } = await params;
  const author = authors.find((person) => person.id === id);

  if (!author) notFound();

  const profileUrl = `${SITE_URL}/author/${author.id}`;
  const imageUrl = new URL(author.image, SITE_URL).href;
  const socialLinks = getSocialLinks(author);

  const posts = articles
    .filter((article) => article.author === author.name)
    .sort(
      (a, b) =>
        (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)
    );

  const verifiedSocialLinks = socialLinks
    .map(([, url]) => url)
    .filter((url) => author.verifiedSocialLinks?.includes(url));

  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${profileUrl}#profile`,
    url: profileUrl,
    name: author.name,
    description: author.bio,

    mainEntity: {
      "@type": "Person",
      "@id": `${profileUrl}#person`,
      name: author.name,
      url: profileUrl,
      jobTitle: author.role,
      description: author.bio,
      image: imageUrl,

      affiliation: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },

      ...(verifiedSocialLinks.length > 0
        ? { sameAs: verifiedSocialLinks }
        : {}),
    },
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <header className="grid grid-cols-1 gap-8 border-b border-gray-200 pb-10 sm:grid-cols-[150px_1fr] sm:items-center">
        <img
          alt={author.name}
          className="h-36 w-36 rounded-full object-cover"
          src={author.image}
          width={144}
          height={144}
        />

        <div>
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#8f211b]">
            Contributor
          </div>

          <h1 className="mt-2 font-serif text-4xl font-bold text-[#14181f]">
            {author.name}
          </h1>

          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-[#555b64]">
            {author.role}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#444a52]">
            {author.bio}
          </p>

          {socialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map(([network, url]) => (
                <a
                  key={network}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold capitalize hover:border-black"
                >
                  {network === "twitter" ? "X" : network}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <section className="py-10">
        <h2 className="font-serif text-2xl font-bold">
          Edited and contributed posts
        </h2>

        <p className="mt-2 text-sm text-[#666b73]">
          {posts.length} post{posts.length === 1 ? "" : "s"}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={`${post.category}/${post.slug}`}
              href={`/${post.category}/${post.slug}`}
              className="group border-t border-gray-300 pt-4"
            >
              <img
                alt=""
                className="h-44 w-full object-cover"
                src={post.heroImage}
                loading="lazy"
              />

              <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#8f211b]">
                {categoryLabel(post.category, post.categoryLabel)}
                {" · "}
                {postTypeLabel(post.editorial?.type)}
              </div>

              <h3 className="mt-2 font-serif text-xl font-bold leading-snug group-hover:underline">
                {post.title}
              </h3>

              <p className="mt-2 text-sm text-[#666b73]">
                {post.dateDisplay}
              </p>
            </Link>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="mt-6 text-sm text-gray-500">
            No contributed articles are currently available.
          </p>
        )}
      </section>
    </main>
  );
}
