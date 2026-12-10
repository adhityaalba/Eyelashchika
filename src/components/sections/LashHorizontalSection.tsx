"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICE_ITEMS, DICTIONARY, type Locale } from "@/content/business";
import { SECTION_COPY } from "@/content/sections";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LashSilhouetteSvg } from "@/components/ui/LashSilhouetteSvg";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

gsap.registerPlugin(ScrollTrigger);

const TILE_BG = [
  "bg-[var(--surface-silk)]",
  "bg-[var(--surface-blush)]",
  "bg-[var(--surface-petal)]",
];

/**
 * Desktop: section pins and vertical scroll drives the lash panels sideways.
 * Mobile / reduced motion: a native swipe row with scroll-snap (no pin).
 */
export function LashHorizontalSection({ locale }: { locale: Locale }) {
  const c = SECTION_COPY[locale].lash;
  const t = DICTIONARY[locale];
  const items = SERVICE_ITEMS.filter((i) => i.category === "eyelash");
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Each silhouette draws itself in as its panel slides into view
        gsap.utils
          .toArray<HTMLElement>("[data-lash-panel]", section)
          .forEach((panel) => {
            const art = panel.querySelector("[data-lash-art]");
            if (!art) return;
            gsap.fromTo(
              art,
              { scale: 0.78, rotate: -8, opacity: 0.35 },
              {
                scale: 1,
                rotate: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: "left right",
                  end: "center center",
                  scrub: true,
                },
              }
            );
          });

        // Progress bar
        gsap.fromTo(
          "[data-lash-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="layanan"
      className="relative overflow-hidden bg-[var(--ground)]"
    >
      <div className="flex flex-col justify-center py-16 lg:h-svh lg:pt-20 lg:pb-10">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--page-margin)] pb-2 [scrollbar-width:none] lg:w-max lg:snap-none lg:gap-5 lg:overflow-visible"
        >
          {/* Intro panel */}
          <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-end pr-4 sm:w-[52vw] lg:w-[34vw] lg:pr-10">
            <h2 className="text-section-h2 text-[var(--ink)]">{c.heading}</h2>
            <p className="mt-4 text-body text-[var(--ink-soft)]">{c.sub}</p>
            <p className="mt-2 text-body text-[var(--ink-soft)]">{c.care}</p>
          </div>

          {items.map((item, i) => (
            <article
              key={item.id}
              data-lash-panel
              className="flex w-[70vw] shrink-0 snap-start flex-col sm:w-[42vw] lg:w-[24vw]"
            >
              <div
                className={`${TILE_BG[i % TILE_BG.length]} flex aspect-[4/5] max-h-[56svh] items-center justify-center p-6 text-[var(--ink)]`}
              >
                <div data-lash-art className="w-full will-change-transform">
                  <LashSilhouetteSvg
                    variant={item.silhouetteKey ?? "natural"}
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-start justify-between gap-3 px-1">
                <div>
                  <h3 className="text-tile-h3 text-[var(--ink)]">
                    {item.name}
                  </h3>
                  <p className="text-caption text-[var(--ink-soft)]">
                    {item.character[locale]}
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(t.services.itemWaMessage(item.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${c.ask}: ${item.name}`}
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent)]"
                >
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}

          <div aria-hidden="true" className="w-[4vw] shrink-0" />
        </div>

        {/* Desktop progress bar */}
        <div className="page-frame mt-8 hidden lg:block">
          <div className="h-1 w-full bg-[var(--surface-silk)]">
            <div
              data-lash-progress
              className="h-full w-full origin-left bg-[var(--accent)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
