"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICE_ITEMS, DICTIONARY, type Locale } from "@/content/business";
import { SECTION_COPY } from "@/content/sections";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

gsap.registerPlugin(ScrollTrigger);

const NAIL_IMAGES = [
  {
    src: "/images/gallery/nail-art-editorial.jpg",
    alt: { id: "Kuku blush nude", en: "Sheer blush nude nails" },
  },
  {
    src: "/images/gallery/nail-glitter-french.jpg",
    alt: { id: "Ujung kuku glitter halus", en: "Subtle glitter tips" },
  },
  {
    src: "/images/gallery/studio-tools-flatlay.jpg",
    alt: { id: "Alat kerja nail art", en: "Nail art tools" },
  },
];

/** Held picture on the left, service names pass on the right (dark chapter). */
export function NailsSection({ locale }: { locale: Locale }) {
  const c = SECTION_COPY[locale].nails;
  const t = DICTIONARY[locale];
  const items = SERVICE_ITEMS.filter((i) => i.category === "nails");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-nail-row]").forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
        if (!reduce) {
          gsap.fromTo(
            row,
            { opacity: 0, x: 48 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "expo.out",
              scrollTrigger: { trigger: row, start: "top 92%", once: true },
            }
          );
        }
      });
    }, list);
    return () => ctx.revert();
  }, []);

  const img = NAIL_IMAGES[active % NAIL_IMAGES.length];
  const rows = [
    ...items.map((item) => ({
      key: item.id,
      name: item.name,
      note: item.character[locale],
      href: buildWhatsAppUrl(t.services.itemWaMessage(item.name)),
    })),
    {
      key: "spa",
      name: "Spa & Body Treatment",
      note: c.spaNote,
      href: buildWhatsAppUrl(
        t.services.categoryWaMessage("Spa & Body Treatment")
      ),
    },
  ];

  return (
    <section className="bg-[var(--night-ink)] py-[var(--section-gap)] text-[var(--night-text)]">
      <div className="page-frame grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="text-section-h2">{c.heading}</h2>
          <p className="mt-3 text-body text-[var(--surface-petal)]">{c.sub}</p>
          <div className="mt-8 bg-[var(--night-surface)] p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[4/5] lg:max-h-[58svh]">
              <AnimatePresence mode="sync">
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={img.src}
                    alt={img.alt[locale]}
                    fill
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ul ref={listRef} className="lg:col-span-7 lg:pt-24">
          {rows.map((row, i) => (
            <li key={row.key} data-nail-row>
              <a
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group flex items-center justify-between gap-4 px-4 py-5 transition-colors sm:px-6 ${
                  active === i
                    ? "bg-[var(--night-surface)]"
                    : "hover:bg-[var(--night-surface)]"
                }`}
              >
                <span className="font-editorial text-[length:var(--step-h2)] leading-[1.05] font-medium">
                  {row.name}
                </span>
                <span className="flex shrink-0 items-center gap-3 text-caption text-[var(--surface-petal)]">
                  <span className="hidden sm:inline">{row.note}</span>
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
