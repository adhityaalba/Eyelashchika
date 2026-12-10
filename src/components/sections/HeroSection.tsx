"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { DICTIONARY, type Locale } from "@/content/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { HeroSilkCanvas } from "@/components/motion/HeroSilkCanvas";
import { MagneticAction } from "@/components/motion/MagneticAction";
import { WhatsAppIcon } from "@/components/ui/Icons";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  locale: Locale;
}

const COUTURE_MODES = [
  {
    id: "lash",
    primaryImage: "/images/gallery/hero-lash-macro.jpg",
    depthBackImage: "/images/gallery/studio-tools-flatlay.jpg",
    depthFrontImage: "/images/gallery/lash-russian-wispy.jpg",
    label: {
      id: "Eyelash Couture",
      en: "Eyelash Couture",
    },
    caption: {
      id: "Natural • Cat Eyes • W Lash • Anime • Russian",
      en: "Natural • Cat Eyes • W Lash • Anime • Russian",
    },
    alt: {
      id: "Tampilan makro bulu mata lentik di Eyelashchika Mojoroto",
      en: "Macro close-up of wispy eyelash extensions at Eyelashchika",
    },
  },
  {
    id: "nails",
    primaryImage: "/images/gallery/nail-art-editorial.jpg",
    depthBackImage: "/images/gallery/studio-tools-flatlay.jpg",
    depthFrontImage: "/images/gallery/nail-glitter-french.jpg",
    label: {
      id: "Nail Atelier",
      en: "Nail Atelier",
    },
    caption: {
      id: "Manicure • Full Design • Glitter • Overlay",
      en: "Manicure • Full Design • Glitter • Overlay",
    },
    alt: {
      id: "Tampilan makro nail art blush nude di Eyelashchika Mojoroto",
      en: "Macro close-up of sheer blush manicure at Eyelashchika",
    },
  },
] as const;

