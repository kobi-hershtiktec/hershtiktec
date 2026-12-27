import React from "react";
import { ArrowLeft, WhatsappLogo } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import CaseStudy from "./CaseStudy";
import { maintenanceStudy, solutionExamples, solutionsWhatsappText } from "../solutions";
import { CTA_AUTOMATION, whatsappWith } from "../site";

// Home-page entry to the second track: automations and custom tools.
export default function Solutions() {
  return (
    <section className="px-4 py-24 sm:px-6 md:py-28 lg:px-8" aria-labelledby="solutions-heading">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="solutions-heading" className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
              מה אנחנו פותרים
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-fg-muted">
              כל עסק נתקע איפשהו: עבודה ידנית שגוזלת שעות, תוכנה שלא מתאימה, מידע שמפוזר בכמה מקומות. אנחנו בונים אפליקציה,
              מערכת או אוטומציה שפותרת בדיוק את זה.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={whatsappWith(solutionsWhatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-accent px-7 py-4 text-base font-semibold text-on-accent transition-[transform,background-color] duration-300 ease-out-expo hover:bg-accent-strong active:scale-[0.98]"
                aria-label={`${CTA_AUTOMATION}: שיחה על מערכת לעסק בוואטסאפ (נפתח בחלון חדש)`}
              >
                <WhatsappLogo size={24} weight="bold" aria-hidden="true" />
                {CTA_AUTOMATION}
              </a>
              <a
                href="/automations/"
                className="group inline-flex items-center justify-center gap-2 px-2 py-3 text-base font-medium text-fg-muted transition-colors hover:text-fg"
              >
                לכל הפרטים
                <ArrowLeft size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
              </a>
            </div>
          </Reveal>

          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {solutionExamples.map((ex, i) => (
              <Reveal as="li" key={ex.pain} delay={i * 0.06} className="border-t border-line py-7">
                <p className="text-lg font-medium text-fg">{ex.pain}</p>
                <p className="mt-2 leading-relaxed text-fg-muted">{ex.result}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <CaseStudy compact />
        </div>
        <div className="mt-8">
          <CaseStudy compact study={maintenanceStudy} />
        </div>
      </div>
    </section>
  );
}
