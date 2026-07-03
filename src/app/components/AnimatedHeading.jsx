"use client";

import { motion } from "framer-motion";

/**
 * Word-by-word reveal heading. Pass `words` as an array of { text, italic?, color? }.
 * Each word slides up from below with a stagger.
 */
export default function AnimatedHeading({
  words,
  className = "",
  as: Tag = motion.h2,
  delay = 0,
  stagger = 0.08,
  duration = 0.9,
  amount = 0.4,
}) {
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      aria-label={words.map((w) => w.text).join(" ")}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.15em]">
          <motion.span
            variants={{
              hidden: { y: "110%", opacity: 0, rotate: 4 },
              visible: {
                y: 0,
                opacity: 1,
                rotate: 0,
                transition: { duration, ease: [0.65, 0, 0.35, 1] },
              },
            }}
            className={`inline-block ${w.italic ? "italic" : ""}`}
            style={w.color ? { color: w.color } : undefined}
          >
            {w.text}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
