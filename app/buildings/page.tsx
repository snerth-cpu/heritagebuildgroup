import Link from "next/link";
import { AssetPanel, Button } from "@/components/ui";
import { FinancingCta } from "@/components/financing";
import { ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pole Buildings, Barns & Garages | Pittsburgh PA",
  description:
    "HBG Roofing & Contracting builds pole buildings, barns, garages, and additions across Western Pennsylvania and Northeast Ohio—with metal exteriors when the job calls for them.",
  path: "/buildings",
});

const offerings = [
  {
    title: "Detached garages",
    copy: "Covered parking, a workshop, or both.",
    href: "/garages",
    kind: "installation",
  },
  {
    title: "Pole buildings",
    copy: "Room for equipment, vehicles, or a shop.",
    href: "/pole-buildings",
    kind: "pole",
  },
  {
    title: "Home additions",
    copy: "Mudrooms, utility rooms, and extra living space.",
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
            <h1>Garages, pole buildings, and home additions</h1>
            <div className="button-row page-hero__actions">
              <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
            </div>
          </div>
          <AssetPanel kind="pole" />
        </div>
      </section>

      <section className="home-services wrap">
        <div className="home-services__grid">
          {offerings.map(({ title, copy, href, kind }) => (
            <Link href={href} className="home-service" key={href}>
              <AssetPanel kind={kind} />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="home-extra">
          <FinancingCta location="service_compact" className="text-button text-button--ink">
            Financing options
          </FinancingCta>
        </div>
      </section>
    </>
  );
}
