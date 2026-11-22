// Build a .pptx deck from content/weeks/week-NN/slides.json.
// Usage: node scripts/build_slides.js <week-number> <out.pptx> [applyThemePath]
// The same slides.json is meant to be rendered by the web product, so every
// slide type here has a matching React component (see docs/PRODUCT_SPEC.md).
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

const ROOT = path.resolve(__dirname, "..");
const week = parseInt(process.argv[2], 10);
const out = process.argv[3];
const applyThemePath = process.argv[4];
const slug = `week-${String(week).padStart(2, "0")}`;
const course = JSON.parse(fs.readFileSync(path.join(ROOT, "content/course.json"), "utf8"));
const spec = JSON.parse(fs.readFileSync(path.join(ROOT, "content/weeks", slug, "slides.json"), "utf8"));
const weekInfo = course.weeks.find((w) => w.week === week);

const THEME = {
  name: "Cognitive Engineering Academic",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1C2430", lt1: "FFFFFF", dk2: "4A5868", lt2: "F2F4F6",
    accent1: "8A2432", accent2: "1C2430", accent3: "5E7A8C", accent4: "C9D1D9", accent5: "D9A0A6", accent6: "B7C4CF",
    hlink: "8A2432", folHlink: "5E7A8C",
  },
};
const HEX = { ink: "1C2430", slate: "4A5868", tint: "F2F4F6", accent: "8A2432", rose: "D9A0A6", mist: "C9D1D9", white: "FFFFFF" };

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = `Week ${week}: ${weekInfo.title}`;
pres.author = course.instructor;
pres.subject = course.title;
const C = pres.SchemeColor;

const footer = `${course.shortTitle} · Week ${week} · Edition ${course.edition}`;

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: HEX.white },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.32, w: 6.3, h: 0.75, fontFace: THEME.headFontFace, fontSize: 28, bold: true, color: C.text1, align: "left", valign: "middle", margin: 0 }, text: "" } },
    { text: { text: footer, options: { x: 0.5, y: 5.2, w: 7, h: 0.3, fontSize: 10, color: C.text2, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: HEX.slate, align: "right" },
});
pres.defineSlideMaster({ title: "DARK", background: { color: HEX.ink }, objects: [] });

// A deck may override the standard four blocks (Week 12's gallery format) with spec.blocks.
const BLOCKS = spec.blocks || course.format.blockStructure;
const SHORT = { 1: "Continuity & Framing", 2: "Conceptual Framing", 3: "Lab & Synthesis", 4: "Exit Ticket & Bridge" };
const BLOCK_NAMES = spec.blocks ? Object.fromEntries(spec.blocks.map((b) => [b.block, b.short || b.name])) : SHORT;
const BLOCK_TIMES = Object.fromEntries(BLOCKS.map((b) => [b.block, `${b.start}–${b.end}`]));

// Estimate wrapped height (inches) of text at a size in a box width.
function textHeight(text, sizePt, widthIn, factor = 0.5) {
  const charsPerLine = Math.max(10, Math.floor((widthIn * 72) / (sizePt * factor)));
  const lines = String(text).split("\n").reduce((n, para) => n + Math.max(1, Math.ceil(para.length / charsPerLine)), 0);
  return (lines * sizePt * 1.25) / 72 + 0.12;
}

function blockIndicator(slide, block) {
  if (!block) return;
  const x0 = 7.42, y0 = 0.38;
  for (let b = 1; b <= 4; b++) {
    const on = b === block;
    slide.addText(String(b), {
      shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.08, x: x0 + (b - 1) * 0.54, y: y0, w: 0.46, h: 0.3,
      fill: { color: on ? C.accent1 : C.background2 }, color: on ? C.background1 : C.text2, fontSize: 12, bold: on,
      align: "center", valign: "middle", margin: 0, objectName: `block-pill-${b}`,
    });
  }
  slide.addText(`${BLOCK_TIMES[block]} · ${BLOCK_NAMES[block]}`, {
    x: 6.3, y: 0.74, w: 3.2, h: 0.28, fontSize: 10, color: C.text2, align: "right", margin: 0, isTextBox: true,
  });
}

function numberDot(slide, n, x, y, d = 0.42, dark = false) {
  slide.addText(String(n), {
    shape: pres.shapes.OVAL, x, y, w: d, h: d, fill: { color: dark ? C.text1 : C.accent1 }, color: C.background1,
    fontSize: 14, bold: true, align: "center", valign: "middle", margin: 0,
  });
}

