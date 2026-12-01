import "server-only";

import nodemailer from "nodemailer";

const LOOPBACK_HOSTS = ["localhost", "127.0.0.1", "::1"];

let transporter;

function getTransporter(env) {
  transporter ??= nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    // Port 587 wajib STARTTLS agar koneksi tidak bisa diturunkan ke teks polos.
    // Pengecualian hanya untuk server SMTP uji di mesin sendiri.
    requireTLS: !env.SMTP_SECURE && !LOOPBACK_HOSTS.includes(env.SMTP_HOST),
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    // Isi email tidak boleh memuat file lokal atau URL.
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  return transporter;
}

export const sendMail = (env, message) => getTransporter(env).sendMail(message);
