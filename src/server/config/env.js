import "server-only";

import { z } from "zod";

import { serviceUnavailable } from "../shared/http-error";

const required = z.string().trim().min(1);

const mailEnvSchema = z.object({
  SMTP_HOST: required,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_SECURE: z.enum(["true", "false"]).transform((value) => value === "true"),
  SMTP_USER: required,
  SMTP_PASS: required,
  MAIL_FROM_NAME: required.default("Website Pelipack"),
  QUOTATION_RECIPIENT_EMAIL: z.email(),
  APP_ORIGIN: z.url().transform((value) => new URL(value).origin),
});

/** Dibaca saat request (bukan saat build), sehingga build tidak membutuhkan kredensial. */
export function getMailEnv() {
  const result = mailEnvSchema.safeParse(process.env);

  if (!result.success) {
    // Hanya nama variabel yang dicatat, tidak pernah nilainya.
    const names = [...new Set(result.error.issues.map((issue) => issue.path[0]))];
    console.error(`[config] env belum lengkap atau tidak valid: ${names.join(", ")}`);
    throw serviceUnavailable();
  }

  return result.data;
}
