"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// import banner1 from "@/app/asset/Banner/motherDay.webp";
import banner2 from "@/app/asset/Banner/2.webp";
import banner3 from "@/app/asset/Banner/3.webp";
import banner4 from "@/app/asset/Banner/4.webp";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const banners = [
  // { src: banner1, title: "Mother's Day Edit", caption: "Curated bouquet of best sellers" },
  { src: banner2, title: "Agaaz Series", caption: "The opening note of every story" },
  { src: banner3, title: "Crazy Deals", caption: "Limited bundles — limitless allure" },
  { src: banner4, title: "Signature Picks", caption: "Designer-inspired, Pakistan-crafted" },
];

export default function HeroBanner() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);
      if (!cards.length) return;

      // Initial 3D stacked state — cards fan slightly back from the first
      cards.forEach((card, i) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          left: "50%",
          top: "50%",
          rotate: i === 0 ? 0 : (i % 2 === 0 ? -4 : 4) + i * 0.5,
          y: i === 0 ? 0 : 22 * i,
          scale: i === 0 ? 1 : 1 - i * 0.05,
          opacity: i === 0 ? 1 : 0.6 - i * 0.1,
          zIndex: banners.length - i,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (banners.length + 0.5)}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step 1: stacked cluster -> first card snaps to fullscreen
      tl.to(
        cards[0],
        { scale: 1.05, duration: 1, ease: "power2.inOut" },
        0,
      );
      cards.slice(1).forEach((card, i) => {
        tl.to(
          card,
          { y: 14 + i * 6, scale: 0.95 - i * 0.02, duration: 1, ease: "power2.inOut" },
          0,
        );
      });

      // Step 2+: sequentially bring each next card up and out
      for (let i = 0; i < cards.length - 1; i++) {
        const current = cards[i];
        const next = cards[i + 1];
        tl.to(
          current,
          { yPercent: -150, opacity: 0, scale: 1.1, duration: 1, ease: "power2.inOut" },
          `+=0.2`,
        );
        tl.to(
          next,
          { y: 0, scale: 1, opacity: 1, rotate: 0, duration: 1, ease: "power2.inOut" },
          "<",
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
      aria-label="Hero banner stack"
    >
      <div className="absolute inset-0">
        {banners.map((b, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="absolute overflow-hidden rounded-[20px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] gpu sm:rounded-[24px] md:rounded-[28px]"
            style={{
              height: "clamp(420px, 78vh, 880px)",
              width: "min(92vw, 1280px)",
            }}
          >
            <Image
              src={b.src}
              alt={b.title}
              fill
              priority={i === 0}
              sizes="(min-width: 1280px) 1280px, 92vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-8 md:p-12">
              <div className="text-white drop-shadow-md">
                <p className="font-serif text-2xl leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
                  {b.title}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] opacity-90 sm:text-sm md:text-base">
                  {b.caption}
                </p>
              </div>
              <div className="hidden h-12 w-12 place-items-center rounded-full bg-white/90 text-ink shadow md:grid">
                <span className="text-xl">→</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination dots */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {banners.map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-ink/40" />
        ))}
      </div>
    </section>
  );
}
