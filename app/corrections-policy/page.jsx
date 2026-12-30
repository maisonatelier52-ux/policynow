import { pageMetadata } from "../../lib/page-metadata";
import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";

export default function Page() {
  return <PolicyPage data={staticPages["corrections-policy"]} />;
}

export const metadata = pageMetadata(
  "/corrections-policy",
  "Corrections Policy",
  "Learn how PolicyNow handles factual errors, correction requests, article updates and editorial accountability."
);
