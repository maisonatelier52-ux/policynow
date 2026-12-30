import { pageMetadata } from "../../lib/page-metadata";
import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";

export default function Page() {
  return <PolicyPage data={staticPages["advertising-and-sponsored-content-policy"]} />;
}

export const metadata = pageMetadata(
  "/advertising-and-sponsored-content-policy",
  "Advertising and Sponsored Content Policy",
  "Learn how PolicyNow labels advertising, sponsored content and other commercial material."
);
