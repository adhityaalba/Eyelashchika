import React from "react";
import { BUSINESS_INFO, DICTIONARY, type Locale } from "@/content/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowUpRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface BookingAndReviewsSectionProps {
  locale: Locale;
}

export function BookingAndReviewsSection({
  locale,
}: BookingAndReviewsSectionProps) {
  const t = DICTIONARY[locale];
  const bookingUrl = buildWhatsAppUrl(t.hero.defaultWaMessage);

  // Blueprint "Tiles that grow": order carried by growing height & colour step, no "01/02/03" numbering
  const stepStyles = [
    {
      bg: "bg-[var(--surface-silk)]",
      heightClass: "lg:min-h-[210px]",
      colClass: "lg:col-span-3",
    },
    {
      bg: "bg-[var(--surface-blush)]",
      heightClass: "lg:min-h-[270px]",
      colClass: "lg:col-span-4",
    },
    {
      bg: "bg-[var(--surface-petal)]",
      heightClass: "lg:min-h-[330px]",
      colClass: "lg:col-span-5",
    },
  ];

  return (
    <section className="pb-[var(--section-gap)]">
      {/* Part A: Cara Booking (Tiles That Grow Blueprint) */}
      <div className="page-frame">
        <div className="max-w-[54ch]" data-reveal>
          <h2 className="text-section-h2 text-[var(--ink)]">
            {t.booking.heading}
          </h2>
          <p className="mt-4 text-body text-[var(--ink)]">
            {t.booking.intro}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
          {t.booking.steps.map((step, index) => {
            const cfg = stepStyles[index];
            return (
              <li
                key={step.title}
                data-grow-tile
                className={`${cfg.colClass} flex flex-col`}
              >
                <div
                  className={`${cfg.bg} ${cfg.heightClass} flex flex-col justify-end p-7 sm:p-8`}
                >
                  <h3 className="text-tile-h3 text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-body text-[var(--ink)]">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Appointment Coupon / Etiquette Card ("Max telat 30 mnt" honest reminder) */}
        <div
          className="coupon-card mt-10 grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12"
          data-reveal
        >
          <div className="lg:col-span-7">
            <h3 className="text-tile-h3 text-[var(--ink)]">
              {t.booking.reminderTitle}
            </h3>
            <p className="mt-2.5 max-w-[60ch] text-body text-[var(--ink)]">
              {t.booking.reminderBody}
            </p>
          </div>
          <div className="flex lg:col-span-5 lg:justify-end">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.booking.ctaButton}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Part B: Ulasan Google Maps (Printed Card Blueprint — no fabricated quotes) */}
      <div className="mt-24 bg-[var(--night-ink)] py-20 text-[var(--night-text)] md:py-24">
        <div className="page-frame">
          <div className="mx-auto max-w-3xl bg-[var(--ground)] p-8 text-[var(--ink)] sm:p-12 md:-rotate-1">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <h2 className="text-section-h2 text-[var(--ink)]">
                  {t.reviews.heading}
                </h2>
                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="font-editorial text-6xl font-semibold leading-none text-[var(--accent)]">
                    {locale === "id"
                      ? BUSINESS_INFO.ratingSnapshot.score
                      : BUSINESS_INFO.ratingSnapshot.scoreEn}
                  </span>
                  <span className="text-tile-h3 text-[var(--ink-soft)]">
                    / 5
                  </span>
                </div>
                <p className="mt-2 text-caption font-medium text-[var(--ink)]">
                  {t.reviews.ratingCaption}
                </p>
              </div>

              <div className="md:col-span-6">
                <p className="max-w-[56ch] text-body text-[var(--ink)]">
                  {t.reviews.disclaimer}
                </p>
                <div className="mt-6">
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>{t.reviews.mapsReviewCta}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
