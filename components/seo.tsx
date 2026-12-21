import Link from "next/link";
import { ESTIMATE_HREF } from "@/lib/seo";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function ServiceLinks() {
  return (
    <nav className="inline-links" aria-label="Related services">
      <Link href="/metal-roofing">Metal Roofing</Link>
      <Link href="/metal-siding">Metal Siding</Link>
      <Link href="/pole-buildings">Pole Buildings</Link>
      <Link href="/garages">Garages</Link>
      <Link href="/additions">Additions</Link>
      <Link href="/commercial">Commercial</Link>
      <Link href={ESTIMATE_HREF}>Get a free estimate</Link>
    </nav>
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })) }} />;
}
