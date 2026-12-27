import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Fixed, faint liquid-metal loop behind the whole site (Pexels, "3D Render", free license):
// public/media/hero-bg.*. Kept subtle by the .site-bg rules in index.css (inverted to silver in light mode).
// The <video> is prerendered without a source; the effect picks the file (phone vs desktop) and
// skips it for reduced motion or data saver, so hydration always matches.
// On the home page it waits until the 3D opening (#home) has scrolled away, so the two never run together.
export default function SiteBackground({ page }: { page: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // React never writes the muted attribute to HTML, so a hydrated prerendered video is unmuted
    // and browsers block its autoplay. Set it before playing.
    v.muted = true;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) {
      v.pause();
      v.removeAttribute("src");
      return;
    }
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const canWebm = v.canPlayType('video/webm; codecs="vp9"') !== "";
    const file = wide ? (canWebm ? "/media/hero-bg.webm" : "/media/hero-bg.mp4") : "/media/hero-bg-mobile.mp4";
    // The page swaps after a short fade, so ask whether this route has the opening, then watch the track end.
    if (page !== "home") {
      if (!v.src) v.src = file;
      v.play().catch(() => {});
      return;
    }
    let playing = false;
    const check = () => {
      const hero = document.getElementById("home");
      const covered = !hero || hero.getBoundingClientRect().bottom > window.innerHeight;
      if (covered === !playing) return;
      playing = !covered;
      if (covered) return v.pause();
      if (!v.src) v.src = file;
      v.play().catch(() => {});
    };
    v.pause();
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [reduce, page]);

  return (
    <div aria-hidden="true" className="site-bg pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-bg.webp"
      />
    </div>
  );
}
