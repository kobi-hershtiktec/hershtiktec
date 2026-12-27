// @ts-nocheck
// Canvas artwork for the hero: office scraps and phone interface pieces. All names and numbers are invented.
export const FONT = '"IBM Plex Sans Hebrew"';
export const INK = "#111820", MUTED = "#5d6876", ACC = "#0b7d91";
const F = (w, s) => `${w} ${s}px ${FONT}`;
export const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.direction = "rtl"; g.textAlign = "right"; g.textBaseline = "middle"; return [c, g]; };
const rr = (g, x, y, w, h, r, fill, stroke, lw = 2) => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } };
const tx = (g, s, x, y, font, color, align = "right") => { g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y); };

// Each scrap: real-world size (world units) + painter in a [W x H] pixel space.
const sheet = (rows, sel) => (g, W, H) => {
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#e7efe9"; g.fillRect(0, 0, W, 54);
  const cols = [0, .16, .4, .62, .82, 1];
  rows.forEach((r, i) => r.forEach((c, j) => tx(g, c, W - cols[j] * W - 14, 54 * i + 28, F(i ? 400 : 600, 25), i === sel && j === 3 ? "#b42318" : i ? "#28323d" : "#1d6b43")));
  g.strokeStyle = "#cfd8d2"; g.lineWidth = 2;
  for (let y = 54; y < H; y += 54) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  cols.slice(1, -1).forEach((c) => { g.beginPath(); g.moveTo(W - c * W, 0); g.lineTo(W - c * W, H); g.stroke(); });
  g.strokeStyle = "#1a7f4b"; g.lineWidth = 5; g.strokeRect(W - .62 * W, 54 * sel, .22 * W, 54);
};
const bubble = (bg, lines, time, tick) => (g, W, H) => {
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  lines.forEach((l, i) => tx(g, l, W - 34, 52 + i * 50, F(500, 36), "#1c2a24"));
  tx(g, time, 34, H - 30, F(400, 24), "#6d7d75", "left");
  if (tick) { g.strokeStyle = "#2a9fd0"; g.lineWidth = 4; for (const o of [0, 13]) { g.beginPath(); g.moveTo(112 + o, H - 30); g.lineTo(120 + o, H - 21); g.lineTo(137 + o, H - 41); g.stroke(); } }
};
const note = (bg, lines) => (g, W, H) => {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "rgba(0,0,0,.06)"); gr.addColorStop(.22, "rgba(0,0,0,0)"); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W, 0); g.rotate(-.03); lines.forEach((l, i) => tx(g, l, -40, 96 + i * 74, F(500, 50), "#4b3d12")); g.restore();
};
const invoice = (no, sum, stamp) => (g, W, H) => {
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.fillStyle = "#24405e"; g.fillRect(0, 0, W, 16);
  tx(g, "חשבונית מס", W - 40, 74, F(600, 46), INK); tx(g, "מס׳ " + no, 40, 74, F(400, 28), MUTED, "left");
  rr(g, W - 230, 116, 190, 13, 6, "#dfe5ea"); rr(g, W - 170, 142, 130, 13, 6, "#dfe5ea");
  for (let i = 0; i < 6; i++) { const y = 212 + i * 50; rr(g, W - 40 - 190 - (i * 37) % 90, y, 190 + (i * 37) % 90, 13, 6, "#d3dae1"); rr(g, 40, y, 74, 13, 6, "#b9c4ce"); g.fillStyle = "#eef1f4"; g.fillRect(40, y + 30, W - 80, 2); }
  tx(g, "סה״כ לתשלום", W - 40, H - 62, F(500, 30), MUTED); tx(g, sum, 40, H - 62, F(600, 40), INK, "left");
  if (stamp) { g.save(); g.translate(W * .42, H * .56); g.rotate(-.24); rr(g, -120, -40, 240, 80, 12, null, "#c42b2b", 6); tx(g, stamp, 0, 2, F(600, 42), "#c42b2b", "center"); g.restore(); }
};
const receipt = (g, W, H) => {
  g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, W, H); tx(g, "תעודת משלוח", W / 2, 60, F(600, 40), INK, "center"); tx(g, "14:32   0412", W / 2, 104, F(400, 26), MUTED, "center");
  for (let i = 0; i < 9; i++) { const y = 168 + i * 44; rr(g, W - 36 - 140 - (i * 53) % 80, y, 140 + (i * 53) % 80, 11, 5, "#cfcabd"); rr(g, 36, y, 52, 11, 5, "#a9a496"); }
  g.fillStyle = INK; let x = 50; for (let i = 0; x < W - 50; i++) { const w = 3 + ((i * 7) % 4) * 3; g.fillRect(x, H - 120, w, 74); x += w + 5 + (i % 3) * 3; }
};
const mail = (from, sub) => (g, W, H) => { g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.beginPath(); g.arc(W - 74, H / 2, 40, 0, 7); g.fillStyle = "#e3a34f"; g.fill(); tx(g, from[0], W - 74, H / 2 + 2, F(600, 40), "#fff", "center"); tx(g, from, W - 138, H / 2 - 28, F(600, 34), INK); tx(g, sub, W - 138, H / 2 + 24, F(400, 29), MUTED); g.beginPath(); g.arc(44, H / 2, 11, 0, 7); g.fillStyle = "#2f7fe0"; g.fill(); };
export const SCRAPS = [
  [1.75, .98, sheet([["#", "לקוח", "תאריך", "סכום", "?"], ["1", "דוד כהן", "03/12", "1,240", ""], ["2", "לוי ובניו", "05/12", "חסר!", "??"], ["3", "אורן מ.", "05/12", "860", "V"], ["4", "גן ירק", "09/12", "2,115", ""], ["5", "רונית", "11/12", "490", "V"]], 2)],
  [1.35, .5, bubble("#dcf8dc", ["היי, מה עם ההזמנה שלי?", "מחכה מאתמול"], "09:14", true)],
  [.95, 1.24, invoice("2041", "4,380 ₪", "לא שולם")],
  [.74, .74, note("#ffe27a", ["להתקשר", "לספק!!", "עד יום ג׳"])],
  [.62, 1.1, receipt],
  [1.5, .44, mail("הנהלת חשבונות", "חסרות לנו 3 חשבוניות")],
  [1.3, .5, bubble("#ffffff", ["שלחתי לך קובץ מעודכן", "זה הסופי_2 או הסופי_3?"], "11:52")],
  [.95, 1.24, invoice("2038", "1,905 ₪")],
  [.7, .7, note("#ffc4cf", ["מי אישר", "את זה?"])],
  [1.75, .98, sheet([["#", "פריט", "כמות", "מלאי", "ספק"], ["1", "קרטונים", "40", "12", "א"], ["2", "מדבקות", "200", "85", "ב"], ["3", "ארגזים", "18", "0", "?"], ["4", "ניילון", "6", "4", "א"], ["5", "משטחים", "25", "31", "ג"]], 3)],
  [1.3, .42, bubble("#dcf8dc", ["אפשר לקבל הצעת מחיר?"], "16:03", true)],
  [.74, .74, note("#bfe6ff", ["סיסמה:", "לשאול", "את משה"])],
];
export function atlas() {
  const S = 2048, N = 4, cell = S / N, [c, g] = cv(S, S);
  SCRAPS.forEach(([w, h, paint], i) => {
    const px = w > 1.2 && h < .6 ? 620 : w > 1.2 ? 640 : 440, W = px, H = px * h / w, x = (i % N) * cell, y = Math.floor(i / N) * cell;
    g.save(); g.beginPath(); g.rect(x, y, cell, cell); g.clip(); g.translate(x, y); g.scale(cell / W, cell / H); paint(g, W, H); g.restore();
  });
  return c;
}
// Phone interface pieces (each floats as its own layer)
const piece = (w, h, paint) => { const k = 2, [c, g] = cv(w * k, h * k); g.scale(k, k); paint(g, w, h); return c; };
export const phoneUI = {
  wall: () => piece(360, 760, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#eaf4f6"); gr.addColorStop(1, "#d3e6ea"); g.fillStyle = gr; g.fillRect(0, 0, w, h); tx(g, "9:41", 48, 30, F(600, 17), INK, "center"); rr(g, 300, 22, 32, 15, 5, null, INK, 1.6); rr(g, 303, 25, 22, 9, 2.5, INK); rr(g, w / 2 - 46, 14, 92, 28, 14, "#0a0d10"); rr(g, w / 2 - 60, h - 14, 120, 5, 3, "#1b2730"); }),
  list: () => piece(320, 190, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); [["דוד כהן", "1,240 ₪", "#d7eef2"], ["לוי ובניו", "3,600 ₪", "#e6e3f7"], ["אורן מ.", "860 ₪", "#fde9c8"]].forEach(([n, s, c], i) => { const y = 34 + i * 61; g.beginPath(); g.arc(w - 36, y, 18, 0, 7); g.fillStyle = c; g.fill(); tx(g, n[0], w - 36, y + 1, F(600, 17), INK, "center"); tx(g, n, w - 64, y, F(500, 18), INK); tx(g, s, 20, y, F(600, 18), INK, "left"); if (i) { g.fillStyle = "#edf1f4"; g.fillRect(18, y - 31, w - 36, 1.2); } }); }),
  btn: () => piece(320, 58, (g, w, h) => { g.fillStyle = ACC; g.fillRect(0, 0, w, h); tx(g, "+ הזמנה חדשה", w / 2, h / 2 + 1, F(600, 20), "#fff", "center"); }),
  board: () => piece(360, 760, (g, w, h) => { g.fillStyle = "#0c3a42"; g.fillRect(0, 0, w, h); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; g.lineWidth = 2; for (let i = 0; i < 90; i++) { let x = Math.round(rnd() * 30) * 12, y = Math.round(rnd() * 63) * 12; g.strokeStyle = rnd() > .75 ? "#4cc9dc" : "#1f6b76"; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) { const l = (1 + Math.floor(rnd() * 5)) * 12, d = Math.floor(rnd() * 4); if (d === 0) x += l; else if (d === 1) y += l; else if (d === 2) { x += l; y += l; } else { x -= l; y += l; } g.lineTo(x, y); } g.stroke(); g.beginPath(); g.arc(x, y, 4, 0, 7); g.fillStyle = "#d9b45a"; g.fill(); } }),
};
