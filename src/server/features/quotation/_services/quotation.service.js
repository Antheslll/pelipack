import "server-only";

import { randomInt } from "node:crypto";

import sharp from "sharp";

import { FILE_FIELDS, IMAGE_TYPES, MAX_TOTAL_FILE_SIZE_BYTES } from "@/schemas/quotation.schema";

import { detectImageType } from "../../../libs/file-signature";
import { sendMail } from "../../../libs/mailer";
import { mailSendFailed, payloadTooLarge, unsupportedFile } from "../../../shared/http-error";
import { renderQuotationEmail, toHeaderText } from "../_templates/quotation-email";

const MAX_IMAGE_SIDE = 8000;
// Tanpa karakter yang mudah tertukar (0/O, 1/I/L).
const REFERENCE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export const createReferenceId = () =>
  `PLP-${Array.from({ length: 6 }, () => REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)]).join("")}`;

const ENCODERS = {
  "image/jpeg": (image) => image.jpeg({ quality: 90 }),
  "image/png": (image) => image.png(),
  "image/webp": (image) => image.webp({ quality: 90 }),
};

/**
 * Verifikasi isi gambar lalu encode ulang. Hasil encode tidak membawa metadata
 * (EXIF, GPS) maupun data tambahan yang diselipkan di file asli.
 */
async function sanitizeImage(field, file) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const detectedType = detectImageType(buffer);

  if (!detectedType || detectedType !== file.type) {
    throw unsupportedFile({ [field]: "Isi file tidak cocok dengan format gambarnya." });
  }

  try {
    const image = sharp(buffer, {
      limitInputPixels: MAX_IMAGE_SIDE * MAX_IMAGE_SIDE,
      failOn: "error",
    });
    const { width, height } = await image.metadata();

    if (!width || !height || width > MAX_IMAGE_SIDE || height > MAX_IMAGE_SIDE) {
      throw new Error("dimensi di luar batas");
    }

    // rotate() menerapkan orientasi EXIF sebelum metadatanya dibuang.
    const content = await ENCODERS[detectedType](image.rotate()).toBuffer();

    return { content, contentType: detectedType, extension: IMAGE_TYPES[detectedType][0] };
  } catch {
    throw unsupportedFile({
      [field]: `Gambar rusak atau dimensinya melebihi ${MAX_IMAGE_SIDE} × ${MAX_IMAGE_SIDE} piksel.`,
    });
  }
}

async function createAttachments(data, referenceId) {
  const files = FILE_FIELDS.filter((field) => data[field]);
  const totalSize = files.reduce((total, field) => total + data[field].size, 0);

  if (totalSize > MAX_TOTAL_FILE_SIZE_BYTES) throw payloadTooLarge();

  const attachments = [];

  // Berurutan agar pemakaian memori tidak berlipat.
  for (const field of files) {
    const { content, contentType, extension } = await sanitizeImage(field, data[field]);

    // Nama asli file tidak dipakai.
    attachments.push({ filename: `${field}-${referenceId}.${extension}`, content, contentType });
  }

  return attachments;
}

/** @param {{ data: object, env: object }} input `data` adalah hasil parse schema */
export async function sendQuotationRequest({ data, env }) {
  const referenceId = createReferenceId();
  const attachments = await createAttachments(data, referenceId);

  try {
    await sendMail(env, {
      from: { name: toHeaderText(env.MAIL_FROM_NAME), address: env.SMTP_USER },
      to: env.QUOTATION_RECIPIENT_EMAIL,
      replyTo: { name: toHeaderText(data.fullName), address: data.email },
      ...renderQuotationEmail({ referenceId, data }),
      attachments,
    });
  } catch (error) {
    // Pesan error SMTP bisa memuat alamat email, jadi hanya kodenya yang dicatat.
    console.error(
      `[quotation] ${referenceId} gagal dikirim: code=${error.code} smtp=${error.responseCode ?? "-"} command=${error.command ?? "-"}`,
    );
    throw mailSendFailed();
  }

  const sizes = attachments.map((item) => item.content.length).join(",") || "-";
  console.info(`[quotation] ${referenceId} terkirim; ukuran lampiran: ${sizes}`);

  return { referenceId };
}
