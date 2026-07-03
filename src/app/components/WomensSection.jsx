"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import w1 from "@/app/asset/Women/1-removebg-preview.png";
import w2 from "@/app/asset/Women/2-removebg-preview.png";
import w3 from "@/app/asset/Women/3-removebg-preview.png";
import w4 from "@/app/asset/Women/4-removebg-preview.png";
import petal1 from "@/app/asset/Women/pink_rose-removebg-preview.png";
import petal2 from "@/app/asset/Women/dark_purple_rose-removebg-preview.png";
import petal3 from "@/app/asset/Women/light_pink-removebg-preview.png";
import petal4 from "@/app/asset/Women/images-removebg-preview.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const bottles = [
  { src: w1, petal: petal1, name: "Rosy Blossom", sub: "Inspired by Gucci Flora", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
  { src: w2, petal: petal3, name: "Flora Fantasy", sub: "Inspired by J'adore", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
  { src: w3, petal: petal2, name: "Berry Grace", sub: "Inspired by Burberry Her", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
  { src: w4, petal: petal4, name: "Mystic Pulse", sub: "Inspired by Gucci Flora", was: "Rs 2,000.00", price: "Rs 1,899.00", save: "Save Rs.101.00" },
];

export default function WomensSection() {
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

      // Tear the pink panels apart and fade the intro.
      tl.to(introRef.current, { opacity: 0, scale: 0.94, duration: 0.5, ease: "power2.in" }, 0)
        .to(topHalfRef.current, { yPercent: -100, duration: 1, ease: "power3.inOut" }, 0)
        .to(bottomHalfRef.current, { yPercent: 100, duration: 1, ease: "power3.inOut" }, 0)
        // Reveal the heading + product cards beneath.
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
      aria-label="Best perfumes for women"
    >
      {/* Revealed layer: heading + cards */}
      <div className="absolute inset-0 z-10 flex flex-col">
        <div ref={headingRef} className="px-6 pt-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#b85f7e] sm:text-xs">
            For her
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Best Perfumes for <span className="text-[#b85f7e]">Women</span> in Pakistan
          </h2>
        </div>

        <div className="flex flex-1 items-start justify-center px-4 pt-4 sm:px-6">
          <div className="flex items-start justify-center gap-3 sm:gap-5 md:gap-7">
            {bottles.map((b, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="relative flex shrink-0 flex-col items-center text-center"
                style={{ width: "clamp(155px, 21vw, 235px)" }}
              >
                {/* Petals + bottle */}
                <div
                  className="relative w-full"
                  style={{ height: "clamp(220px, 30vh, 300px)" }}
                >
                  <Image
                    src={b.petal}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 235px, 21vw"
                    className="scale-[1.25] object-contain opacity-90"
                  />
                  <Image
                    src={b.src}
                    alt={b.name}
                    fill
                    sizes="(min-width: 1024px) 235px, 21vw"
                    className="relative z-10 object-contain p-2 drop-shadow-[0_18px_30px_rgba(125,40,80,0.3)]"
                  />
                </div>

                {/* Label */}
                <p className="mt-2 text-base font-bold text-ink sm:text-lg">Women</p>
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

      {/* Shop women's perfume */}
      <div
        ref={shopRef}
        className="absolute inset-x-0 bottom-7 z-10 flex justify-center sm:bottom-9"
      >
        <button className="bg-ink px-9 py-3.5 text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-ink/85">
          Shop Women&apos;s Perfume
        </button>
      </div>

      {/* Tear panels — pink */}
      <div ref={topHalfRef} className="absolute inset-x-0 top-0 z-20 h-1/2 bg-[#f3c5d6]">
        <div className="absolute bottom-0 left-1/2 h-px w-40 -translate-x-1/2 bg-[#b85f7e]/50" />
      </div>
      <div ref={bottomHalfRef} className="absolute inset-x-0 bottom-0 z-20 h-1/2 bg-[#f3c5d6]">
        <div className="absolute top-0 left-1/2 h-px w-40 -translate-x-1/2 bg-[#b85f7e]/50" />
      </div>

      {/* Intro text on the pink panels */}
      <div ref={introRef} className="absolute inset-0 z-30 grid place-items-center px-6 text-center">
        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.45em] text-[#a14467] sm:text-sm">
            For her
          </p>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Best Perfumes for
            <br />
            Women in Pakistan
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-ink/70 md:text-base">
            An editorial lookbook of floral, gourmand, and powdery compositions
            built for the modern Pakistani woman.
          </p>
        </div>
      </div>
    </section>
  );
}
