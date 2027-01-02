/**
 * Local mock of GA4 event routing. Does not load gtag.js, submit a lead, or call Google.
 * Run: npx tsx scripts/check-analytics-routing.ts
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

(process.env as Record<string, string | undefined>).NODE_ENV = "production";
delete process.env.CONTEXT;
delete process.env.VERCEL_ENV;
delete process.env.NEXT_PUBLIC_ENABLE_TAG_DEBUG;
delete process.env.NEXT_PUBLIC_GA_ID;
delete process.env.NEXT_PUBLIC_SITE_URL;

const PHONE_LABEL = "fIerCNGoirIdEO-wv8RE";
const ADS_ID = "AW-18397255791";
const ADS_SEND_TO = `${ADS_ID}/${PHONE_LABEL}`;

class FakeAnchor {
  href = "tel:+17247197237";
}

const store = new Map<string, string>();
const gtagCalls: unknown[][] = [];
const phoneTextNodes = [{ textContent: "(724) 719-7237" }];
const phoneLinks = [new FakeAnchor()];

const documentMock = {
  title: "Request an Estimate | HBG Roofing & Contracting",
  getElementById(id: string) {
    if (id === "_next-ga" || id === "_next-ga-init") return { id };
    return null;
  },
  querySelectorAll(selector: string) {
    if (selector === ".hbg-phone") return phoneTextNodes;
    if (selector === "a.hbg-phone-link") return phoneLinks;
    return [];
  },
};

const windowMock = {
  location: {
    hostname: "www.hbgroofing.com",
    pathname: "/",
    search: "",
    hash: "",
    href: "https://www.hbgroofing.com/",
  },
  sessionStorage: {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  },
  document: documentMock,
  dataLayer: [] as unknown[],
  gtag: (...args: unknown[]) => {
    gtagCalls.push(args);
  },
  setTimeout: globalThis.setTimeout.bind(globalThis),
  __hbgAdsPhoneConfigured: false,
};

Object.assign(globalThis, {
  window: windowMock,
  document: documentMock,
  sessionStorage: windowMock.sessionStorage,
  HTMLAnchorElement: FakeAnchor,
});

function fail(message: string): never {
  throw new Error(message);
}

function events(name: string) {
  return gtagCalls.filter((call) => call[0] === "event" && call[1] === name);
}

function eventParams(call: unknown[]) {
  const params = call[2];
  if (!params || typeof params !== "object") fail(`${String(call[1])} was sent without params`);
  return params as Record<string, unknown>;
}

function assertGa4(call: unknown[], label: string) {
  const params = eventParams(call);
  if (params.send_to !== "G-JJ9HCGZZEM") {
    fail(`${label} send_to was ${String(params.send_to)}, expected G-JJ9HCGZZEM`);
  }
  if (JSON.stringify(params).includes(PHONE_LABEL) || JSON.stringify(params).includes(ADS_ID)) {
    fail(`${label} included the Google Ads phone-call target`);
  }
}

const formSource = readFileSync(resolve("components/estimate-form.tsx"), "utf8");
const analyticsSource = readFileSync(resolve("lib/analytics.ts"), "utf8");
const phoneSource = readFileSync(resolve("components/google-ads-phone.tsx"), "utf8");

const helperStart = analyticsSource.indexOf("export function trackEvent");
const helperEnd = analyticsSource.indexOf("export function trackFinancingClick");
const helper = analyticsSource.slice(helperStart, helperEnd);
if (helper.indexOf("...params") === -1 || helper.indexOf("...params") > helper.indexOf("send_to: GA_MEASUREMENT_ID")) {
  fail("trackEvent must set send_to after the caller params");
}
if (helper.includes("window.gtag(\"event\", name, params)")) {
  fail("trackEvent still forwards caller params without forcing the GA4 destination");
}

const failureReturn = formSource.indexOf("if (!res.ok || !payload || !payload.ok || !payload.id)");
const leadCall = formSource.indexOf("trackGenerateLeadOnce(");
if (failureReturn === -1 || leadCall === -1 || failureReturn > leadCall) {
  fail("generate_lead is not limited to the successful save branch");
}
const failureBranch = formSource.slice(failureReturn, leadCall);
if (!failureBranch.includes("return")) {
  fail("a failed estimate response can continue into generate_lead");
}
if (!formSource.includes("/estimate/thanks?ref=")) {
  fail("a saved estimate no longer continues to the thanks page");
}
if (!formSource.includes("source_page: sourcePage")) {
  fail("a completed estimate does not keep the page that sent the visitor");
}
if (!phoneSource.includes("configureGoogleAdsPhoneConversion")) {
  fail("website-call setup is no longer mounted");
}

async function main() {
const analytics = await import("../lib/analytics");
const { BUSINESS_PHONE, PHONE_LINK_CLASS, PHONE_TRACKING_CLASS, PREFERRED_SITE_URL, resolveSiteUrl, SITE_URL } = await import("../lib/seo");

if (SITE_URL !== PREFERRED_SITE_URL) fail(`site origin is ${SITE_URL}`);
if (resolveSiteUrl("https://www.hbgroofing.com") !== PREFERRED_SITE_URL) {
  fail("www roofing origin is not the canonical host");
}
if (resolveSiteUrl("https://hbgroofing.com") !== PREFERRED_SITE_URL) {
  fail("apex roofing origin is still used as the canonical host");
}
if (resolveSiteUrl("https://heritagebuildgroup.com") !== PREFERRED_SITE_URL) {
  fail("non-www origin is still used as the canonical host");
}
if (resolveSiteUrl("https://www.heritagebuildgroup.com") !== PREFERRED_SITE_URL) {
  fail("old www origin is still used as the canonical host");
}
analytics.rememberEstimateSource("/metal-roofing?utm_source=test");
if (analytics.readEstimateSource() !== "/metal-roofing") fail("estimate source page was not kept");
analytics.rememberEstimateSource("/estimate");
if (analytics.readEstimateSource() !== "/metal-roofing") fail("the estimate form replaced the source page");

if (analytics.GA_MEASUREMENT_ID !== "G-JJ9HCGZZEM") {
  fail(`GA measurement ID is ${analytics.GA_MEASUREMENT_ID}`);
}
if (analytics.GOOGLE_ADS_PHONE_CONVERSION !== ADS_SEND_TO) {
  fail(`phone conversion target is ${analytics.GOOGLE_ADS_PHONE_CONVERSION}`);
}

analytics.captureAttribution();
analytics.ensureGtag();
if (events("generate_lead").length !== 0) {
  fail("an ordinary page visit fired generate_lead");
}

const gutterParams = analytics.buildEstimateCtaClickParams({
  sourcePathname: "/services",
  origin: SITE_URL,
  href: "/estimate?service=gutters#estimate-form",
  linkText: "Gutters",
  placement: "body",
});
if (gutterParams?.service_slug !== "gutters") fail("gutter estimates lost their service attribution");

const repairParams = analytics.buildEstimateCtaClickParams({
  sourcePathname: "/roof-repair",
  origin: SITE_URL,
  href: "/estimate?service=roof-repair#estimate-form",
  linkText: "Get a free estimate",
  placement: "body",
});
if (repairParams?.service_slug !== "roof-repair") fail("roof repair estimates lost their service attribution");

const replacementParams = analytics.buildEstimateCtaClickParams({
  sourcePathname: "/roof-replacement",
  origin: SITE_URL,
  href: "/estimate?service=roof-replacement#estimate-form",
  linkText: "Get a free estimate",
  placement: "body",
});
if (replacementParams?.service_slug !== "roof-replacement") fail("roof replacement estimates lost their service attribution");

const shingleParams = analytics.buildEstimateCtaClickParams({
  sourcePathname: "/shingle-roofing",
  origin: SITE_URL,
  href: "/estimate?service=shingle-roofing#estimate-form",
  linkText: "Get a free estimate",
  placement: "body",
});
if (shingleParams?.service_slug !== "shingle-roofing") fail("shingle roofing estimates lost their service attribution");

analytics.trackEvent("form_start", {
  form_id: "native_estimate",
  location: "estimate_form",
  send_to: ADS_SEND_TO,
});
const starts = events("form_start");
if (starts.length !== 1) fail(`form_start fired ${starts.length} times`);
assertGa4(starts[0], "form_start");
if (eventParams(starts[0]).form_id !== "native_estimate") fail("form_start dropped its own params");

const submissionId = "abc12345-def0-4567-8901-234567890abc";
windowMock.location.pathname = "/estimate";
windowMock.location.search = "";
const firstLead = await analytics.trackGenerateLeadOnce(submissionId, { project_type: "metal_roofing" });
const secondLead = await analytics.trackGenerateLeadOnce(submissionId, { project_type: "metal_roofing" });
const leads = events("generate_lead");
if (!firstLead || secondLead || leads.length !== 1) {
  fail(`same submission produced ${leads.length} generate_lead events (first=${firstLead}, second=${secondLead})`);
}
assertGa4(leads[0], "generate_lead");
if (eventParams(leads[0]).lead_source !== "native_form_save") fail("generate_lead lost its lead source");
if (eventParams(leads[0]).submission_id !== submissionId.slice(0, 8)) fail("generate_lead submission id changed");
if (!store.get(`hbg_lead_tracked:${submissionId}`)) fail("submission dedupe key was not stored");

const ignored = await analytics.trackGenerateLeadOnce("short");
if (ignored || events("generate_lead").length !== 1) fail("a short id still generated a lead");

windowMock.location.hostname = "localhost";
const beforeOffHost = gtagCalls.length;
analytics.trackEvent("form_start", { form_id: "native_estimate" });
await analytics.trackGenerateLeadOnce("localhost1-23456789");
if (gtagCalls.length !== beforeOffHost) fail("localhost emitted a GA or Ads event");
windowMock.location.hostname = "www.hbgroofing.com";
if (!analytics.isProductionGaHost("www.heritagebuildgroup.com")) {
  fail("old domain dropped from production GA hosts");
}
if (!analytics.isProductionGaHost("www.hbgroofing.com")) {
  fail("new domain is not a production GA host");
}
if (!analytics.isProductionGaHost("hbgroofing.com")) {
  fail("apex of the new domain is not a production GA host");
}

const configured = await analytics.configureGoogleAdsPhoneConversion({
  phoneDisplay: BUSINESS_PHONE,
  phoneCssClass: PHONE_TRACKING_CLASS,
  phoneLinkClass: PHONE_LINK_CLASS,
});
if (!configured) fail("website-call configuration did not run on the production host");
const configs = gtagCalls.filter((call) => call[0] === "config");
if (configs.length !== 2) fail(`expected 2 phone configs, saw ${configs.length}`);
if (configs[0][1] !== ADS_ID) fail(`account config was ${String(configs[0][1])}`);
if (configs[1][1] !== ADS_SEND_TO) fail(`phone config target was ${String(configs[1][1])}`);
const phoneConfig = configs[1][2] as {
  phone_conversion_number?: string;
  phone_conversion_css_class?: string;
  phone_conversion_callback?: (formatted: string, plain: string) => void;
};
if (phoneConfig.phone_conversion_number !== "(724) 719-7237") {
  fail("phone_conversion_number changed");
}
if (phoneConfig.phone_conversion_css_class !== "hbg-phone") fail("phone CSS class changed");
if (typeof phoneConfig.phone_conversion_callback !== "function") fail("phone conversion callback was removed");
phoneConfig.phone_conversion_callback("(724) 555-0100", "7245550100");
if (phoneTextNodes[0].textContent !== "(724) 555-0100") fail("number replacement did not update visible text");
if (phoneLinks[0].href !== "tel:+17245550100") fail("number replacement did not update tel links");

const again = await analytics.configureGoogleAdsPhoneConversion({
  phoneDisplay: BUSINESS_PHONE,
  phoneCssClass: PHONE_TRACKING_CLASS,
  phoneLinkClass: PHONE_LINK_CLASS,
});
if (!again || gtagCalls.filter((call) => call[0] === "config").length !== 2) {
  fail("phone configuration ran twice on one page");
}

const eventPayloads = gtagCalls.filter((call) => call[0] === "event").map((call) => JSON.stringify(call[2]));
if (eventPayloads.some((payload) => payload.includes(PHONE_LABEL))) {
  fail("a GA4 helper event was addressed to the website-call label");
}

console.log("analytics routing checks passed");
console.log(`events=${gtagCalls.filter((call) => call[0] === "event").length} configs=${configs.length}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
