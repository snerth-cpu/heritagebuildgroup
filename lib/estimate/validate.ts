import {
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
  type EstimateFieldErrors,
  type LeadAttribution,
  type ProjectType,
  type TimelineValue,
} from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZIP_RE = /^\d{5}(-\d{4})?$/;
const PHONE_DIGITS_RE = /^\d{10}$/;

export const MAX_PHOTOS = 4;
export const MAX_BLUEPRINTS = 2;
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
export const MAX_BLUEPRINT_BYTES = 8 * 1024 * 1024;
/** Combined upload cap so a submission stays within typical host body limits. */
export const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;
export const ALLOWED_PHOTO_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);
export const MIN_FORM_MS = 2800;

export type UploadKind = "photo" | "blueprint";

export type ValidatedUpload = {
  file: File;
  filename: string;
  contentType: string;
  kind: UploadKind;
};

const SNIFFED_TYPES: Record<string, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  pdf: "application/pdf",
};

export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  return digits;
}

export function formatPhoneDisplay(digits: string) {
  if (digits.length !== 10) return digits;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function trim(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export type ValidatedEstimateInput = {
  name: string;
  phone: string;
  email: string;
  address: string;
  unit?: string;
  city?: string;
  state?: string;
  zip: string;
  projectType: ProjectType;
  timeline?: TimelineValue;
  description: string;
  financingInterest: boolean;
  consent: true;
  attribution: LeadAttribution;
  uploads: ValidatedUpload[];
  startedAt: number;
};

export async function validateEstimateFormData(
  form: FormData,
): Promise<{ ok: true; data: ValidatedEstimateInput } | { ok: false; errors: EstimateFieldErrors; status: number }> {
  const errors: EstimateFieldErrors = {};

  // Honeypot — bots fill hidden fields.
  const honeypot = trim(form.get("company_website"));
  if (honeypot) {
    return { ok: false, errors: { form: "Unable to submit right now." }, status: 400 };
  }

  const startedRaw = trim(form.get("_form_started_at"));
  const startedAt = Number(startedRaw);
  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return { ok: false, errors: { form: "Please reload the page and try again." }, status: 400 };
  }
  const elapsed = Date.now() - startedAt;
  // Reject absurdly old timestamps (replay / clock skew beyond 24h).
  if (elapsed > 24 * 60 * 60 * 1000) {
    return { ok: false, errors: { form: "Please reload the page and try again." }, status: 400 };
  }

  const name = trim(form.get("name"));
  if (name.length < 2 || name.length > 120) errors.name = "Enter your full name.";

  const phoneDigits = normalizePhone(trim(form.get("phone")));
  if (!PHONE_DIGITS_RE.test(phoneDigits)) errors.phone = "Enter a valid 10-digit U.S. phone number.";

  const email = trim(form.get("email")).toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 200) {
    errors.email = "Enter a valid email address.";
  }

  // Street / city / state are optional — collected later when scheduling.
  const address = trim(form.get("address"));
  if (address.length > 200) errors.address = "Address is too long.";

  const unit = trim(form.get("unit"));
  if (unit.length > 40) errors.unit = "Unit / apt is too long.";

  const city = trim(form.get("city"));
  if (city.length > 100) errors.city = "City is too long.";

  const stateRaw = trim(form.get("state"));
  const state = stateRaw
    ? /^[A-Za-z]{2}$/.test(stateRaw)
      ? stateRaw.toUpperCase()
      : stateRaw
    : "";
  if (state && !/^[A-Z]{2}$/.test(state)) errors.state = "Enter a 2-letter state (e.g. PA), or leave blank.";

  const zip = trim(form.get("zip"));
  if (!ZIP_RE.test(zip)) errors.zip = "Enter a valid 5-digit ZIP code.";

  const projectType = trim(form.get("projectType")) as ProjectType;
  if (!PROJECT_TYPES.includes(projectType)) errors.projectType = "Select a project type.";

  const timelineRaw = trim(form.get("timeline"));
  const timeline = TIMELINE_OPTIONS.find((option) => option.value === timelineRaw)?.value;
  if (timelineRaw && !timeline) errors.timeline = "Select a timeline, or leave it blank.";

  const description = trim(form.get("description"));
  if (description.length > 4000) errors.description = "Description is too long.";

  const financingInterest = trim(form.get("financingInterest")) === "yes";

  const consent = trim(form.get("consent"));
  if (consent !== "yes") errors.consent = "Please confirm we may contact you about this request.";

  const photoResult = await collectUploads(form, "photos", "photo");
  const blueprintResult = await collectUploads(form, "blueprints", "blueprint");
  if (photoResult.error) errors.photos = photoResult.error;
  if (blueprintResult.error) errors.blueprints = blueprintResult.error;

  const uploads = [...photoResult.uploads, ...blueprintResult.uploads];
  const totalBytes = uploads.reduce((sum, upload) => sum + upload.file.size, 0);
  if (!errors.photos && !errors.blueprints && totalBytes > MAX_UPLOAD_BYTES) {
    errors.photos = "Photos and blueprints together must be 12 MB or smaller.";
  }

  if (Object.keys(errors).length) {
    return { ok: false, errors, status: 400 };
  }

  // Timing gate only after the fields are valid, so a quick empty submit still shows what is missing.
  if (elapsed < MIN_FORM_MS) {
    return { ok: false, errors: { form: "Please take a moment to complete the form, then try again." }, status: 429 };
  }

  let attribution: LeadAttribution = {};
  const attributionRaw = trim(form.get("attribution"));
  if (attributionRaw) {
    try {
      const parsed = JSON.parse(attributionRaw) as LeadAttribution;
      if (parsed && typeof parsed === "object") {
        attribution = {
          utm_source: str(parsed.utm_source),
          utm_medium: str(parsed.utm_medium),
          utm_campaign: str(parsed.utm_campaign),
          utm_content: str(parsed.utm_content),
          utm_term: str(parsed.utm_term),
          gclid: str(parsed.gclid),
          gbraid: str(parsed.gbraid),
          wbraid: str(parsed.wbraid),
          landing_path: str(parsed.landing_path),
          service_slug: str(parsed.service_slug),
          source_page: sourcePage(parsed.source_page),
        };
      }
    } catch {
      /* ignore bad attribution JSON */
    }
  }

  return {
    ok: true,
    data: {
      name,
      phone: phoneDigits,
      email,
      address,
      unit: unit || undefined,
      city: city || undefined,
      state: state || undefined,
      zip,
      projectType,
      timeline,
      description: description || "",
      financingInterest,
      consent: true,
      attribution,
      uploads,
      startedAt,
    },
  };
}

