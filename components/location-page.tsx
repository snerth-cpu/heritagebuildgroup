import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui";
import { BreadcrumbJsonLd } from "@/components/seo";
import { ESTIMATE_HREF, absoluteUrl, serviceAreas } from "@/lib/seo";

const services = [
  { label: "Metal roofing", href: "/metal-roofing" },
  { label: "Shingle roofing", href: "/shingle-roofing" },
  { label: "Metal siding", href: "/metal-siding" },
  { label: "Barn siding", href: "/barn-siding" },
  { label: "Windows", href: "/window-replacement" },
  { label: "Exterior doors", href: "/door-replacement" },
  { label: "Pole buildings", href: "/pole-buildings" },
  { label: "Garages", href: "/garages" },
  { label: "Additions", href: "/additions" },
  { label: "Commercial exteriors", href: "/commercial" },
] as const;

export type LocationContent = {
  name: string;
  heading: string;
  path: string;
  intro: ReactNode;
  planning?: string;
  /** Put the estimate link directly under the opening, before the service list. */
  estimateFirst?: boolean;
};

export function LocationPage({ location }: { location: LocationContent }) {
  const others = serviceAreas.filter((area) => area.href !== location.path);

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
        {location.planning ? <p>{location.planning}</p> : null}
        {location.estimateFirst ? (
          <div className="button-row">
            <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
          </div>
        ) : null}
        <nav className="area-services" aria-label="Services in this area">
          {services.map((service) => (
            <Link href={service.href} key={service.href}>
              {service.label}
            </Link>
          ))}
        </nav>
        {location.estimateFirst ? null : (
          <div className="button-row">
            <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
          </div>
        )}
      </section>
      <nav className="area-nearby wrap" aria-label="Other service areas">
        <Link href="/service-areas">All service areas</Link>
        {others.map((area) => (
          <Link href={area.href} key={area.href}>
            {area.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
