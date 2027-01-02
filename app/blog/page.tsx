import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing Blog",
  description:
    "Articles from HBG Roofing & Contracting on metal roofing, shingle roofing, and roof replacement for Pittsburgh-area homes.",
  path: "/blog",
});

export default function Page() {
  return (
    <section className="plain-page wrap blog-index">
      <h1>Blog</h1>
      <p>Notes on roofing choices for homes around Pittsburgh.</p>
      <ul>
        <li>
          <Link href="/blog/metal-roof-vs-shingles-pittsburgh">
            Metal Roofing vs. Shingles: Which Is Better If They Cost the Same?
          </Link>
        </li>
      </ul>
    </section>
  );
}
