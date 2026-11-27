"use client";

import { useState } from "react";

import { submitQuotationRequest } from "../_actions/submit-quotation-request";
import { quotationSchema } from "../quotation.schema";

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

const getFieldErrors = (issues) =>
  issues.reduce((errors, issue) => {
    const [field] = issue.path;
    return errors[field] ? errors : { ...errors, [field]: issue.message };
  }, {});

export function useQuotationForm({ invalidMessage }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  // "idle" | "submitting" | "success" | "error"
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus((current) => (current === "submitting" ? current : "idle"));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const validation = quotationSchema.safeParse(values);

    if (!validation.success) {
      const fieldErrors = getFieldErrors(validation.error.issues);
      setErrors(fieldErrors);
      setStatus("error");
      setStatusMessage(invalidMessage);

      const [firstInvalidField] = Object.keys(fieldErrors);
      form.querySelector(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    const result = await submitQuotationRequest(validation.data);

    if (!result.isOk) {
      setStatus("error");
      setStatusMessage(result.message);
      return;
    }

    setValues(INITIAL_VALUES);
    setStatus("success");
  };

  return { values, errors, status, statusMessage, handleChange, handleSubmit };
}
