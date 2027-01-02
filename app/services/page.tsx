import Link from "next/link";
import { Button } from "@/components/ui";
import { serviceDirectory } from "@/lib/service-stories";
import { ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roofing, Siding, and Exterior Services",
  description:
    "Metal roofing, shingle roofing, roof replacement, siding, windows, exterior doors, pole buildings, detached garages, additions, and commercial exteriors from HBG Roofing & Contracting.",
  path: "/services",
});

export default function Page() {
  return (
    <section className="plain-page wrap area-directory">
      <h1>Roofing, siding, and building services</h1>
      {serviceDirectory.map((group) => (
        <div className="service-group" key={group.title}>
          <h2>{group.href ? <Link href={group.href}>{group.title}</Link> : group.title}</h2>
          <ul className="service-directory">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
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
