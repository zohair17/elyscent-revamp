"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import bundle1 from "@/app/asset/PerfumeBundles/1.webp";
import bundle2 from "@/app/asset/PerfumeBundles/2.webp";
import bundle3 from "@/app/asset/PerfumeBundles/3.webp";
import bundle4 from "@/app/asset/PerfumeBundles/4.webp";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Front-to-back order of the stack (active first).
const bundles = [
  {
    src: bundle4,
    name: "Mega Deal",
    title: "6 × Mega Deal",
    price: "Rs 8,399.00",
    was: "Rs 11,400.00",
    save: "Save Rs.3,001.00",
  },
  {
    src: bundle3,
    name: "Flash Deal",
    title: "4X Perfume Bundle",
    price: "Rs 5,599.00",
    was: "Rs 7,600.00",
    save: "Save Rs.2,001.00",
  },
  {
    src: bundle2,
    name: "Triple Deal",
    title: "3X Perfume Bundle",
    price: "Rs 4,444.00",
    was: "Rs 5,700.00",
    save: "Save Rs.1,256.00",
  },
  {
    src: bundle1,
    name: "Royal Duo",
    title: "2X Perfume Bundle",
    price: "Rs 2,999.00",
    was: "Rs 3,800.00",
    save: "Save Rs.801.00",
  },
];

// Position a card relative to the active one.
// pos === 0  -> front / focused
// pos  >  0  -> upcoming, fanned behind to the left
// pos  <  0  -> already seen, slid off to the right
function cardState(pos) {
  if (pos === 0) {
    return {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      opacity: 1,
      zIndex: 50,
      filter: "brightness(1)",
    };
  }
  if (pos > 0) {
    return {
      x: -(38 + pos * 30),
      y: pos * 3,
      rotate: -(3 + pos * 2.5),
      scale: Math.max(0.7, 1 - pos * 0.06),
      opacity: pos > 3 ? 0 : 1,
      zIndex: 50 - pos,
      filter: `brightness(${Math.max(0.45, 1 - pos * 0.16)})`,
    };
  }
  const ap = Math.abs(pos);
  return {
    x: 90 + (ap - 1) * 28,
    y: 0,
    rotate: 5 + ap * 2,
    scale: 0.9,
    opacity: ap === 1 ? 0.35 : 0,
    zIndex: 40 - ap,
    filter: "brightness(0.6)",
  };
}

export default function PremiumBundles() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * bundles.length}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            bundles.length - 1,
            Math.max(0, Math.floor(self.progress * bundles.length)),
          );
          setActive(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const a = bundles[active];

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col overflow-hidden bg-white"
      aria-label="Premium bundles"
    >
      {/* Section heading */}
      <div className="px-6 pt-8 text-center sm:pt-10 md:px-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-champagne sm:text-xs">
          The Collection
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-none tracking-tight text-ink sm:text-4xl md:text-5xl">
          Premium <span className="italic text-champagne">Bundles</span>
        </h2>
      </div>

      {/* Main: card stack (left) + details (right) */}
      <div className="grid flex-1 grid-cols-1 items-center gap-4 px-6 md:grid-cols-2 md:gap-8 md:px-12 lg:px-20">
        {/* Card stack */}
        <div className="relative flex h-[42vh] items-center justify-center md:h-full">
          {bundles.map((b, i) => {
            const s = cardState(i - active);
            return (
              <motion.div
                key={i}
                className="absolute overflow-hidden rounded-2xl bg-ink shadow-[0_30px_70px_-25px_rgba(0,0,0,0.55)] gpu"
                style={{
                  width: "clamp(230px, 30vw, 360px)",
                  aspectRatio: "1 / 1",
                  zIndex: s.zIndex,
                }}
                animate={{
                  x: s.x,
                  y: s.y,
                  rotate: s.rotate,
                  scale: s.scale,
                  opacity: s.opacity,
                  filter: s.filter,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
              >
                <Image
                  src={b.src}
                  alt={b.title}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 30vw, 78vw"
                  className="object-cover"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Details panel */}
        <div className="relative flex flex-col justify-center text-center md:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h3 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {a.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
                <span className="text-lg text-ink/45 line-through sm:text-xl">
                  {a.was}
                </span>
                <span className="font-serif text-2xl text-ink sm:text-3xl">
                  {a.price}
                </span>
              </div>

              <p className="mt-2 text-base font-medium text-[#b54234] sm:text-lg">
                {a.save}
              </p>

              <button className="mt-6 inline-block rounded-none border border-ink bg-bone px-10 py-3 text-[11px] uppercase tracking-[0.28em] text-ink transition hover:bg-ink hover:text-bone sm:text-xs">
                Select Perfumes
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="mt-7 flex items-center justify-center gap-2 md:justify-start">
            {bundles.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/25"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Shop all bundles */}
      <div className="flex justify-center pb-8 sm:pb-10">
        <button className="bg-ink px-10 py-3.5 text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-ink/85">
          Shop All Bundles
        </button>
      </div>
    </section>
  );
}
