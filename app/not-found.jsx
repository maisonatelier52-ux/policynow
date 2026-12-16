import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-[#8f211b]">404 — Page not found</p>
      <h1 className="mt-4 font-serif text-4xl font-bold">This page is unavailable.</h1>
      <p className="mt-4 text-gray-600">The link may be outdated or the page may have been removed or placed under review.</p>
      <Link href="/" className="mt-7 inline-block border border-black px-5 py-3 font-semibold hover:bg-gray-100">Return to PolicyNow</Link>
    </main>
  );
}
