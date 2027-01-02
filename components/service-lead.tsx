import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { FinancingCta } from "@/components/financing";
import { PhoneLink } from "@/components/phone-link";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { Button } from "@/components/ui";
import { serviceSections, type ServicePoint } from "@/lib/service-sections";
import { absoluteUrl } from "@/lib/seo";
import { serviceStory, type CopyRun, type ServiceStory, type StorySection } from "@/lib/service-stories";
import {
  estimateHrefForService,
  faqSchema,
  leadServiceSchema,
  type LeadService,
  type ServiceFaq,
  type ServicePhoto,
} from "@/lib/services";

function RichParagraph({ runs }: { runs: CopyRun[] }) {
  return (
    <p>
      {runs.map((run, index) =>
        typeof run === "string" ? (
          <span key={index}>{run}</span>
        ) : (
          <Link href={run.href} key={index}>
            {run.text}
          </Link>
        ),
      )}
    </p>
  );
}

function EstimateCta({ href }: { href: string }) {
  return (
    <div className="button-row service-cta">
      <Button href={href}>Get a free estimate</Button>
    </div>
  );
}

function Article({
  sections,
  estimateHref,
  midCta,
  afterFirstSection,
}: {
  sections: StorySection[];
  estimateHref?: string;
  midCta?: boolean;
  afterFirstSection?: React.ReactNode;
}) {
  return (
    <div className="service-copy wrap">
      {sections.map((section, sectionIndex) => (
        <Fragment key={section.id}>
          <section aria-labelledby={section.id}>
            <h2 id={section.id} className="plain-title">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <RichParagraph runs={paragraph} key={index} />
            ))}
          </section>
          {sectionIndex === 0 ? afterFirstSection : null}
          {midCta && estimateHref && sectionIndex === 0 ? <EstimateCta href={estimateHref} /> : null}
        </Fragment>
      ))}
    </div>
  );
}

