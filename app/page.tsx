import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui";
import { barnBeforeAfterPrimary, blackMetalSidingWoodDoors } from "@/lib/projects";
import { FinancingCta } from "@/components/financing";
import { estimateHrefForService } from "@/lib/services";
import {
  pageMetadata,
  ESTIMATE_HREF,
  HOME_TITLE,
  HOME_DESCRIPTION,
} from "@/lib/seo";
export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

const recentWork = [
  {
    href: "/projects/black-board-and-batten-barn",
    name: "Black board-and-batten barn",
    copy: "New metal siding on an existing barn.",
    src: blackMetalSidingWoodDoors.src,
    alt: blackMetalSidingWoodDoors.alt,
    position: "center",
  },
  {
    href: "/projects/complete-metal-exterior-transformation",
    name: "Commercial roof and siding",
    copy: "A new metal roof, vertical siding, and matching trim.",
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
          <h1>Roofing and siding in Greater Pittsburgh</h1>
          <p>
            We replace roofs and siding on homes, barns, and commercial buildings. We also build detached garages,
            pole barns, and home additions across Western Pennsylvania.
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

      <section className="home-section wrap" id="services" aria-labelledby="services-heading">
        <h2 id="services-heading"><Link href="/services">Services</Link></h2>
        <ul className="home-groups">
          <li><Link href="/metal-roofing">Metal roofing</Link></li>
          <li>
            <Link href="/shingle-roofing">Shingle roofing</Link>,{" "}
            <Link href="/roof-replacement">roof replacement</Link>, and{" "}
            <Link href="/roof-repair" aria-label="Shingle roof repair">roof repair</Link>
          </li>
          <li>
            <Link href="/metal-siding" aria-label="Metal siding">Metal</Link>,{" "}
            <Link href="/vinyl-siding" aria-label="Vinyl siding">vinyl</Link>,{" "}
            <Link href="/fiber-cement-siding" aria-label="Fiber cement siding">fiber cement</Link>, and{" "}
            <Link href="/barn-siding">barn siding</Link>
          </li>
          <li>
            <Link href={estimateHrefForService("gutters")}>Gutters</Link>,{" "}
            <Link href="/window-replacement">replacement windows</Link>, and{" "}
            <Link href="/door-replacement">exterior doors</Link>
          </li>
          <li>
            <Link href="/garages">Detached garages</Link>,{" "}
            <Link href="/pole-buildings">pole buildings</Link>, and{" "}
            <Link href="/additions">additions</Link>
          </li>
          <li><Link href="/commercial">Commercial roofing and siding</Link></li>
        </ul>
      </section>

      <section className="home-section home-section--line wrap" aria-labelledby="recent-work">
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
              <p>{project.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-expect" aria-labelledby="service-areas">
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
            <h2 id="service-areas">Where we work</h2>
            <p>
              <Link href="/service-areas/pittsburgh-pa">Greater Pittsburgh</Link>,{" "}
              <Link href="/service-areas/cranberry-township-pa">Cranberry Township</Link>, and{" "}
              <Link href="/service-areas/butler-county-pa">Butler</Link>,{" "}
              <Link href="/service-areas/mercer-county-pa">Mercer</Link>, and{" "}
              <Link href="/service-areas/erie-county-pa">Erie</Link> counties. If your job is in Northeast Ohio,
              send us the ZIP code to check coverage.
            </p>
            <nav className="home-extra" aria-label="Service areas and financing">
              <Link href="/service-areas">All service areas</Link>
              <FinancingCta location="homepage_section" className="text-button text-button--ink">
                Financing options
              </FinancingCta>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
