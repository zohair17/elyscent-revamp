"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import m1 from "@/app/asset/PerfumeBrandsforMenInPakistan/1-removebg-preview.png";
import m2 from "@/app/asset/PerfumeBrandsforMenInPakistan/2-removebg-preview.png";
import m3 from "@/app/asset/PerfumeBrandsforMenInPakistan/3-removebg-preview.png";
import m4 from "@/app/asset/PerfumeBrandsforMenInPakistan/4-removebg-preview.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Rounded-triangle card silhouette (apex top), viewBox 200×250 (== 4:5).
const TRIANGLE =
  "M 90.3 24.1 Q 100 0 109.7 24.1 L 190 225.9 Q 200 250 174 250 L 20 250 Q 0 250 9.7 225.9 L 90.3 24.1 Z";

const bottles = [
  { src: m1, name: "Dream", sub: "Inspired by Jannan", color: "#273972", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
  { src: m2, name: "Formel", sub: "Inspired by Office For Men", color: "#767676", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
  { src: m3, name: "Fiery Tobacco", sub: "Inspired by Mancera Red Tobacco", color: "#B77066", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
  { src: m4, name: "Dark Raven", sub: "Inspired by Black Opium", color: "#344F87", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
];

export default function MensSection() {
  const sectionRef = useRef(null);
  const topHalfRef = useRef(null);
  const bottomHalfRef = useRef(null);
  const introRef = useRef(null);
  const headingRef = useRef(null);
  const shopRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.6}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(introRef.current, { opacity: 0, scale: 0.94, duration: 0.5, ease: "power2.in" }, 0)
        .to(topHalfRef.current, { yPercent: -100, duration: 1, ease: "power3.inOut" }, 0)
        .to(bottomHalfRef.current, { yPercent: 100, duration: 1, ease: "power3.inOut" }, 0)
        .from(headingRef.current, { opacity: 0, y: -24, duration: 0.6, ease: "power2.out" }, 0.55)
        .from(cards, { opacity: 0, y: 70, duration: 0.8, stagger: 0.12, ease: "power3.out" }, 0.6)
        .from(shopRef.current, { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" }, 0.95);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
      aria-label="Best perfumes for men"
    >
      {/* Revealed layer: heading + cards */}
      <div className="absolute inset-0 z-10 flex flex-col">
        <div ref={headingRef} className="px-6 pt-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-ink/50 sm:text-xs">
            For him
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Best Perfumes for Men in Pakistan
          </h2>
        </div>

        <div className="flex flex-1 items-start justify-center px-4 pt-[7vh] sm:px-6">
          <div className="flex items-start justify-center gap-3 sm:gap-5 md:gap-7">
            {bottles.map((b, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="relative flex shrink-0 flex-col items-center text-center"
                style={{ width: "clamp(155px, 21vw, 235px)" }}
              >
                {/* Triangle card with bottle bleeding out the top */}
                <div className="relative w-full" style={{ aspectRatio: "4 / 3" }}>
                  <svg
                    viewBox="0 0 200 250"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full drop-shadow-[0_18px_35px_-15px_rgba(0,0,0,0.45)]"
                  >
                    <path d={TRIANGLE} fill={b.color} />
                  </svg>
                  <div className="pointer-events-none absolute inset-x-[-12%] -top-[12%] bottom-[1%] z-10">
                    <Image
                      src={b.src}
                      alt={b.name}
                      fill
                      sizes="(min-width: 1024px) 235px, 21vw"
                      className="object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.4)]"
                    />
                  </div>
                </div>

                {/* Label */}
                <p className="mt-3 text-base font-bold text-ink sm:text-lg">Men</p>
                <p className="mt-0.5 text-[11px] leading-tight text-ink/70 sm:text-xs">
                  {b.name} - {b.sub}
                </p>

                {/* Price */}
                <div className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-2">
                  <span className="text-xs text-ink/45 line-through sm:text-sm">{b.was}</span>
                  <span className="text-xs font-medium text-ink sm:text-sm">{b.price}</span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-[#b54234]">{b.save}</p>

                <button className="mt-2.5 inline-block border border-ink bg-white px-5 py-2 text-[9px] uppercase tracking-[0.22em] text-ink transition hover:bg-ink hover:text-bone sm:text-[10px]">
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shop men's perfume */}
      <div
        ref={shopRef}
        className="absolute inset-x-0 bottom-7 z-10 flex justify-center sm:bottom-9"
      >
        <button className="bg-ink px-9 py-3.5 text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-ink/85">
          Shop Men&apos;s Perfume
        </button>
      </div>

      {/* Tear panels — white */}
      <div ref={topHalfRef} className="absolute inset-x-0 top-0 z-20 h-1/2 bg-white">
        <div className="absolute bottom-0 left-1/2 h-px w-40 -translate-x-1/2 bg-ink/20" />
      </div>
      <div ref={bottomHalfRef} className="absolute inset-x-0 bottom-0 z-20 h-1/2 bg-white">
        <div className="absolute top-0 left-1/2 h-px w-40 -translate-x-1/2 bg-ink/20" />
      </div>

      {/* Intro text on the white panels */}
      <div ref={introRef} className="absolute inset-0 z-30 grid place-items-center px-6 text-center">
        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.45em] text-ink/50 sm:text-sm">
            For him
          </p>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Best Perfumes for
            <br />
            Men in Pakistan
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-ink/70 md:text-base">
            Cut to the bone. Heritage compositions for the modern boardroom and
            the late-night drive home.
          </p>
        </div>
      </div>
    </section>
  );
}
