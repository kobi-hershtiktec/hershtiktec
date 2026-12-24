import React from "react";
import { ArrowLeft, WhatsappLogo } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { CTA_CONTACT, EASE, WHATSAPP_URL } from "../site";
import { introAllowed } from "../intro";
import { imgUrl } from "../img";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce || !introAllowed() ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-4rem)] items-end px-4 pb-16 pt-24 sm:px-6 md:pb-24 lg:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.a
          href="/about/"
          {...rise(0)}
          className="inline-flex items-center gap-3 rounded-full border border-line-strong bg-ink-2/60 py-1.5 pe-4 ps-1.5 text-sm text-fg-muted backdrop-blur transition-colors hover:text-fg"
        >
          <img src={imgUrl("kobi", 96)} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
          פתרונות טכנולוגיים לעסקים, בהובלת קובי הרשטיק
        </motion.a>

        <motion.h1
          id="hero-heading"
          {...rise(0.08)}
          className="mt-7 max-w-[16ch] md:max-w-none text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-fg sm:text-6xl lg:text-[4.6rem]"
        >
          מה שנתקע בעסק,
          <span className="block text-accent">אנחנו פותרים בטכנולוגיה.</span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-fg-muted md:text-xl">
          אפליקציות, מערכות ואתרים שנבנים בדיוק לאיך שהעסק שלכם עובד. מספרים לנו מה לא עובד, ואנחנו בונים את הפתרון.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-accent px-7 py-4 text-base font-semibold text-on-accent transition-[transform,background-color] duration-300 ease-out-expo hover:bg-accent-strong active:scale-[0.98]"
            aria-label={`${CTA_CONTACT} בוואטסאפ (נפתח בחלון חדש)`}
          >
            <WhatsappLogo size={24} weight="bold" aria-hidden="true" className="shrink-0" />
            {CTA_CONTACT}
          </a>
          <a
            href="#solutions-heading"
            className="group inline-flex items-center justify-center gap-2 whitespace-nowrap px-2 py-3 text-base font-medium text-fg transition-colors hover:text-accent"
          >
            מה אנחנו פותרים
            <ArrowLeft size={18} className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-1" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
