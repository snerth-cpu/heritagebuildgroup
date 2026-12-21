import Link from "next/link";
import { Button } from "@/components/ui";
import { ESTIMATE_HREF, pageMetadata, serviceAreas } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Service Areas | Western PA & Northeast Ohio",
  description:
    "Serving Western Pennsylvania and Northeast Ohio. HBG Roofing & Contracting installs metal roofing, siding, and building construction for homes and commercial properties.",
  path: "/service-areas",
});

export default function Page() {
  return (
    <section className="plain-page wrap area-directory">
      <h1>Where we work</h1>
      <p>
        We work across Western Pennsylvania and take on projects in parts of Northeast Ohio. For an Ohio job,
        send us the ZIP code and we’ll confirm coverage.
      </p>
      <nav className="area-directory__list" aria-label="Pennsylvania service areas">
        {serviceAreas.map((area) => (
          <Link href={area.href} key={area.href}>
            {area.label}
          </Link>
        ))}
      </nav>
      <div className="button-row">
        <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
      </div>
    </section>
  );
}
