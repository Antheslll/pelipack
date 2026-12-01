"use client";

import { useRef, useState } from "react";

import { createQuotationSchema, getFieldErrors } from "@/schemas/quotation.schema";

import { postQuotationRequest } from "../_services/post-quotation-request-service";

const INITIAL_VALUES = {
  fullName: "",
  companyName: "",
  email: "",
  whatsapp: "",
  packagingType: "soft-box",
  productName: "",
  length: "",
  width: "",
  height: "",
  material: "",
  finishing: "",
  quantity: "",
  targetDate: "",
  location: "",
  message: "",
  artwork: null,
  reference: null,
  consent: false,
};

/** Tanggal hari ini menurut perangkat pengunjung, format YYYY-MM-DD. */
export const getTodayValue = () => {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;

  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
};

/** @param {{ invalidMessage: string, errorMessages: Record<string, string> }} messages */
export function useQuotationForm({ invalidMessage, errorMessages }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState({});
  // "idle" | "submitting" | "success" | "error"
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  // Ref berubah seketika, sedangkan state baru terbaca setelah render ulang; ini mencegah email ganda.
  const isSubmittingRef = useRef(false);

  const handleChange = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus((current) => (current === "submitting" ? current : "idle"));
  };

  const showFailure = (form, fieldErrors, message) => {
    setErrors(fieldErrors);
    setStatus("error");
    setStatusMessage(message);

    const [firstInvalidField] = Object.keys(fieldErrors);
    if (firstInvalidField) form.querySelector(`[name="${firstInvalidField}"]`)?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const form = event.currentTarget;
    const schema = createQuotationSchema({ minTargetDate: getTodayValue() });
    const validation = schema.safeParse(values);

    if (!validation.success) {
      showFailure(form, getFieldErrors(validation.error.issues), invalidMessage);
      return;
    }

    isSubmittingRef.current = true;
    setErrors({});
    setStatus("submitting");

    const result = await postQuotationRequest({ ...validation.data, website: honeypot });
    isSubmittingRef.current = false;

    if (!result.isOk) {
      // Isian dipertahankan agar user bisa memperbaiki atau mencoba lagi.
      showFailure(form, result.fields, errorMessages[result.code] ?? errorMessages.INTERNAL_ERROR);
      return;
    }

    // Input file tidak dikontrol React, jadi dikosongkan lewat reset form.
    form.reset();
    setValues(INITIAL_VALUES);
    setStatus("success");
  };

  return {
    values,
    errors,
    status,
    statusMessage,
    honeypot,
    setHoneypot,
    handleChange,
    handleSubmit,
  };
}
