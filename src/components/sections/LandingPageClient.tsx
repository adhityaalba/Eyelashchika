"use client";

import React, { useEffect, useState } from "react";
import { DICTIONARY, type Locale } from "@/content/business";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { MotionRevealInit } from "@/components/motion/MotionRevealInit";
import { HeaderBar } from "@/components/sections/HeaderBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { BookingAndReviewsSection } from "@/components/sections/BookingAndReviewsSection";
import { LocationAndFooterSection } from "@/components/sections/LocationAndFooterSection";

interface LandingPageClientProps {
  initialLocale?: Locale;
}

export function LandingPageClient({
  initialLocale = "id",
}: LandingPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  // Sync locale with browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      setLocale(urlLang === "en" ? "en" : "id");
    };
    window.addEventListener("popstate", onPopState);
    if (window.location.search.includes("lang=en")) {
      queueMicrotask(() => setLocale("en"));
    }
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Keep <html lang> and document title in sync when user toggles ID/EN
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = DICTIONARY[locale].meta.title;
  }, [locale]);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "id") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", "en");
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <SmoothScrollProvider>
      <div className="min-h-dvh bg-[var(--ground)] text-[var(--ink)]">
        <MotionRevealInit />
        <HeaderBar locale={locale} onLocaleChange={handleLocaleChange} />
        <main>
          <HeroSection locale={locale} />
          <ServicesSection locale={locale} />
          <GallerySection locale={locale} />
          <AboutSection locale={locale} />
          <BookingAndReviewsSection locale={locale} />
          <LocationAndFooterSection locale={locale} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
