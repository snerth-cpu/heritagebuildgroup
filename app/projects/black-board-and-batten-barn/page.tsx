import Image from "next/image";
import Link from "next/link";
import { ProjectCTA } from "@/components/ui";
import { ProjectGallery } from "@/components/project-gallery";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import {
  barnBeforeAfterPairs,
  barnBeforeAfterPrimary,
  barnProjectImages,
  barnProjectImagesFlat,
  blackBoardAndBattenBarn as project,
} from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Black Board-and-Batten Barn Exterior",
  description:
    "Photos from a barn siding project—before, during install, and the finished black board-and-batten metal exterior.",
  path: "/projects/black-board-and-batten-barn",
});

export default function Page() {
  const { before, during, after } = barnProjectImages;
  const { afterHero } = barnProjectImagesFlat;
  const allImages = [...after, ...before, ...during].map((image) => image.src);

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
          image: allImages.map((image) => absoluteUrl(image)),
          about: project.services.map((service) => service.name),
        }}
      />

      <section className="case-hero">
        <div className="case-hero__media">
          <Image
            src={afterHero.src}
            alt={afterHero.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 40%" }}
          />
        </div>
        <div className="wrap">
          <h1>Black board-and-batten barn</h1>
          <p>Metal siding on an existing barn. Finished photos first, then the walls before the work and the install.</p>
        </div>
      </section>

      <section className="case-intro wrap">
        <div>
          <p className="lead">New black vertical metal siding over the original structure.</p>
          <nav className="inline-links" aria-label="Services shown in this project">
            {project.services.map((service) => (
              <Link href={service.href} key={service.href}>
                {service.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="project-stage wrap">
        <h2 className="plain-title">Finished</h2>
        <ProjectGallery images={after} shape="portrait" />
      </section>

      <section className="project-compare wrap">
        <h2 className="plain-title">Before and after</h2>
        <p className="ba-pair__label">{barnBeforeAfterPrimary.label}</p>
        <div className="ba-pair ba-pair--visible ba-pair--hero" aria-label={`${barnBeforeAfterPrimary.label} before and after`}>
          <figure className="ba-pair__item">
            <div className="ba-pair__frame">
              <Image
                src={barnBeforeAfterPrimary.before.src}
                alt={barnBeforeAfterPrimary.before.alt}
                fill
                sizes="(max-width: 800px) 100vw, 620px"
              />
            </div>
            <figcaption>Before</figcaption>
          </figure>
          <figure className="ba-pair__item">
            <div className="ba-pair__frame">
              <Image
                src={barnBeforeAfterPrimary.after.src}
                alt={barnBeforeAfterPrimary.after.alt}
                fill
                sizes="(max-width: 800px) 100vw, 620px"
              />
            </div>
            <figcaption>After</figcaption>
          </figure>
        </div>

        <div className="ba-pairs" aria-label="Matched before and after angles">
          {barnBeforeAfterPairs.slice(1).map((pair) => (
            <div key={pair.label}>
              <p className="ba-pair__label">{pair.label}</p>
              <div className="ba-pair ba-pair--visible">
                <figure className="ba-pair__item">
                  <div className="ba-pair__frame">
                    <Image src={pair.before.src} alt={pair.before.alt} fill sizes="(max-width: 800px) 100vw, 620px" />
                  </div>
                  <figcaption>Before</figcaption>
                </figure>
                <figure className="ba-pair__item">
                  <div className="ba-pair__frame">
                    <Image src={pair.after.src} alt={pair.after.alt} fill sizes="(max-width: 800px) 100vw, 620px" />
                  </div>
                  <figcaption>After</figcaption>
                </figure>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="project-stage wrap">
        <h2 className="plain-title">Before</h2>
        <ProjectGallery images={before} shape="portrait" />
      </section>

      <section className="project-stage project-stage--cream">
        <div className="wrap">
          <h2 className="plain-title">During</h2>
          <ProjectGallery images={during} shape="portrait" />
        </div>
      </section>

      <ProjectCTA copy="Metal siding, metal roofing, pole buildings, garages, and exterior work across Western Pennsylvania and Northeast Ohio." />
    </>
  );
}
