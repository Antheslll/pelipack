import axios from "axios";

// Satu instance untuk semua panggilan API internal.
export const apiClient = axios.create({
  baseURL: "/api",
  // Lebih panjang dari batas waktu SMTP di server, agar user tidak mengirim ulang
  // saat email sebenarnya masih diproses.
  timeout: 60_000,
});
