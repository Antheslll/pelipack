// Satu schema untuk browser (feedback) dan server (wajib). Tanpa API khusus salah satunya.
import { z } from "zod";

import {
  finishingOptions,
  materialOptions,
  packagingTypeOptions,
} from "@/data/quotation-options.data";

export const MAX_FILE_SIZE_MB = 5;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const MAX_TOTAL_FILE_SIZE_BYTES = 10 * 1024 * 1024;
export const FILE_FIELDS = ["artwork", "reference"];

/** MIME yang diizinkan beserta ekstensi yang cocok. */
export const IMAGE_TYPES = {
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "image/webp": ["webp"],
};

const MAX_DIMENSION_CM = 1000;
const MAX_QUANTITY = 10_000_000;

export const getFileExtension = (fileName) => fileName.split(".").pop().toLowerCase();

const requiredText = (label, max) =>
  z
    .string()
    .trim()
    .min(1, `${label} wajib diisi.`)
    .max(max, `${label} maksimal ${max} karakter.`);

const optionalText = (label, max) =>
  z.string().trim().max(max, `${label} maksimal ${max} karakter.`);

const optionalOption = (options, message) => z.enum(["", ...options], { error: message });

const dimension = z
  .string()
  .trim()
  .max(10, "Dimensi terlalu panjang.")
  .transform((value) => value.replace(",", "."))
  .refine(
    (value) => value === "" || (/^\d+(\.\d+)?$/.test(value) && Number(value) > 0),
    "Dimensi harus berupa angka lebih dari 0.",
  )
  .refine(
    (value) => value === "" || !(Number(value) > MAX_DIMENSION_CM),
    `Dimensi maksimal ${MAX_DIMENSION_CM} cm.`,
  );

// Terima "812-3456-7890", "0812…", atau "+62812…" lalu simpan sebagai +62812….
const whatsapp = z
  .string()
  .trim()
  .min(1, "Nomor WhatsApp wajib diisi.")
  .max(25, "Masukkan nomor WhatsApp yang valid.")
  .transform((value) => value.replace(/[\s-]/g, "").replace(/^(\+?62|0)/, ""))
  .refine((value) => /^8\d{7,11}$/.test(value), "Masukkan nomor WhatsApp yang valid.")
  .transform((value) => `+62${value}`);

// "5.000" berarti lima ribu (titik sebagai pemisah ribuan).
const quantity = z
  .string()
  .trim()
  .min(1, "Estimasi jumlah pesanan wajib diisi.")
  .max(12, "Jumlah terlalu besar.")
  .refine(
    (value) => /^(\d+|\d{1,3}(\.\d{3})+)$/.test(value),
    "Jumlah harus berupa angka bulat.",
  )
  .transform((value) => Number(value.replaceAll(".", "")))
  .refine((value) => value !== 0, "Jumlah harus lebih dari 0.")
  .refine(
    (value) => !(value > MAX_QUANTITY),
    `Jumlah maksimal ${MAX_QUANTITY.toLocaleString("id-ID")} pcs.`,
  );

const targetDate = (minTargetDate) =>
  z
    .union([z.literal(""), z.iso.date()], { error: "Format tanggal tidak valid." })
    .refine((value) => value === "" || value >= minTargetDate, "Tanggal tidak boleh sudah lewat.");

// Pemeriksaan isi file (magic bytes dan dimensi) hanya dilakukan di server.
const attachment = z
  .instanceof(File, { error: "File tidak valid." })
  .nullable()
  .refine((file) => !file || IMAGE_TYPES[file.type]?.includes(getFileExtension(file.name)), {
    message: "File harus berupa gambar JPG, PNG, atau WEBP.",
    params: { code: "UNSUPPORTED_FILE" },
  })
  .refine((file) => !file || file.size > 0, {
    message: "File kosong.",
    params: { code: "UNSUPPORTED_FILE" },
  })
  .refine((file) => !file || file.size <= MAX_FILE_SIZE_BYTES, {
    message: `Ukuran file maksimal ${MAX_FILE_SIZE_MB} MB.`,
    params: { code: "PAYLOAD_TOO_LARGE" },
  });

/** @param {{ minTargetDate: string }} options tanggal paling awal, format YYYY-MM-DD */
export const createQuotationSchema = ({ minTargetDate }) =>
  z.strictObject({
    fullName: requiredText("Nama lengkap", 100),
    companyName: requiredText("Nama perusahaan", 150),
    email: z
      .string()
      .trim()
      .min(1, "Email wajib diisi.")
      .max(254, "Email terlalu panjang.")
      .pipe(z.email("Masukkan alamat email yang valid.")),
    whatsapp,
    packagingType: z.enum(
      packagingTypeOptions.map((option) => option.value),
      { error: "Pilih jenis kemasan." },
    ),
    productName: optionalText("Nama produk", 150),
    length: dimension,
    width: dimension,
    height: dimension,
    material: optionalOption(materialOptions, "Pilihan material tidak valid."),
    finishing: optionalOption(finishingOptions, "Pilihan finishing tidak valid."),
    quantity,
    targetDate: targetDate(minTargetDate),
    location: optionalText("Lokasi pengiriman", 150),
    message: optionalText("Pesan", 2000),
    artwork: attachment,
    reference: attachment,
    consent: z.literal(true, { error: "Persetujuan penggunaan data wajib dicentang." }),
  });

/** `{ namaField: pesanPertama }` dari daftar issue Zod. */
export const getFieldErrors = (issues) =>
  issues.reduce((errors, issue) => {
    const [field] = issue.path;
    return errors[field] ? errors : { ...errors, [field]: issue.message };
  }, {});
