"use client";

import { motion } from "motion/react";

const TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  aside: motion.aside,
  figure: motion.figure,
};

const ENTRANCE_EASE = [0.22, 1, 0.36, 1];

/**
 * Kartu dengan animasi masuk (Motion) saat terlihat di layar dan efek hover
 * terangkat. `index` memberi jeda bertahap antar kartu dalam satu baris.
 * Hover Motion tidak aktif di layar sentuh.
 */
export function MotionCard({
  as = "div",
  index = 0,
  isHoverable = true,
  className,
  children,
  ...props
}) {
  const Tag = TAGS[as];

  return (
    <Tag
      className={className}
      data-motion-card=""
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: ENTRANCE_EASE, delay: (index % 3) * 0.08 }}
      whileHover={isHoverable ? { y: -6, transition: { duration: 0.25 } } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
