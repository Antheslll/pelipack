import { z } from "zod";

// Validasi sisi browser hanya untuk feedback; backend wajib memvalidasi ulang.
// TODO: selaraskan batas panjang, tipe, dan ukuran file dengan kontrak backend.
export const MAX_FILE_SIZE_MB = 10;
export const ACCEPTED_FILE_EXTENSIONS = ["pdf", "ai", "psd", "png", "jpg", "jpeg", "zip"];

const requiredText = (label, max) =>
  z
    .string()
    .trim()
    .min(1, `${label} wajib diisi.`)
    .max(max, `${label} maksimal ${max} karakter.`);

const optionalText = (label, max) =>
  z.string().trim().max(max, `${label} maksimal ${max} karakter.`);

const dimension = z
  .string()
  .trim()
  .transform((value) => value.replace(",", "."))
  .refine(
    (value) => value === "" || (/^\d+(\.\d+)?$/.test(value) && Number(value) > 0),
    "Dimensi harus berupa angka lebih dari 0.",
  );

// Terima "812-3456-7890", "0812…", atau "+62812…" lalu simpan sebagai +62812….
const whatsapp = z
  .string()
  .trim()
  .min(1, "Nomor WhatsApp wajib diisi.")
  .transform((value) => value.replace(/[\s-]/g, "").replace(/^(\+?62|0)/, ""))
  .refine((value) => /^8\d{7,11}$/.test(value), "Masukkan nomor WhatsApp yang valid.")
  .transform((value) => `+62${value}`);

// "5.000" berarti lima ribu (titik sebagai pemisah ribuan).
const quantity = z
  .string()
  .trim()
  .min(1, "Estimasi jumlah pesanan wajib diisi.")
  .refine(
    (value) => /^(\d+|\d{1,3}(\.\d{3})+)$/.test(value),
    "Jumlah harus berupa angka bulat.",
  )
  .transform((value) => Number(value.replaceAll(".", "")))
  .refine((value) => value > 0, "Jumlah harus lebih dari 0.");

export const getTodayValue = () => {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;

  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
};

const targetDate = z
  .string()
  .refine((value) => value === "" || value >= getTodayValue(), "Tanggal tidak boleh sudah lewat.");

const attachment = z
  .instanceof(File)
  .nullable()
  .refine(
    (file) =>
      !file || ACCEPTED_FILE_EXTENSIONS.includes(file.name.split(".").pop().toLowerCase()),
    `Format file harus ${ACCEPTED_FILE_EXTENSIONS.join(", ").toUpperCase()}.`,
  )
  .refine(
    (file) => !file || file.size <= MAX_FILE_SIZE_MB * 1024 * 1024,
    `Ukuran file maksimal ${MAX_FILE_SIZE_MB} MB.`,
  );

export const quotationSchema = z.object({
  fullName: requiredText("Nama lengkap", 100),
  companyName: requiredText("Nama perusahaan", 150),
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .pipe(z.email("Masukkan alamat email yang valid.")),
  whatsapp,
  packagingType: z.enum(["soft-box", "corrugated-box", "hard-box", "undecided"], {
    error: "Pilih jenis kemasan.",
  }),
  productName: optionalText("Nama produk", 150),
  length: dimension,
  width: dimension,
  height: dimension,
  material: z.string(),
  finishing: z.string(),
  quantity,
  targetDate,
  location: optionalText("Lokasi pengiriman", 150),
  message: optionalText("Pesan", 2000),
  artwork: attachment,
  reference: attachment,
  consent: z.literal(true, { error: "Persetujuan penggunaan data wajib dicentang." }),
});
