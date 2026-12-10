"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global GSAP ScrollTrigger choreographer across all below-the-fold sections:
 * - `[data-reveal]`: smooth staggered upward entrance
 * - `[data-parallax-img]`: subtle depth scrub inside frames
 * - `[data-grow-tile]`: vertical growth entrance on booking tiles
 */
export function MotionRevealInit() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      document
        .querySelectorAll("[data-reveal], [data-shutter]")
        .forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Section reveals driven by GSAP ScrollTrigger
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "expo.out",
            onStart: () => el.classList.add("is-revealed"),
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // 2. Subtle scrubbed image parallax inside gallery & about frames
      gsap.utils.toArray<HTMLElement>("[data-parallax-wrap]").forEach((wrap) => {
        const img = wrap.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.08,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // 3. Growing tiles choreography in Booking section
      const growTiles = gsap.utils.toArray<HTMLElement>("[data-grow-tile]");
      if (growTiles.length) {
        gsap.fromTo(
          growTiles,
          { y: 36, opacity: 0, scaleY: 0.92, transformOrigin: "bottom center" },
          {
            y: 0,
            opacity: 1,
            scaleY: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: {
              trigger: growTiles[0],
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
