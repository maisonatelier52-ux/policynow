import { pageMetadata } from "../../lib/page-metadata";
import PolicyPage from "../../components/PolicyPage";
import staticPages from "../../data/static-pages.json";

export default function Page() {
  return <PolicyPage data={staticPages["right-of-reply-policy"]} />;
}

export const metadata = pageMetadata(
  "/right-of-reply-policy",
  "Right of Reply Policy",
  "Learn how to request a right of reply or submit a response to coverage published by PolicyNow."
);
