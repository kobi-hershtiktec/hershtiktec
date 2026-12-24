import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Fixed, faint liquid-metal loop behind the whole site (Pexels, "3D Render", free license):
// public/media/hero-bg.*. Kept subtle by the .site-bg rules in index.css (inverted to silver in light mode).
// The <video> is prerendered without a source; the effect picks the file (phone vs desktop) and
// skips it for reduced motion or data saver, so hydration always matches.
export default function SiteBackground() {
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
    v.src = wide ? (canWebm ? "/media/hero-bg.webm" : "/media/hero-bg.mp4") : "/media/hero-bg-mobile.mp4";
    v.play().catch(() => {});
  }, [reduce]);

  return (
    <div aria-hidden="true" className="site-bg pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        poster="/media/hero-bg.webp"
      />
    </div>
  );
}
