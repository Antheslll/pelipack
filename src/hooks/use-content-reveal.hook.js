import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TEXT_SELECTOR = "main p, main h3";
const IMAGE_SELECTOR = "main img";

// Elemen di dalam MotionCard sudah dianimasikan bersama kartunya; elemen
// tersembunyi (display: none) dilewati agar tidak menyimpan state animasi.
const isRevealable = (element) =>
  !element.closest("[data-motion-card]") && element.getClientRects().length > 0;

function revealOnScroll(elements, from, to, duration) {
  if (!elements.length) return;

  gsap.set(elements, from);
  ScrollTrigger.batch(elements, {
    start: "top 92%",
    once: true,
    interval: 0.1,
    onEnter: (batch) =>
      gsap.to(batch, {
        ...to,
        duration,
        ease: "power3.out",
        stagger: 0.08,
        overwrite: true,
        // Transform sisa bisa membuat stacking context baru dan mengubah lapisan.
        clearProps: "transform,opacity",
      }),
  });
}

/**
 * Teks biasa (paragraf, h3) dan gambar muncul saat discroll ke area pandang.
 * Gambar yang sudah terlihat saat halaman dimuat tidak dianimasikan agar tidak
 * menunda tampilnya gambar utama (LCP). Gambar dalam wadah yang memotong
 * (overflow) juga memakai zoom-out halus. Tidak aktif jika pengguna meminta
 * pengurangan gerak.
 */
export function useContentReveal() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const matchMedia = gsap.matchMedia();
    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      const texts = [...document.querySelectorAll(TEXT_SELECTOR)].filter(isRevealable);
      revealOnScroll(texts, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.8);

      const images = [...document.querySelectorAll(IMAGE_SELECTOR)]
        .filter(isRevealable)
        .filter((image) => image.getBoundingClientRect().top >= window.innerHeight);
      const isClipped = (image) => getComputedStyle(image.parentElement).overflow !== "visible";

      revealOnScroll(
        images.filter(isClipped),
        { opacity: 0, scale: 1.12 },
        { opacity: 1, scale: 1 },
        1.2,
      );
      revealOnScroll(
        images.filter((image) => !isClipped(image)),
        { opacity: 0 },
        { opacity: 1 },
        1.2,
      );
    });

    return () => matchMedia.revert();
  }, [pathname]);
}
