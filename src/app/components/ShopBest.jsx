"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import s1 from "@/app/asset/ShopTheBestPerfumesInPakistan/1.webp";
import s2 from "@/app/asset/ShopTheBestPerfumesInPakistan/2.webp";
import s3 from "@/app/asset/ShopTheBestPerfumesInPakistan/3.jpg";
import s4 from "@/app/asset/ShopTheBestPerfumesInPakistan/4.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// End-state positions — two big squares hugging the left edge,
// two hugging the right edge, leaving the centre clear for the text.
const cards = [
  { src: s1, left: "0%", top: "1%" },
  { src: s3, left: "0%", top: "51%" },
  { src: s2, right: "0%", top: "1%" },
  { src: s4, right: "0%", top: "51%" },
];

const WORDS = ["Shop", "The", "Best", "Perfumes", "In", "Pakistan"];

export default function ShopBest() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const headingRef = useRef(null);
  const blockARef = useRef(null);
  const blockBRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const els = cardsRef.current.filter(Boolean);
      const stage = stageRef.current;
      if (!els.length || !stage) return;

      // Centre-state heading hidden until the cards split.
      gsap.set(blockBRef.current, { opacity: 0 });

      // Translate that piles a card onto the left, with a fanned tilt.
      const pile = (target, i) => {
        const sr = stage.getBoundingClientRect();
        const r = target.getBoundingClientRect();
        const cardCx = r.left + r.width / 2;
        const cardCy = r.top + r.height / 2;
        const pileX = sr.left + sr.width * 0.24;
        const pileY = sr.top + sr.height * 0.46;
        return {
          x: pileX - cardCx + (i - 1.5) * 10,
          y: pileY - cardCy + (i - 1.5) * 6,
          rotate: (i - 1.5) * 9,
          scale: 0.9,
        };
      };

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

      // Cards fan out from the left pile to the 2-left / 2-right layout.
      tl.from(
        els,
        {
          x: (i, t) => pile(t, i).x,
          y: (i, t) => pile(t, i).y,
          rotate: (i, t) => pile(t, i).rotate,
          scale: 0.9,
          ease: "power2.inOut",
          duration: 1,
        },
        0,
      )
        // Heading travels from the right edge to the centre.
        .from(
          headingRef.current,
          {
            x: () => stage.getBoundingClientRect().width * 0.26,
            ease: "power2.inOut",
            duration: 1,
          },
          0,
        )
        // Cross-fade from the grouped (right) layout to the stacked (centre) one.
        .to(blockARef.current, { opacity: 0, ease: "none", duration: 0.3 }, 0.35)
        .to(blockBRef.current, { opacity: 1, ease: "none", duration: 0.3 }, 0.45);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
      aria-label="Shop the best perfume in Pakistan"
    >
      <div ref={stageRef} className="absolute inset-0">
        {/* Image stack */}
        {cards.map((c, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="absolute overflow-hidden rounded-md shadow-[0_24px_50px_-25px_rgba(0,0,0,0.45)] gpu"
            style={{
              left: c.left,
              right: c.right,
              top: c.top,
              width: "clamp(260px, 30vw, 520px)",
              aspectRatio: "1 / 1",
            }}
          >
            <Image
              src={c.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 220px, 17vw"
              className="object-cover"
            />
          </div>
        ))}

        {/* Heading anchor — GSAP only moves this point horizontally. */}
        <div ref={headingRef} className="absolute left-1/2 top-1/2 z-20">
          {/* Right state — grouped, left-aligned */}
          <div
            ref={blockARef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-left"
          >
            <h2 className="font-serif font-bold leading-[1.08] tracking-tight text-ink">
              <span className="block text-4xl sm:text-5xl md:text-6xl">Shop The Best</span>
              <span className="block text-4xl sm:text-5xl md:text-6xl">Perfumes</span>
              <span className="block text-4xl sm:text-5xl md:text-6xl">In Pakistan</span>
            </h2>
          </div>

          {/* Centre state — one word per line, left-aligned */}
          <div
            ref={blockBRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-left"
          >
            <h2 className="font-serif font-bold leading-[1.05] tracking-tight text-ink">
              {WORDS.map((w) => (
                <span
                  key={w}
                  className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  {w}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
