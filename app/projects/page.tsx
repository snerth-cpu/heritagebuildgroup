import Image from "next/image";
import Link from "next/link";
import { blackMetalSidingWoodDoors } from "@/lib/projects";
import { ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Projects",
  description: "Project photos from HBG Roofing & Contracting metal roofing, metal siding, and exterior builds across Western Pennsylvania and Northeast Ohio.",
  path: "/projects",
});

const projects = [
  {
    href: "/projects/black-board-and-batten-barn",
    name: "Black board-and-batten barn",
    copy: "We installed black metal siding on an existing barn.",
    src: blackMetalSidingWoodDoors.src,
    alt: blackMetalSidingWoodDoors.alt,
  },
  {
    href: "/projects/complete-metal-exterior-transformation",
    name: "Commercial metal roof and siding",
    copy: "We installed a metal roof, vertical siding, and matching trim.",
    src: "/images/metal-exterior-wide.png",
    alt: "Completed metal roofing and vertical metal siding",
  },
];

export default function Page() {
  return (
    <>
      <section className="plain-page wrap">
        <h1>Recent work</h1>
      </section>
      <section className="home-section wrap project-index">
        <div className="home-work">
          {projects.map((project) => (
            <Link className="home-work__card" href={project.href} key={project.href}>
              <div className="home-work__photo">
                <Image src={project.src} alt={project.alt} fill sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
              <h2>{project.name}</h2>
              <p>{project.copy}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-close">
        <div className="wrap home-close__actions">
          <Link className="button button--light" href={ESTIMATE_HREF}>
            Get a free estimate <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
