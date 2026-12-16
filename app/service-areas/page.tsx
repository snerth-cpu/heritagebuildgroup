import Link from "next/link";
import { Button } from "@/components/ui";
import { ESTIMATE_HREF, pageMetadata, serviceAreas, SERVICE_AREA_STATEMENT } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metal Roofing & Siding Service Areas | Western PA & Northeast Ohio",
  description:
    "Serving Western Pennsylvania and Northeast Ohio. HBG Construction installs metal roofing, siding, and building construction for homes and commercial properties.",
  path: "/service-areas",
});

export default function Page() {
  return (
    <section className="plain-page wrap area-directory">
      <h1>Service areas</h1>
      <p>{SERVICE_AREA_STATEMENT}</p>
      <nav className="area-directory__list" aria-label="Pennsylvania service areas">
        {serviceAreas.map((area) => (
          <Link href={area.href} key={area.href}>
            {area.label}
          </Link>
        ))}
      </nav>
      <div className="area-directory__ohio">
        <h2>Northeast Ohio</h2>
        <p>Send the ZIP code with your estimate and we will confirm whether we can take the job. Specific Ohio towns are listed here after coverage is confirmed.</p>
        <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
      </div>
    </section>
  );
}
