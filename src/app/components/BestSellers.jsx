"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import bs1 from "@/app/asset/BestSellerPerfume/1-removebg-preview.png";
import bs2 from "@/app/asset/BestSellerPerfume/2-removebg-preview.png";
import bs3 from "@/app/asset/BestSellerPerfume/3-removebg-preview.png";
import bs4 from "@/app/asset/BestSellerPerfume/4-removebg-preview.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const sellers = [
  {
    src: bs1,
    tag: "Unisex",
    name: "Royal Oud",
    sub: "",
    from: "#BD914E",
    to: "#D8BC88",
    was: "Rs 2,000.00",
    price: "Rs 1,799.00",
    save: "Save Rs.101.00",
  },
  {
    src: bs2,
    tag: "Men",
    name: "Salsa Spirit",
    sub: "Inspired by Creed Aventus",
    from: "#AF3D11",
    to: "#D17438",
    was: "Rs 2,000.00",
    price: "Rs 1,799.00",
    save: "Save Rs.101.00",
  },
  {
    src: bs3,
    tag: "Men",
    name: "Zarak",
    sub: "Inspired by Azzaro Wanted",
    from: "#0399AD",
    to: "#2775AF",
    was: "Rs 2,000.00",
    price: "Rs 1,799.00",
    save: "Save Rs.101.00",
  },
  {
    src: bs4,
    tag: "Men",
    name: "Exotic Pulse",
    sub: "Inspired by Baccarat Rouge 540",
    from: "#FDE05A",
    to: "#FEC528",
    was: "Rs 2,000.00",
    price: "Rs 1,799.00",
    save: "Save Rs.101.00",
  },
];

export default function BestSellers() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);
  const shopRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);
      const track = trackRef.current;
      if (!cards.length || !track) return;

      const prices = cards.map((c) => c.querySelector("[data-price]"));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.8}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Only the heading shows at first; it drifts up from centre to the top.
      tl.from(
        headingRef.current,
        { y: () => window.innerHeight * 0.3, duration: 2, ease: "power2.inOut" },
        0,
      )
        // Subtitle fades out as the heading rises and the cards come in.
        .to(subRef.current, { opacity: 0, duration: 0.4, ease: "power2.in" }, 0.2)
        // Cards rise in from below and fade up into their row.
        .from(
          cards,
          {
            y: 140,
            opacity: 0,
            scale: 0.92,
            duration: 1.6,
            stagger: 0.15,
            ease: "power3.out",
          },
          0.5,
        )
        // Price + CTA appear once cards are in place.
        .from(
          prices,
          { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, ease: "power2.out" },
          1.4,
        )
        .from(
          shopRef.current,
          { opacity: 0, y: 16, duration: 0.6, ease: "power2.out" },
          1.6,
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
      aria-label="Best seller perfumes"
    >
      <div className="absolute inset-0 flex flex-col">
        {/* Heading */}
        <div ref={headingRef} className="relative z-30 px-6 pt-10 text-center">
          <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-champagne sm:text-xs">
            Most loved
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-none tracking-tight text-ink sm:text-5xl md:text-6xl">
            Best Seller Perfumes
          </h2>
          <p
            ref={subRef}
            className="mx-auto mt-4 max-w-md text-sm text-ink/60 sm:text-base"
          >
            The fragrances our customers keep coming back for.
          </p>
        </div>

        {/* Cards row */}
        <div className="flex flex-1 items-start justify-center px-4 pt-[14vh] sm:px-6 md:pt-[2vh]">
          <div
            ref={trackRef}
            className="relative flex items-start justify-center gap-3 sm:gap-5 md:gap-7"
          >
            {sellers.map((s, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="relative shrink-0 gpu"
                style={{ width: "clamp(150px, 20vw, 225px)" }}
              >
                {/* Card body with bottle bleeding out the top */}
                <div
                  className="relative"
                  style={{ height: "clamp(260px, 34vh, 340px)" }}
                >
                  {/* Diamond gradient panel */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-2xl shadow-[0_22px_45px_-22px_rgba(0,0,0,0.45)]"
                    style={{
                      backgroundImage: `linear-gradient(160deg, ${s.from} 0%, ${s.to} 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-diamond opacity-70" />
                  </div>

                  {/* Bottle — half outside the top */}
                  <div className="pointer-events-none absolute inset-x-2 -top-[40%] bottom-[34%] z-10">
                    <Image
                      src={s.src}
                      alt={s.name}
                      fill
                      sizes="(min-width: 1024px) 225px, (min-width: 640px) 20vw, 150px"
                      className="object-contain object-bottom drop-shadow-[0_12px_22px_rgba(0,0,0,0.35)]"
                    />
                  </div>

                  {/* Label */}
                  <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-4 text-center">
                    <p className="text-sm font-bold text-ink sm:text-base">
                      {s.tag}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-tight text-ink/75 sm:text-[11px]">
                      {s.sub ? `${s.name} - ${s.sub}` : s.name}
                    </p>
                  </div>
                </div>

                {/* Price + CTA outside the card */}
                <div data-price className="px-1 pt-4 text-center">
                  <div className="flex flex-wrap items-baseline justify-center gap-x-2">
                    <span className="text-xs text-ink/45 line-through sm:text-sm">
                      {s.was}
                    </span>
                    <span className="text-xs font-medium text-ink sm:text-sm">
                      {s.price}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-[#b54234] sm:text-xs">
                    {s.save}
                  </p>
                  <button className="mt-2.5 inline-block border border-ink bg-white px-5 py-2 text-[9px] uppercase tracking-[0.22em] text-ink transition hover:bg-ink hover:text-bone sm:text-[10px]">
                    Add to cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shop best seller */}
      <div
        ref={shopRef}
        className="absolute inset-x-0 bottom-7 z-30 flex justify-center sm:bottom-2"
      >
        <button className="bg-ink px-9 py-3.5 text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-ink/85">
          Shop Best Seller Now
        </button>
      </div>
    </section>
  );
}