export function HeroSection({ locale }: HeroSectionProps) {
  const t = DICTIONARY[locale];
  const primaryWaUrl = buildWhatsAppUrl(t.hero.defaultWaMessage);

  const [activeMode, setActiveMode] = useState<"lash" | "nails">("lash");
  const currentLook =
    COUTURE_MODES.find((m) => m.id === activeMode) ?? COUTURE_MODES[0];

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backLayerRef = useRef<HTMLDivElement | null>(null);
  const mainLayerRef = useRef<HTMLDivElement | null>(null);
  const frontLayerRef = useRef<HTMLDivElement | null>(null);

  // Real-time 3D Depth Parallax driven by pointer movement (Framer Motion Springs)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 24, mass: 0.6 });

  // 3D Stage Tilt
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);

  // Multi-plane Z-Depth lateral translations (Back moves least/opposite, Main mid, Front moves fastest)
  const backX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const mainX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const mainY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const frontX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const frontY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Entrance Choreography: Clean staggered depth arrival without text collision
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.95,
          stagger: 0.1,
        },
        0.06
      )
        .fromTo(
          "[data-hero-copy]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
          },
          0.22
        )
        .fromTo(
          backLayerRef.current,
          { opacity: 0, x: -24, scale: 0.94 },
          { opacity: 1, x: 0, scale: 1, duration: 1.05 },
          0.14
        )
        .fromTo(
          mainLayerRef.current,
          { clipPath: "inset(12% 8% 12% 8%)", scale: 0.95 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
          },
          0.1
        )
        .fromTo(
          frontLayerRef.current,
          { opacity: 0, y: 26, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 1.0 },
          0.28
        );

      // 2. GSAP ScrollTrigger Multi-Plane Depth Scrub on Desktop & Mobile
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      scrollTl
        .to(
          backLayerRef.current,
          {
            yPercent: 12,
            ease: "none",
          },
          0
        )
        .to(
          mainLayerRef.current,
          {
            yPercent: -6,
            ease: "none",
          },
          0
        )
        .to(
          frontLayerRef.current,
          {
            yPercent: -22,
            ease: "none",
          },
          0
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="beranda"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-clip py-8 sm:py-12 lg:py-14"
    >
      {/* Interactive Three.js 3D Silk & Lash-Filament Atelier Background */}
      <HeroSilkCanvas />

      <div className="page-frame relative z-10">
        {/* Clean Mobile-First & Desktop-Balanced Composition — Zero Text/Image Collision */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Column 1 (Mobile Top, Desktop Left 5 cols): Structured Editorial Typography Hierarchy */}
          <div className="flex flex-col items-start lg:col-span-5">
            {/* Single Unobstructed H1 Headline (Strictly 2 lines across all viewports, no pill eyebrow above) */}
            <h1 className="text-display text-[var(--ink)]">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block will-change-transform">
                  {t.hero.titleLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block will-change-transform">
                  {t.hero.titleLine2}
                </span>
              </span>
            </h1>

            {/* Calm, Readable Supporting Paragraph right beneath Headline */}
            <p
              data-hero-copy
              className="mt-4 max-w-[36ch] text-body text-[var(--ink-soft)]"
            >
              {t.hero.description}
            </p>

            {/* Clear Thumb-Friendly Action Row */}
            <div
              data-hero-copy
              className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <MagneticAction
                href={primaryWaUrl}
                external
                className="btn-accent w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.hero.primaryCta}</span>
              </MagneticAction>

              <MagneticAction
                href="#layanan"
                className="btn-primary w-full sm:w-auto"
              >
                <span>{t.hero.secondaryCta}</span>
              </MagneticAction>
            </div>
          </div>

          {/* Column 2 (Mobile Bottom, Desktop Right 7 cols): 3-Plane Interactive 3D Depth Diorama Stage */}
          <div
            ref={stageRef}
            className="relative lg:col-span-7"
            style={{ perspective: "1200px" }}
          >
            {/* Mode Switcher cleanly anchored above the 3D Diorama */}
            <div
              data-hero-copy
              className="mb-4 flex items-center justify-between gap-3 sm:justify-end"
            >
              <div
                role="tablist"
                aria-label={
                  locale === "id"
                    ? "Pratinjau fokus layanan"
                    : "Service focus preview"
                }
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--ground)] p-1 sm:w-auto"
              >
                {COUTURE_MODES.map((mode) => {
                  const active = activeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveMode(mode.id)}
                      className={`min-h-[40px] flex-1 cursor-pointer rounded-full px-4 py-1.5 text-caption font-medium transition-colors sm:flex-initial ${
                        active
                          ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                          : "text-[var(--ink)] hover:bg-[var(--surface-blush)]"
                      }`}
                    >
                      {mode.label[locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D Perspective Stage Container (No text ever sits behind or collides with these planes) */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative mx-auto w-full max-w-[560px] py-3 sm:py-6 lg:max-w-none"
            >
              {/* Z-PLANE 1 (Deep Background Layer — Atelier Tools Flatlay, recessed left-top) */}
              <motion.div
                ref={backLayerRef}
                style={{ x: backX, y: backY }}
                className="pointer-events-none absolute top-0 left-0 z-0 hidden w-[46%] bg-[var(--surface-silk)] p-2 sm:block"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden opacity-85">
                  <Image
                    src={currentLook.depthBackImage}
                    alt=""
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Z-PLANE 2 (Mid Focal Stage — Dominant Arch-Topped Couture Portal) */}
              <motion.div
                ref={mainLayerRef}
                style={{ x: mainX, y: mainY }}
                className="relative z-10 mx-auto w-full bg-[var(--ground)] p-3 sm:w-[70%] sm:p-4"
              >
                <div className="relative aspect-[4/5] max-h-[52svh] w-full overflow-hidden rounded-t-[160px] bg-[var(--surface-blush)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentLook.primaryImage}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{
                        duration: 0.55,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentLook.primaryImage}
                        alt={currentLook.alt[locale]}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 62vw, 38vw"
                        className="object-cover"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Clean Caption Strip inside the mat frame — sufficient right clearance so Z-Plane 3 never touches text */}
                <div className="mt-3 pr-24 pl-1 sm:pr-28">
                  <span className="text-tile-h3 text-[var(--ink)]">
                    {currentLook.label[locale]}
                  </span>
                </div>
              </motion.div>

              {/* Z-PLANE 3 (Foreground Floating Macro Detail — Closer to viewer, shifts fastest) */}
              <motion.div
                ref={frontLayerRef}
                style={{ x: frontX, y: frontY }}
                className="pointer-events-none absolute right-1 bottom-12 z-20 w-[30%] max-w-[148px] bg-[var(--ground)] p-2 sm:-right-2 sm:bottom-10 sm:w-[27%] sm:p-2.5"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--surface-petal)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentLook.depthFrontImage}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{
                        duration: 0.48,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentLook.depthFrontImage}
                        alt=""
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
