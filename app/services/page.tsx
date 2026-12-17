import Link from "next/link";
import { Button } from "@/components/ui";
import { serviceDirectory } from "@/lib/service-stories";
import { ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing, Siding, and Exterior Services",
  description:
    "Metal and shingle roofing, siding, windows, exterior doors, pole buildings, detached garages, additions, and commercial exteriors from HBG Roofing & Contracting.",
  path: "/services",
});

export default function Page() {
  return (
    <section className="plain-page wrap area-directory">
      <h1>All services</h1>
      <p>Pick the work you need. Each page says how we handle that job and links to a free estimate.</p>
      {serviceDirectory.map((group) => (
        <div className="area-directory__ohio" key={group.title}>
          <h2>{group.title}</h2>
          <ul className="service-directory">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="button-row">
        <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
      </div>
    </section>
  );
}
