import Link from "next/link";
import { PhoneLink } from "@/components/phone-link";
import { BUSINESS_EMAIL, ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Call, email, or request an estimate from HBG Roofing & Contracting for pole buildings, garages, additions, and metal exterior projects in Western Pennsylvania and Northeast Ohio.",
  path: "/contact",
});

export default function Page() {
  return (
    <section className="plain-page wrap">
      <h1>Contact HBG Roofing &amp; Contracting</h1>
      <p>Have a project in mind? Call or email Scott.</p>
      <ul className="contact-list">
        <li>
          <strong>Phone</strong> <PhoneLink />
        </li>
        <li>
          <strong>Email</strong> <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
        </li>
        <li>
          <Link href={ESTIMATE_HREF}>Get a free estimate</Link>
        </li>
      </ul>
    </section>
  );
}
