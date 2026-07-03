"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import arrival1 from "@/app/asset/NewArrival/1.png";
import arrival2 from "@/app/asset/NewArrival/2-removebg-preview.png";
import arrival3 from "@/app/asset/NewArrival/3-removebg-preview.png";
import arrival4 from "@/app/asset/NewArrival/4-removebg-preview.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const arrivals = [
  { src: arrival1, names: "Gumaan & Yakeen", was: "Rs.8,098.00", price: "Rs.5,799.00", save: "Save Rs.2,299.00" },
  { src: arrival2, names: "Justuju & Khuwaish", was: "Rs.8,098.00", price: "Rs.5,799.00", save: "Save Rs.2,299.00" },
  { src: arrival3, names: "Umeed", was: "Rs.4,999.00", price: "Rs.3,899.00", save: "Save Rs.1,100.00" },
  { src: arrival4, names: "Manzil", was: "Rs.5,499.00", price: "Rs.4,299.00", save: "Save Rs.1,200.00" },
];

export default function NewArrivals() {
  const sectionRef = useRef(null);
  const topFrameRef = useRef(null);
  const bottomFrameRef = useRef(null);
  const titleRef = useRef(null);
  const trackRef = useRef(null);
  const itemsRef = useRef([]);
  const [active, setActive] = useState(0);
  const [centered, setCentered] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = itemsRef.current.filter(Boolean);
      const track = trackRef.current;
      if (!items.length || !track) return;

      const getSlideDistance = () =>
        track.scrollWidth - window.innerWidth + 550;

      gsap.set(track, { x: () => window.innerWidth * 0.32 });

      let lastActive = -1;
      let lastCentered = null;

      const layout = () => {
        const center = window.innerWidth / 2;
        let bestIdx = 0;
        let bestDist = Infinity;

        items.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const itemCenter = rect.left + rect.width / 2;
          const signed = center - itemCenter;
          const dist = Math.abs(signed);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
          const t = Math.max(0, 1 - dist / (window.innerWidth * 0.42));
          gsap.to(el, {
            scale: 0.78 + t * 0.32,
            rotationY: gsap.utils.clamp(-32, 32, signed * 0.05),
            z: -260 * (1 - t),
            opacity: 0.4 + t * 0.6,
            duration: 0.4,
            overwrite: "auto",
            ease: "power2.out",
          });
        });

        if (bestIdx !== lastActive) {
          lastActive = bestIdx;
          setActive(bestIdx);
        }

        const isCentered = bestDist < window.innerWidth * 0.1;
        if (isCentered !== lastCentered) {
          lastCentered = isCentered;
          setCentered(isCentered);
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 4}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: layout,
        },
      });

      tl.to(titleRef.current, { opacity: 0, y: -40, duration: 0.5, ease: "power2.in" }, 0)
        .to(topFrameRef.current, { yPercent: -100, duration: 1, ease: "power3.inOut" }, 0)
        .to(bottomFrameRef.current, { yPercent: 100, duration: 1, ease: "power3.inOut" }, 0)
        .to(
          track,
          { x: () => -getSlideDistance(), duration: 3, ease: "none" },
          0.6,
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
      aria-label="New arrivals"
    >
      {/* Split frames + title intro */}
      <div
        ref={topFrameRef}
        className="absolute inset-x-0 top-0 z-20 h-1/2 bg-white"
      >
        <div className="absolute bottom-0 left-1/2 h-px w-40 -translate-x-1/2 bg-ink/15" />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.4em] text-champagne sm:bottom-6 sm:text-[10px]">
          Fresh from the lab
        </div>
      </div>
      <div
        ref={bottomFrameRef}
        className="absolute inset-x-0 bottom-0 z-20 h-1/2 bg-white"
      >
        <div className="absolute top-0 left-1/2 h-px w-40 -translate-x-1/2 bg-ink/15" />
        <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.4em] text-champagne sm:top-6 sm:text-[10px]">
          Available now
        </div>
      </div>

      <div
        ref={titleRef}
        className="absolute inset-0 z-30 grid place-items-center px-6 text-ink"
      >
        <div className="text-center">
          <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-champagne sm:text-xs">
            Just landed
          </p>
          <h2 className="font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            New <span className="italic">Arrival</span>
          </h2>
        </div>
      </div>

      {/* 3D coverflow track */}
      <div className="absolute inset-0 z-10 flex items-center pb-[20vh]">
        <div
          ref={trackRef}
          className="flex items-center gap-10 px-6 will-change-transform sm:gap-12 md:gap-16 md:px-10"
          style={{ perspective: "1500px" }}
        >
          {arrivals.map((a, i) => {
            const isActive = i === active;
            return (
              <div
                key={i}
                ref={(el) => (itemsRef.current[i] = el)}
                className="relative shrink-0 gpu"
                style={{
                  width: "clamp(180px, 18vw, 260px)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Card */}
                <div
                  className="relative rounded-[28px] bg-[#e6e6e6] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)]"
                  style={{ height: "clamp(240px, 32vh, 320px)" }}
                >
                  {/* Bottles — half outside the top of the card */}
                  <div className="pointer-events-none absolute inset-x-4 -top-[24%] bottom-[40%]">
                    <Image
                      src={a.src}
                      alt={a.names}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 260px, 230px"
                      className="object-contain object-bottom"
                    />
                  </div>

                  {/* Names */}
                  <div className="absolute inset-x-0 bottom-0 px-4 pb-7 text-center">
                    <p className="font-serif text-xl text-ink sm:text-2xl">
                      {a.names.split(" & ").map((part, idx, arr) => (
                        <span key={idx}>
                          <span className="font-semibold">{part}</span>
                          {idx < arr.length - 1 && (
                            <span className="px-2 font-normal text-ink/50">&amp;</span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>

                {/* Price + CTA — revealed only on the centered card */}
                <div
                  className={`absolute left-1/2 top-full w-[88%] -translate-x-1/2 pt-5 text-center transition-all duration-300 ${
                    isActive && centered
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-2 opacity-0"
                  }`}
                >
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-sm text-ink/45 line-through sm:text-base">
                      {a.was}
                    </span>
                    <span className="text-base font-medium text-ink sm:text-lg">
                      {a.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#b54234]">
                    {a.save}
                  </p>
                  <button className="mt-3 inline-block border border-ink bg-white px-8 py-2.5 text-[10px] uppercase tracking-[0.26em] text-ink transition hover:bg-ink hover:text-bone sm:text-[11px]">
                    Add to cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explore new arrivals */}
      <div className="absolute inset-x-0 bottom-7 z-10 flex justify-center sm:bottom-9">
        <button className="bg-ink px-9 py-3.5 text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-ink/85">
          Explore New Arrivals
        </button>
      </div>
    </section>
  );
}
