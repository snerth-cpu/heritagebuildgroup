"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand-logo";
import { PhoneLink } from "@/components/phone-link";
import { serviceCategories, uniqueCategoryLinks } from "@/lib/service-categories";
import {
  BUSINESS_EMAIL,
  BUSINESS_HIC,
  CONTACT_HREF,
  LEGAL_NAME,
  SERVICE_AREA_STATEMENT,
  SITE_NAME,
} from "@/lib/seo";
import { FINANCING_HREF } from "@/lib/financing";
import { estimateHrefForPath } from "@/lib/services";
import { trackFinancingClick } from "@/lib/analytics";

const primaryLinks = [
  ["Our Work", "/projects"],
  ["Financing", FINANCING_HREF],
  ["About", "/about"],
  ["Contact", CONTACT_HREF],
] as const;

const lightHeaderPaths = new Set([
  "/about",
  "/estimate",
  "/estimate/thanks",
  "/projects",
  "/contact",
  "/service-areas",
  "/services",
  FINANCING_HREF,
]);

const allServiceHrefs = new Set(uniqueCategoryLinks().map((item) => item.href));

export { Mark } from "@/components/brand-logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const onLight =
    lightHeaderPaths.has(pathname) ||
    pathname.startsWith("/service-areas/") ||
    pathname.startsWith("/blog") ||
    allServiceHrefs.has(pathname);
  const estimateActive = pathname === "/estimate";
  const estimateHref = estimateHrefForPath(pathname);
  const servicesActive =
    pathname === "/services" ||
    allServiceHrefs.has(pathname) ||
    pathname.startsWith("/barn-siding") ||
    pathname.startsWith("/commercial") ||
    pathname.startsWith("/additions") ||
    pathname.startsWith("/buildings");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  return (
    <header className={`header ${onLight ? "header--light" : ""}`}>
      <div className="header__inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <Mark size="nav" priority />
          <span className="logo__name">{SITE_NAME}</span>
        </Link>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <nav className={open ? "nav nav--open" : "nav"} aria-label="Main navigation">
          <div className={`nav__dropdown${servicesOpen ? " nav__dropdown--open" : ""}`} ref={dropdownRef}>
            <button
              type="button"
              className={`nav__dropdown-trigger${servicesActive ? " active" : ""}${servicesOpen ? " is-open" : ""}`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setServicesOpen((value) => !value);
              }}
            >
              Services <span aria-hidden="true">{servicesOpen ? "▴" : "▾"}</span>
            </button>
            {servicesOpen ? (
              <div
                className="nav__dropdown-panel nav__dropdown-panel--mega"
                role="menu"
                aria-label="Services"
              >
                <div className="nav__mega-toolbar">
                  <Link
                    href="/services"
                    className="nav__mega-all"
                    role="menuitem"
                    onClick={() => {
                      setOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    All services
                  </Link>
                  <button
                    type="button"
                    className="nav__dropdown-close"
                    aria-label="Close services menu"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setServicesOpen(false);
                    }}
                  >
                    Close
                  </button>
                </div>
                <div className="nav__mega-grid">
                  {serviceCategories.map((category) => (
                    <div className="nav__mega-col" key={category.id}>
                      <p className="nav__dropdown-heading" id={`nav-cat-${category.id}`}>
                        {category.title}
                      </p>
                      <ul className="nav__mega-list" aria-labelledby={`nav-cat-${category.id}`}>
                        {category.items.map((item) => (
                          <li key={`${category.id}-${item.label}`}>
                            <Link
                              href={item.href}
                              role="menuitem"
                              className={pathname === item.href ? "active" : ""}
                              onClick={() => {
                                setOpen(false);
                                setServicesOpen(false);
                              }}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {primaryLinks.map(([label, href]) => (
            <Link
              className={
                pathname === href ||
                (href === "/projects" && pathname.startsWith("/projects/")) ||
                (href === FINANCING_HREF && pathname === FINANCING_HREF)
                  ? "active"
                  : ""
              }
              key={href}
              href={href}
              onClick={() => {
                setOpen(false);
                if (href === FINANCING_HREF) {
                  trackFinancingClick({
                    location: "nav",
                    destination: "financing_page",
                    cta_label: label,
                  });
                }
              }}
            >
              {label}
            </Link>
          ))}
          <PhoneLink className="nav__phone" onClick={() => setOpen(false)} />
          <Link
            className={`nav__cta${estimateActive ? " active" : ""}`}
            href={estimateHref}
            onClick={() => setOpen(false)}
          >
            Get a free estimate
          </Link>
        </nav>
      </div>
    </header>
  );
}

/** Fixed mobile call + quote bar — hidden on contact and estimate pages. */
export function MobileContactCta() {
  const pathname = usePathname();
  const hidden = pathname === CONTACT_HREF || pathname === "/estimate" || pathname.startsWith("/estimate/");
  const estimateHref = estimateHrefForPath(pathname);

  useEffect(() => {
    if (hidden) {
      document.body.classList.remove("has-mobile-contact-cta");
      return;
    }
    document.body.classList.add("has-mobile-contact-cta");
    return () => document.body.classList.remove("has-mobile-contact-cta");
  }, [hidden]);

  if (hidden) return null;
  return (
    <div className="mobile-contact-cta" role="group" aria-label="Contact options">
      <PhoneLink prefix="Call " />
      <Link href={estimateHref}>Get a free estimate</Link>
    </div>
  );
}

export function Footer() {
  const serviceLinks = uniqueCategoryLinks();
  return (
    <footer className="footer">
      <div className="footer__top wrap">
        <div className="footer__identity">
          <Mark size="footer" />
          <p className="footer__phone">
            <PhoneLink />
          </p>
          <p>
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
          </p>
          <p>{SERVICE_AREA_STATEMENT}</p>
          <p>
            <Link href="/service-areas">Service areas</Link>
          </p>
          <p className="footer__registration">PA registered and fully insured · {BUSINESS_HIC}</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <Link href="/services">All services</Link>
          {serviceLinks.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/blog">Blog</Link>
          <Link href="/projects">Our work</Link>
          <Link
            href={FINANCING_HREF}
            onClick={() =>
              trackFinancingClick({
                location: "footer",
                destination: "financing_page",
                cta_label: "Financing",
              })
            }
          >
            Financing
          </Link>
          <Link href="/about">About</Link>
          <Link href={CONTACT_HREF}>Contact</Link>
        </nav>
      </div>
      <div className="footer__bottom wrap">
        <p>
          © {new Date().getFullYear()} {LEGAL_NAME}
        </p>
      </div>
    </footer>
  );
}
