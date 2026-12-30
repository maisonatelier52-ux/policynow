import { pageMetadata } from "../../lib/page-metadata";
import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";

export default function Page() {
  return <PolicyPage data={staticPages["editorial-policy"]} />;
}

export const metadata = pageMetadata(
  "/editorial-policy",
  "Editorial Policy",
  "Explore PolicyNow's editorial standards, factual accuracy requirements, source transparency and editorial review practices."
);
