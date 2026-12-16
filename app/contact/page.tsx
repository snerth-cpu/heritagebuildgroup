import Link from "next/link";
import { PhoneLink } from "@/components/phone-link";
import { BUSINESS_EMAIL, ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact HBG Construction",
  description:
    "Call, email, or request an estimate from HBG Construction for pole buildings, garages, additions, and metal exterior projects in Western Pennsylvania and Northeast Ohio.",
  path: "/contact",
});

export default function Page() {
  return (
    <section className="plain-page wrap">
      <h1>Contact</h1>
      <p>Call, email, or send the project details. We’ll follow up about the next step.</p>
      <ul className="contact-list">
        <li>
          <PhoneLink />
        </li>
        <li>
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
        </li>
        <li>
          <Link href={ESTIMATE_HREF}>Get a free estimate</Link>
        </li>
      </ul>
    </section>
  );
}
