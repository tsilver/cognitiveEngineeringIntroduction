// Reads the course from content/ at build time. Never writes to it (CLAUDE.md rule).
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const ROOT = process.cwd();
export const CONTENT = path.join(ROOT, "content");

const cache = new Map<string, unknown>();
function readJson<T>(rel: string): T {
  if (!cache.has(rel)) cache.set(rel, JSON.parse(fs.readFileSync(path.join(CONTENT, rel), "utf8")));
  return cache.get(rel) as T;
}
export function readText(rel: string): string {
  return fs.readFileSync(path.join(CONTENT, rel), "utf8");
}
export function exists(rel: string): boolean {
  return fs.existsSync(path.join(CONTENT, rel));
}
/** Markdown body without YAML front matter. */
export function readMarkdown(rel: string): { body: string; data: Record<string, unknown> } {
  const { content, data } = matter(readText(rel));
  return { body: content, data };
}

// ---------- types ----------
export type Block = { block: number; start: string; end: string; minutes?: number; name: string; short?: string };
export type Module = { id: number; title: string; weeks: number[] };
export type WeekSummary = {
  week: number; module: number; slug: string; title: string; shortTitle: string;
  status: string; version: string; draft2Week?: number | null;
};
export type Course = {
  id: string; title: string; shortTitle: string; institution: string; instructor: string;
  edition: string; editionStatus: string; asOf: string;
  format: { weeks: number; sessionMinutes: number; assumedEnrollment: number; blockStructure: Block[] };
  modules: Module[]; weeks: WeekSummary[];
};
export type VersionEntry = {
  version: string; file: string; snapshot?: string; draft?: string; date: string; author: string;
  prompt?: string; prompts?: string[]; audit?: string; summary?: string; changes?: string[]; reason?: string;
  edition?: string; retired?: boolean; retiredReason?: string; feedbackIds?: string[];
};
export type WeekMeta = {
  week: number; module: number; slug: string; title: string; status: string; currentVersion: string;
  checklist?: { name: string; items: { name: string; question: string }[] };
  domainsUsed?: string[]; keyTerms?: string[]; closingBridge?: string; sources?: string[];
  versions: VersionEntry[]; hideKeysUntil?: string;
};
export type Slide = { type: string; block?: number; notes?: string; [k: string]: unknown };
export type SlideDeck = { week: number; version: string; sourceLesson?: string; blocks?: Block[]; slides: Slide[] };

// ---------- course ----------
export const getCourse = () => readJson<Course>("course.json");
export const weekSlug = (n: number) => `week-${String(n).padStart(2, "0")}`;
export function getWeekSummary(n: number) {
  return getCourse().weeks.find((w) => w.week === n);
}
export function getModule(id: number) {
  return getCourse().modules.find((m) => m.id === id);
}
export function getWeekMeta(n: number): WeekMeta {
  return readJson<WeekMeta>(`weeks/${weekSlug(n)}/meta.json`);
}
export function getSlides(n: number): SlideDeck {
  return readJson<SlideDeck>(`weeks/${weekSlug(n)}/slides.json`);
}
export function publishedWeeks(): WeekSummary[] {
  return getCourse().weeks.filter((w) => w.status !== "planned");
}

export const STATUS_LABEL: Record<string, string> = {
  planned: "Planned",
  "draft-3-review": "Draft, awaiting instructor review",
  draft: "Draft",
  reviewed: "Reviewed",
  published: "Published",
};
export const statusLabel = (s: string) => STATUS_LABEL[s] ?? s;

// ---------- lessons ----------
const KEY_START = /^\*\*Instructor key\b/;

