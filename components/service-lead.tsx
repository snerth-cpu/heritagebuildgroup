import Image from "next/image";
import Link from "next/link";
import { FinancingCompact } from "@/components/financing";
import { BreadcrumbJsonLd, JsonLd, ServiceAreaLinks } from "@/components/seo";
import { PageHero, Process, ProjectCTA } from "@/components/ui";
import { serviceSections, type ServicePoint } from "@/lib/service-sections";
import { absoluteUrl } from "@/lib/seo";
import {
  estimateHrefForService,
  faqSchema,
  LEAD_SERVICE_AREA,
  leadServiceSchema,
  type LeadService,
  type ServiceFaq,
  type ServicePhoto,
} from "@/lib/services";

function PointGrid({ points }: { points: ServicePoint[] }) {
  return (
    <div className="service-points">
      {points.map((point) => (
        <article key={point.title}>
          <h3>{point.title}</h3>
          <p>{point.copy}</p>
        </article>
      ))}
    </div>
  );
}

function ProjectPhotos({ photos }: { photos: ServicePhoto[] }) {
  const ordered = [...photos].sort(
    (a, b) => Number(Boolean(a.representative)) - Number(Boolean(b.representative)),
  );
  return (
    <>
      {ordered.map((photo) => (
        <figure
          className={`asset-panel wide-visual${photo.contain ? " asset-panel--contain" : ""}${
            photo.representative ? " asset-panel--representative" : ""
          }`}
          key={photo.src + photo.alt}
        >
          {photo.contain ? (
            <Image
              className="asset-panel__photo"
              src={photo.src}
              alt={photo.alt}
              width={1024}
              height={768}
              sizes="(max-width: 800px) 100vw, 80vw"
            />
          ) : (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 800px) 100vw, 80vw"
              style={{ objectFit: "cover", objectPosition: photo.position || "center" }}
            />
          )}
          {photo.representative || photo.caption ? (
            <figcaption className="asset-panel__caption">
              {photo.caption || "Representative image — not an HBG project"}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </>
  );
}

export function ServicePageFrame({
  jsonLd = [],
  breadcrumb,
  title,
  copy,
  kind,
  contain,
  estimateHref,
  benefitsIntro,
  benefits,
  optionsIntro,
  options,
  workIntro,
  photos,
  children,
  processSteps,
  financingContext,
  areaHeading,
  areaCopy,
  faqs,
  related,
  ctaCopy,
}: {
  jsonLd?: object[];
  breadcrumb: { name: string; path: string };
  kicker: string;
  title: string;
  copy: string;
  kind: string;
  contain?: boolean;
  estimateHref: string;
  benefitsTitle: string;
  benefitsIntro: string;
  benefits: ServicePoint[];
  optionsTitle: string;
  optionsIntro: string;
  options: ServicePoint[];
  workKicker: string;
  workTitle: string;
  workIntro: string;
  photos: ServicePhoto[];
  children?: React.ReactNode;
  whyIntro: string;
  processTitle: string;
  processSteps: readonly [string, string, string][];
  financingContext: string;
  areaHeading: string;
  areaCopy: string;
  faqs: ServiceFaq[];
  related: { label: string; href: string }[];
  ctaTitle: string;
  ctaCopy: string;
}) {
  return (
    <>
      {jsonLd.map((data, index) => (
        <JsonLd data={data} key={index} />
      ))}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: absoluteUrl("/") },
          { name: breadcrumb.name, url: absoluteUrl(breadcrumb.path) },
        ]}
      />

      <PageHero
        kicker=""
        title={title}
        copy={copy}
        kind={kind}
        contain={contain}
        estimateHref={estimateHref}
        estimateLabel="Get a free estimate"
        showCall
        service
      />

      <section className="service-block wrap">
        <h2 id="service-benefits" className="plain-title">The work</h2>
        {benefitsIntro ? <p className="plain-copy">{benefitsIntro}</p> : null}
        <PointGrid points={benefits} />
      </section>

      <section className="service-block wrap service-block--line">
        <h2 id="service-options" className="plain-title">Details to plan</h2>
        {optionsIntro ? <p className="plain-copy">{optionsIntro}</p> : null}
        <PointGrid points={options} />
      </section>

      <section className="service-block service-work wrap">
        <h2 id="service-work" className="plain-title">From the job</h2>
        {workIntro ? <p className="plain-copy">{workIntro}</p> : null}
        {children}
        <ProjectPhotos photos={photos} />
      </section>

      <Process title="How the job goes" steps={processSteps} />

      <section className="service-block wrap service-block--line">
        <h2 id="service-financing" className="plain-title">Financing</h2>
        <p className="plain-copy">
          Qualified homeowners can spread the cost of {financingContext} over time. Terms and the application are on the financing page.
        </p>
        <FinancingCompact context={financingContext} showDetailsLink embedded />
      </section>

      <ServiceAreaLinks heading={areaHeading} copy={areaCopy} />

      <section className="faq wrap" aria-labelledby="service-faq">
        <h2 id="service-faq" className="plain-title">Questions</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <article key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="related-links wrap" aria-labelledby="related-services">
        <div>
          <h2 id="related-services" className="plain-title">Other services</h2>
          <nav aria-label="Related services">
            {related.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
                <span>↗</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <ProjectCTA
        title="Get a free estimate"
        copy={ctaCopy}
        estimateHref={estimateHref}
        estimateLabel="Get a free estimate"
        showCall
      />
    </>
  );
}

export function ServiceLeadPage({
  service,
  children,
}: {
  service: LeadService;
  children?: React.ReactNode;
}) {
  const sections = serviceSections[service.slug];
  const quoteHref = estimateHrefForService(service.slug);

  return (
    <ServicePageFrame
      jsonLd={[leadServiceSchema(service), faqSchema(service.faqs)]}
      breadcrumb={{ name: service.navLabel, path: service.path }}
      kicker=""
      title={service.headline}
      copy={service.heroCopy}
      kind={service.heroKind}
      contain={service.heroContain}
      estimateHref={quoteHref}
      benefitsTitle={sections.benefitsTitle}
      benefitsIntro={sections.benefitsIntro}
      benefits={sections.benefits}
      optionsTitle={sections.optionsTitle}
      optionsIntro={sections.optionsIntro}
      options={sections.options}
      workKicker={sections.workKicker}
      workTitle={sections.workTitle}
      workIntro={sections.workIntro}
      photos={service.photos}
      whyIntro={sections.whyIntro}
      processTitle={sections.processTitle}
      processSteps={sections.processSteps}
      financingContext={sections.financingContext}
      areaHeading={`${service.navLabel} service area`}
      areaCopy={service.serviceAreaCopy || `${service.navLabel} across ${LEAD_SERVICE_AREA}.`}
      faqs={service.faqs}
      related={service.related}
      ctaTitle="REQUEST A FREE ESTIMATE."
      ctaCopy={`Ready to talk about ${service.navLabel.toLowerCase()}? Tell us the project and the ZIP code.`}
    >
      {children}
    </ServicePageFrame>
  );
}
