import Link from "next/link";
import { AssetPanel, Button, ProjectCTA } from "@/components/ui";
import { ServiceAreaLinks } from "@/components/seo";
import { FinancingCompact } from "@/components/financing";
import { ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pole Buildings, Barns & Garages | Pittsburgh PA",
  description:
    "HBG Construction builds pole buildings, barns, garages, and additions across Western Pennsylvania and Northeast Ohio—with metal exteriors when the job calls for them.",
  path: "/buildings",
});

const offerings = [
  {
    title: "Pole buildings",
    copy: "Post-frame barns, storage, and light-commercial buildings.",
    href: "/pole-buildings",
    kind: "pole",
  },
  {
    title: "Garages",
    copy: "Detached, attached, and shop-style garages for vehicles, storage, and work space.",
    href: "/garages",
    kind: "installation",
  },
  {
    title: "Additions",
    copy: "Home and property additions that connect cleanly to what you already have.",
    href: "/additions",
    kind: "teamwork",
  },
] as const;

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero__grid">
          <div>
            <h1>Pole buildings, garages, and additions</h1>
            <p>
              Custom buildings planned around how you use the property—then finished with a durable exterior when metal roofing or siding is part of the job.
            </p>
            <div className="button-row page-hero__actions">
              <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
            </div>
          </div>
          <AssetPanel kind="pole" />
        </div>
      </section>

      <section className="home-services wrap">
        <div className="home-heading">
          <h2>Building services</h2>
        </div>
        <div className="home-services__grid">
          {offerings.map(({ title, copy, href, kind }) => (
            <Link href={href} className="home-service" key={href}>
              <AssetPanel kind={kind} />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
                <span>View service</span>
              </div>
            </Link>
          ))}
        </div>
        <FinancingCompact context="your building project" />
      </section>

      <section className="related-links wrap">
        <div>
          <h2>Metal exteriors</h2>
          <p className="related-links__copy">
            Many buildings finish with metal roofing and siding. We can include that in the same project.
          </p>
          <nav aria-label="Metal exterior services">
            <Link href="/metal-roofing">Metal Roofing<span>↗</span></Link>
            <Link href="/metal-siding">Metal Siding<span>↗</span></Link>
            <Link href="/commercial">Commercial Exteriors<span>↗</span></Link>
          </nav>
        </div>
      </section>

      <ServiceAreaLinks heading="Building construction service areas" />
      <ProjectCTA />
    </>
  );
}
