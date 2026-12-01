// Route + controller: urusan HTTP saja. Aturan bisnis ada di quotation.service.
import { createQuotationSchema, FILE_FIELDS, getFieldErrors } from "@/schemas/quotation.schema";
import { getMailEnv } from "@/server/config/env";
import {
  createReferenceId,
  sendQuotationRequest,
} from "@/server/features/quotation/_services/quotation.service";
import { createRateLimiter, getClientIp } from "@/server/libs/rate-limit";
import { jsonError, jsonSuccess } from "@/server/shared/api-response";
import {
  badRequest,
  forbiddenOrigin,
  payloadTooLarge,
  rateLimited,
  unsupportedFile,
  validationError,
} from "@/server/shared/http-error";

export const runtime = "nodejs";

// Dua file (total 10 MB) ditambah field teks dan overhead multipart.
const MAX_BODY_BYTES = 11 * 1024 * 1024;
const HONEYPOT_FIELD = "website";
const SUCCESS_MESSAGE = "Permintaan penawaran berhasil dikirim.";

const TEN_MINUTES = 10 * 60 * 1000;
const limitByIp = createRateLimiter({ limit: 5, windowMs: TEN_MINUTES });
// Pelindung kuota Gmail jika IP dipalsukan.
const limitGlobally = createRateLimiter({ limit: 40, windowMs: TEN_MINUTES });

function assertWithinRateLimit(request) {
  const perIp = limitByIp(getClientIp(request));
  if (!perIp.isAllowed) throw rateLimited(perIp.retryAfterSeconds);

  const overall = limitGlobally("all");
  if (!overall.isAllowed) throw rateLimited(overall.retryAfterSeconds);
}

/** Baca body dengan batas byte nyata; `Content-Length` bisa tidak ada atau tidak jujur. */
async function readLimitedBody(request) {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw payloadTooLarge();
  if (!request.body) throw badRequest();

  const chunks = [];
  let size = 0;

  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) throw payloadTooLarge();
    chunks.push(chunk);
  }

  return Buffer.concat(chunks);
}

async function readFormData(request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("multipart/form-data")) throw badRequest();

  const body = await readLimitedBody(request);

  try {
    return await new Response(body, { headers: { "content-type": contentType } }).formData();
  } catch {
    throw badRequest();
  }
}

/** FormData → object polos. Field ganda ditolak; field tak dikenal ditolak oleh schema. */
function toFormValues(formData) {
  const values = Object.create(null);

  for (const [name, value] of formData) {
    if (name in values) throw badRequest();
    values[name] = value;
  }

  const { [HONEYPOT_FIELD]: honeypot = "", consent, ...fields } = values;

  for (const name of FILE_FIELDS) fields[name] ??= null;

  return { honeypot, input: { ...fields, consent: consent === "true" } };
}

// "Hari ini" menurut WIB, dengan toleransi 1 hari untuk selisih zona waktu pengirim.
function getMinTargetDate() {
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);

  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(yesterday);
}

function toSchemaError({ issues }) {
  const unknownKeys = issues.find((issue) => issue.code === "unrecognized_keys");
  if (unknownKeys) return badRequest();

  const fields = getFieldErrors(issues);
  const fileCodes = new Set(issues.map((issue) => issue.params?.code));

  // Status khusus file dipakai hanya jika tidak ada kesalahan lain.
  if (issues.every((issue) => FILE_FIELDS.includes(issue.path[0]))) {
    if (fileCodes.has("PAYLOAD_TOO_LARGE")) return payloadTooLarge(fields);
    if (fileCodes.has("UNSUPPORTED_FILE")) return unsupportedFile(fields);
  }

  return validationError(fields);
}

export async function POST(request) {
  try {
    const env = getMailEnv();

    if (request.headers.get("origin") !== env.APP_ORIGIN) throw forbiddenOrigin();
    assertWithinRateLimit(request);

    const { honeypot, input } = toFormValues(await readFormData(request));

    // Bot dibalas seolah sukses, tanpa mengirim email.
    if (honeypot !== "") {
      return jsonSuccess(SUCCESS_MESSAGE, { referenceId: createReferenceId() });
    }

    const schema = createQuotationSchema({ minTargetDate: getMinTargetDate() });
    const validation = schema.safeParse(input);
    if (!validation.success) throw toSchemaError(validation.error);

    const result = await sendQuotationRequest({ data: validation.data, env });

    return jsonSuccess(SUCCESS_MESSAGE, result);
  } catch (error) {
    return jsonError(error);
  }
}
