import { SITE_NAME, SITE_URL, TWITTER_HANDLE } from "./site";

export function pageMetadata(path, title, description) {
  const url = new URL(path, SITE_URL).href;
  const image = `${SITE_URL}/image/twitter-card.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": `${SITE_URL}/rss.xml`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      site: TWITTER_HANDLE,
    },
  };
}