function content(s) {
  const slide = pres.addSlide({ masterName: "CONTENT" });
  if (s.heading || s.title) slide.addText(s.heading || s.title, { placeholder: "title" });
  blockIndicator(slide, s.block);
  return slide;
}

const R = {
  title(s) {
    const slide = pres.addSlide({ masterName: "DARK" });
    slide.addText(s.kicker, { x: 0.7, y: 1.2, w: 8.6, h: 0.4, fontSize: 16, color: HEX.rose, bold: true, margin: 0, isTextBox: true });
    slide.addText(s.title, { x: 0.7, y: 1.7, w: 8.6, h: 1.1, fontFace: THEME.headFontFace, fontSize: 46, bold: true, color: HEX.white, margin: 0, isTextBox: true });
    slide.addText(s.subtitle, { x: 0.7, y: 2.85, w: 8.6, h: 0.6, fontFace: THEME.headFontFace, fontSize: 24, italic: true, color: HEX.mist, margin: 0, isTextBox: true });
    for (let b = 1; b <= 4; b++) {
      const blk = BLOCKS[b - 1];
      slide.addText([{ text: `${blk.start}  `, options: { bold: true, color: HEX.rose } }, { text: blk.name, options: { color: HEX.mist } }], {
        x: 0.7 + (b - 1) * 2.18, y: 4.15, w: 2.05, h: 0.6, fontSize: 11, valign: "top", margin: 0, isTextBox: true,
      });
    }
    slide.addText(`${course.title}\n${course.institution}`, { x: 0.7, y: 4.85, w: 8.6, h: 0.5, fontSize: 10, color: HEX.mist, margin: 0, isTextBox: true });
    return slide;
  },

  statement(s) {
    const slide = content(s);
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.35, w: 9, h: 3.45, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2 } });
    slide.addText("“", { x: 0.75, y: 1.3, w: 0.8, h: 1.0, fontFace: THEME.headFontFace, fontSize: 72, color: C.accent1, margin: 0, isTextBox: true });
    slide.addText(s.text, { x: 1.5, y: 1.65, w: 7.6, h: 1.9, fontFace: THEME.headFontFace, fontSize: 30, bold: true, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    if (s.caption) slide.addText(s.caption, { x: 1.5, y: 3.65, w: 7.6, h: 0.9, fontSize: 16, color: C.text2, valign: "top", margin: 0, isTextBox: true });
    return slide;
  },

  arc(s) {
    const slide = content(s);
    const n = course.modules.length, gap = 0.18, w = (9 - gap * (n - 1)) / n;
    course.modules.forEach((m, i) => {
      const cur = m.weeks.includes(week);
      const x = 0.5 + i * (w + gap), y = 1.4;
      slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 3.4, rectRadius: 0.1, fill: { color: cur ? C.text1 : C.background2 }, line: { color: cur ? C.text1 : C.background2 } });
      slide.addText(`Module ${m.id}`, { x: x + 0.15, y: y + 0.15, w: w - 0.3, h: 0.3, fontSize: 11, bold: true, color: cur ? HEX.rose : C.accent1, margin: 0, isTextBox: true });
      slide.addText(m.title, { x: x + 0.15, y: y + 0.48, w: w - 0.3, h: 1.35, fontFace: THEME.headFontFace, fontSize: 14, bold: true, color: cur ? C.background1 : C.text1, valign: "top", margin: 0, isTextBox: true });
      const runs = m.weeks.map((wk, j) => {
        const info = course.weeks.find((x2) => x2.week === wk);
        const here = wk === week;
        return { text: `W${wk}  ${info.shortTitle}`, options: { bold: here, color: cur ? (here ? HEX.white : HEX.mist) : HEX.slate, breakLine: j < m.weeks.length - 1 } };
      });
      slide.addText(runs, { x: x + 0.15, y: y + 1.9, w: w - 0.3, h: 1.4, fontSize: 11, valign: "top", paraSpaceAfter: 4, margin: 0, isTextBox: true });
    });
    return slide;
  },

  terms(s) {
    const slide = content(s);
    const items = s.items, top = 1.35, avail = 3.55;
    if (items.length === 4) {
      const w = 4.4, h = 1.68;
      items.forEach((it, i) => {
        const x = 0.5 + (i % 2) * (w + 0.2), y = top + Math.floor(i / 2) * (h + 0.19);
        slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 } });
        slide.addText(it.term, { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: 0.35, fontSize: 16, bold: true, color: C.accent1, margin: 0, isTextBox: true });
        slide.addText(it.def, { x: x + 0.2, y: y + 0.5, w: w - 0.4, h: h - 0.6, fontSize: 14, color: C.text1, valign: "top", margin: 0, isTextBox: true });
      });
    } else {
      const h = (avail - 0.2 * (items.length - 1)) / items.length;
      items.forEach((it, i) => {
        const y = top + i * (h + 0.2);
        slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 } });
        slide.addText(it.term, { x: 0.7, y, w: 2.4, h, fontSize: 16, bold: true, color: C.accent1, valign: "middle", margin: 0, isTextBox: true });
        slide.addText(it.def, { x: 3.2, y, w: 6.1, h, fontSize: 14, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
      });
    }
    return slide;
  },

  table(s) {
    const slide = content(s);
    const cols = s.columns.length;
    const firstW = cols === 4 ? 1.5 : 2.0;
    const restW = (9 - firstW) / (cols - 1);
    const rows = [s.columns.map((c) => ({ text: c, options: { bold: true, color: HEX.ink, fill: { color: HEX.tint } } }))]
      .concat(s.rows.map((r) => r.map((c, j) => ({ text: c, options: { bold: j === 0, color: j === 0 ? HEX.accent : HEX.ink } }))));
    slide.addTable(rows, {
      x: 0.5, y: 1.35, w: 9, colW: [firstW].concat(Array(cols - 1).fill(restW)), fontSize: 14, fontFace: THEME.bodyFontFace,
      border: { type: "solid", pt: 0.75, color: HEX.mist }, valign: "middle", margin: 0.07,
    });
    return slide;
  },

  "lab-setup"(s) {
    const slide = content(s);
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.35, w: 9, h: 1.75, rectRadius: 0.12, fill: { color: C.background2 }, line: { color: C.background2 } });
    slide.addText(s.quote, { x: 0.8, y: 1.45, w: 8.4, h: 1.55, fontFace: THEME.headFontFace, fontSize: 22, italic: true, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    const n = s.steps.length, w = 9 / n;
    s.steps.forEach((st, i) => {
      const x = 0.5 + i * w;
      numberDot(slide, i + 1, x, 3.5);
      slide.addText(st, { x: x + 0.55, y: 3.45, w: w - 0.65, h: 0.55, fontSize: 15, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    });
    return slide;
  },

  case(s) {
    const slide = content(s);
    let y = 1.22;
    slide.addText(s.label, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.08, x: 0.5, y, w: 0.95, h: 0.32, fill: { color: C.accent1 }, color: C.background1, fontSize: 12, bold: true, align: "center", valign: "middle", margin: 0 });
    if (s.context) {
      const h = Math.max(0.32, textHeight(s.context, 14, 7.9) - 0.1);
      slide.addText(s.context, { x: 1.6, y: y - 0.02, w: 7.9, h, fontSize: 14, italic: true, color: C.text2, valign: "top", margin: 0, isTextBox: true });
      y += h + 0.1;
    } else y += 0.45;
    const labW = 1.35, txtW = 9 - labW - 0.15;
    const total = s.turns.reduce((a, t) => a + textHeight(t.text, 14, txtW) + 0.12, 0);
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h: Math.min(total + 0.15, 5.05 - y), rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 } });
    y += 0.1;
    s.turns.forEach((t) => {
      const h = textHeight(t.text, 14, txtW);
      slide.addText(t.who, { x: 0.65, y, w: labW, h: 0.3, fontSize: 14, bold: true, color: C.accent1, margin: 0, isTextBox: true });
      slide.addText(t.text, { x: 0.65 + labW, y, w: txtW - 0.15, h, fontSize: 14, color: C.text1, valign: "top", margin: 0, isTextBox: true });
      y += h + 0.12;
    });
    if (y > 5.1) console.warn(`WARN week ${week} ${s.label}: content may overflow (ends at ${y.toFixed(2)} in)`);
    return slide;
  },

  prompts(s) {
    const slide = content(s);
    const n = s.items.length, h = (3.55 - 0.2 * (n - 1)) / n;
    s.items.forEach((it, i) => {
      const y = 1.35 + i * (h + 0.2);
      slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 } });
      numberDot(slide, i + 1, 0.7, y + (h - 0.46) / 2, 0.46);
      slide.addText(it, { x: 1.35, y, w: 7.95, h, fontSize: 15, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    });
    return slide;
  },

  checklist(s) {
    const slide = content({ ...s, heading: s.blank ? "Build the checklist together" : s.heading });
    const w = 4.4, h = 1.68;
    s.items.forEach((it, i) => {
      const x = 0.5 + (i % 2) * (w + 0.2), y = 1.35 + Math.floor(i / 2) * (h + 0.19);
      slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: s.blank ? HEX.mist : HEX.tint, dashType: s.blank ? "dash" : "solid" } });
      numberDot(slide, i + 1, x + 0.2, y + 0.2, 0.42, !!s.blank);
      if (!s.blank) {
        slide.addText(it.name, { x: x + 0.75, y: y + 0.16, w: w - 0.95, h: 0.5, fontSize: 16, bold: true, color: C.accent1, valign: "middle", margin: 0, isTextBox: true });
        slide.addText(it.question, { x: x + 0.75, y: y + 0.68, w: w - 0.95, h: h - 0.78, fontSize: 14, color: C.text1, valign: "top", margin: 0, isTextBox: true });
      }
    });
    return slide;
  },

  exit(s) {
    const slide = content(s);
    slide.addText(s.intro, { x: 0.5, y: 1.2, w: 9, h: 0.45, fontSize: 16, italic: true, color: C.text2, margin: 0, isTextBox: true });
    const n = s.items.length, top = 1.75, h = (3.3 - 0.18 * (n - 1)) / n;
    s.items.forEach((it, i) => {
      const y = top + i * (h + 0.18);
      slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2 } });
      numberDot(slide, i + 1, 0.7, y + (h - 0.42) / 2);
      slide.addText(it.label, { x: 1.3, y, w: 2.5, h, fontSize: 16, bold: true, color: C.accent1, valign: "middle", margin: 0, isTextBox: true });
      slide.addText(it.prompt, { x: 3.85, y, w: 5.45, h, fontSize: 15, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    });
    return slide;
  },

  bridge(s) {
    const slide = pres.addSlide({ masterName: "CONTENT" });
    blockIndicator(slide, s.block);
    slide.addText(s.label, { x: 0.5, y: 0.45, w: 5, h: 0.4, fontSize: 16, bold: true, color: C.accent1, margin: 0, isTextBox: true });
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.15, w: 9, h: s.next ? 2.75 : 3.6, rectRadius: 0.12, fill: { color: C.text1 }, line: { color: C.text1 } });
    slide.addText(s.text, { x: 0.9, y: 1.3, w: 8.2, h: s.next ? 2.45 : 3.3, fontFace: THEME.headFontFace, fontSize: 28, bold: true, color: C.background1, valign: "middle", margin: 0, isTextBox: true });
    if (s.next) {
      slide.addShape(pres.shapes.RIGHT_ARROW, { x: 0.5, y: 4.22, w: 0.55, h: 0.4, fill: { color: C.accent1 }, line: { color: C.accent1 } });
      slide.addText(s.next, { x: 1.2, y: 4.12, w: 8.3, h: 0.6, fontSize: 18, bold: true, color: C.text1, valign: "middle", margin: 0, isTextBox: true });
    }
    return slide;
  },

  sources(s) {
    const slide = content(s);
    slide.addText(s.items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < s.items.length - 1 } })), {
      x: 0.5, y: 1.35, w: 9, h: 3.5, fontSize: 14, color: C.text1, valign: "top", paraSpaceAfter: 8, margin: 0, isTextBox: true,
    });
    return slide;
  },
};

for (const s of spec.slides) {
  const fn = R[s.type];
  if (!fn) throw new Error(`Unknown slide type: ${s.type}`);
  const slide = fn(s);
  if (s.notes) slide.addNotes(s.notes);
}

(async () => {
  await pres.writeFile({ fileName: out });
  if (applyThemePath) {
    const { applyTheme } = require(applyThemePath);
    await applyTheme(out, THEME);
  }
  console.log(`wrote ${out} (${spec.slides.length} slides)`);
})();
