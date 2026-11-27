const NOT_CONNECTED_MESSAGE =
  "Pengiriman form belum aktif, sehingga data Anda belum terkirim. Silakan hubungi kami melalui WhatsApp atau email.";

/**
 * TODO: belum ada backend. Sambungkan ke service (`_services/post-quotation-request-service.js`)
 * setelah kontrak API tersedia.
 *
 * Sampai tersambung, data TIDAK dikirim ke mana pun. Tampilan sukses hanya disimulasikan
 * di development; build production menampilkan pesan gagal agar pengunjung tidak mengira
 * permintaannya sudah diterima.
 */
export async function submitQuotationRequest() {
  if (process.env.NODE_ENV === "development") {
    return { isOk: true };
  }

  return { isOk: false, message: NOT_CONNECTED_MESSAGE };
}
