import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui";
import { BreadcrumbJsonLd } from "@/components/seo";
import { areaProjects } from "@/lib/projects";
import { ESTIMATE_HREF, absoluteUrl } from "@/lib/seo";

const serviceLabels = {
  "metal-roofing": "Metal roofing",
  "shingle-roofing": "Shingle roofing",
  "roof-replacement": "Roof replacement",
  "roof-repair": "Shingle roof repair",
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
  const projects = areaProjects.filter(
    ({ project }) => project.location.serviceAreaHref === location.path,
  );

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
        {projects.length > 0 ? (
          <div className="area-projects">
            {projects.map(({ project, photo }) => (
              <Link
                className="area-project"
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                <div className="area-project__photo">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 100vw, 520px" />
                </div>
                <h2>{project.title}</h2>
                <p>{project.location.name}</p>
              </Link>
            ))}
          </div>
        ) : null}
        <div className="button-row">
          <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
        </div>
      </section>
    </>
  );
}
