import { pageMetadata } from "../../lib/page-metadata";
import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";

export default function Page() {
  return <PolicyPage data={staticPages["source-methodology"]} />;
}

export const metadata = pageMetadata(
  "/source-methodology",
  "Source Methodology",
  "Explore PolicyNow's approach to source attribution, primary documents, context and editorial review."
);
