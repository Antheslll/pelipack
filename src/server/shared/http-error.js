import "server-only";

const UNAVAILABLE_MESSAGE = "Permintaan belum bisa dikirim saat ini.";

/** `message` aman ditampilkan ke user; detail teknis hanya dicatat di log server. */
export class HttpError extends Error {
  constructor(status, code, message, { fields, headers } = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.headers = headers;
  }
}

export const badRequest = () =>
  new HttpError(400, "BAD_REQUEST", "Format permintaan tidak valid.");

export const forbiddenOrigin = () =>
  new HttpError(403, "FORBIDDEN_ORIGIN", "Permintaan tidak diizinkan.");

export const payloadTooLarge = (fields) =>
  new HttpError(413, "PAYLOAD_TOO_LARGE", "Ukuran file melebihi batas.", { fields });

export const unsupportedFile = (fields) =>
  new HttpError(415, "UNSUPPORTED_FILE", "Format file tidak didukung.", { fields });

export const validationError = (fields) =>
  new HttpError(422, "VALIDATION_ERROR", "Periksa kembali isian Anda.", { fields });

export const rateLimited = (retryAfterSeconds) =>
  new HttpError(429, "RATE_LIMITED", "Terlalu banyak percobaan. Coba lagi nanti.", {
    headers: { "Retry-After": String(retryAfterSeconds) },
  });

export const mailSendFailed = () =>
  new HttpError(502, "MAIL_SEND_FAILED", UNAVAILABLE_MESSAGE);

export const serviceUnavailable = () =>
  new HttpError(503, "MAIL_NOT_CONFIGURED", UNAVAILABLE_MESSAGE);
