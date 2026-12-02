import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TITLE_SELECTOR = "main h1, main h2";

/**
 * Judul halaman (h1, h2) muncul saat discroll ke area pandang.
 * Dijalankan ulang di setiap pergantian halaman dan tidak aktif jika pengguna
 * meminta pengurangan gerak.
 */
export function useTitleReveal() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const matchMedia = gsap.matchMedia();
    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll(TITLE_SELECTOR).forEach((title) => {
        gsap.from(title, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          // Transform sisa bisa membuat stacking context baru dan mengubah lapisan.
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: title, start: "top 90%", once: true },
        });
      });
    });

    return () => matchMedia.revert();
  }, [pathname]);
}
