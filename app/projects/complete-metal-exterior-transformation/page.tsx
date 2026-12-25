import Image from "next/image";
import Link from "next/link";
import { ProjectGallery } from "@/components/project-gallery";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { completeExteriorTransformation as project, exteriorProjectGallery } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Commercial Metal Roof and Siding in Pittsburgh, PA",
  description:
    "Photos from a commercial metal roofing and siding project in Pittsburgh, PA—existing conditions, install progress, and the finished building.",
  path: "/projects/complete-metal-exterior-transformation",
});

export default function Page() {
  const { before, during, after } = exteriorProjectGallery;
  const hero = after[0];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: absoluteUrl("/") },
          { name: "Projects", url: absoluteUrl("/projects") },
          { name: project.title, url: absoluteUrl(`/projects/${project.slug}`) },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: absoluteUrl(`/projects/${project.slug}`),
          creator: { "@id": `${absoluteUrl("/")}#business` },
          image: project.images.map((image) => absoluteUrl(`/images/${image}`)),
          about: project.services.map((service) => service.name),
          contentLocation: { "@type": "Place", name: project.location.name },
        }}
      />

      <section className="case-hero">
        <div className="case-hero__media">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        <div className="wrap">
          <h1>Commercial metal roof and siding</h1>
          <p>
            We installed a new <Link href="/metal-roofing">metal roof</Link>, vertical metal siding, and
            matching trim on this commercial building.
          </p>
          <p className="project-location">
            <Link href={project.location.serviceAreaHref}>{project.location.name}</Link>
          </p>
        </div>
      </section>

      <section className="case-intro wrap">
        <div>
          <nav className="inline-links" aria-label="Services shown in this project">
            {project.services.map((service) => (
              <Link href={service.href} key={service.href}>
                {service.href === "/commercial" ? "Commercial roofing and siding" : service.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="project-stage wrap">
        <h2 className="plain-title">Before</h2>
        <ProjectGallery images={before} />
      </section>

      <section className="project-stage project-stage--cream">
        <div className="wrap">
          <h2 className="plain-title">During</h2>
          <ProjectGallery images={during.filter((image) => image.feature)} />
        </div>
      </section>
    </>
  );
}
