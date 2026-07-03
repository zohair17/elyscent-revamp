"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedHeading from "./AnimatedHeading";

import testerBox from "@/app/asset/HowToPick/testerbox1.webp";
import bestBox from "@/app/asset/BestPerfumeInPakistan/salsa03.webp";

const steps = [
  {
    no: "01",
    title: "Identify the notes that move you",
    body: "Fresh, floral, woody, sweet, spicy — try our note quiz to pinpoint your family.",
  },
  {
    no: "02",
    title: "Read the inspirations",
    body: "Each Elyscents fragrance lists the original it's inspired by, so you know the territory.",
  },
  {
    no: "03",
    title: "Order the Tester Box",
    body: "Six discovery vials reach you in two days. Wear before committing to the 50ml flacon.",
  },
  {
    no: "04",
    title: "Lock in your signature",
    body: "Loved a tester? Get Rs 500 off your full-size when you upgrade within 30 days.",
  },
];

export default function HowToPick() {
  const trackRef = useRef(null);
  const { scrollYProgress: trackProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 30%"],
  });
  const lineScale = useTransform(trackProgress, [0, 1], [0, 1]);

  return (
    <section
      className="relative w-full overflow-hidden bg-white px-6 py-28 md:px-10 md:py-40 lg:py-48"
      aria-label="How to pick"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 md:mb-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center gap-3"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: "left" }}
              className="block h-px w-12 bg-champagne md:w-20"
            />
            <span className="text-[10px] uppercase tracking-[0.4em] text-champagne md:text-xs">
              The Elyscents method
            </span>
          </motion.div>

          <AnimatedHeading
            className="whitespace-nowrap font-serif text-[7vw] leading-[1.02] tracking-tight text-ink md:text-5xl lg:text-6xl"
            stagger={0.07}
            words={[
              { text: "How" },
              { text: "to" },
              { text: "Pick" },
              { text: "the" },
              { text: "Right" },
              { text: "Perfume", italic: true },
              { text: "Online" },
            ]}
          />
        </div>

        {/* Vertical step track */}
        <div ref={trackRef} className="relative">

        </div>

        {/* Two CTA cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <CtaCard
            title="Not sure where to start?"
            body="Start by identifying what kind of scents you enjoy. Fresh, floral, woody, sweet, or spicy. Then look at what inspired each of Elyscent's perfumes. If you have smelled the original and liked it, our version is a reliable starting point. Reading our customer reviews also helps. And if you are still unsure, the Tester Box is the smartest first buy."
            cta="Try our tester box"
            image={testerBox}
            tone="light"
            delay={0}
          />
          <CtaCard
            title="Best perfume at a price you'll love"
            body="Designer-inspired fragrances priced for everyday wear. A soft floor for her. A deep oud for him."
            cta="Shop our full collection"
            image={bestBox}
            tone="dark"
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}

function CtaCard({ title, body, cta, image, tone = "light", delay = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  const isDark = tone === "dark";
  const titleWords = title.split(" ").map((t) => ({ text: t }));

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay, ease: [0.65, 0, 0.35, 1] }}
      className={`group relative overflow-hidden rounded-2xl p-7 md:p-10 ${
        isDark
          ? "bg-ink text-bone"
          : "border border-ink/10 bg-white text-ink"
      }`}
    >
      {/* Soft moving spotlight */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: delay + 0.3 }}
        className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full blur-3xl"
        style={{
          background: isDark
            ? "radial-gradient(closest-side, rgba(201,168,106,0.25), transparent)"
            : "radial-gradient(closest-side, rgba(214,165,160,0.4), transparent)",
        }}
      />

      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
        <div>
          <AnimatedHeading
            className={`font-serif text-2xl leading-tight md:text-3xl ${
              isDark ? "text-bone" : "text-ink"
            }`}
            stagger={0.06}
            duration={0.7}
            amount={0.3}
            words={titleWords}
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: delay + 0.5 }}
            className={`mt-3 text-sm leading-relaxed ${
              isDark ? "text-bone/70" : "text-ink/65"
            }`}
          >
            {body}
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: delay + 0.65 }}
            className={`mt-6 rounded-full px-6 py-3 text-[11px] uppercase tracking-[0.3em] transition md:px-7 ${
              isDark
                ? "bg-bone text-ink hover:bg-white"
                : "bg-ink text-bone hover:bg-ink/85"
            }`}
          >
            {cta}
          </motion.button>
        </div>
        <motion.div
          style={{ y: imgY }}
          className="relative aspect-square overflow-hidden rounded-xl bg-bone/10"
        >
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 768px) 280px, 80vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
