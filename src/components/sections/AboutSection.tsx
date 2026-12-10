import React from "react";
import Image from "next/image";
import { DICTIONARY, type Locale } from "@/content/business";

interface AboutSectionProps {
  locale: Locale;
}

export function AboutSection({ locale }: AboutSectionProps) {
  const t = DICTIONARY[locale];

  const facts = [
    {
      label: t.about.factLocationLabel,
      value: t.about.factLocationValue,
      bg: "bg-[var(--surface-silk)]",
    },
    {
      label: t.about.factFocusLabel,
      value: t.about.factFocusValue,
      bg: "bg-[var(--surface-blush)]",
    },
    {
      label: t.about.factBookingLabel,
      value: t.about.factBookingValue,
      bg: "bg-[var(--surface-petal)]",
    },
  ];

  return (
    <section
      id="tentang"
      className="py-[var(--section-gap)]"
    >
      <div className="page-frame">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Still-Life Atelier Flatlay */}
        <div className="lg:col-span-6">
          <div data-parallax-wrap className="bg-[var(--surface-blush)] p-3.5 sm:p-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/gallery/studio-tools-flatlay.jpg"
                alt={
                  locale === "id"
                    ? "Peralatan kerja lash dan nail art di meja studio"
                    : "Precision lash tweezers and nail art brushes on travertine stone"
                }
                fill
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Narrative & Authentic Facts */}
        <div className="lg:col-span-6">
          <h2 className="text-section-h2 text-[var(--ink)]">
            {t.about.heading}
          </h2>
          <p className="mt-6 max-w-[58ch] text-body text-[var(--ink)]" data-reveal>
            {t.about.paragraph1}
          </p>
          <p className="mt-4 max-w-[58ch] text-body text-[var(--ink)]" data-reveal>
            {t.about.paragraph2}
          </p>

          {/* 3 rotating colour tiles without borders or fake stats */}
          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className={`${fact.bg} p-5`}>
                <dt className="text-caption text-[var(--ink-soft)]">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-editorial text-xl font-semibold leading-snug text-[var(--ink)]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      </div>
    </section>
  );
}
