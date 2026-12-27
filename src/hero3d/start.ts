// @ts-nocheck
// Runs the hero scene: scroll drives it, and it only renders while it is on screen.
import * as THREE from "three";
import { vortex } from "./vortex";
import { FONT } from "./textures";
import { clamp, ss } from "./util";

export async function startHero(section, host, hero, end, hint) {
  await Promise.all(
    [400, 500, 600].flatMap((w) => [document.fonts.load(`${w} 30px ${FONT}`, "אבג"), document.fonts.load(`${w} 30px ${FONT}`, "abc123")]),
  );
  const small = Math.min(innerWidth, innerHeight) < 600;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  let dpr = Math.min(devicePixelRatio, small ? 2 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  const world = vortex(renderer, small);
  const m = { x: 0, y: 0, tx: 0, ty: 0, wx: 0, wy: 99, vy: 0, on: 0 };
  let view, raf = 0, last = 0, T = 0, p = 0, slow = 0, seen = 0, visible = false, dead = false;

  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    const vh = 20 * Math.tan((17.5 * Math.PI) / 180);
    view = { h: vh, w: vh * cam.aspect, mob: cam.aspect < 0.9 };
    world.layout(view);
  };
  const theme = () => {
    const c = getComputedStyle(document.documentElement).getPropertyValue("--color-ink").trim();
    const n = parseInt(c.slice(1), 16);
    if (c.length === 7) world.setBackground(n >> 16, (n >> 8) & 255, n & 255);
  };
  const target = () => clamp(-section.getBoundingClientRect().top / Math.max(1, section.offsetHeight - host.clientHeight));
  const show = (el, a, y) => {
    el.style.opacity = a;
    el.style.transform = `translateY(${y}px)`;
    el.style.visibility = a < 0.01 ? "hidden" : "visible";
  };
  const draw = (dt) => {
    p += (target() - p) * (1 - Math.exp(-dt * 7));
    T += dt;
    const k = 1 - Math.exp(-dt * 4), py = m.y;
    m.x += (m.tx - m.x) * k;
    m.y += (m.ty - m.y) * k;
    m.vy = clamp((m.y - py) * 12, -0.5, 0.5);
    m.wx = (m.x * view.w) / 2;
    m.wy = m.on ? (m.y * view.h) / 2 : 99;
    const a = 1 - ss(0.05, 0.2, p), b = ss(0.8, 0.93, p);
    show(hero, a, (a - 1) * 50);
    show(end, b, (1 - b) * 40);
    hint.style.opacity = 1 - ss(0, 0.06, p);
    section.style.setProperty("--veil", a);
    world.update(p, T, m, cam);
    renderer.render(world.scene, cam);
  };
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    draw(dt);
    // Slower devices get fewer pixels instead of fewer frames.
    if (++seen > 40) {
      slow = slow * 0.95 + (dt > 0.024 ? 0.05 : 0);
      if (slow > 0.6 && dpr > 0.9) {
        dpr = Math.max(0.9, dpr * 0.82);
        renderer.setPixelRatio(dpr);
        size();
        slow = seen = 0;
      }
    }
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    if (visible && !document.hidden && !dead) {
      last = performance.now();
      seen = 0;
      raf = requestAnimationFrame(loop);
    }
  };
  const move = (e) => {
    if (e.pointerType === "touch") return;
    m.on = 1;
    m.tx = (e.clientX / innerWidth) * 2 - 1;
    m.ty = 1 - (e.clientY / innerHeight) * 2;
  };

  size();
  theme();
  p = target();
  // Upload textures and compile shaders up front, so nothing stutters on the first scroll.
  world.scene.traverse((o) => {
    for (const mat of [o.material].flat()) {
      if (!mat) continue;
      for (const t of [mat.map, mat.emissiveMap, ...Object.values(mat.uniforms || {}).map((u) => u.value)]) if (t?.isCanvasTexture) renderer.initTexture(t);
    }
  });
  await renderer.compileAsync(world.scene, cam).catch(() => {});

  const ro = new ResizeObserver(size), io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }), mo = new MutationObserver(theme);
  const stop = () => {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect(); mo.disconnect();
    removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", sync);
    world.scene.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((x) => x?.dispose()); });
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (!dead) section.dataset.static = ""; stop(); });
  ro.observe(host);
  io.observe(section);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  addEventListener("pointermove", move, { passive: true });
  document.addEventListener("visibilitychange", sync);
  host.append(canvas);
  draw(0);
  requestAnimationFrame(() => host.classList.add("is-ready"));
  return stop;
}
