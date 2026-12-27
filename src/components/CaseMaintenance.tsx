import React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import PageHeader from "./PageHeader";
import Reveal from "./Reveal";
import CtaBand from "./CtaBand";
import PhoneFrame from "./PhoneFrame";
import { Shot } from "./CaseFruit";
import { maintenanceStudy as study } from "../solutions";
import { responsive } from "../img";

// Case study: maintenance requests and spending approvals.
// The screens are illustrations recreated with invented data.

const steps = [
  { title: "מדווחים", body: "פותחים בקשה מהנייד, עם תמונות ותאריך יעד." },
  { title: "מאשרים", body: "מנהל האחזקה בודק ומעביר לחברת האחזקה." },
  { title: "מקבלים הצעה", body: "חברת האחזקה מזינה מחיר ישר לתוך הבקשה." },
  { title: "מאשרים עלות", body: "סכום גבוה עובר לבד לדרג הבא. נמוך מאושר במקום." },
  { title: "מבצעים", body: "מי שפתח את הבקשה מאשר שהעבודה באמת נעשתה." },
  { title: "סוגרים", body: "החשבון החודשי מושווה לעבודות שאושרו." },
];

const extras = [
  { title: "תקלה שחזרה", body: "פותחים מחדש את אותה בקשה כתיקון באחריות, בלי לשלם פעמיים." },
  { title: "שינוי מחיר", body: "המחיר עלה באמצע העבודה? השינוי חוזר לאישור לפני שממשיכים." },
  { title: "תקציב בזמן אמת", body: "רואים כמה שולם, כמה כבר אושר וכמה נשאר עד סוף השנה." },
];

export default function CaseMaintenance() {
  return (
    <>
      <section className="px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:px-8" aria-labelledby="case-heading">
        <div className="mx-auto max-w-7xl">
          <a href="/portfolio/" className="group mb-10 inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg">
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            חזרה לתיק העבודות
          </a>
          <PageHeader
            id="case-heading"
            title={study.title}
            intro="אפליקציה אחת שמחברת את מי שמדווח, את מי שמאשר ואת חברת האחזקה, וכולם יודעים בכל רגע איפה כל בקשה עומדת."
          />
          <Reveal delay={0.1} className="mt-14">
            <Shot priority host="הדגמה" img="maintenance-dashboard" sizes="(min-width: 1280px) 1216px, 100vw" alt={study.imgAlt} />
            <p className="mt-3 text-sm text-fg-subtle">המסכים בעמוד הם הדמיה של המערכת עם נתונים מומצאים, כדי לשמור על פרטיות הלקוח.</p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-8" aria-labelledby="case-problem">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-16 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <h2 id="case-problem" className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
              הבעיה
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="space-y-5 text-lg leading-relaxed text-fg-muted md:col-span-7">
            <p>{study.before}</p>
            <p>כשאין מקום אחד שמרכז הכול, קשה לדעת מה תקוע, אצל מי, וכמה כסף כבר התחייבתם להוציא.</p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-8" aria-labelledby="case-steps">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 id="case-steps" className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
              המסלול של כל בקשה
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 0.06} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-8" aria-labelledby="case-approve">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="case-approve" className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">
              מאשרים הוצאה עם כל המידע מול העיניים
            </h2>
            <p className="mt-4 leading-relaxed text-fg-muted">
              ההצעה, יתרת התקציב וכל מה שקרה עד עכשיו נמצאים במסך אחד. לכל תפקיד יש תצוגה משלו, וכל אחד רואה רק את מה שנוגע לו.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Shot host="הדגמה" img="maintenance-request" sizes="(min-width: 1024px) 56vw, 100vw" alt="הדמיה של מסך בקשה: הצעת מחיר, יתרת תקציב, כפתורי אישור והיסטוריה" />
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-8" aria-labelledby="case-mobile">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <h2 id="case-mobile" className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">
              עובד מהנייד, ישר מהשטח
            </h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-fg-muted">
              נפתח מהדפדפן ונשמר במסך הבית כמו אפליקציה. כשבקשה מחכה למישהו, הוא מקבל התראה לנייד. ואם היא נתקעת, המערכת מזכירה לבד.
            </p>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {extras.map((x) => (
                <div key={x.title} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-fg">{x.title}</dt>
                  <dd className="leading-relaxed text-fg-muted">{x.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5">
            <PhoneFrame className="mx-auto w-[62%] max-w-[270px]">
              <img
                {...responsive("maintenance-mobile", "260px")}
                width={780}
                height={1688}
                alt="הדמיה של המערכת בנייד: כפתור דיווח ורשימת בקשות עם פס התקדמות"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </PhoneFrame>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
