import type { Metadata } from "next";
import { readMarkdown } from "@/lib/content";
import { Markdown } from "@/components/Markdown";

export const metadata: Metadata = { title: "Syllabus" };

export default function Syllabus() {
  const { body } = readMarkdown("syllabus.md");
  return <Markdown md={body} />;
}
