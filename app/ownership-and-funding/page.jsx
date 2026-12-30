import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";
import { pageMetadata } from "../../lib/page-metadata";

export const metadata = pageMetadata(
  "/ownership-and-funding",
  "Ownership and Funding",
  "Learn about PolicyNow's ownership disclosures, funding transparency, editorial independence and accountability policies."
);

export default function Page() {
  return (
    <PolicyPage data={staticPages["ownership-and-funding"]} />
  );
}