/** Removes "Instructor key" paragraphs (up to the next heading). */
export function stripInstructorKeys(md: string): string {
  const out: string[] = [];
  let skipping = false;
  for (const line of md.split("\n")) {
    if (KEY_START.test(line.trim())) { skipping = true; continue; }
    if (skipping && /^#{1,6}\s/.test(line)) skipping = false;
    if (!skipping) out.push(line);
  }
  return out.join("\n");
}

export function keysHidden(meta: WeekMeta, now = new Date()): boolean {
  return !!meta.hideKeysUntil && now < new Date(meta.hideKeysUntil);
}

export function getLesson(n: number): string {
  const meta = getWeekMeta(n);
  const { body } = readMarkdown(`weeks/${weekSlug(n)}/lesson.md`);
  return keysHidden(meta) ? stripInstructorKeys(body) : body;
}

/** Student handout: the lab's handout/worksheet/rubric sections, without instructor keys. */
const HANDOUT_HEADING = /^####\s+.*\b(handout|worksheet|rubric|examiner sheet)\b/i;
export function getLabHandout(n: number): string | null {
  const { body } = readMarkdown(`weeks/${weekSlug(n)}/lesson.md`);
  const lines = body.split("\n");
  const parts: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    // Whole-class rubrics are built together in class, so they stay off the student handout.
    if (!HANDOUT_HEADING.test(lines[i]) || /whole-class/i.test(lines[i])) continue;
    const sec: string[] = [lines[i].replace(/^####/, "##")];
    for (let j = i + 1; j < lines.length; j++) {
      const l = lines[j];
      if (/^#{1,4}\s/.test(l) || KEY_START.test(l.trim())) break;
      sec.push(l);
    }
    parts.push(sec.join("\n").trim());
  }
  return parts.length ? parts.join("\n\n") : null;
}

// ---------- versions ----------
export function versionFile(n: number, v: VersionEntry): string | null {
  const dir = `weeks/${weekSlug(n)}`;
  const candidates = [
    v.snapshot,
    v.file !== "lesson.md" ? v.file : undefined,
    `versions/${v.version}-final.md`,
    v.file === "lesson.md" && getWeekMeta(n).currentVersion === v.version ? "lesson.md" : undefined,
    `versions/${v.version}-draft.md`,
  ].filter(Boolean) as string[];
  for (const c of candidates) if (exists(`${dir}/${c}`)) return `${dir}/${c}`;
  return null;
}
export function getVersionText(n: number, version: string): string | null {
  const v = getWeekMeta(n).versions.find((x) => x.version === version);
  if (!v) return null;
  const f = versionFile(n, v);
  return f ? readMarkdown(f).body : null;
}
export function versionPrompts(v: VersionEntry): string[] {
  const list = [...(v.prompts ?? [])];
  if (v.prompt && !list.includes(v.prompt)) list.unshift(v.prompt);
  return list;
}

// ---------- editions ----------
export type Edition = {
  edition: string; track?: string; audience?: string; status: string; created: string; basedOn?: string;
  lengthWeeks?: number; weeks: Record<string, string>;
  changelog?: { date: string; summary: string; decidedBy?: string }[];
  driveFolder?: string; [k: string]: unknown;
};
export function getEditions(): Edition[] {
  return fs.readdirSync(path.join(CONTENT, "editions"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => readJson<Edition>(`editions/${f}`))
    .sort((a, b) => a.created.localeCompare(b.created));
}
/** Draft 3 week number that holds the history of a Draft 1/2 week. */
export function draft3WeekFor(oldWeek: number): number | undefined {
  return getCourse().weeks.find((w) => w.draft2Week === oldWeek)?.week;
}

// ---------- Drive ----------
type DriveWeek = { lesson?: string; slides?: string; developmentRecord?: string };
export function getDriveWeek(n: number): DriveWeek | undefined {
  const m = readJson<{ editions: Record<string, { weeks?: Record<string, DriveWeek> }> }>("drive-manifest.json");
  return m.editions[getCourse().edition]?.weeks?.[String(n)];
}

// ---------- lexicon and sources ----------
export type LexEntry = {
  term: string; week: number; meaning: string; understand?: string;
  faq?: { q: string; a: string }[]; explore?: string[]; seeAlso?: string[];
};
export type StudentLexicon = {
  title: string; version: string; date: string; edition: string;
  changelog: { version: string; date: string; summary: string }[];
  intro: string[]; howToExplore: string[]; generalFaq: { q: string; a: string }[]; entries: LexEntry[];
};
export const getStudentLexicon = () => readJson<StudentLexicon>("lexicon/student-lexicon.json");
export type WordListTerm = { id: number; term: string; status: string; plain: string; definition?: string; taughtWeek?: number | null };
export const getWordList = () => readJson<{ terms: WordListTerm[] }>("lexicon/lexicon.json").terms;

export type Source = { id: string; type: string; citation: string; url?: string; accessed?: string; usedIn?: number[]; claims?: string[]; [k: string]: unknown };
export const getSources = () => readJson<{ updated: string; sources: Source[] }>("sources.json");

export function termSlug(term: string) {
  return term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// ---------- file viewer ----------
/** Every .md and .json under content/, for the open "files" pages. */
export function allContentFiles(): string[] {
  const out: string[] = [];
  const walk = (rel: string) => {
    for (const e of fs.readdirSync(path.join(CONTENT, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) walk(r);
      else if (/\.(md|json|txt)$/.test(e.name)) out.push(r);
    }
  };
  walk("");
  return out.sort();
}
export function isContentFile(rel: string): boolean {
  if (rel.includes("..") || rel.startsWith("/")) return false;
  return allContentFiles().includes(rel);
}
export const fileHref = (rel: string) => `/files/${rel}`;
