import React, { useEffect, useRef } from "react";
import { ArrowDown, ArrowLeft, WhatsappLogo } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { CTA_CONTACT, WHATSAPP_URL } from "../site";
import { imgUrl } from "../img";

function ContactButton() {
  return (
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
  );
}

// Scroll-driven 3D opening (src/hero3d): office mess is pulled into a phone and an app rises out.
// The markup is the same with and without motion; the .hero-* rules in index.css switch to a still
// picture for reduced motion, and data-static does the same for data saver or missing WebGL.
export default function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current;
    if (!s || reduce) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) {
      s.dataset.static = "";
      return;
    }
    let gone = false;
    let stop: (() => void) | undefined;
    import("../hero3d/start")
      .then((m) => (gone ? undefined : m.startHero(s, host.current, intro.current, end.current, hint.current)))
      .then((fn) => {
        if (gone) fn?.();
        else stop = fn;
      })
      .catch(() => {
        s.dataset.static = "";
      });
    return () => {
      gone = true;
      stop?.();
    };
  }, [reduce]);

  return (
    <section ref={section} id="home" className="hero-track relative -mt-16 bg-ink" aria-labelledby="hero-heading">
      <div className="hero-stage">
        <div ref={host} className="hero-canvas" aria-hidden="true" />
        <img src="/media/hero-still.webp" alt="" width={953} height={897} loading="lazy" className="hero-still" />
        <div className="hero-veil" aria-hidden="true" />

        <div ref={intro} className="hero-copy">
          <div className="mx-auto w-full max-w-7xl">
            <a
              href="/about/"
              className="mb-7 hidden items-center gap-3 rounded-full border border-line-strong bg-ink-2/60 py-1.5 pe-4 ps-1.5 text-sm text-fg-muted backdrop-blur transition-colors hover:text-fg md:inline-flex"
            >
              <img src={imgUrl("kobi", 96)} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
              אפליקציות ומערכות לעסקים, בהובלת קובי הרשטיק
            </a>
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.1vw,4.7rem)] font-semibold leading-[1.08] tracking-tight text-fg"
            >
              מה שנתקע בעסק,
              <span className="block text-accent">אנחנו פותרים בטכנולוגיה.</span>
            </h1>
            <p className="mt-4 max-w-[36ch] text-lg leading-relaxed text-fg-muted md:mt-6 md:text-xl">
              אפליקציות ומערכות שנבנות בדיוק לפי הדרך שבה העסק שלכם עובד.
            </p>
            <div className="mt-6 flex items-center gap-6 md:mt-9">
              <ContactButton />
              <a
                href="#solutions-heading"
                className="group hidden items-center gap-2 whitespace-nowrap px-2 py-3 text-base font-medium text-fg transition-colors hover:text-accent md:inline-flex"
              >
                מה אנחנו פותרים
                <ArrowLeft size={18} className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div ref={end} className="hero-copy hero-end">
          <div className="mx-auto w-full max-w-7xl">
            <h2 className="text-[clamp(2.2rem,3.9vw,3.7rem)] font-semibold leading-[1.08] tracking-tight text-fg">
              נכנס בלגן.
              <span className="block text-accent">יוצאת אפליקציה.</span>
            </h2>
            <p className="mt-4 max-w-[30ch] text-lg leading-relaxed text-fg-muted md:mt-6 md:text-xl">
              כל פתק, הודעה וקובץ מוצאים את המקום שלהם, במערכת אחת שנבנית לעסק שלכם.
            </p>
            <div className="mt-9 hidden md:block">
              <ContactButton />
            </div>
          </div>
        </div>

        <div ref={hint} className="hero-hint" aria-hidden="true">
          גוללים למטה
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  );
}
