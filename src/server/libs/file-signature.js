import "server-only";

const startsWith = (buffer, bytes, offset = 0) =>
  buffer.length >= offset + bytes.length &&
  bytes.every((byte, index) => buffer[offset + index] === byte);

const toBytes = (text) => [...text].map((char) => char.charCodeAt(0));

/** Deteksi tipe gambar dari magic bytes. Mengembalikan MIME atau `null`. */
export function detectImageType(buffer) {
  if (startsWith(buffer, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (startsWith(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (startsWith(buffer, toBytes("RIFF")) && startsWith(buffer, toBytes("WEBP"), 8)) {
    return "image/webp";
  }

  return null;
}
