import Image from "next/image";
import Link from "next/link";
import { FinancingCompact } from "@/components/financing";
import { BreadcrumbJsonLd, JsonLd, ServiceAreaLinks } from "@/components/seo";
import { PageHero, Process, ProjectCTA, SectionHead } from "@/components/ui";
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

const WHY_HBG: ServicePoint[] = [
  {
    title: "Craftsmanship",
    copy: "Edges, openings, and transitions are finished to one standard. The work is meant to look right and hold up.",
  },
  {
    title: "Quality materials, installed",
    copy: "We select materials for the building and install them. HBG is the contractor on the project.",
  },
  {
    title: "A written estimate",
    copy: "Scope and price are in writing before work starts, with one point of contact through completion.",
  },
  {
    title: "Registered and insured",
    copy: "PA registered and fully insured, HIC #PA223621, serving Western Pennsylvania and Northeast Ohio.",
  },
];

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
  return (
    <>
      {photos.map((photo) => (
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
  kicker,
  title,
  copy,
  kind,
  contain,
  estimateHref,
  benefitsTitle,
  benefitsIntro,
  benefits,
  optionsTitle,
  optionsIntro,
  options,
  workKicker,
  workTitle,
  workIntro,
  photos,
  children,
  whyIntro,
  processTitle,
  processSteps,
  financingContext,
  areaHeading,
  areaCopy,
  faqs,
  related,
  ctaTitle,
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
        kicker={kicker}
        title={title}
        copy={copy}
        kind={kind}
        contain={contain}
        estimateHref={estimateHref}
        estimateLabel="REQUEST A FREE ESTIMATE"
        showCall
        service
      />

      <section className="service-block wrap">
        <SectionHead id="service-benefits" kicker="BENEFITS" title={benefitsTitle} copy={benefitsIntro} />
        <PointGrid points={benefits} />
      </section>

      <section className="service-block wrap service-block--line">
        <SectionHead id="service-options" kicker="MATERIALS & INSTALLATION" title={optionsTitle} copy={optionsIntro} />
        <PointGrid points={options} />
      </section>

      <section className="service-block service-work wrap">
        <SectionHead id="service-work" kicker={workKicker} title={workTitle} copy={workIntro} />
        {children}
        <ProjectPhotos photos={photos} />
      </section>

      <section className="service-block wrap service-block--line">
        <SectionHead
          id="service-why"
          kicker="WHY HBG CONSTRUCTION"
          title="CRAFTSMANSHIP, MATERIALS, AND FOLLOW-THROUGH."
          copy={whyIntro}
        />
        <PointGrid points={WHY_HBG} />
      </section>

      <Process kicker="INSTALLATION" title={processTitle} steps={processSteps} />

      <section className="service-block wrap service-block--line">
        <SectionHead
          id="service-financing"
          kicker="FINANCING"
          title="FINANCING FOR QUALIFIED HOMEOWNERS."
          copy={`Qualified homeowners can spread the cost of ${financingContext} over time. Terms and the application are on the financing page.`}
        />
        <FinancingCompact context={financingContext} showDetailsLink embedded />
      </section>

      <ServiceAreaLinks heading={areaHeading} copy={areaCopy} />

      <section className="faq wrap" aria-labelledby="service-faq">
        <SectionHead id="service-faq" kicker="FAQ" title="COMMON QUESTIONS." />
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
        <p className="eyebrow">RELATED</p>
        <div>
          <h2 id="related-services">Other services</h2>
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
        title={ctaTitle}
        copy={ctaCopy}
        estimateHref={estimateHref}
        estimateLabel="REQUEST A FREE ESTIMATE"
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
      kicker={service.kicker}
      title={service.heroTitle}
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
