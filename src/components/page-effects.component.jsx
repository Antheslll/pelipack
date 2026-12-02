"use client";

import { MotionConfig } from "motion/react";

import { useContentReveal } from "@/hooks/use-content-reveal.hook";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll.hook";
import { useTitleReveal } from "@/hooks/use-title-reveal.hook";

/**
 * Efek global: smooth scroll (Lenis), judul, teks, dan gambar muncul saat discroll (GSAP) serta
 * konfigurasi Motion yang menghormati pengurangan gerak.
 */
export function PageEffects({ children }) {
  useSmoothScroll();
  useTitleReveal();
  useContentReveal();

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
