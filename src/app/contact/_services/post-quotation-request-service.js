import { apiClient } from "@/services/api-client";

const toFormData = (values) => {
  const formData = new FormData();

  for (const [name, value] of Object.entries(values)) {
    if (value === null || value === undefined) continue;
    formData.append(name, value instanceof Blob ? value : String(value));
  }

  return formData;
};

/** Kegagalan dari API atau jaringan → `{ isOk: false, code, fields }`. */
const toFailure = (error) => {
  if (!error.response) return { isOk: false, code: "NETWORK_ERROR", fields: {} };

  const { status, data } = error.response;

  return {
    isOk: false,
    // Response di luar kontrak (mis. 413 dari proxy) dipetakan dari status code.
    code: data?.error?.code ?? (status === 413 ? "PAYLOAD_TOO_LARGE" : "INTERNAL_ERROR"),
    fields: data?.error?.fields ?? {},
  };
};

/** @returns {Promise<{ isOk: true } | { isOk: false, code: string, fields: object }>} */
export async function postQuotationRequest(values) {
  try {
    const { data } = await apiClient.post("/quotation-requests", toFormData(values));

    return data?.success === true
      ? { isOk: true }
      : { isOk: false, code: "INTERNAL_ERROR", fields: {} };
  } catch (error) {
    return toFailure(error);
  }
}
