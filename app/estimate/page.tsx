import { EstimateForm } from "@/components/estimate-form";
import { PROJECT_TYPE_LABELS, projectTypeFromServiceSlug } from "@/lib/estimate/types";
import { PhoneLink } from "@/components/phone-link";
import { BUSINESS_EMAIL, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Free Estimate | Roofing, Siding & Contracting",
  description:
    "Request a free estimate from HBG Construction for metal roofing, siding, pole buildings, garages, and exterior projects in Western Pennsylvania and Northeast Ohio.",
  path: "/estimate",
});

type PageProps = {
  searchParams?: Promise<{ service?: string; submitted?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
  const params = (await searchParams) || {};
  const preselected = projectTypeFromServiceSlug(params.service);

  return (
    <section className="estimate">
      <div className="wrap estimate__grid">
        <aside className="estimate-aside">
          <h1>Get a free estimate</h1>
          <p className="estimate-aside__copy">
            Tell us a little about your project, and we&apos;ll be in touch to discuss the details.
          </p>
          {preselected ? (
            <p className="estimate-selected" role="status">
              Suggested project type: <strong>{PROJECT_TYPE_LABELS[preselected]}</strong>
            </p>
          ) : null}
        </aside>
        <EstimateForm serviceSlug={params.service} />
        <p className="estimate-contact">
          <PhoneLink className="estimate-contact__phone" prefix="Call " />
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}
