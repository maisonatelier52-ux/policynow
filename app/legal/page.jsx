import { pageMetadata } from "../../lib/page-metadata";
import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";

export default function Page() {
  return <PolicyPage data={staticPages["legal"]} />;
}

export const metadata = pageMetadata(
  "/legal",
  "Legal",
  "Find PolicyNow's legal information, publication policies and reader guidance."
);
