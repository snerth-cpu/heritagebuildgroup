"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import {
  captureAttribution,
  ensureGtag,
  pageContext,
  readAttribution,
  readEstimateSource,
  rememberEstimateSource,
  trackEvent,
  trackGenerateLeadOnce,
} from "@/lib/analytics";
import {
  ESTIMATE_FORM_GROUPS,
  PROJECT_TYPE_LABELS,
  TIMELINE_OPTIONS,
  projectTypeFromServiceSlug,
  type EstimateFieldErrors,
  type ProjectType,
} from "@/lib/estimate/types";
import {
  MAX_BLUEPRINTS,
  MAX_PHOTOS,
  MAX_UPLOAD_BYTES,
  normalizePhone,
} from "@/lib/estimate/validate";

const PHONE_MAX_DIGITS = 10;

function phoneDigitsInput(raw: string) {
  return normalizePhone(raw).slice(0, PHONE_MAX_DIGITS);
}

function formatPhoneInput(raw: string) {
  const digits = phoneDigitsInput(raw);
  if (!digits) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

type FormState = {
  name: string;
  phone: string;
  email: string;
  zip: string;
  projectType: ProjectType | "";
  timeline: string;
  description: string;
  financingInterest: boolean;
};

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  zip: "",
  projectType: "",
  timeline: "",
  description: "",
  financingInterest: false,
};

function serviceFromSearch() {
  try {
    return new URLSearchParams(window.location.search).get("service") || undefined;
  } catch {
    return undefined;
  }
}

function fileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export function EstimateForm({ serviceSlug }: { serviceSlug?: string }) {
  const formStartSent = useRef(false);
  const startedAt = useRef(Date.now());
  const formId = useId();
  const [values, setValues] = useState<FormState>(() => ({
    ...INITIAL,
    projectType: projectTypeFromServiceSlug(serviceSlug) || "",
  }));
  const [photos, setPhotos] = useState<File[]>([]);
  const [blueprints, setBlueprints] = useState<File[]>([]);
  const [errors, setErrors] = useState<EstimateFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fromService = projectTypeFromServiceSlug(serviceSlug);
    if (!fromService) return;
    setValues((prev) => ({ ...prev, projectType: fromService }));
  }, [serviceSlug]);

  useEffect(() => {
    ensureGtag();
    captureAttribution();
    try {
      if (document.referrer) {
        const referrer = new URL(document.referrer);
        if (referrer.origin === window.location.origin) rememberEstimateSource(referrer.pathname);
      }
    } catch {
      /* ignore a bad referrer */
    }
    startedAt.current = Date.now();

    const scrollToForm = () => {
      if (window.location.hash !== "#estimate-form") return;
      document.getElementById("estimate-form")?.scrollIntoView({ block: "start" });
    };
    requestAnimationFrame(scrollToForm);
    window.addEventListener("hashchange", scrollToForm);
    return () => window.removeEventListener("hashchange", scrollToForm);
  }, []);

  const markFormStart = () => {
    if (formStartSent.current) return;
    formStartSent.current = true;
    const service = serviceSlug || serviceFromSearch();
    trackEvent("form_start", {
      ...pageContext(),
      ...readAttribution(),
      form_id: "native_estimate",
      location: "estimate_form",
      ...(service ? { service_slug: service } : {}),
    });
  };

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    markFormStart();
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as keyof EstimateFieldErrors] && !prev.form) return prev;
      const next = { ...prev };
      delete next[key as keyof EstimateFieldErrors];
      delete next.form;
      return next;
    });
  };

  const addFiles = (kind: "photos" | "blueprints", list: FileList | null) => {
    markFormStart();
    if (!list?.length) return;
    const incoming = Array.from(list);
    if (kind === "photos") {
      setPhotos((prev) => [...prev, ...incoming].slice(0, MAX_PHOTOS));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.photos;
        delete next.form;
        return next;
      });
    } else {
      setBlueprints((prev) => [...prev, ...incoming].slice(0, MAX_BLUEPRINTS));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.blueprints;
        delete next.form;
        return next;
      });
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrors({});

    const formData = new FormData(event.currentTarget);
    formData.set("consent", "yes");
    formData.set("_form_started_at", String(startedAt.current));
    formData.set("financingInterest", values.financingInterest ? "yes" : "");
    formData.delete("photos");
    formData.delete("blueprints");
    photos.forEach((file) => formData.append("photos", file, file.name));
    blueprints.forEach((file) => formData.append("blueprints", file, file.name));
    const sourcePage = readEstimateSource();
    formData.set(
      "attribution",
      JSON.stringify({
        ...readAttribution(),
        landing_path: `${window.location.pathname}${window.location.search}`,
        service_slug: serviceSlug || serviceFromSearch(),
        ...(sourcePage ? { source_page: sourcePage } : {}),
      }),
    );

    try {
      const res = await fetch("/api/estimate", { method: "POST", body: formData });
      const payload = (await res.json().catch(() => null)) as
        | { ok: true; id: string }
        | { ok: false; errors?: EstimateFieldErrors }
        | null;

      if (!res.ok || !payload || !payload.ok || !payload.id) {
        const nextErrors =
          payload && "errors" in payload && payload.errors
            ? payload.errors
            : { form: "Something went wrong. Please try again or call us." };
        setErrors(nextErrors);
        setSubmitting(false);
        const first = document.querySelector<HTMLElement>(".field-error, .form-error");
        first?.closest("label")?.querySelector<HTMLElement>("input, select, textarea")?.focus();
        document.getElementById("estimate-form")?.scrollIntoView({ block: "start" });
        return;
      }

      const id = payload.id;
      // Fire only after a confirmed save. The thanks page does not fire this event.
      try {
        await trackGenerateLeadOnce(id, {
          ...(values.projectType ? { project_type: values.projectType } : {}),
          ...(serviceSlug || serviceFromSearch()
            ? { service_slug: serviceSlug || serviceFromSearch() }
            : {}),
          ...(sourcePage ? { source_page: sourcePage } : {}),
        });
      } catch {
        /* a tracking failure must not block the confirmation */
      }
      window.location.assign(`/estimate/thanks?ref=${encodeURIComponent(id.slice(0, 8))}`);
    } catch {
      setErrors({ form: "Network error. Check your connection and try again, or call us." });
      setSubmitting(false);
    }
  };

  return (
    <form
      id="estimate-form"
      className="estimate-form estimate-form--native estimate-form--qualify"
      autoComplete="on"
      onSubmit={onSubmit}
      noValidate
      onFocus={markFormStart}
      onPointerDown={markFormStart}
    >
      <fieldset className="estimate-section">
        <legend>Your contact details</legend>
        <div className="estimate-fields">
          <label className="span-2" htmlFor={`${formId}-name`}>
            Full name <span className="req" aria-hidden="true">*</span>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              autoCapitalize="words"
              required
              value={values.name}
              onChange={(e) => setField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            />
            {errors.name ? (
              <span id={`${formId}-name-err`} className="field-error">
                {errors.name}
              </span>
            ) : null}
          </label>

          <label htmlFor={`${formId}-phone`}>
            Phone number <span className="req" aria-hidden="true">*</span>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              maxLength={14}
              value={values.phone}
              onChange={(e) => setField("phone", formatPhoneInput(e.target.value))}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            />
            {errors.phone ? (
              <span id={`${formId}-phone-err`} className="field-error">
                {errors.phone}
              </span>
            ) : null}
          </label>

          <label htmlFor={`${formId}-email`}>
            Email address <span className="req" aria-hidden="true">*</span>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            />
            {errors.email ? (
              <span id={`${formId}-email-err`} className="field-error">
                {errors.email}
              </span>
            ) : null}
          </label>
        </div>
      </fieldset>

      <fieldset className="estimate-section">
        <legend>The project</legend>
        <div className="estimate-fields">
          <label htmlFor={`${formId}-zip`}>
            Project ZIP code <span className="req" aria-hidden="true">*</span>
            <input
              id={`${formId}-zip`}
              name="zip"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              required
              maxLength={10}
              placeholder="16066"
              value={values.zip}
              onChange={(e) => setField("zip", e.target.value.replace(/[^\d-]/g, "").slice(0, 10))}
              aria-invalid={Boolean(errors.zip)}
              aria-describedby={errors.zip ? `${formId}-zip-err` : undefined}
            />
            {errors.zip ? (
              <span id={`${formId}-zip-err`} className="field-error">
                {errors.zip}
              </span>
            ) : null}
          </label>

          <label htmlFor={`${formId}-project`}>
            Project type <span className="req" aria-hidden="true">*</span>
            <select
              id={`${formId}-project`}
              name="projectType"
              required
              value={values.projectType}
              onChange={(e) => setField("projectType", e.target.value as ProjectType | "")}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? `${formId}-project-err` : undefined}
            >
              <option value="">Select a service</option>
              {ESTIMATE_FORM_GROUPS.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.types.map((key) => (
                    <option key={key} value={key}>
                      {PROJECT_TYPE_LABELS[key]}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.projectType ? (
              <span id={`${formId}-project-err`} className="field-error">
                {errors.projectType}
              </span>
            ) : null}
          </label>

          <label className="span-2" htmlFor={`${formId}-timeline`}>
            Desired project timeline <span className="optional">(optional)</span>
            <select
              id={`${formId}-timeline`}
              name="timeline"
              value={values.timeline}
              onChange={(e) => setField("timeline", e.target.value)}
              aria-invalid={Boolean(errors.timeline)}
            >
              <option value="">No preference yet</option>
              {TIMELINE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.timeline ? <span className="field-error">{errors.timeline}</span> : null}
          </label>

          <label className="span-2" htmlFor={`${formId}-description`}>
            Project description <span className="optional">(optional)</span>
            <textarea
              id={`${formId}-description`}
              name="description"
              rows={4}
              value={values.description}
              onChange={(e) => setField("description", e.target.value)}
              aria-invalid={Boolean(errors.description)}
              placeholder="Building type, approximate size, or anything else we should know."
            />
            {errors.description ? <span className="field-error">{errors.description}</span> : null}
          </label>
        </div>
      </fieldset>

      <fieldset className="estimate-section">
        <legend>
          Photos and blueprints <span className="optional">(optional)</span>
        </legend>
        <div className="estimate-uploads">
          <div className="estimate-upload">
            <label htmlFor={`${formId}-photos`}>
              Photos
              <input
                id={`${formId}-photos`}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif"
                multiple
                onChange={(e) => {
                  addFiles("photos", e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
            <small>JPEG, PNG, WebP, or HEIC. Up to {MAX_PHOTOS} photos, 4 MB each.</small>
            {photos.length ? (
              <ul className="upload-list">
                {photos.map((file) => (
                  <li key={fileKey(file)}>
                    <span>{file.name}</span>
                    <button type="button" onClick={() => setPhotos((prev) => prev.filter((item) => fileKey(item) !== fileKey(file)))}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            {errors.photos ? <span className="field-error">{errors.photos}</span> : null}
          </div>
          <div className="estimate-upload">
            <label htmlFor={`${formId}-blueprints`}>
              Blueprints
              <input
                id={`${formId}-blueprints`}
                type="file"
                accept="application/pdf,.pdf"
                multiple
                onChange={(e) => {
                  addFiles("blueprints", e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
            <small>PDF only. Up to {MAX_BLUEPRINTS} files, 8 MB each. {Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB total with photos.</small>
            {blueprints.length ? (
              <ul className="upload-list">
                {blueprints.map((file) => (
                  <li key={fileKey(file)}>
                    <span>{file.name}</span>
                    <button type="button" onClick={() => setBlueprints((prev) => prev.filter((item) => fileKey(item) !== fileKey(file)))}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            {errors.blueprints ? <span className="field-error">{errors.blueprints}</span> : null}
          </div>
        </div>
      </fieldset>

      <label className="consent">
        <input
          type="checkbox"
          name="financingInterest"
          value="yes"
          checked={values.financingInterest}
          onChange={(e) => setField("financingInterest", e.target.checked)}
        />
        <span>I&apos;m interested in financing options</span>
      </label>

      <div className="hp" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company website</label>
        <input
          id={`${formId}-company`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {errors.form ? (
        <p className="form-error" role="alert">
          {errors.form}
        </p>
      ) : null}

      <button type="submit" className="submit" disabled={submitting}>
        <span>{submitting ? "Sending…" : "Request my free estimate"}</span>
        <span aria-hidden="true">{submitting ? "…" : "↗"}</span>
      </button>
      <p className="form-note form-note--consent">
        By submitting, you agree that HBG Roofing & Contracting may contact you about your estimate request.
      </p>
      <p className="form-note">PA registered and fully insured</p>
    </form>
  );
}
