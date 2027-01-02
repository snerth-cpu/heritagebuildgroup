import Image from "next/image";
import { Button } from "@/components/ui";
import { BUSINESS_HIC, ESTIMATE_HREF, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About | Western Pennsylvania & Northeast Ohio",
  description:
    "HBG Roofing & Contracting is a contractor for metal roofing, shingle roofing, metal siding, pole buildings, garages, and commercial exteriors. Serving Western Pennsylvania and Northeast Ohio.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <section className="plain-page wrap">
        <h1>About HBG Roofing &amp; Contracting</h1>
        <p>
          We’re a Western Pennsylvania contractor. We replace metal and shingle roofs and siding, work on
          commercial buildings, and build garages, pole barns, and additions.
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
        <p>You’ll have one person to call from the estimate through the job.</p>
        <p>We’re registered in Pennsylvania and fully insured. {BUSINESS_HIC}.</p>
        <div className="button-row">
          <Button href={ESTIMATE_HREF}>Get a free estimate</Button>
        </div>
      </section>
    </>
  );
}
