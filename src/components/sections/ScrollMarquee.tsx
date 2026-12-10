"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/content/business";
import { SECTION_COPY } from "@/content/sections";

gsap.registerPlugin(ScrollTrigger);

/** Two rows of service names that slide in opposite directions, locked to the scrollbar. */
export function ScrollMarquee({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const words = SECTION_COPY[locale].marquee;
  const rowA = [...words, ...words];
  const rowB = [...words.slice().reverse(), ...words.slice().reverse()];

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const base = {
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      };
      gsap.fromTo(
        root.querySelector("[data-row-a]"),
        { xPercent: 0 },
        { xPercent: -28, ...base }
      );
      gsap.fromTo(
        root.querySelector("[data-row-b]"),
        { xPercent: -28 },
        { xPercent: 0, ...base }
      );
    });
    return () => mm.revert();
  }, []);

  const Dot = () => (
    <span className="mx-[0.35em] inline-block h-[0.18em] w-[0.18em] translate-y-[-0.2em] rounded-full bg-[var(--surface-petal)]" />
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden bg-[var(--ground)] py-12 md:py-20"
    >
      <div
        data-row-a
        className="font-editorial text-[clamp(2.6rem,7vw,6.4rem)] leading-[1.05] font-medium whitespace-nowrap text-[var(--ink)] will-change-transform"
      >
        {rowA.map((w, i) => (
          <span key={`a-${i}`}>
            {w}
            <Dot />
          </span>
        ))}
      </div>
      <div
        data-row-b
        className="font-editorial text-[clamp(2.6rem,7vw,6.4rem)] leading-[1.05] font-medium whitespace-nowrap text-[var(--accent)] will-change-transform"
      >
        {rowB.map((w, i) => (
          <span key={`b-${i}`}>
            {w}
            <Dot />
          </span>
        ))}
      </div>
    </div>
  );
}
