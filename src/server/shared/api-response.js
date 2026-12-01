import "server-only";

import { HttpError } from "./http-error";

const BASE_HEADERS = { "Cache-Control": "no-store" };

export const jsonSuccess = (message, data) =>
  Response.json({ success: true, message, data }, { status: 200, headers: BASE_HEADERS });

/** Error di luar `HttpError` dibalas generik; detailnya hanya masuk log server. */
export function jsonError(error) {
  const isExpected = error instanceof HttpError;

  if (!isExpected) console.error("[api] error tak terduga:", error);

  const status = isExpected ? error.status : 500;
  const body = {
    success: false,
    error: {
      code: isExpected ? error.code : "INTERNAL_ERROR",
      message: isExpected ? error.message : "Terjadi gangguan pada server.",
      ...(isExpected && error.fields ? { fields: error.fields } : {}),
    },
  };

  return Response.json(body, {
    status,
    headers: { ...BASE_HEADERS, ...(isExpected ? error.headers : {}) },
  });
}
