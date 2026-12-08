import Link from "next/link";
import type { Metadata } from "next";
import { Mark } from "@/components/brand-logo";
import { PhoneLink } from "@/components/phone-link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Estimate Request Received",
    description: "HBG Construction received your free estimate request and will follow up by phone and email.",
    path: "/estimate/thanks",
  }),
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams?: Promise<{ ref?: string }>;
};

export default async function EstimateThanksPage({ searchParams }: PageProps) {
  const params = (await searchParams) || {};
  const ref = typeof params.ref === "string" && /^[0-9a-f]{8}$/i.test(params.ref) ? params.ref : null;

  return (
    <section className="estimate">
      <div className="wrap estimate-thanks">
        <Mark size="section" className="brand--ink" />
        <p className="eyebrow">REQUEST RECEIVED</p>
        <h1>Thanks — we got your estimate request.</h1>
        <p>
          A confirmation is on the way to the email you entered. We will also follow up by phone.
          {ref ? (
            <>
              {" "}
              Reference: <code>{ref}</code>
            </>
          ) : null}
        </p>
        <p className="estimate-contact">
          <PhoneLink className="estimate-contact__phone" prefix={"Call\u00A0"} />
        </p>
        <Link className="text-button text-button--ink" href="/estimate">
          Submit another request
        </Link>
        <p className="form-note">PA Registered & Fully Insured</p>
      </div>
    </section>
  );
}
