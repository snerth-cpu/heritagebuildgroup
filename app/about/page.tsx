import Image from "next/image";
import { Button } from "@/components/ui";
import { PhoneLink } from "@/components/phone-link";
import { BUSINESS_HIC, ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About HBG Construction | Western Pennsylvania & Northeast Ohio",
  description:
    "HBG Construction is a contractor for metal roofing, metal siding, pole buildings, garages, and commercial exteriors. Serving Western Pennsylvania and Northeast Ohio.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <section className="plain-page wrap">
        <h1>About</h1>
        <p>
          HBG Construction installs roofs and siding, replaces windows and doors, and builds garages and pole buildings across Western Pennsylvania and Northeast Ohio.
        </p>
      </section>
      <div className="plain-photo wrap">
        <Image
          src="/images/05_installation_close.jpeg"
          alt="HBG crew working on a metal exterior"
          width={1600}
          height={1067}
          sizes="(max-width: 800px) 100vw, 1240px"
        />
      </div>
      <section className="plain-page wrap about-follow">
        <p>
          We put the work and the price in writing before we start. You’ll have one person to call from the estimate through the job.
        </p>
        <p>
          <PhoneLink />
        </p>
        <p>PA registered and fully insured. {BUSINESS_HIC}.</p>
        <div className="button-row">
          <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
        </div>
      </section>
    </>
  );
}
