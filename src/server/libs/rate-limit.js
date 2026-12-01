import "server-only";

/**
 * Limiter in-memory (jendela geser). Hanya berlaku untuk satu instance server dan
 * reset saat restart; untuk multi-instance gunakan penyimpanan bersama.
 */
export function createRateLimiter({ limit, windowMs }) {
  const hits = new Map();

  return function consume(key) {
    const now = Date.now();

    // Bersihkan entri kedaluwarsa agar Map tidak tumbuh terus.
    for (const [storedKey, times] of hits) {
      const recent = times.filter((time) => now - time < windowMs);
      if (recent.length) hits.set(storedKey, recent);
      else hits.delete(storedKey);
    }

    const times = hits.get(key) ?? [];

    if (times.length >= limit) {
      return { isAllowed: false, retryAfterSeconds: Math.ceil((times[0] + windowMs - now) / 1000) };
    }

    hits.set(key, [...times, now]);
    return { isAllowed: true };
  };
}

/**
 * Entri TERAKHIR `x-forwarded-for` adalah yang ditambahkan reverse proxy; entri awal
 * bisa dipalsukan client. Tanpa proxy, header ini tetap bisa dipalsukan, karena itu
 * endpoint juga memakai batas global.
 */
export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();

  return forwarded || request.headers.get("x-real-ip") || "unknown";
}
