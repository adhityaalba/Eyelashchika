"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BUSINESS_INFO, DICTIONARY, type Locale } from "@/content/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

interface HeaderBarProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

export function HeaderBar({ locale, onLocaleChange }: HeaderBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = DICTIONARY[locale];
  const bookingUrl = buildWhatsAppUrl(t.hero.defaultWaMessage);

  const navItems = [
    { href: "#beranda", label: t.nav.home },
    { href: "#layanan", label: t.nav.services },
    { href: "#galeri", label: t.nav.gallery },
    { href: "#tentang", label: t.nav.about },
    { href: "#lokasi", label: t.nav.location },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[var(--ground)]">
      <div className="page-frame flex items-center justify-between py-3.5 md:py-4">
        {/* Brand lockup using original Chika Eyelash logo */}
        <a
          href="#beranda"
          className="inline-flex items-center gap-3 text-[var(--ink)] no-underline"
        >
          <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
            <Image
              src="/images/chika-logo.png"
              alt="Logo Chika Eyelash"
              width={88}
              height={88}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="font-editorial text-xl font-semibold tracking-tight sm:text-2xl">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-[var(--step-small)] font-medium text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: ID/EN Switcher + Always-visible WhatsApp CTA + Mobile menu toggle */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.nav.langLabel}
            className="inline-flex items-center rounded-full bg-[var(--surface-silk)] p-0.5 sm:p-1"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("id")}
              aria-pressed={locale === "id"}
              className={`min-h-[32px] min-w-[32px] cursor-pointer rounded-full px-2 text-caption font-medium transition-colors sm:min-h-[34px] sm:min-w-[38px] sm:px-2.5 ${
                locale === "id"
                  ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`min-h-[32px] min-w-[32px] cursor-pointer rounded-full px-2 text-caption font-medium transition-colors sm:min-h-[34px] sm:min-w-[38px] sm:px-2.5 ${
                locale === "en"
                  ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile compact WA icon button (never floats over content) */}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.primaryCta}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] md:hidden"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !hidden md:!inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t.nav.bookShort}</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--surface-silk)] text-[var(--ink)] lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile"
          className="bg-[var(--surface-silk)] px-[var(--page-margin)] py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center font-editorial text-2xl font-medium text-[var(--ink)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-2">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-accent w-full"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.hero.primaryCta}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