function str(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 200) : undefined;
}

/** Pathname only. Drops the estimate form itself and anything with a query or click id. */
function sourcePage(value: unknown) {
  if (typeof value !== "string") return undefined;
  const page = value.trim().split(/[?#]/)[0];
  if (!/^\/[a-z0-9/-]*$/i.test(page) || page.length > 120 || page.includes("//")) return undefined;
  const normalized = page.length > 1 ? page.replace(/\/+$/, "") : page;
  if (normalized === "/estimate" || normalized.startsWith("/estimate/")) return undefined;
  return normalized;
}

function safeUploadName(name: string) {
  const base = name.split(/[/\\]/).pop() || "";
  const cleaned = base.replace(/[^\w.\- ]+/g, "").replace(/\s+/g, " ").trim();
  return cleaned.slice(0, 80);
}

function sniffUpload(bytes: Uint8Array): keyof typeof SNIFFED_TYPES | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "png";
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "webp";
  }
  if (bytes.length >= 5 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d) {
    return "pdf";
  }
  if (bytes.length >= 12) {
    const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]).toLowerCase();
    const box = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
    if (box === "ftyp" && ["heic", "heix", "hevc", "heif", "mif1", "msf1"].includes(brand)) return "heic";
  }
  return null;
}

async function collectUploads(
  form: FormData,
  field: "photos" | "blueprints",
  kind: UploadKind,
): Promise<{ uploads: ValidatedUpload[]; error?: string }> {
  const files = form
    .getAll(field)
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
  const limit = kind === "photo" ? MAX_PHOTOS : MAX_BLUEPRINTS;
  const maxBytes = kind === "photo" ? MAX_PHOTO_BYTES : MAX_BLUEPRINT_BYTES;
  const label = kind === "photo" ? "Photos" : "Blueprints";
  if (files.length > limit) {
    return {
      uploads: [],
      error: kind === "photo" ? `Up to ${MAX_PHOTOS} photos allowed.` : `Up to ${MAX_BLUEPRINTS} blueprint PDFs allowed.`,
    };
  }

  const uploads: ValidatedUpload[] = [];
  for (const file of files) {
    const filename = safeUploadName(file.name);
    const lower = filename.toLowerCase();
    if (!filename || filename.startsWith(".") || lower.includes("..")) {
      return { uploads: [], error: `${label} need a normal file name.` };
    }
    if (/\.(exe|bat|cmd|sh|js|mjs|cjs|php|py|rb|jar|html|htm|svg|xml)$/i.test(lower)) {
      return {
        uploads: [],
        error: kind === "photo"
          ? "Photos must be JPEG, PNG, WebP, or HEIC images."
          : "Blueprints must be PDF files.",
      };
    }
    if (file.size > maxBytes) {
      return {
        uploads: [],
        error: kind === "photo" ? "Each photo must be 4 MB or smaller." : "Each blueprint must be 8 MB or smaller.",
      };
    }
    const head = new Uint8Array(await file.slice(0, 32).arrayBuffer());
    const sniffed = sniffUpload(head);
    const allowed = kind === "photo" ? sniffed === "jpeg" || sniffed === "png" || sniffed === "webp" || sniffed === "heic" : sniffed === "pdf";
    const extOk = kind === "photo"
      ? /\.(jpe?g|png|webp|heic|heif)$/i.test(lower)
      : /\.pdf$/i.test(lower);
    if (!sniffed || !allowed || !extOk) {
      return {
        uploads: [],
        error: kind === "photo"
          ? "Photos must be JPEG, PNG, WebP, or HEIC images."
          : "Blueprints must be PDF files.",
      };
    }
    uploads.push({
      file,
      filename,
      contentType: SNIFFED_TYPES[sniffed],
      kind,
    });
  }
  return { uploads };
}
