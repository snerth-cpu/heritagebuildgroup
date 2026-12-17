import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";
import { barnBeforeAfterPrimary, barnProjectImagesFlat } from "@/lib/projects";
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

const homeServices: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "Shingle Roofing",
    items: [{ label: "Shingle roofing", href: "/shingle-roofing" }],
  },
  {
    title: "Metal Roofing",
    items: [{ label: "Metal roofing", href: "/metal-roofing" }],
  },
  {
    title: "Siding",
    items: [
      { label: "Metal siding", href: "/metal-siding" },
      { label: "Vinyl siding", href: "/vinyl-siding" },
      { label: "Fiber-cement siding", href: "/fiber-cement-siding" },
      { label: "Barn siding", href: "/barn-siding" },
    ],
  },
  {
    title: "Gutters and Exteriors",
    items: [
      { label: "Gutters", href: ESTIMATE_HREF },
      { label: "Window replacement", href: "/window-replacement" },
      { label: "Exterior doors", href: "/door-replacement" },
      { label: "Commercial exteriors", href: "/commercial" },
    ],
  },
  {
    title: "Pole Buildings and Garages",
    items: [
      { label: "Pole buildings", href: "/pole-buildings" },
      { label: "Garages", href: "/garages" },
    ],
  },
];

const recentWork = [
  {
    href: "/projects/black-board-and-batten-barn",
    name: "Black board-and-batten barn",
    src: barnProjectImagesFlat.afterGable.src,
    alt: barnProjectImagesFlat.afterGable.alt,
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
            src={barnBeforeAfterPrimary.after.src}
            alt={barnBeforeAfterPrimary.after.alt}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="home-hero__shade" />
        <div className="wrap home-hero__content">
          <h1>Roofing Contractors Serving Greater Pittsburgh.</h1>
          <p>
            Shingle and metal roofing, siding, gutters and exterior contracting throughout Western Pennsylvania
            and Northeast Ohio. Financing options available.
          </p>
          <div className="button-row">
            <Button href={ESTIMATE_HREF} light>
              Get a Free Roofing Estimate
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
          {homeServices.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <nav className="home-extra" aria-label="More services">
          <Link href="/services">All services</Link>
          <Link href="/additions">Additions</Link>
        </nav>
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
        <div className="wrap home-close__actions">
          <Button href={ESTIMATE_HREF} light>
            Get a Free Roofing Estimate
          </Button>
          <PhoneLink className="text-button text-button--on-dark" />
          <FinancingCta location="homepage_section" className="text-button text-button--on-dark">
            Financing
          </FinancingCta>
        </div>
      </section>
    </>
  );
}
