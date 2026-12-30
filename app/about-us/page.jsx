import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";
import { pageMetadata } from "../../lib/page-metadata";

export const metadata = pageMetadata(
  "/about-us",
  "About Us",
  "Learn about PolicyNow, its editorial mission, public policy coverage, sourcing standards and approach to current affairs."
);

export default function Page() {
  return <PolicyPage data={staticPages["about-us"]} />;
}
