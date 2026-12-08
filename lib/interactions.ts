import { exists, readText, weekSlug } from "./content";

export type SlideInteraction = {
  mode: "socratic" | "answer";
  intro?: string;
  items: string[];
  tutorFocus?: string;
  /** Other slides (1-based) whose text the tutor should know, such as the cases a question is about. */
  contextSlides?: number[];
};
export type WeekInteractions = { week: number; deckVersion: string; slides: Record<string, SlideInteraction> };

/** Reads content/weeks/week-NN/interactions.json, which marks the slides that collect student answers. */
export function getInteractions(week: number): WeekInteractions | null {
  const rel = `weeks/${weekSlug(week)}/interactions.json`;
  return exists(rel) ? (JSON.parse(readText(rel)) as WeekInteractions) : null;
}
