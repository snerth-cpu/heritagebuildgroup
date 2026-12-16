import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";
import { barnProjectImagesFlat } from "@/lib/projects";
import { serviceCategories } from "@/lib/service-categories";
import { PhoneLink } from "@/components/phone-link";
import { FinancingCta } from "@/components/financing";
import {
  pageMetadata,
  ESTIMATE_HREF,
  HOME_TITLE,
  HOME_DESCRIPTION,
  serviceAreas,
} from "@/lib/seo";
export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

const groupTitles: Record<string, string> = {
  roofing: "Roofing",
  siding: "Siding",
  "windows-doors": "Windows & doors",
  "buildings-garages": "Buildings & garages",
};

const recentWork = [
  {
    href: "/projects/black-board-and-batten-barn",
    name: "Black board-and-batten barn",
    src: barnProjectImagesFlat.afterHero.src,
    alt: barnProjectImagesFlat.afterHero.alt,
    position: "center 40%",
  },
  {
    href: "/projects/complete-metal-exterior-transformation",
    name: "Metal roofing and siding",
    src: "/images/metal-exterior-wide.png",
    alt: "Completed metal roofing and vertical metal siding",
    position: "center 45%",
  },
] as const;

export default function Home() {
  return (
    <>
      <section className="home-hero home-hero--photo">
        <div className="home-hero__photo">
          <Image
            src={barnProjectImagesFlat.afterHero.src}
            alt={barnProjectImagesFlat.afterHero.alt}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="home-hero__shade" />
        <div className="wrap home-hero__content">
          <h1>Roofing, siding &amp; pole buildings</h1>
          <p>
            We install metal and shingle roofs, replace siding, windows and doors, and build garages and pole barns across Western Pennsylvania and Northeast Ohio.
          </p>
          <div className="button-row">
            <Button href={ESTIMATE_HREF} light>
              Get a free estimate
            </Button>
            <Link className="text-button" href="/projects">
              See our work
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section wrap" aria-labelledby="recent-work">
        <h2 id="recent-work">Recent work</h2>
        <div className="home-work">
          {recentWork.map((project) => (
            <Link className="home-work__card" href={project.href} key={project.href}>
              <div className="home-work__photo">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                  style={{ objectFit: "cover", objectPosition: project.position }}
                />
              </div>
              <h3>{project.name}</h3>
              <span>View the project</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section home-section--line wrap" id="services" aria-labelledby="services-heading">
        <h2 id="services-heading">Services</h2>
        <div className="home-groups">
          {serviceCategories.map((category) => (
            <div key={category.id}>
              <h3>{groupTitles[category.id] || category.title}</h3>
              <ul>
                {category.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="home-also">
          <h3>Also</h3>
          <ul>
            <li>
              <Link href="/additions">Additions</Link>
            </li>
            <li>
              <Link href="/commercial">Commercial exteriors</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="home-expect" aria-labelledby="what-to-expect">
        <div className="wrap home-expect__grid">
          <div className="home-expect__photo">
            <Image
              src="/images/05_installation_close.jpeg"
              alt="HBG crew working on a metal exterior"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 id="what-to-expect">What to expect</h2>
            <p>
              We put the work and the price in writing before we start. You’ll have one person to call from the estimate through the job.
            </p>
          </div>
        </div>
      </section>

      <section className="home-section wrap" aria-labelledby="service-areas">
        <h2 id="service-areas">Service areas</h2>
        <nav className="home-areas" aria-label="Service areas">
          {serviceAreas.map((area) => (
            <Link href={area.href} key={area.href}>
              {area.label}
            </Link>
          ))}
          <span>Northeast Ohio</span>
          <Link href="/service-areas">All service areas</Link>
        </nav>
      </section>

      <section className="home-close">
        <div className="wrap">
          <h2>Get a free estimate</h2>
          <div className="home-close__actions">
            <Button href={ESTIMATE_HREF} light>
              Get a free estimate
            </Button>
            <PhoneLink className="text-button text-button--on-dark" />
            <FinancingCta location="homepage_section" className="text-button text-button--on-dark">
              Financing
            </FinancingCta>
          </div>
        </div>
      </section>
    </>
  );
}
