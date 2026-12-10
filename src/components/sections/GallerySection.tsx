"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BUSINESS_INFO,
  GALLERY_SPECIMENS,
  type Locale,
} from "@/content/business";
import { SECTION_COPY } from "@/content/sections";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";

gsap.registerPlugin(ScrollTrigger);

/** Pinned stage: photographs deal onto a stack as you scroll. Native swipe row without motion. */
export function GallerySection({ locale }: { locale: Locale }) {
  const c = SECTION_COPY[locale].gallery;
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const inquiryRef = useRef<HTMLElement | null>(null);
  const [stacked, setStacked] = useState(false);
  const inquiryText = locale === "id"
    ? "Eyelash · Nail Art · Mojoroto · "
    : "Eyelash · Nail Art · Mojoroto · ";

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(() => setStacked(true));
    }
  }, []);

  useEffect(() => {
    if (!stacked) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.7 * (cards.length - 1)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      cards.forEach((card, i) => {
        if (i === 0) return;
        const tilt = i % 2 ? 1 : -1;
        tl.fromTo(
          card,
          { yPercent: 118, rotate: 7 * tilt },
          { yPercent: 0, rotate: -2 * tilt, ease: "none" },
          i - 1
        ).to(
          cards[i - 1],
          { scale: 0.9, opacity: 0.5, ease: "none" },
          i - 1
        );
      });
      tl.fromTo(
        "[data-stack-count]",
        { width: "0%" },
        { width: "100%", ease: "none", duration: cards.length - 1 },
        0
      );
      ScrollTrigger.refresh();
    }, sectionRef);
    return () => ctx.revert();
  }, [stacked]);

  useEffect(() => {
    const inquiry = inquiryRef.current;
    const track = inquiry?.querySelector<HTMLElement>("[data-inquiry-track]");
    if (!inquiry || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      if (frame || !active) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = inquiry.getBoundingClientRect();
        const progress = gsap.utils.clamp(
          0,
          1,
          (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
        );
        const travel = Math.max(0, track.scrollWidth - inquiry.clientWidth) * 0.55;
        gsap.set(track, { x: -travel * progress });
      });
    };
    let active = true;
    let frame = 0;
    const marqueeTrigger = ScrollTrigger.create({
      trigger: inquiry,
      start: "top bottom",
      end: "bottom top",
      invalidateOnRefresh: true,
      onUpdate: () => update(),
      onRefresh: () => update(),
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.fonts?.ready.then(() => {
      if (active) update();
    });
    update();

    return () => {
      active = false;
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      marqueeTrigger.kill();
      if (frame) window.cancelAnimationFrame(frame);
      gsap.set(track, { clearProps: "transform" });
    };
  }, [locale]);

  return (
    <>
    <section
      ref={sectionRef}
      id="galeri"
      className="bg-[var(--surface-silk)]"
    >
      <div
        ref={stageRef}
        className="flex min-h-svh items-center overflow-hidden py-20 lg:pt-24 lg:pb-12"
      >
        <div className="page-frame grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-section-h2 text-[var(--ink)]">{c.heading}</h2>
            <p className="mt-3 text-body text-[var(--ink-soft)]">{c.sub}</p>
            {stacked && (
              <div className="mt-8 hidden h-1 w-40 bg-[var(--surface-petal)] lg:block">
                <div data-stack-count className="h-full bg-[var(--accent)]" />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {stacked ? (
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[min(420px,58svh)]">
                {GALLERY_SPECIMENS.map((item, i) => (
                  <figure
                    key={item.id}
                    data-stack-card
                    className="absolute inset-0 m-0 bg-[var(--ground)] p-3 will-change-transform"
                    style={{ zIndex: i + 1 }}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.title[locale]}
                        fill
                        sizes="(max-width: 1024px) 88vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
                {GALLERY_SPECIMENS.map((item) => (
                  <figure
                    key={item.id}
                    className="m-0 w-[72vw] shrink-0 snap-start bg-[var(--ground)] p-3 sm:w-[40vw] lg:w-[18vw]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.title[locale]}
                        fill
                        sizes="(max-width: 1024px) 72vw, 18vw"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
    <section
      ref={inquiryRef}
      aria-labelledby="gallery-inquiry-title"
      className="overflow-hidden bg-[var(--ground)] py-12 sm:py-16"
    >
      <div
        data-inquiry-track
        aria-hidden="true"
        className="mb-8 whitespace-nowrap font-editorial text-[clamp(2.2rem,6vw,5rem)] leading-none text-[var(--accent)] will-change-transform"
      >
        {inquiryText.repeat(4)}
      </div>
      <div className="page-frame flex flex-col items-start justify-between gap-7 border-t border-[var(--surface-petal)] pt-8 sm:flex-row sm:items-end">
        <div className="max-w-[42rem]">
          <h2 id="gallery-inquiry-title" className="text-section-h2 text-[var(--ink)]">
            {locale === "id" ? "Bicarakan gaya yang kamu inginkan." : "Let’s find a look that feels like you."}
          </h2>
          <p className="mt-3 text-body text-[var(--ink-soft)]">
            {locale === "id"
              ? "Tanya pilihan layanan dan slot terbaru langsung lewat WhatsApp."
              : "Ask about treatments and current availability on WhatsApp."}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0">
          <a
            href={buildWhatsAppUrl(locale === "id"
              ? "Halo Eyelashchika, saya ingin tanya layanan dan jadwal booking."
              : "Hello Eyelashchika, I would like to ask about your services and booking schedule.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{locale === "id" ? "Mulai chat" : "Start a chat"}</span>
          </a>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 text-body text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{locale === "id" ? "Lihat karya di Instagram" : "See work on Instagram"}</span>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
