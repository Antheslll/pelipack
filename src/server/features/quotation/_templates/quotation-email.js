import "server-only";

import { packagingTypeOptions } from "@/data/quotation-options.data";

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

/** Untuk header email: buang karakter kontrol dan pemisah baris, lalu batasi panjang. */
export const toHeaderText = (value, maxLength = 150) =>
  String(value)
    .replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, " ")
    .trim()
    .slice(0, maxLength);

const getPackagingLabel = (value) =>
  packagingTypeOptions.find((option) => option.value === value)?.label ?? value;

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(
        new Date(`${value}T00:00:00Z`),
      )
    : "";

function getSections(data) {
  const dimensions = [data.length, data.width, data.height];
  const hasDimension = dimensions.some(Boolean);

  return [
    {
      title: "Informasi Kontak",
      rows: [
        ["Nama Lengkap", data.fullName],
        ["Nama Perusahaan", data.companyName],
        ["Email", data.email],
        ["Nomor WhatsApp", data.whatsapp, `https://wa.me/${data.whatsapp.replace("+", "")}`],
      ],
    },
    {
      title: "Informasi Produk",
      rows: [
        ["Jenis Kemasan", getPackagingLabel(data.packagingType)],
        ["Nama Produk", data.productName],
        [
          "Dimensi (P × L × T)",
          hasDimension ? `${dimensions.map((value) => value || "-").join(" × ")} cm` : "",
        ],
        ["Material", data.material],
        ["Finishing", data.finishing],
      ],
    },
    {
      title: "Informasi Produksi",
      rows: [
        ["Estimasi Jumlah", `${data.quantity.toLocaleString("id-ID")} pcs`],
        ["Target Waktu", formatDate(data.targetDate)],
        ["Lokasi Pengiriman", data.location],
      ],
    },
    { title: "Detail Kebutuhan", rows: [["Pesan", data.message]] },
  ];
}

const renderText = (referenceId, sections) =>
  [
    `Permintaan Penawaran ${referenceId}`,
    ...sections.flatMap((section) => [
      "",
      section.title.toUpperCase(),
      ...section.rows.map(([label, value]) => `- ${label}: ${value || "-"}`),
    ]),
  ].join("\n");

function renderHtml(referenceId, sections) {
  const renderRow = ([label, value, href]) => {
    const text = escapeHtml(value || "-").replace(/\r?\n/g, "<br>");
    const content = href ? `<a href="${escapeHtml(href)}">${text}</a>` : text;

    return `<tr><td style="padding:6px 12px 6px 0;color:#5b6670;vertical-align:top;width:170px">${escapeHtml(label)}</td><td style="padding:6px 0;color:#1d2730;font-weight:600">${content}</td></tr>`;
  };

  const body = sections
    .map(
      (section) =>
        `<h2 style="font-size:15px;color:#1c84c4;border-bottom:1px solid #e8eef2;padding-bottom:6px;margin:24px 0 6px">${escapeHtml(section.title)}</h2><table style="width:100%;border-collapse:collapse;font-size:14px">${section.rows.map(renderRow).join("")}</table>`,
    )
    .join("");

  return `<!doctype html><html lang="id"><body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;background:#ffffff"><div style="max-width:640px"><h1 style="font-size:20px;color:#12334a;margin:0">Permintaan Penawaran Baru</h1><p style="color:#5b6670;font-size:13px;margin:6px 0 0">Referensi ${escapeHtml(referenceId)} — balas email ini untuk menghubungi pengirim.</p>${body}</div></body></html>`;
}

export function renderQuotationEmail({ referenceId, data }) {
  const sections = getSections(data);

  return {
    subject: toHeaderText(
      `[Penawaran ${referenceId}] ${data.companyName} — ${getPackagingLabel(data.packagingType)}`,
    ),
    text: renderText(referenceId, sections),
    html: renderHtml(referenceId, sections),
  };
}
