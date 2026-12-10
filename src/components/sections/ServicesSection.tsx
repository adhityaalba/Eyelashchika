"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DICTIONARY,
  SERVICE_ITEMS,
  type Locale,
  type ServiceCategoryId,
  type ServiceItem,
} from "@/content/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LashSilhouetteSvg } from "@/components/ui/LashSilhouetteSvg";
import { ArrowUpRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface ServicesSectionProps {
  locale: Locale;
}

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ServiceCategoryId[] = ["eyelash", "lash-care", "nails", "spa"];

const CATEGORY_IMAGES: Record<ServiceCategoryId, string> = {
  eyelash: "/images/eyelashchika-eyelash-extensions.jpg",
  "lash-care": "/images/eyelashchika-lash-care-clean.jpg",
  nails: "/images/eyelashchika-nail-art.jpg",
  spa: "/images/eyelashchika-spa-body.jpg",
};

const INTERACTIVE_LASH_STYLES: {
  itemId: string;
  silhouette: NonNullable<ServiceItem["silhouetteKey"]>;
}[] = [
  { itemId: "natural-lash", silhouette: "natural" },
  { itemId: "doll-lash", silhouette: "doll" },
  { itemId: "cat-eyes", silhouette: "cat" },
  { itemId: "messy-lash", silhouette: "wispy" },
  { itemId: "w-lash", silhouette: "w-lash" },
  { itemId: "anime-lash", silhouette: "anime" },
  { itemId: "russian-lash", silhouette: "russian" },
];

export function ServicesSection({ locale }: ServicesSectionProps) {
  const t = DICTIONARY[locale];
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategoryId>("eyelash");
  const [selectedStyleId, setSelectedStyleId] = useState("natural-lash");
  const catalogStageRef = useRef<HTMLDivElement | null>(null);
  const catalogViewportRef = useRef<HTMLDivElement | null>(null);
  const catalogTrackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ReturnType<typeof ScrollTrigger.create> | null>(null);

  const selectedLookItem =
    SERVICE_ITEMS.find((item) => item.id === selectedStyleId) ?? SERVICE_ITEMS[0];

  useEffect(() => {
    const stage = catalogStageRef.current;
    const viewport = catalogViewportRef.current;
    const track = catalogTrackRef.current;
    if (!stage || !viewport || !track) return;

    const media = gsap.matchMedia();
    const syncCategory = (progress: number) => {
      const index = Math.round(progress * (CATEGORIES.length - 1));
      const nextCategory = CATEGORIES[index];
      setActiveCategory((current) =>
        current === nextCategory ? current : nextCategory
      );
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            id: "eyelashchika-service-catalog",
            trigger: stage,
            start: "top top+=80",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => syncCategory(self.progress),
          },
        });
        scrollTriggerRef.current = tween.scrollTrigger ?? null;
        return () => {
          scrollTriggerRef.current = null;
        };
      }
    );

    return () => media.revert();
  }, [locale]);

  const selectCategory = (category: ServiceCategoryId) => {
    const index = CATEGORIES.indexOf(category);
    const trigger = scrollTriggerRef.current;

    if (trigger) {
      const progress = index / (CATEGORIES.length - 1);
      trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
      ScrollTrigger.update();
      setActiveCategory(category);
      return;
    }

    const viewport = catalogViewportRef.current;
    if (viewport) {
      viewport.scrollTo({
        left: index * viewport.clientWidth,
        behavior: "smooth",
      });
    }
    setActiveCategory(category);
  };

  const handleCatalogSwipe = () => {
    const viewport = catalogViewportRef.current;
    if (!viewport || scrollTriggerRef.current) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const progress = viewport.scrollLeft / maxScroll;
    const index = Math.min(
      CATEGORIES.length - 1,
      Math.round(progress * (CATEGORIES.length - 1))
    );
    const nextCategory = CATEGORIES[index];
    setActiveCategory((current) =>
      current === nextCategory ? current : nextCategory
    );
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${progress})`;
    }
  };

  return (
    <section id="layanan" className="pb-[var(--section-gap)]">
      <div className="bg-[var(--surface-silk)] py-12 md:py-16">
        <div className="page-frame">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5" data-reveal>
              <p className="mb-3 text-caption font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {locale === "id" ? "Kenali siluet" : "Explore the shape"}
              </p>
              <h2 className="text-section-h2 text-[var(--ink)]">
                {t.lookFinder.heading}
              </h2>
              <p className="mt-3 max-w-[42ch] text-body text-[var(--ink-soft)]">
                {t.lookFinder.intro}
              </p>

              <div
                role="radiogroup"
                aria-label={t.lookFinder.heading}
                className="mt-6 flex flex-wrap gap-2"
              >
                {INTERACTIVE_LASH_STYLES.map(({ itemId }) => {
                  const styleObj = SERVICE_ITEMS.find((item) => item.id === itemId);
                  if (!styleObj) return null;
                  const isSelected = selectedStyleId === itemId;
                  return (
                    <motion.button
                      key={itemId}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedStyleId(itemId)}
                      className={`min-h-11 cursor-pointer rounded-full px-4 py-2 text-caption font-medium transition-colors ${
                        isSelected
                          ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                          : "bg-[var(--ground)] text-[var(--ink)] hover:bg-[var(--surface-petal)]"
                      }`}
                    >
                      {styleObj.name}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <div className="grid grid-cols-1 items-center gap-6 bg-[var(--ground)] p-5 sm:grid-cols-[1fr_auto] sm:p-7">
                <div className="flex min-h-40 items-center justify-center overflow-hidden bg-[var(--surface-blush)] px-5 py-6 text-[var(--ink)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedLookItem.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex w-full justify-center"
                    >
                      <LashSilhouetteSvg
                        variant={selectedLookItem.silhouetteKey ?? "natural"}
                        className="h-32 w-full max-w-[340px]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between gap-4 sm:min-w-48 sm:flex-col sm:items-start">
                  <div>
                    <h3 className="text-tile-h3 text-[var(--ink)]">
                      {selectedLookItem.name}
                    </h3>
                    <p className="mt-1 text-caption text-[var(--accent)]">
                      {selectedLookItem.character[locale]}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      t.lookFinder.waTemplate(selectedLookItem.name)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.lookFinder.askThisStyle}: ${selectedLookItem.name}`}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-transform hover:scale-105"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={catalogStageRef}
        className="relative flex flex-col bg-[var(--ground)] lg:h-[calc(100svh-80px)] lg:overflow-hidden"
      >
        <div className="page-frame w-full pt-12 md:pt-16 lg:pb-3 lg:pt-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-caption font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {locale === "id" ? "Menu studio" : "Studio menu"}
              </p>
              <h2 className="text-section-h2 text-[var(--ink)]">
                {t.services.heading}
              </h2>
            </div>
            <p className="max-w-[34ch] text-caption text-[var(--ink-soft)]">
              {locale === "id"
                ? "Pilih kategori untuk melihat layanan."
                : "Choose a category to explore treatments."}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.services.heading}
            className="grid grid-cols-2 gap-2 pb-2 sm:flex sm:flex-wrap"
          >
            {CATEGORIES.map((categoryId) => {
              const isActive = activeCategory === categoryId;
              const count = SERVICE_ITEMS.filter(
                (item) => item.category === categoryId
              ).length;
              return (
                <button
                  key={categoryId}
                  id={`service-tab-${categoryId}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${categoryId}`}
                  onClick={() => selectCategory(categoryId)}
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-caption font-medium transition-colors sm:px-5 ${
                    isActive
                      ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                      : "bg-[var(--surface-silk)] text-[var(--ink)] hover:bg-[var(--surface-blush)]"
                  }`}
                >
                  <span>{t.services.tabs[categoryId]}</span>
                  {count > 0 && <span className="opacity-70">{count}</span>}
                </button>
              );
            })}
          </div>
          <div className="mt-3 h-px overflow-hidden bg-[var(--surface-petal)]">
            <div
              ref={progressRef}
              className="h-full origin-left scale-x-0 bg-[var(--accent)]"
            />
          </div>
        </div>

        <div
          ref={catalogViewportRef}
          onScroll={handleCatalogSwipe}
          className="min-h-0 w-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:flex-1 lg:overflow-hidden motion-reduce:lg:overflow-x-auto"
        >
          <div ref={catalogTrackRef} className="flex w-max">
            {CATEGORIES.map((categoryId) => {
              const items = SERVICE_ITEMS.filter(
                (item) => item.category === categoryId
              );
              const categoryLabel = t.services.tabs[categoryId];
              const categoryWaUrl = buildWhatsAppUrl(
                t.services.categoryWaMessage(categoryLabel)
              );
              const imageAlt =
                locale === "id"
                  ? `Referensi visual ${categoryLabel.toLowerCase()} Eyelashchika`
                  : `${categoryLabel} reference at Eyelashchika`;

              return (
                <article
                  key={categoryId}
                  id={`service-panel-${categoryId}`}
                  role="tabpanel"
                  aria-labelledby={`service-tab-${categoryId}`}
                  className="w-screen shrink-0 snap-start lg:h-full"
                >
                  <div className="page-frame grid min-h-full grid-cols-1 items-center gap-6 py-6 sm:grid-cols-[0.9fr_1.1fr] sm:gap-8 lg:grid-cols-12 lg:gap-12 lg:py-4">
                    <div className="sm:col-span-1 lg:col-span-5">
                      <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-t-[7rem] bg-[var(--surface-blush)] sm:rounded-t-[9rem]">
                        <Image
                          src={CATEGORY_IMAGES[categoryId]}
                          alt={imageAlt}
                          fill
                          sizes="(max-width: 640px) 88vw, (max-width: 1024px) 42vw, 38vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-[var(--ground)]/95 px-5 py-3 sm:px-7 sm:py-4">
                          <span className="font-editorial text-2xl text-[var(--ink)] sm:text-3xl">
                            {categoryLabel}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-caption text-[var(--ink-soft)]">
                        {locale === "id" ? "Visual referensi gaya" : "Style reference visual"}
                      </p>
                    </div>

                    <div className="sm:col-span-1 lg:col-span-7">
                      {categoryId === "spa" ? (
                        <div className="flex min-h-64 flex-col items-start justify-center bg-[var(--surface-silk)] p-6 sm:p-8">
                          <h3 className="font-editorial text-3xl text-[var(--ink)] sm:text-4xl">
                            {categoryLabel}
                          </h3>
                          <p className="mt-2 text-body text-[var(--ink-soft)]">
                            {t.services.spaPlaceholderTitle}
                          </p>
                          <a
                            href={categoryWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-accent mt-5"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            <span>{t.services.spaAskCta}</span>
                          </a>
                        </div>
                      ) : (
                        <>
                          <ul className="divide-y divide-[var(--surface-petal)] border-y border-[var(--surface-petal)]">
                            {items.map((item) => (
                              <li
                                key={item.id}
                                className="group flex min-h-14 items-center justify-between gap-4 py-2"
                              >
                                <span className="font-editorial text-xl text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                                  {item.name}
                                </span>
                                <a
                                  href={buildWhatsAppUrl(
                                    t.services.itemWaMessage(item.name)
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${t.services.askItemCta}: ${item.name}`}
                                  className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-[var(--accent)] transition-colors hover:bg-[var(--surface-blush)]"
                                >
                                  <ArrowUpRightIcon className="h-5 w-5" />
                                </a>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                            <p className="text-caption text-[var(--ink-soft)]">
                              {locale === "id"
                                ? "Harga & slot terbaru via WhatsApp."
                                : "Ask us on WhatsApp for current prices & slots."}
                            </p>
                            <a
                              href={categoryWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-accent w-full sm:w-auto"
                            >
                              <WhatsAppIcon className="h-4 w-4" />
                              <span>{t.services.askCategoryCta}</span>
                            </a>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
