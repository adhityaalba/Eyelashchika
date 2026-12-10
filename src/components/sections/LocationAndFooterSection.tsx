import React from "react";
import Image from "next/image";
import { BUSINESS_INFO, DICTIONARY, type Locale } from "@/content/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  ArrowUpRightIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

interface LocationAndFooterSectionProps {
  locale: Locale;
}

export function LocationAndFooterSection({
  locale,
}: LocationAndFooterSectionProps) {
  const t = DICTIONARY[locale];
  const primaryWaUrl = buildWhatsAppUrl(t.hero.defaultWaMessage);
  const hoursWaUrl = buildWhatsAppUrl(t.location.hoursWaMessage);

  return (
    <>
      {/* Lokasi & Kontak */}
      <section id="lokasi" className="page-frame pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Address & Direct Channels */}
          <div className="bg-[var(--surface-silk)] p-8 sm:p-11 lg:col-span-7" data-reveal>
            <h2 className="text-section-h2 text-[var(--ink)]">
              {t.location.heading}
            </h2>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-caption font-medium text-[var(--ink-soft)]">
                  {t.location.addressLabel}
                </dt>
                <dd className="mt-1.5 text-tile-h3 text-[var(--ink)]">
                  {BUSINESS_INFO.address}
                </dd>
                <dd className="mt-1 text-caption text-[var(--ink-soft)]">
                  {t.location.plusCodeLabel}: {BUSINESS_INFO.plusCode}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
                <div>
                  <dt className="text-caption font-medium text-[var(--ink-soft)]">
                    {t.location.whatsappLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={primaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 font-editorial text-2xl font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>{BUSINESS_INFO.whatsappDisplay}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-caption font-medium text-[var(--ink-soft)]">
                    {t.location.instagramLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 font-editorial text-2xl font-semibold text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                    >
                      <InstagramIcon className="h-5 w-5" />
                      <span>{BUSINESS_INFO.instagramHandle}</span>
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MapPinIcon className="h-4 w-4" />
                <span>{t.location.openMapsCta}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Operating Hours Area (Honest placeholder ready to edit) */}
          <div
            className="flex flex-col justify-between bg-[var(--surface-blush)] p-8 sm:p-11 lg:col-span-5"
            data-reveal
          >
            <div>
              <h3 className="text-tile-h3 text-[var(--ink)]">
                {t.location.hoursLabel}
              </h3>

              {BUSINESS_INFO.operatingHoursConfirmed ? (
                <p className="mt-4 font-editorial text-3xl font-semibold text-[var(--ink)]">
                  {BUSINESS_INFO.operatingHoursConfirmed}
                </p>
              ) : (
                <p className="mt-4 text-body text-[var(--ink)]">
                  {t.location.hoursPlaceholder}
                </p>
              )}
            </div>

            <div className="mt-8">
              <a
                href={hoursWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.location.chatHoursCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Postcard Back Footer (Blueprint: The back of the card) */}
      <footer className="bg-[var(--surface-petal)] py-14 md:py-16">
        <div className="page-frame">
          <div className="bg-[var(--ground)] p-8 sm:p-12">
            <div className="grid grid-cols-1 items-start justify-between gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-editorial text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
                  {BUSINESS_INFO.name}
                </p>
                <p className="mt-3 max-w-[44ch] text-body text-[var(--ink)]">
                  {t.footer.tagline}
                </p>
              </div>

              {/* Postcard Stamp & Quick Links */}
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row md:col-span-5 md:justify-end">
                <ul className="space-y-2.5 text-body">
                  <li>
                    <a
                      href={primaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                    >
                      WhatsApp {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                    >
                      Instagram {BUSINESS_INFO.instagramHandle}
                    </a>
                  </li>
                  <li>
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                    >
                      Google Maps Mojoroto
                    </a>
                  </li>
                </ul>

                {/* Stamp frame holding the Chika Eyelash mark */}
                <div className="shrink-0 bg-[var(--surface-blush)] p-2">
                  <div className="flex h-20 w-20 items-center justify-center bg-white p-1.5">
                    <Image
                      src="/images/chika-logo.png"
                      alt="Cap identitas Chika Eyelash"
                      width={80}
                      height={80}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-10 text-caption text-[var(--ink-soft)]">
              © 2026 {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
