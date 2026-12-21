import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui";
import { BreadcrumbJsonLd } from "@/components/seo";
import { ESTIMATE_HREF, absoluteUrl } from "@/lib/seo";

const serviceLabels = {
  "metal-roofing": "Metal roofing",
  "shingle-roofing": "Shingle roofing",
  "barn-siding": "Barn siding",
  "pole-buildings": "Pole buildings",
  garages: "Detached garages",
  commercial: "Commercial roofing and siding",
};

export type LocationContent = {
  name: string;
  heading: string;
  path: string;
  intro: ReactNode;
  services: (keyof typeof serviceLabels)[];
};

export function LocationPage({ location }: { location: LocationContent }) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: absoluteUrl("/") },
          { name: "Service areas", url: absoluteUrl("/service-areas") },
          { name: location.name, url: absoluteUrl(location.path) },
        ]}
      />
      <section className="plain-page wrap">
        <h1>{location.heading}</h1>
        <p>{location.intro}</p>
        <nav className="area-services" aria-label="Services in this area">
          {location.services.map((slug) => (
            <Link href={`/${slug}`} key={slug}>
              {serviceLabels[slug]}
            </Link>
          ))}
        </nav>
        <div className="button-row">
          <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
        </div>
      </section>
    </>
  );
}