function DetailList({ points }: { points: ServicePoint[] }) {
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

function ServicePhotoFigure({ photo }: { photo: ServicePhoto }) {
  return (
    <figure
      className={`asset-panel wide-visual service-photo__frame${photo.contain ? " asset-panel--contain" : ""}${
        photo.representative ? " asset-panel--representative" : ""
      }`}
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
  );
}

export function ServicePageFrame({
  jsonLd = [],
  breadcrumb,
  title,
  copy,
  secondParagraph,
  estimateHref,
  closingEstimateLabel,
  details,
  photo,
  projectHref,
  projectLabel,
  showFinancing = true,
  faqs,
  links,
  children,
  trailing,
  article,
  assurance,
  estimateBreaks,
  finalCta,
  showPhone,
  faqHeading = "Questions",
  closingHeading,
  closingCopy,
  afterFirstSection,
}: {
  jsonLd?: object[];
  breadcrumb: { name: string; path: string };
  title: string;
  copy: string | CopyRun[];
  secondParagraph?: string;
  estimateHref: string;
  closingEstimateLabel?: string;
  details: ServicePoint[];
  photo?: ServicePhoto;
  projectHref?: string;
  projectLabel?: string;
  showFinancing?: boolean;
  faqs: ServiceFaq[];
  links?: ServiceStory["links"];
  children?: React.ReactNode;
  trailing?: React.ReactNode;
  article?: StorySection[];
  assurance?: string;
  estimateBreaks?: boolean;
  /** Closing estimate button without the mid-page one. */
  finalCta?: boolean;
  /** Click-to-call beside the opening estimate button. Uses the tracked phone link. */
  showPhone?: boolean;
  faqHeading?: string;
  /** Visible closing section placed after the FAQs. */
  closingHeading?: string;
  closingCopy?: string;
  afterFirstSection?: React.ReactNode;
}) {
  return (
    <>
      {jsonLd.map((data, index) => (
        <JsonLd data={data} key={index} />
      ))}
      {faqs.length ? <JsonLd data={faqSchema(faqs)} /> : null}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: absoluteUrl("/") },
          { name: breadcrumb.name, url: absoluteUrl(breadcrumb.path) },
        ]}
      />

      <section className="plain-page wrap service-open">
        <h1>{title}</h1>
        {Array.isArray(copy) ? <RichParagraph runs={copy} /> : <p>{copy}</p>}
        {secondParagraph ? <p>{secondParagraph}</p> : null}
        {!closingEstimateLabel && (
          <div className="button-row">
            <Button href={estimateHref}>Get a free estimate</Button>
            {showPhone ? <PhoneLink prefix="Call " /> : null}
          </div>
        )}
        {assurance ? <p className="service-assurance">{assurance}</p> : null}
      </section>

      {details.length ? (
        <section className="service-block wrap" aria-labelledby="service-details">
          <h2 id="service-details" className="plain-title">
            What affects the job
          </h2>
          <DetailList points={details} />
        </section>
      ) : null}

      {children ? <div className="service-photo wrap">{children}</div> : null}
      {!children && photo ? (
        <section className="service-photo wrap" aria-label="Project photo">
          <ServicePhotoFigure photo={photo} />
        </section>
      ) : null}

      {trailing}

      {article?.length ? (
        <Article
          sections={article}
          estimateHref={estimateHref}
          midCta={estimateBreaks}
          afterFirstSection={afterFirstSection}
        />
      ) : null}

      {links === undefined ? (
        <nav className="service-links wrap" aria-label="Related links">
          <Link href="/service-areas">Service areas</Link>
          {showFinancing ? (
            <FinancingCta location="service_compact" className="service-links__item">
              Financing
            </FinancingCta>
          ) : null}
          {projectHref ? <Link href={projectHref}>{projectLabel || "See the project"}</Link> : null}
        </nav>
      ) : links.length ? (
        <nav className="service-links wrap" aria-label="Related links">
          {links.map(({ href, text }) => <Link key={href} href={href}>{text}</Link>)}
        </nav>
      ) : null}

      {closingEstimateLabel && (
        <div className="wrap service-cta service-cta--final">
          <Button href={estimateHref}>{closingEstimateLabel}</Button>
        </div>
      )}

      {finalCta ? (
        <div className="wrap service-cta service-cta--final service-cta--end">
          <EstimateCta href={estimateHref} />
        </div>
      ) : null}

      {estimateBreaks && !closingHeading ? (
        <div className="wrap service-cta service-cta--final">
          <EstimateCta href={estimateHref} />
        </div>
      ) : null}

      {faqs.length ? (
        <section className="faq wrap" aria-labelledby="service-faq">
          <h2 id="service-faq" className="plain-title">
            {faqHeading}
          </h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {closingHeading ? (
        <section className="wrap service-close" aria-labelledby="service-close">
          <h2 id="service-close" className="plain-title">
            {closingHeading}
          </h2>
          {closingCopy ? <p>{closingCopy}</p> : null}
          <div className="button-row">
            <Button href={estimateHref}>Get a free estimate</Button>
            {showPhone ? <PhoneLink prefix="Call " /> : null}
          </div>
        </section>
      ) : null}
    </>
  );
}

export function ServiceLeadPage({
  service,
  children,
  title,
  trailing,
  assurance,
  estimateBreaks,
  afterFirstSection,
}: {
  service: LeadService;
  children?: React.ReactNode;
  title?: string;
  trailing?: React.ReactNode;
  assurance?: string;
  estimateBreaks?: boolean;
  afterFirstSection?: React.ReactNode;
}) {
  const sections = serviceSections[service.slug];
  const quoteHref = estimateHrefForService(service.slug);
  const story = serviceStory(service.slug);
  const faqs = story?.faqs ?? service.faqs;

  return (
    <ServicePageFrame
      jsonLd={[
        leadServiceSchema({
          ...service,
          headline: story?.title ?? service.headline,
          metaDescription: story?.description ?? service.metaDescription,
        }),
      ]}
      breadcrumb={{ name: service.navLabel, path: service.path }}
      title={story?.heading ?? story?.title ?? title ?? service.navLabel}
      copy={story?.intro ?? service.heroCopy}
      secondParagraph={story?.secondParagraph}
      estimateHref={quoteHref}
      details={story ? [] : sections.details}
      photo={children ? undefined : service.photos[0]}
      projectHref={sections.projectHref}
      projectLabel={sections.projectLabel}
      showFinancing={sections.showFinancing !== false}
      faqs={faqs}
      links={story?.links}
      trailing={trailing}
      article={story?.sections}
      assurance={assurance}
      estimateBreaks={estimateBreaks}
      afterFirstSection={afterFirstSection}
    >
      {children}
    </ServicePageFrame>
  );
}
